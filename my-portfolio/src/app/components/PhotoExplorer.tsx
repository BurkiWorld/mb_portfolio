import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { ChevronDown, ChevronLeft, ChevronRight, Shuffle, X } from "lucide-react";

// Foto-Feld zum Entdecken: Bilder liegen im eigenen Format verstreut, die Maus
// verschiebt den Ausschnitt und wirkt wie eine Lupe, ein Klick öffnet das Einzelbild.

/** Längste Kante der Vorschau. Kleine Vorschauen halten die Animation flüssig. */
const PREVIEW_SIZE = 1200;

interface Photo {
  src: string;
  ratio: number;
  preview: HTMLCanvasElement;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

function usePhotos(sources: string[]) {
  const [photos, setPhotos] = useState<(Photo | null)[]>(() => sources.map(() => null));

  useEffect(() => {
    let cancelled = false;
    sources.forEach((src, i) => {
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        const scale = Math.min(1, PREVIEW_SIZE / Math.max(img.naturalWidth, img.naturalHeight));
        const preview = document.createElement("canvas");
        preview.width = Math.round(img.naturalWidth * scale);
        preview.height = Math.round(img.naturalHeight * scale);
        preview.className = "block w-full h-full";
        preview.getContext("2d")?.drawImage(img, 0, 0, preview.width, preview.height);
        const photo = { src, ratio: img.naturalWidth / img.naturalHeight, preview };
        setPhotos((old) => old.map((p, n) => (n === i ? photo : p)));
      };
      img.src = src;
    });
    return () => {
      cancelled = true;
    };
    // Nur beim Öffnen laden; ein anderes Projekt setzt die Komponente neu auf (key)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return photos;
}

/** Zufall mit Startwert: gleiche Anordnung, bis neu gemischt wird. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const EDGE = 14;

const hits = (b: Box, x: number, y: number) =>
  Math.abs(x - b.x) <= b.w / 2 && Math.abs(y - b.y) <= b.h / 2;

/**
 * Verteilt die Fotos zufällig auf einer kreisförmigen Umlaufbahn um die Mitte.
 * Jedes bekommt seinen eigenen Winkel-Abschnitt; passt nicht alles ohne
 * Überlappung, werden alle etwas kleiner. x/y = Mittelpunkt.
 */
function orbit(ratios: number[], width: number, height: number, seed: number): Box[] {
  const n = ratios.length;
  const cx = width / 2;
  const cy = height / 2;
  // Eher Kreis als Band: auf breiten Bildschirmen nicht bis ganz an den Rand
  const rx = Math.min(width / 2, height * 1.05) - EDGE;
  const ry = height / 2 - EDGE;
  let base = Math.min(150, Math.sqrt((Math.PI * rx * ry * 0.42) / n));

  for (let round = 0; ; round++, base *= 0.93) {
    const rand = random(seed + round);
    const order = ratios.map((_, i) => i).sort(() => rand() - 0.5);
    const start = rand() * Math.PI * 2;
    const boxes: Box[] = [];
    const placed: Box[] = [];

    const complete = order.every((i, slot) => {
      const area = (base * (0.8 + rand() * 0.45)) ** 2;
      const w = Math.sqrt(area * ratios[i]);
      const h = w / ratios[i];
      const angle = start + (slot / n) * Math.PI * 2;

      for (let attempt = 0; attempt < 150; attempt++) {
        // Zuerst nahe am eigenen Winkel suchen, dann immer weiter weg
        const at = angle + (rand() - 0.5) * (0.5 + attempt / 25);
        const reach = 0.5 + rand() * 0.5;
        const x = cx + Math.cos(at) * (rx - w / 2) * reach;
        const y = cy + Math.sin(at) * (ry - h / 2) * reach;
        const middle = Math.hypot((x - cx) / rx, (y - cy) / ry) < 0.4;
        const free = placed.every(
          (o) => Math.abs(x - o.x) > (w + o.w) / 2 + 10 || Math.abs(y - o.y) > (h + o.h) / 2 + 10,
        );
        if ((!middle || n < 3) && free) {
          boxes[i] = { x, y, w, h };
          placed.push(boxes[i]);
          return true;
        }
      }
      return false;
    });

    if (complete || round > 30) {
      return ratios.map((r, i) => boxes[i] ?? { x: cx, y: cy, w: base * r, h: base });
    }
  }
}

function Preview({ canvas }: { canvas: HTMLCanvasElement }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.replaceChildren(canvas);
  }, [canvas]);
  return <div ref={ref} className="w-full h-full" />;
}

export function PhotoExplorer({
  images,
  title,
  onMore,
}: {
  images: string[];
  title: string;
  onMore?: () => void;
}) {
  const photos = usePhotos(images);
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9));
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null); // Foto in der Mitte

  const touch = useMemo(() => window.matchMedia("(pointer: coarse)").matches, []);
  const calm = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() =>
      setSize({ w: stage.clientWidth, h: stage.clientHeight }),
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const ratioKey = photos.map((p) => p?.ratio ?? 1).join();
  const ratios = useMemo(() => ratioKey.split(",").map(Number), [ratioKey]);
  const boxes = useMemo(
    () => orbit(ratios, size.w || 1, size.h || 1, seed),
    [ratios, size.w, size.h, seed],
  );

  // In der Mitte sind alle Fotos gleich hoch, egal wie klein sie im Orbit sind
  const bigHeight = Math.min(size.h * 0.94, (size.w * 0.94) / Math.max(...ratios));
  const big = (i: number): Box => ({ x: size.w / 2, y: size.h / 2, w: bigHeight * ratios[i], h: bigHeight });

  const press = useRef({ x: 0, y: 0, down: false, moved: false, onBig: false });

  const position = (e: { clientX: number; clientY: number }) => {
    const rect = stageRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const slotAt = (x: number, y: number) => {
    const i = boxes.findIndex((b, n) => photos[n] && hits(b, x, y));
    return i < 0 ? null : i;
  };

  // Entscheidend ist der Platz im Orbit, nicht wo das Bild gerade fliegt. So flackert nichts.
  const browse = (x: number, y: number) =>
    setActive((current) => {
      const slot = slotAt(x, y);
      if (slot !== null) return slot;
      return current !== null && hits(big(current), x, y) ? current : null;
    });

  const show = (i: number) => {
    setActive(null);
    setOpen(i);
  };

  const loaded = photos.filter(Boolean).length;

  return (
    <>
      <div
        ref={stageRef}
        className={`relative isolate flex-1 min-h-[150px] overflow-clip select-none ${active !== null ? "cursor-pointer" : ""}`}
        // Finger bewegen die Fotos statt die Seite; Zoomen bleibt möglich
        style={{ touchAction: "pinch-zoom" }}
        onPointerDown={(e) => {
          const { x, y } = position(e);
          const onBig = active !== null && hits(big(active), x, y);
          press.current = { x: e.clientX, y: e.clientY, down: true, moved: false, onBig };
          if (e.pointerType !== "mouse" && !onBig) browse(x, y);
        }}
        onPointerMove={(e) => {
          const d = press.current;
          if (d.down && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) d.moved = true;
          if (e.pointerType === "mouse" || d.down) {
            const { x, y } = position(e);
            browse(x, y);
          }
        }}
        onPointerUp={() => (press.current.down = false)}
        onPointerCancel={() => (press.current.down = false)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setActive(null);
        }}
        onClick={(e) => {
          if (press.current.moved) return;
          const { x, y } = position(e);
          const i = press.current.onBig ? active : (slotAt(x, y) ?? (active !== null && hits(big(active), x, y) ? active : null));
          if (i !== null) show(i);
        }}>
        {photos.map((photo, i) => {
          if (!photo || !size.w) return null;
          const selected = active === i;
          const box = selected ? big(i) : boxes[i];
          return (
            <motion.button
              key={photo.src}
              ref={(el: HTMLButtonElement | null) => {
                tileRefs.current[i] = el;
              }}
              type="button"
              aria-label={`${title}, Foto ${i + 1} vergrössern`}
              className="absolute left-0 top-0 pointer-events-none focus-visible:outline-2 focus-visible:outline-white"
              style={{ zIndex: selected ? 20 : 1, visibility: open === i ? "hidden" : "visible" }}
              initial={{ x: size.w / 2, y: size.h / 2, width: 0, height: 0, opacity: 0 }}
              animate={{
                x: box.x - box.w / 2,
                y: box.y - box.h / 2,
                width: box.w,
                height: box.h,
                opacity: active === null || selected ? 1 : 0.35,
              }}
              transition={calm ? { duration: 0 } : { type: "spring", stiffness: 190, damping: 26 }}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) setActive(i);
              }}
              onBlur={() => setActive(null)}
              onClick={(e) => {
                // Nur Tastatur; Maus und Finger wertet die Fläche aus
                if (e.detail === 0) {
                  e.stopPropagation();
                  show(i);
                }
              }}>
              {/* leichtes Schweben im Orbit */}
              <motion.div
                className="w-full h-full overflow-hidden rounded-lg shadow-2xl shadow-black/60"
                animate={selected || calm ? { x: 0, y: 0 } : { x: [0, 4, 0, -4, 0], y: [-4, 0, 4, 0, -4] }}
                transition={
                  selected || calm
                    ? { duration: 0.3 }
                    : { duration: 9 + (i % 5), repeat: Infinity, ease: "linear" }
                }>
                <Preview canvas={photo.preview} />
              </motion.div>
            </motion.button>
          );
        })}

        {loaded === 0 && (
          <p className="absolute inset-0 flex items-center justify-center text-sm text-white/50">
            Fotos werden geladen …
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-4 sm:px-8 py-2 sm:py-4 text-xs sm:text-sm text-white/60">
        <span className="w-full sm:w-auto sm:mr-auto">
          {touch ? "Mit dem Finger über die Fotos fahren, antippen zum Ansehen" : "Mit der Maus stöbern, klicken zum Ansehen"}
        </span>
        {onMore && (
          <button type="button" onClick={onMore} className="flex items-center gap-1 text-white/80 hover:text-white">
            Zur Story
            <ChevronDown className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setSeed((s) => s + 101)}
          className="flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-white/80 hover:border-white hover:text-white transition-colors">
          <Shuffle className="w-4 h-4" />
          Neu mischen
        </button>
      </div>

      {open !== null &&
        createPortal(
          <Lightbox
            photos={photos}
            start={open}
            title={title}
            onChange={setOpen}
            tileRect={(i) => tileRefs.current[i]?.getBoundingClientRect()}
          />,
          document.body,
        )}
    </>
  );
}

function Lightbox({
  photos,
  start,
  title,
  onChange,
  tileRect,
}: {
  photos: (Photo | null)[];
  start: number;
  title: string;
  onChange: (index: number | null) => void;
  tileRect: (index: number) => DOMRect | undefined;
}) {
  const [index, setIndex] = useState(start);
  const [closing, setClosing] = useState(false);
  const [view, setView] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [from] = useState(() => tileRect(start));
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef(0);
  const photo = photos[index]!;
  const available = photos.flatMap((p, i) => (p ? [i] : []));

  const step = (dir: number) => {
    const at = available.indexOf(index);
    const next = available[(at + dir + available.length) % available.length];
    setIndex(next);
    onChange(next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setClosing(true);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    const onResize = () => setView({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  });

  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  // Grösstmögliche Darstellung im eigenen Bildformat
  const maxW = view.w - (view.w < 640 ? 24 : 176);
  const maxH = view.h - 140;
  const width = Math.min(maxW, maxH * photo.ratio);
  const height = width / photo.ratio;
  const full = { left: (view.w - width) / 2, top: (view.h - height) / 2, width, height, borderRadius: 8, opacity: 1 };
  const asTile = (r?: DOMRect) =>
    r ? { left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: 24, opacity: 1 } : { ...full, opacity: 0 };

  const arrow = "absolute z-10 text-white/60 hover:text-white p-2 sm:p-4 rounded-full hover:bg-white/10";

  return (
    <div
      className="fixed inset-0 z-[60]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={() => setClosing(true)}
      onTouchStart={(e) => (swipeStart.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - swipeStart.current;
        if (Math.abs(dx) > 60 && available.length > 1) step(dx < 0 ? 1 : -1);
      }}>
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: closing ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      />
      <motion.img
        src={photo.src}
        alt={`${title}, Foto ${index + 1}`}
        className="absolute object-cover"
        initial={asTile(from)}
        animate={closing ? asTile(tileRect(index)) : full}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.25, 1] }}
        onClick={(e) => e.stopPropagation()}
        onAnimationComplete={() => closing && onChange(null)}
      />
      <button ref={closeRef} type="button" aria-label="Schliessen" onClick={() => setClosing(true)} className={`${arrow} top-3 right-3`}>
        <X className="w-7 h-7" />
      </button>
      {available.length > 1 && (
        <>
          <button type="button" aria-label="Vorheriges Foto" onClick={(e) => { e.stopPropagation(); step(-1); }} className={`${arrow} left-1 sm:left-4 bottom-2 sm:bottom-1/2`}>
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button type="button" aria-label="Nächstes Foto" onClick={(e) => { e.stopPropagation(); step(1); }} className={`${arrow} right-1 sm:right-4 bottom-2 sm:bottom-1/2`}>
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm tracking-wider text-white/70">
        {available.indexOf(index) + 1} / {available.length}
      </div>
    </div>
  );
}

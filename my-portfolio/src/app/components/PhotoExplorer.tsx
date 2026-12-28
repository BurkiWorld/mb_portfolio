import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Shuffle, X } from "lucide-react";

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

/** Verteilt die Bilder auf ein loses Raster, damit sie sich nicht überdecken. */
function arrange(ratios: number[], width: number, height: number, seed: number): Box[] {
  const rand = random(seed);
  const n = ratios.length;
  const cols = Math.max(1, Math.min(n, Math.round(Math.sqrt((n * width) / height))));
  const rows = Math.ceil(n / cols);
  const cells = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }

  return ratios.map((ratio, i) => {
    const row = Math.floor(cells[i] / cols);
    const inRow = row === rows - 1 ? n - row * cols : cols;
    const cw = width / inRow;
    const ch = height / rows;
    const area = cw * ch * (0.6 + rand() * 0.4);
    let w = Math.sqrt(area * ratio);
    let h = w / ratio;
    const fit = Math.min(1, (cw * 0.94) / w, (ch * 0.94) / h);
    w *= fit;
    h *= fit;
    const x = (cells[i] % cols) * cw + w / 2 + rand() * (cw - w);
    const y = row * ch + h / 2 + rand() * (ch - h);
    return { x, y, w, h }; // x/y = Mittelpunkt
  });
}

function Preview({ canvas }: { canvas: HTMLCanvasElement }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.replaceChildren(canvas);
  }, [canvas]);
  return <div ref={ref} className="w-full h-full" />;
}

export function PhotoExplorer({ images, title }: { images: string[]; title: string }) {
  const photos = usePhotos(images);
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9));
  const [open, setOpen] = useState<number | null>(null);

  const touch = useMemo(() => window.matchMedia("(pointer: coarse)").matches, []);
  const calm = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  // Das Feld ist grösser als der Ausschnitt, damit es etwas zu entdecken gibt.
  const spreadX = touch ? Math.max(1, images.length / 3.5) : calm ? 1 : 1.2;
  const spreadY = touch || calm ? 1 : 1.2;
  const world = { w: size.w * spreadX, h: size.h * spreadY };
  const ratioKey = photos.map((p) => p?.ratio ?? 1).join();
  const boxes = useMemo(
    () => arrange(ratioKey.split(",").map(Number).slice(0, images.length), world.w || 1, world.h || 1, seed),
    [ratioKey, world.w, world.h, seed, images.length],
  );

  const pointer = useRef({ x: 0, y: 0, active: false });
  const pan = useRef({ x: 0, y: 0 });
  const focused = useRef<number | null>(null);
  const drag = useRef({ x: 0, y: 0, down: false, moved: false });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      setSize({ w, h });
      pan.current = {
        x: -(w * (spreadX - 1)) / 2,
        y: -(h * (spreadY - 1)) / 2,
      };
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [spreadX, spreadY]);

  // Animation: jedes Bild gleitet weich zu seiner Zielposition
  const current = useRef<(Box & { s: number; f: number })[]>([]);
  useEffect(() => {
    let frame = 0;
    const offset = { ...pan.current };

    const tick = (time: number) => {
      const ease = calm ? 1 : 0.09;
      const focus = focused.current !== null ? boxes[focused.current] : null;
      const p = pointer.current;

      let targetX = pan.current.x;
      let targetY = pan.current.y;
      if (focus) {
        targetX = Math.min(0, Math.max(size.w - world.w, size.w / 2 - focus.x));
        targetY = Math.min(0, Math.max(size.h - world.h, size.h / 2 - focus.y));
      } else if (!touch && p.active) {
        const along = (v: number, max: number) => Math.min(1, Math.max(0, (v / max - 0.1) / 0.8));
        targetX = -along(p.x, size.w) * (world.w - size.w);
        targetY = -along(p.y, size.h) * (world.h - size.h);
        pan.current = { x: targetX, y: targetY };
      }
      offset.x += (targetX - offset.x) * (drag.current.down ? 1 : ease);
      offset.y += (targetY - offset.y) * ease;

      // Mittelpunkt der Lupe in Feld-Koordinaten
      let lens: { x: number; y: number } | null = null;
      if (focus) lens = focus;
      else if (!calm && touch) lens = { x: size.w / 2 - offset.x, y: size.h / 2 - offset.y };
      else if (!calm && p.active) lens = { x: p.x - offset.x, y: p.y - offset.y };
      const radius = Math.max(220, Math.min(size.w, size.h) * 0.6);

      boxes.forEach((box, i) => {
        const el = tileRefs.current[i];
        if (!el) return;
        let { x, y } = box;
        let near = 0;
        if (lens) {
          const dx = box.x - lens.x;
          const dy = box.y - lens.y;
          // Abstand zum Bildrand, nicht zur Mitte
          const d = Math.hypot(Math.max(0, Math.abs(dx) - box.w / 2), Math.max(0, Math.abs(dy) - box.h / 2));
          near = Math.max(0, 1 - d / radius) ** 2.5;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < radius * 1.6 && d > 0) {
            const push = Math.sin((Math.PI * dist) / (radius * 1.6)) * radius * 0.12;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }
        if (!calm) {
          x += Math.sin(time / 2600 + i * 1.7) * 6;
          y += Math.cos(time / 3100 + i * 2.3) * 6;
        }
        const grow = lens ? 0.9 + 0.65 * near : 1;
        const s = Math.min(grow, (size.w * 0.92) / box.w, (size.h * 0.92) / box.h);

        const c = (current.current[i] ??= { x: size.w / 2 - offset.x, y: size.h / 2 - offset.y, w: box.w, h: box.h, s: 0.2, f: 0 });
        c.x += (x - c.x) * ease;
        c.y += (y - c.y) * ease;
        c.w += (box.w - c.w) * ease;
        c.h += (box.h - c.h) * ease;
        c.s += (s - c.s) * ease;
        c.f += ((lens ? near : 0.6) - c.f) * ease;

        el.style.width = `${c.w}px`;
        el.style.height = `${c.h}px`;
        el.style.transform = `translate3d(${c.x - c.w / 2 + offset.x}px, ${c.y - c.h / 2 + offset.y}px, 0) scale(${c.s})`;
        el.style.borderRadius = `${4 + (1 - c.f) * Math.min(c.w, c.h) * 0.14}px`;
        el.style.opacity = `${0.6 + 0.4 * c.f}`;
        el.style.zIndex = `${1 + Math.round(c.f * 100)}`;
      });
      frame = requestAnimationFrame(tick);
    };

    if (size.w) frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [boxes, size, world.w, world.h, touch, calm]);

  const move = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const d = drag.current;
    if (d.down) {
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 6) d.moved = true;
      if (d.moved) {
        pan.current.x = Math.min(0, Math.max(size.w - world.w, pan.current.x + dx));
        d.x = e.clientX;
      }
    }
    if (e.pointerType === "mouse") {
      focused.current = null;
      pointer.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    }
  };

  const loaded = photos.filter(Boolean).length;

  return (
    <>
      <div
        ref={stageRef}
        className="relative isolate flex-1 min-h-[440px] overflow-clip select-none"
        style={{
          touchAction: "pan-y",
          maskImage: "linear-gradient(transparent, black 32px, black calc(100% - 32px), transparent)",
        }}
        onPointerMove={move}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, down: e.pointerType !== "mouse", moved: false };
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerCancel={() => (drag.current.down = false)}
        onPointerLeave={() => {
          pointer.current.active = false;
          drag.current.down = false;
        }}>
        {photos.map(
          (photo, i) =>
            photo && (
              <button
                key={photo.src}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                type="button"
                aria-label={`${title}, Foto ${i + 1} vergrössern`}
                className="absolute left-0 top-0 overflow-hidden cursor-pointer shadow-2xl shadow-black/60 focus-visible:outline-2 focus-visible:outline-white"
                style={{ width: 0, height: 0, opacity: 0, visibility: open === i ? "hidden" : "visible" }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) focused.current = i;
                }}
                onBlur={() => (focused.current = null)}
                onClick={() => {
                  if (!drag.current.moved) setOpen(i);
                }}>
                <Preview canvas={photo.preview} />
              </button>
            ),
        )}

        {loaded === 0 && (
          <p className="absolute inset-0 flex items-center justify-center text-sm text-white/50">
            Fotos werden geladen …
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 text-xs sm:text-sm text-white/60">
        <span>
          {touch ? "Seitlich wischen zum Stöbern, antippen zum Ansehen" : "Mit der Maus stöbern, klicken zum Ansehen"}
        </span>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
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
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={title} onClick={() => setClosing(true)}>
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

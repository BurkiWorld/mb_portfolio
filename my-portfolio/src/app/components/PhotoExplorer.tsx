import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { ChevronDown, ChevronLeft, ChevronRight, Shuffle, X } from "lucide-react";

// Foto-Feld zum Entdecken: Bilder liegen im eigenen Format verstreut, die Maus
// verschiebt den Ausschnitt und wirkt wie eine Lupe, ein Klick öffnet das Einzelbild.

/** Längste Kante der Vorschau. Kleine Vorschauen halten die Animation flüssig. */
const PREVIEW_SIZE = 1200;
const GAP = 10;
const EDGE = 28;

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

/**
 * Fügt die Bilder lückenlos zu einem Block zusammen: Gruppen werden zufällig
 * nebeneinander oder übereinander gesetzt, jedes Bild behält sein Format.
 * Aus vielen Versuchen gewinnt der, der am besten zum Ausschnitt passt.
 */
type Node = { ratio: number; leaf?: number; row?: boolean; kids?: [Node, Node] };

function arrange(ratios: number[], target: number, seed: number) {
  const rand = random(seed);
  const n = ratios.length;

  const build = (ids: number[], goal: number): Node => {
    if (ids.length === 1) return { ratio: ratios[ids[0]], leaf: ids[0] };
    const half = ids.length / 2;
    const cut = Math.min(ids.length - 1, Math.max(1, Math.round(half + (rand() - 0.5) * half)));
    const row = goal > 1 !== rand() < 0.25; // true = nebeneinander
    const next = row ? goal / 2 : goal * 2;
    const a = build(ids.slice(0, cut), next);
    const b = build(ids.slice(cut), next);
    const ratio = row ? a.ratio + b.ratio : 1 / (1 / a.ratio + 1 / b.ratio);
    return { ratio, row, kids: [a, b] };
  };

  const place = (node: Node, x: number, y: number, w: number, out: Box[]) => {
    const h = w / node.ratio;
    if (!node.kids) {
      out[node.leaf!] = { x: x + w / 2, y: y + h / 2, w, h }; // x/y = Mittelpunkt
      return;
    }
    const [a, b] = node.kids;
    if (node.row) {
      place(a, x, y, h * a.ratio, out);
      place(b, x + h * a.ratio, y, h * b.ratio, out);
    } else {
      place(a, x, y, w, out);
      place(b, x, y + w / a.ratio, w, out);
    }
  };

  let best: { boxes: Box[]; ratio: number; score: number } | null = null;
  for (let attempt = 0; attempt < 400; attempt++) {
    const ids = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    const tree = build(ids, target);
    const boxes: Box[] = [];
    place(tree, 0, 0, 1000, boxes);
    // Passende Form zählt am meisten, dazu nicht zu ungleiche Bildgrössen
    const areas = boxes.map((b) => Math.log(b.w * b.h));
    const spread = Math.max(...areas) - Math.min(...areas);
    const score = Math.abs(Math.log(tree.ratio / target)) + 0.12 * spread;
    if (!best || score < best.score) best = { boxes, ratio: tree.ratio, score };
  }
  return best!;
}

/** Durchschnittliche Bildgrösse in Ruhe, abhängig vom Ausschnitt. */
const tileSize = (width: number, height: number) =>
  Math.min(230, Math.max(105, Math.min(width, height) * 0.38));

/**
 * Setzt den Block in die Mitte des Feldes. Die Bilder behalten ihre kleine
 * Grösse; erst wenn viele Fotos nicht mehr passen, wächst das Feld.
 */
function layout(ratios: number[], width: number, height: number, slack: number, seed: number) {
  const block = arrange(ratios, width / height, seed);
  const area = ratios.length * tileSize(width, height) ** 2;
  let scale = Math.sqrt(area * block.ratio) / 1000;
  // Passt alles auf eine Seite, darf der Block nicht über den Rand stehen
  if (area < width * height) {
    scale = Math.min(scale, (width - 2 * EDGE) / 1000, ((height - 2 * EDGE) * block.ratio) / 1000);
  }
  const blockW = 1000 * scale;
  const blockH = blockW / block.ratio;
  const world = {
    w: Math.max(width * (1 + slack), blockW + 2 * EDGE),
    h: Math.max(height * (1 + slack), blockH + 2 * EDGE),
  };
  const left = (world.w - blockW) / 2;
  const top = (world.h - blockH) / 2;
  const boxes = block.boxes.map((b, i) => {
    const w = Math.min(b.w * scale - GAP, (b.h * scale - GAP) * ratios[i]);
    return { x: left + b.x * scale, y: top + b.y * scale, w, h: w / ratios[i] };
  });
  return { boxes, world };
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

  const touch = useMemo(() => window.matchMedia("(pointer: coarse)").matches, []);
  const calm = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  // Etwas Spielraum, damit sich das Feld bewegen lässt (am Handy mehr).
  const slack = calm ? 0 : touch ? 0.2 : 0.08;
  const ratioKey = photos.map((p) => p?.ratio ?? 1).join();
  const { boxes, world } = useMemo(
    () => layout(ratioKey.split(",").map(Number), size.w || 1, size.h || 1, slack, seed),
    [ratioKey, size.w, size.h, slack, seed],
  );

  const pointer = useRef({ x: 0, y: 0, active: false });
  const pan = useRef({ x: 0, y: 0 });
  const focused = useRef<number | null>(null);
  const drag = useRef({ x: 0, y: 0, startX: 0, startY: 0, time: 0, down: false, moved: false });
  const fling = useRef({ x: 0, y: 0 }); // Schwung nach dem Loslassen

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() =>
      setSize({ w: stage.clientWidth, h: stage.clientHeight }),
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Ausschnitt in der Mitte beginnen
  useEffect(() => {
    pan.current = { x: (size.w - world.w) / 2, y: (size.h - world.h) / 2 };
  }, [size.w, size.h, world.w, world.h]);

  // Animation: jedes Bild gleitet weich zu seiner Zielposition
  const current = useRef<(Box & { s: number; f: number })[]>([]);
  useEffect(() => {
    let frame = 0;
    const offset = { ...pan.current };

    const tick = (time: number) => {
      const ease = calm ? 1 : 0.09;
      const focus = focused.current !== null ? boxes[focused.current] : null;
      const p = pointer.current;

      // Nach einem Wisch gleitet das Feld aus
      const v = fling.current;
      if (!drag.current.down && (v.x || v.y)) {
        pan.current.x = Math.min(0, Math.max(size.w - world.w, pan.current.x + v.x));
        pan.current.y = Math.min(0, Math.max(size.h - world.h, pan.current.y + v.y));
        v.x = Math.abs(v.x) < 0.3 ? 0 : v.x * 0.93;
        v.y = Math.abs(v.y) < 0.3 ? 0 : v.y * 0.93;
      }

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
      offset.y += (targetY - offset.y) * (drag.current.down ? 1 : ease);

      // Mittelpunkt der Lupe in Feld-Koordinaten
      let lens: { x: number; y: number } | null = null;
      if (focus) lens = focus;
      else if (!calm && touch) {
        // Die Lupe folgt dem Finger, sonst liegt sie in der Mitte
        const at = drag.current.down ? p : { x: size.w / 2, y: size.h / 2 };
        lens = { x: at.x - offset.x, y: at.y - offset.y };
      }
      else if (!calm && p.active) lens = { x: p.x - offset.x, y: p.y - offset.y };
      const radius = tileSize(size.w, size.h) * 1.6;

      boxes.forEach((box, i) => {
        const el = tileRefs.current[i];
        if (!el) return;
        let { x, y } = box;
        let near = 0;
        let over = false;
        if (lens) {
          const dx = box.x - lens.x;
          const dy = box.y - lens.y;
          // Abstand zum Bildrand, nicht zur Mitte
          const d = Math.hypot(Math.max(0, Math.abs(dx) - box.w / 2), Math.max(0, Math.abs(dy) - box.h / 2));
          near = Math.max(0, 1 - d / radius) ** 2.5;
          over = d === 0;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < radius * 1.6 && d > 0) {
            const push = Math.sin((Math.PI * dist) / (radius * 1.6)) * radius * 0.12;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }
        if (!calm) {
          x += Math.sin(time / 2600 + i * 1.7) * 2;
          y += Math.cos(time / 3100 + i * 2.3) * 2;
        }
        // Nur das Bild unter der Maus wird deutlich grösser, Nachbarn kaum
        const grow = over ? 1.6 : 1 + 0.08 * near;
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
        el.style.borderRadius = `${4 + (1 - c.f) * Math.min(c.w, c.h) * 0.07}px`;
        el.style.opacity = `${0.6 + 0.4 * c.f}`;
        el.style.zIndex = `${Math.round(c.s * 100)}`;
      });
      frame = requestAnimationFrame(tick);
    };

    if (size.w) frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [boxes, size, world.w, world.h, touch, calm]);

  const clampPan = (axis: "x" | "y", value: number) =>
    Math.min(0, Math.max(axis === "x" ? size.w - world.w : size.h - world.h, value));

  const down = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const finger = e.pointerType !== "mouse";
    drag.current = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, time: e.timeStamp, down: finger, moved: false };
    fling.current = { x: 0, y: 0 };
    if (finger) {
      focused.current = null;
      pointer.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    }
  };

  const move = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const d = drag.current;
    if (d.down) {
      if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 8) {
        d.moved = true;
        // Erst jetzt festhalten, sonst käme ein Antippen nicht beim Bild an
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      if (d.moved) {
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        const frames = Math.max(1, (e.timeStamp - d.time) / 16);
        pan.current = { x: clampPan("x", pan.current.x + dx), y: clampPan("y", pan.current.y + dy) };
        if (!calm) fling.current = { x: dx / frames, y: dy / frames };
        d.x = e.clientX;
        d.y = e.clientY;
        d.time = e.timeStamp;
      }
    }
    if (e.pointerType === "mouse" || d.down) {
      focused.current = null;
      pointer.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    }
  };

  const up = (e: React.PointerEvent) => {
    // Wer vor dem Loslassen stillhält, will keinen Schwung
    if (e.timeStamp - drag.current.time > 80) fling.current = { x: 0, y: 0 };
    drag.current.down = false;
  };

  const loaded = photos.filter(Boolean).length;

  return (
    <>
      <div
        ref={stageRef}
        className="relative isolate flex-1 min-h-[150px] overflow-clip select-none"
        style={{
          // Finger bewegen das Feld statt die Seite; Zoomen bleibt möglich
          touchAction: "pinch-zoom",
          maskImage: "linear-gradient(transparent, black 24px, black calc(100% - 24px), transparent)",
        }}
        onPointerMove={move}
        onPointerDown={down}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") pointer.current.active = false;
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

      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-4 sm:px-8 py-2 sm:py-4 text-xs sm:text-sm text-white/60">
        <span className="w-full sm:w-auto sm:mr-auto">
          {touch ? "Mit dem Finger stöbern, antippen zum Ansehen" : "Mit der Maus stöbern, klicken zum Ansehen"}
        </span>
        {onMore && (
          <button
            type="button"
            onClick={onMore}
            className="flex items-center gap-1 text-white/80 hover:text-white">
            Zur Story
            <ChevronDown className="w-4 h-4" />
          </button>
        )}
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

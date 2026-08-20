import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowRight, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Reveal } from "./Reveal";

/* ---------------------------------- Card --------------------------------- */

function Card({
  index,
  title,
  caption,
  children,
}: {
  index: string;
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:border-black/30">
      <div className="flex items-center justify-between border-b border-black/5 px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-black/45">
          {index} · {title}
        </span>
        <SlidersHorizontal className="h-3.5 w-3.5 text-black/25" />
      </div>
      <div className="flex flex-1 flex-col bg-neutral-50/60 p-5">{children}</div>
      <div className="border-t border-black/5 px-5 py-2.5 font-mono text-[10px] text-black/45">
        {caption}
      </div>
    </div>
  );
}

/* ------------------------------ Spring physics ---------------------------- */

function SpringDemo() {
  const trackRef = useRef<HTMLDivElement>(null);
  const target = useMotionValue(24);
  const [stiffness, setStiffness] = useState(140);
  const [damping, setDamping] = useState(13);
  const [px, setPx] = useState(24);

  // Options are re-applied on every state change — stiffness/damping update live.
  const spring = useSpring(target, { stiffness, damping, mass: 1, restDelta: 0.2 });

  useMotionValueEvent(spring, "change", (v) => setPx(Math.round(v)));

  const trackTo = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(Math.max(clientX - rect.left - 20, 8), rect.width - 48);
    target.set(x);
  };

  const nudge = (dir: 1 | -1) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    target.set(dir === 1 ? rect.width - 48 : 8);
  };

  return (
    <div className="flex h-full flex-col">
      <p className="mb-4 text-xs leading-relaxed text-black/55">
        A damped spring chasing your pointer. Tweak the constants and feel the physics
        change — underdamped oscillates, overdamped settles.
      </p>

      <div
        ref={trackRef}
        onPointerMove={(e) => trackTo(e.clientX)}
        onPointerDown={(e) => trackTo(e.clientX)}
        className="relative h-20 cursor-crosshair overflow-hidden rounded-xl border border-black/10 bg-white"
      >
        <div className="absolute inset-y-0 left-1/2 w-px bg-black/5" aria-hidden />
        <div className="absolute inset-x-0 bottom-2 flex justify-between px-3 font-mono text-[8px] uppercase tracking-widest text-black/25">
          <span>rest</span>
          <span>target</span>
        </div>
        <motion.div
          style={{ x: spring }}
          className="absolute left-0 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)]"
        >
          <div className="grid h-full w-full place-items-center">
            <div className="h-2 w-2 rounded-full bg-white/80" />
          </div>
        </motion.div>
      </div>

      <div className="mt-5 space-y-3">
        <label className="flex items-center gap-3 text-[11px] text-black/60">
          <span className="w-[72px] shrink-0 font-mono uppercase tracking-wider">stiffness</span>
          <input
            type="range"
            min={40}
            max={360}
            value={stiffness}
            onChange={(e) => setStiffness(Number(e.target.value))}
            className="flex-1 accent-black"
          />
          <span className="w-9 shrink-0 text-right font-mono text-black">{stiffness}</span>
        </label>
        <label className="flex items-center gap-3 text-[11px] text-black/60">
          <span className="w-[72px] shrink-0 font-mono uppercase tracking-wider">damping</span>
          <input
            type="range"
            min={4}
            max={40}
            value={damping}
            onChange={(e) => setDamping(Number(e.target.value))}
            className="flex-1 accent-black"
          />
          <span className="w-9 shrink-0 text-right font-mono text-black">{damping}</span>
        </label>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => nudge(1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-black/80"
          >
            Nudge <ArrowRight className="h-3 w-3" />
          </button>
          <button
            onClick={() => nudge(-1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-[11px] font-medium text-black transition hover:border-black/40"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
        <span className="font-mono text-[10px] text-black/45">x = {px}px</span>
      </div>
    </div>
  );
}

/* ---------------------------- Route transitions --------------------------- */

const ROUTES = [
  { name: "payments", title: "BillTap", widths: [86, 64, 78, 42] },
  { name: "usage", title: "AquaFlow", widths: [70, 88, 56, 74] },
  { name: "tenants", title: "Planona", widths: [82, 60, 90, 48] },
];

function RouteDemo() {
  const [i, setI] = useState(0);
  const r = ROUTES[i];

  return (
    <div className="flex h-full flex-col">
      <p className="mb-4 text-xs leading-relaxed text-black/55">
        MaterialPageRoute — the shared-axis slide every Flutter app uses to push screens.
        Tap to push the next route.
      </p>

      <div className="relative h-[248px] overflow-hidden rounded-xl border border-black/10 bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ x: "72%", opacity: 0, rotate: 2 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            exit={{ x: "-46%", opacity: 0, rotate: -1.5 }}
            transition={{ type: "spring", stiffness: 260, damping: 26, mass: 0.9 }}
            className="absolute inset-0 bg-white p-4"
          >
            <div className="mb-4 flex items-center justify-between border-b border-black/5 pb-3">
              <div className="text-sm font-semibold tracking-tight text-black">{r.title}</div>
              <div className="font-mono text-[9px] text-black/40">/{r.name}</div>
            </div>
            <div className="space-y-2.5">
              {r.widths.map((w, k) => (
                <div key={k} className="flex items-center gap-2.5">
                  <div className="h-7 w-7 shrink-0 rounded-lg bg-neutral-200" />
                  <div className="space-y-1.5">
                    <div className="h-1.5 rounded-full bg-black/80" style={{ width: `${w * 0.55}%` }} />
                    <div className="h-1.5 rounded-full bg-black/15" style={{ width: `${w * 0.35}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={() => setI((i + 1) % ROUTES.length)}
          className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-black/80"
        >
          Push next route <ArrowRight className="h-3 w-3" />
        </button>
        <span className="font-mono text-[10px] text-black/45">
          {i + 1}/{ROUTES.length} · /{r.name}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------- Bottom sheet ----------------------------- */

function SheetDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <p className="mb-4 text-xs leading-relaxed text-black/55">
        showModalBottomSheet — material's signature slide-up surface. Tap “Filters”, dismiss
        with the backdrop or Apply.
      </p>

      <div className="relative h-[248px] overflow-hidden rounded-xl border border-black/10 bg-white">
        {/* base screen */}
        <div className="p-4">
          <div className="mb-4 flex items-center justify-between border-b border-black/5 pb-3">
            <div className="text-sm font-semibold tracking-tight text-black">BillTap</div>
            <div className="font-mono text-[9px] text-black/40">/invoices</div>
          </div>
          <div className="space-y-2.5">
            {[88, 66, 78].map((w, k) => (
              <div key={k} className="flex items-center gap-2.5">
                <div className="h-7 w-7 shrink-0 rounded-lg bg-neutral-200" />
                <div className="space-y-1.5">
                  <div className="h-1.5 rounded-full bg-black/80" style={{ width: `${w * 0.55}%` }} />
                  <div className="h-1.5 rounded-full bg-black/15" style={{ width: `${w * 0.3}%` }} />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setOpen(true)}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-[11px] font-medium text-black transition hover:border-black/40"
          >
            <SlidersHorizontal className="h-3 w-3" /> Filters
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="absolute inset-0 bg-black/35"
              />
              <motion.div
                key="sheet"
                initial={{ y: "102%" }}
                animate={{ y: 0 }}
                exit={{ y: "102%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-black p-4 text-white shadow-2xl"
              >
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/30" />
                <div className="text-xs font-semibold">Filters</div>
                <div className="mt-3 space-y-2">
                  {["Amount range", "Date range", "Payment method"].map((f) => (
                    <div
                      key={f}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                    >
                      <span className="text-[11px] text-white/75">{f}</span>
                      <span className="h-3.5 w-7 rounded-full bg-white/20 p-0.5">
                        <span className="block h-2.5 w-2.5 translate-x-3 rounded-full bg-white" />
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="mt-4 w-full rounded-lg bg-white py-2 text-xs font-semibold text-black transition hover:bg-white/90"
                >
                  Apply
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span className="font-mono text-[10px] text-black/45">{open ? "visible: true" : "visible: false"}</span>
        <button
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-black/80"
        >
          {open ? "Dismiss" : "Show sheet"}
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- Section -------------------------------- */

export function MotionLab() {
  return (
    <section id="motion" className="relative border-t border-black/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black/50">
              <span className="font-mono">02 /</span> Motion lab
            </div>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-black sm:text-5xl">
              Flutter motion,
              <br />
              live in the browser.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-black/55">
            Spring physics, shared-axis routes, and material bottom sheets — the same
            animation language I ship inside every Flutter build, reproduced live below.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal delay={0}>
            <Card index="A" title="Spring physics" caption="useSpring(target, stiffness: dynamic, damping: dynamic)">
              <SpringDemo />
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card index="B" title="Route transition" caption="MaterialPageRoute · spring(260, 26) · shared axis">
              <RouteDemo />
            </Card>
          </Reveal>
          <Reveal delay={0.2}>
            <Card index="C" title="Bottom sheet" caption="showModalBottomSheet · spring(300, 30)">
              <SheetDemo />
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-black/10 bg-neutral-50/60 px-5 py-4 text-xs text-black/55 sm:px-6">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-black" />
            <span className="font-mono uppercase tracking-widest text-black/40">Principle</span>
            <span>
              Every app I ship carries this motion language — spring-driven, interruptible,
              and tuned to 60fps on mid-range devices.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

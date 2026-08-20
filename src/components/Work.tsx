import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { publicProjects } from "../data";
import { Tag } from "./Tag";

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[240px]">
      <div className="relative rounded-[36px] border border-black/10 bg-white p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]">
        <div className="rounded-[28px] bg-black p-4 pt-6">
          <div className="mb-3 flex items-center justify-between text-[9px] text-white/40">
            <span className="font-mono">9:41</span>
            <div className="flex gap-1">
              <span className="h-1 w-1 rounded-full bg-white/50" />
              <span className="h-1 w-1 rounded-full bg-white/50" />
              <span className="h-1 w-1 rounded-full bg-white" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="rounded-2xl rounded-tl-sm bg-white/10 px-3 py-2 text-[10px] leading-snug text-white/80">
              Plan a 3-day trip to Kyoto focused on temples and food.
            </div>
            <div className="ml-auto w-[88%] rounded-2xl rounded-tr-sm bg-white px-3 py-2 text-[10px] leading-snug text-black">
              Day 1 — Kiyomizu-dera at sunrise, then Nishiki Market for lunch. I&apos;ll
              book a ryokan in Gion for evenings.
            </div>
            <div className="rounded-2xl rounded-tl-sm bg-white/10 px-3 py-2 text-[10px] leading-snug text-white/80">
              Add a tea ceremony on day 2.
            </div>
            <div className="ml-auto w-[78%] rounded-2xl rounded-tr-sm bg-white px-3 py-2 text-[10px] leading-snug text-black">
              Booked. Camellia Tea House, 3pm.
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
            <span className="text-[9px] text-white/50">Ask anything…</span>
          </div>
        </div>
      </div>
      <div className="absolute -inset-3 -z-10 rounded-[40px] bg-gradient-to-br from-neutral-200 to-neutral-50 opacity-50 blur-2xl" />
    </div>
  );
}

function StorefrontMockup() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="flex items-center justify-between border-b border-black/5 bg-neutral-50 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-black/15" />
          <span className="h-2 w-2 rounded-full bg-black/15" />
          <span className="h-2 w-2 rounded-full bg-black/15" />
        </div>
        <div className="rounded-md bg-white px-3 py-1 font-mono text-[10px] text-black/50 shadow-sm">
          lumen.shop
        </div>
        <span className="h-2 w-2 rounded-full bg-black/15" />
      </div>
      <div className="grid h-full grid-cols-5 gap-3 p-4">
        <div className="col-span-2 space-y-2">
          <div className="font-mono text-[9px] uppercase tracking-widest text-black/40">
            New drop
          </div>
          <div className="text-lg font-semibold leading-tight tracking-tight text-black">
            ARA — The everyday shell.
          </div>
          <div className="text-[10px] leading-relaxed text-black/55">
            Recycled ripstop. Five pockets. One decision.
          </div>
          <div className="inline-flex items-center gap-1 rounded-full bg-black px-2.5 py-1 text-[9px] font-medium text-white">
            $148 — Add
          </div>
        </div>
        <div className="col-span-3 grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-lg bg-gradient-to-br from-neutral-100 to-neutral-200"
              style={{ aspectRatio: i % 2 ? "1" : "3/4" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DesignSystemMockup() {
  const swatches = [
    "bg-black",
    "bg-neutral-900",
    "bg-neutral-700",
    "bg-neutral-500",
    "bg-neutral-300",
    "bg-neutral-100",
    "bg-white border border-black/10",
  ];
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-black/10 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-[10px] font-mono uppercase tracking-widest text-black/40">
          Mono · 01
        </div>
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-black" />
          <span className="h-2 w-2 rounded-full border border-black/30" />
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {swatches.map((s, i) => (
          <div key={i} className={`h-10 rounded ${s}`} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-md border border-black/10 p-2">
          <div className="text-[8px] uppercase tracking-widest text-black/40">Display</div>
          <div className="mt-1 text-sm font-semibold tracking-tight text-black">Aa Bb Cc</div>
        </div>
        <div className="rounded-md border border-black/10 p-2">
          <div className="text-[8px] uppercase tracking-widest text-black/40">Mono</div>
          <div className="mt-1 font-mono text-sm text-black">0xFF · 12px</div>
        </div>
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="h-1.5 w-3/4 rounded-full bg-black" />
        <div className="h-1.5 w-2/3 rounded-full bg-neutral-300" />
        <div className="h-1.5 w-1/2 rounded-full bg-neutral-200" />
      </div>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="relative border-t border-black/10 bg-neutral-50/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black/50">
              <span className="font-mono">01 /</span> Selected work
            </div>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-black sm:text-5xl">
              Two public projects.
              <br />
              The rest is in stealth.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-black/55">
            Featured work, public demos, and design studies. Most client builds are under
            NDA — but the craft travels.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {publicProjects.map((p, idx) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 130, damping: 17, mass: 0.9, delay: idx * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-colors hover:border-black/30"
            >
              {/* Card visual */}
              <div className="relative aspect-[5/4] overflow-hidden border-b border-black/10 bg-gradient-to-br from-neutral-50 to-white">
                {p.category === "ai" && (
                  <div className="absolute inset-0 grid place-items-center bg-neutral-100 p-6">
                    <PhoneMockup />
                  </div>
                )}
                {p.category === "web" && (
                  <div className="absolute inset-0 p-5">
                    <StorefrontMockup />
                  </div>
                )}
                {p.category === "design" && (
                  <div className="absolute inset-0 p-5">
                    <DesignSystemMockup />
                  </div>
                )}

                {/* Scan line overlay on hover */}
                <div className="scan-line pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100" />
              </div>

              {/* Card content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
                    {String(idx + 1).padStart(2, "0")} · {p.category}
                  </span>
                  <button className="grid h-8 w-8 place-items-center rounded-full border border-black/10 text-black/60 transition group-hover:border-black group-hover:bg-black group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-black">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-black/60">{p.tagline}</p>
                <p className="mt-4 text-[13px] leading-relaxed text-black/55">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 3).map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                  {p.stack.length > 3 && (
                    <Tag tone="outline">+{p.stack.length - 3}</Tag>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

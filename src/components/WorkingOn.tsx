import { motion } from "framer-motion";
import { Lock, ArrowUpRight } from "lucide-react";
import { workingOn } from "../data";

export function WorkingOn() {
  return (
    <section
      id="studio"
      className="relative overflow-hidden border-t border-black/10 py-24 sm:py-32"
    >
      <div className="grid-pattern absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black/50">
              <span className="font-mono">05 /</span> Currently building
            </div>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-black sm:text-5xl">
              In active
              <br />
              development.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-black/55">
              Three private projects are mid-flight. The names are placeholders, the work
              is real — previews open up when the contracts (and the polish) do.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-black/65">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              <span className="font-mono uppercase tracking-widest">3 active · 2 accepting Q2 2026</span>
            </div>
          </div>

          {/* Right: locked project cards */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/10 bg-white">
              {workingOn.map((w, i) => (
                <motion.li
                  key={w.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 140, damping: 18, mass: 0.8, delay: i * 0.1 }}
                  className="group flex items-center gap-4 p-5 transition-colors hover:bg-neutral-50 sm:p-6"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-black/10 bg-neutral-50 font-mono text-xs text-black/40">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold tracking-tight text-black">
                        {w.codename}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-white">
                        <Lock className="h-2.5 w-2.5" />
                        Private
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-black/55">{w.blurb}</p>
                  </div>

                  <div className="hidden items-center gap-3 sm:flex">
                    <div className="flex gap-0.5">
                      {[0, 1, 2, 3].map((b) => (
                        <span
                          key={b}
                          className="h-1 w-3 rounded-full bg-black/30"
                          style={{ opacity: 0.3 + b * 0.18 }}
                        />
                      ))}
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-black/30 transition group-hover:text-black" />
                  </div>
                </motion.li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-dashed border-black/15 bg-white/50 p-4 text-xs text-black/55 sm:p-5">
              <div className="flex items-center gap-3">
                <Lock className="h-4 w-4 text-black/40" />
                <span>Full case studies unlock post-launch.</span>
              </div>
              <a href="#contact" className="font-medium text-black hover:underline">
                Request access →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

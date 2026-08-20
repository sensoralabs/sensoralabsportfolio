import { motion } from "framer-motion";
import { Globe2 } from "lucide-react";
import { clients } from "../data";

export function Clients() {
  return (
    <section
      id="clients"
      className="relative overflow-hidden border-t border-black/10 bg-neutral-50/50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black/50">
              <span className="font-mono">04 /</span> International clients
            </div>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-black sm:text-5xl">
              Five countries.
              <br />
              One craft.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-black/55">
            Long-term partnerships, NDA-friendly, time-zone-friendly. Most work comes via
            referral.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-5">
          {clients.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 140, damping: 17, mass: 0.8, delay: i * 0.06 }}
              className="group relative flex flex-col justify-between bg-white p-6 transition-colors hover:bg-neutral-50"
            >
              <div className="flex items-center justify-between">
                <div className="font-mono text-[10px] uppercase tracking-widest text-black/40">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <Globe2 className="h-4 w-4 text-black/30 transition group-hover:text-black" />
              </div>

              <div className="mt-10">
                <div className="text-base font-semibold tracking-tight text-black">
                  {c.name}
                </div>
                <div className="mt-1 text-xs text-black/55">
                  {c.country} · {c.work}
                </div>
              </div>

              <div className="mt-6 h-px w-full bg-black/5" />
              <div className="mt-3 font-mono text-[9px] uppercase tracking-widest text-black/40">
                Active partner
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 text-xs text-black/45">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-black" />
          <span>
            Plus a roster of recurring engagements across real-estate, fintech, and
            healthtech.
          </span>
        </div>
      </div>
    </section>
  );
}

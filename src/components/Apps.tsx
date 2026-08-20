import { motion } from "framer-motion";
import { Download, Star, Smartphone } from "lucide-react";
import { apps } from "../data";

function AppIcon({ name, variant }: { name: string; variant: number }) {
  // Minimal B/W monogram
  const initial = name.charAt(0);
  const patterns = [
    "from-neutral-900 to-neutral-700",
    "from-white to-neutral-200 text-black",
    "from-neutral-800 to-black",
  ];
  return (
    <div
      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${patterns[variant]} shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]`}
    >
      <span className="text-2xl font-semibold tracking-tight text-white mix-blend-difference">
        {initial}
      </span>
    </div>
  );
}

export function Apps() {
  return (
    <section id="apps" className="relative border-t border-black/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black/50">
              <span className="font-mono">03 /</span> On the Play Store
            </div>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-black sm:text-5xl">
              Three apps. Real users. Real revenue.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-black/55">
            Flutter + Firebase stack, end-to-end. From concept and design through release and
            ongoing iteration.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {apps.map((a, i) => (
            <motion.a
              key={a.id}
              href={a.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 130, damping: 17, mass: 0.9, delay: i * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-black/30 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-start gap-4">
                <AppIcon name={a.title} variant={i} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-black">
                      {a.title}
                    </h3>
                    {a.featured && (
                      <span className="rounded-full border border-black/10 bg-black/5 px-2 py-0.5 text-[9px] uppercase tracking-widest text-black/60">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-black/55">{a.tagline}</p>
                </div>
              </div>

              <p className="mt-5 text-[13px] leading-relaxed text-black/65">
                {a.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {a.stack.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-black/55"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-black/5 pt-4">
                <div className="flex items-center gap-3 text-[11px] text-black/55">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-black text-black" />
                    <span className="font-mono text-black/80">4.{6 + i}</span>
                  </span>
                  <span className="h-1 w-1 rounded-full bg-black/20" />
                  <span className="flex items-center gap-1">
                    <Smartphone className="h-3.5 w-3.5" />
                    Android
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-black transition group-hover:gap-2.5">
                  <Download className="h-3.5 w-3.5" />
                  Get on Play Store
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

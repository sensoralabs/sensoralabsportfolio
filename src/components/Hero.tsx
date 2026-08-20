import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 130, damping: 16, mass: 0.9 },
  },
};

const stats: [string, string][] = [
  ["15+", "Apps on Play Store"],
  ["5", "International clients"],
  ["20+", "Projects shipped"],
  ["3", "Currently in build"],
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background layers */}
      <div className="dot-grid absolute inset-0 opacity-60" aria-hidden />
      <div
        className="absolute -top-40 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(closest-side, #000, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-44">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Status pill */}
          <motion.div
            variants={item}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-xs text-black/70 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Open to select freelance work · 2026</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="max-w-5xl text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] text-black sm:text-[72px] md:text-[88px]"
          >
            Building mobile apps,
            <br />
            web platforms &{" "}
            <span className="relative inline-block">
              <span className="relative z-10">AI agents</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-2 z-0 h-3 bg-gradient-to-r from-neutral-200 via-neutral-300 to-neutral-200 sm:bottom-3 sm:h-4"
              />
            </span>
            .
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-base leading-relaxed text-black/65 sm:text-lg"
          >
            I&apos;m <span className="font-medium text-black">Bhairav</span> — an indie
            developer at <span className="font-medium text-black">Sensora Labs</span> with{" "}
            <span className="font-semibold text-black">15+ apps deployed on the Play Store</span>.
            Specializing in motion-first Flutter builds, Next.js web applications, and conversation-first AI experiences for international clients.
          </motion.p>

          {/* CTA row */}
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <motion.a
              href="#work"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white"
            >
              View selected work
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-medium text-black transition hover:border-black/40"
            >
              Start a project
              <span className="block h-1.5 w-1.5 rounded-full bg-black transition group-hover:scale-150" />
            </motion.a>
            <motion.a
              href="#motion"
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="group inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-black/55 transition hover:text-black"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
                ↓
              </span>
              See the motion lab
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={item}
            className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-4"
          >
            {stats.map(([k, v]) => (
              <motion.div
                key={v}
                whileHover={{ backgroundColor: "#fafafa" }}
                className="bg-white px-5 py-6 sm:py-7"
              >
                <div className="font-mono text-3xl font-medium tracking-tight text-black sm:text-4xl">
                  {k}
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-black/55">
                  {v}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom marquee strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 flex items-center gap-6 border-t border-black/10 pt-6 text-[11px] uppercase tracking-[0.18em] text-black/40"
        >
          <span className="shrink-0">Selected stack</span>
          <div className="relative flex-1 overflow-hidden">
            <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
              {[
                "Flutter",
                "Firebase",
                "Next.js",
                "TypeScript",
                "OpenAI",
                "LangGraph",
                "Tailwind",
                "Node.js",
                "PostgreSQL",
                "Stripe",
                "Flutter",
                "Firebase",
                "Next.js",
                "TypeScript",
                "OpenAI",
                "LangGraph",
                "Tailwind",
                "Node.js",
                "PostgreSQL",
                "Stripe",
              ].map((t, i) => (
                <span key={i} className="text-black/55">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { stack } from "../data";
import { Reveal } from "./Reveal";

const WA_LINK = "https://wa.me/919057850702";
const WA_NUMBER = "+91 90578 50702";
const IG_LINK = "https://www.instagram.com/dev.bhairav/";
const EMAIL_ADDRESS = "sensoralabs@gmail.com";

function Instagram({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

/** Masked number that reveals itself on hover (or first tap), then links out. */
function RevealNumber({
  value,
  masked = "••• ••• •702",
  className = "",
  revealedClassName = "font-mono tracking-tight",
}: {
  value: string;
  masked?: string;
  className?: string;
  revealedClassName?: string;
}) {
  const [shown, setShown] = useState(false);
  return (
    <span
      onMouseEnter={() => setShown(true)}
      onMouseLeave={() => setShown(false)}
      onClick={(e) => {
        if (!shown) {
          e.preventDefault();
          setShown(true);
        }
      }}
      className={`cursor-pointer select-none ${className}`}
    >
      <AnimatePresence initial={false} mode="wait">
        {shown ? (
          <motion.span
            key="value"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={revealedClassName}
          >
            {value}
          </motion.span>
        ) : (
          <motion.span
            key="masked"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="font-mono tracking-[0.25em] opacity-50"
          >
            {masked}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export function Contact() {
  const [waRevealed, setWaRevealed] = useState(false);

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-black/10 bg-black text-white"
    >
      {/* faint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left: pitch */}
          <Reveal className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available · 2026
            </div>
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl md:text-7xl">
              Let&apos;s build
              <br />
              something quiet,
              <br />
              <span className="text-white/40">and powerful.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/55">
              Have a custom project, need a high-performance Flutter/Next.js developer, or want to integrate advanced AI agents? Reach out directly via my primary email.
            </p>

            {/* Main Email Block */}
            <div className="mt-8">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 block mb-2">Primary contact email</span>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 transition hover:bg-white/10 hover:border-white/30"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-white text-black">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-white/40">Drop a line to</div>
                  <div className="text-lg font-semibold tracking-tight text-white font-mono">{EMAIL_ADDRESS}</div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/50 ml-3" />
              </a>
            </div>

            {/* Social Block */}
            <div className="mt-10">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 block mb-3">Other channels</span>
              <div className="flex flex-wrap items-center gap-3">
                {/* WhatsApp — number hidden until hover / first tap */}
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setWaRevealed(true)}
                  onMouseLeave={() => setWaRevealed(false)}
                  onFocus={() => setWaRevealed(true)}
                  onBlur={() => setWaRevealed(false)}
                  onClick={(e) => {
                    if (!waRevealed) {
                      e.preventDefault();
                      setWaRevealed(true);
                    }
                  }}
                  className="group inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-full bg-white px-5 py-3 text-sm font-medium text-black"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span className="shrink-0">Message on WhatsApp</span>
                  <span
                    className={`overflow-hidden whitespace-nowrap transition-[max-width] duration-300 ease-out motion-reduce:transition-none ${
                      waRevealed ? "max-w-[150px]" : "group-hover:max-w-[150px] max-w-0"
                    }`}
                  >
                    <span className="pl-2 font-mono text-xs">{WA_NUMBER}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>

                <motion.a
                  href={IG_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/10"
                >
                  <Instagram className="h-4 w-4" />
                  @dev.bhairav
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </motion.a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-white/40">
              <span className="inline-block h-1 w-1 rounded-full bg-white/40" />
              <span>
                WhatsApp is messages only — no calls. Number reveals on hover or tap.
              </span>
            </div>
          </Reveal>

          {/* Right: contact card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <div className="border-b border-white/10 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    Direct lines
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span className="font-mono text-[10px] text-white/50">online</span>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-white/10">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="group flex items-center gap-4 px-6 py-5 transition hover:bg-white/[0.04]"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <Mail className="h-4 w-4 text-white/70" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Email Support</div>
                    <div className="text-xs text-white/45 font-mono">{EMAIL_ADDRESS}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:text-white" />
                </a>

                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-6 py-5 transition hover:bg-white/[0.04]"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <MessageCircle className="h-4 w-4 text-white/70" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">WhatsApp</div>
                    <div className="flex items-center gap-2 text-xs text-white/45">
                      <span>messages only ·</span>
                      <RevealNumber
                        value={WA_NUMBER}
                        className="text-white/60"
                        revealedClassName="font-mono text-white/85 tracking-tight"
                      />
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:text-white" />
                </a>

                <a
                  href={IG_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-6 py-5 transition hover:bg-white/[0.04]"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <Instagram className="h-4 w-4 text-white/70" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Instagram</div>
                    <div className="text-xs text-white/45">@dev.bhairav · behind the scenes</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:text-white" />
                </a>

                <div className="flex items-center gap-4 px-6 py-5">
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <MapPin className="h-4 w-4 text-white/70" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Studio</div>
                    <div className="text-xs text-white/45">Sensora Labs · India · remote-first</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stack list */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-white/40">
                In the toolkit
              </div>
              <div className="flex flex-wrap gap-1.5">
                {stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/65"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Footer line */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-white text-black">
              <svg
                viewBox="0 0 32 32"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 3 L28 9 L16 15 L4 9 Z" />
                <path d="M4 16 L16 22 L28 16" />
                <path d="M4 23 L16 29 L28 23" />
              </svg>
            </span>
            <span>© 2026 Bhairav · Sensora Labs</span>
          </div>
          <div className="flex items-center gap-5 font-mono">
            <span>IST working hours</span>
            <span className="hidden sm:inline">built with Next.js & Flutter — by hand.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

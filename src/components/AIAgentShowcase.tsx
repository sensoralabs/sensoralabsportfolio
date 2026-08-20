import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, Plus, Paperclip, Sparkles, Mic, MoreHorizontal } from "lucide-react";

type Message = { role: "user" | "agent"; text: string };

const CONVERSATION: Message[] = [
  {
    role: "user",
    text: "Summarise the last 14 days of support tickets and flag the recurring issues.",
  },
  {
    role: "agent",
    text:
      "Across 1,284 tickets, three clusters account for 62% of volume:\n\n• Failed payment webhooks (412) — Stripe API version mismatch on legacy tenants.\n• Auth loop on iOS 17.4 (251) — session token expiry mis-configured in AuthGuard v3.\n• Slow dashboard (138) — N+1 query in /analytics after the schema migration.\n\nI've drafted a remediation plan with three PRs and assigned them to the right owners. Want me to open the issues?",
  },
  {
    role: "user",
    text: "Yes, and draft the customer-facing changelog too.",
  },
  {
    role: "agent",
    text:
      "Done. Three issues opened, owners notified, and a release note drafted in /changelog. Should I queue it for Tuesday's release window?",
  },
];

const SUGGESTIONS = [
  "Draft a release note",
  "Review this PR",
  "Plan my week",
  "Triage inbox",
];

export function AIAgentShowcase() {
  const [visible, setVisible] = useState(0);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (visible >= CONVERSATION.length) return;
    const id = setTimeout(() => setVisible((v) => v + 1), 900);
    return () => clearTimeout(id);
  }, [visible]);

  return (
    <section
      id="agent"
      className="relative overflow-hidden border-t border-black/10 bg-black py-24 text-white sm:py-32"
    >
      {/* Subtle background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent 80%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: copy */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 130, damping: 17, mass: 0.9 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/60 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Featured · Agent Studio
          </div>
          <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            A conversation-first
            <br />
            surface for AI work.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/55">
            Agent Studio is a ChatGPT-class interface I designed and built for orchestrating
            multi-agent workflows. Streaming, tool-use, persistent memory — wrapped in a
            black-and-white canvas that gets out of the way.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-white/70">
            {[
              "Streaming responses with tool-call visibility",
              "Multi-agent orchestration via LangGraph",
              "Per-thread memory and vector recall",
              "Developer console with traces & evals",
            ].map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-1.5 inline-block h-1 w-1 rounded-full bg-white/60" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-2">
            {["Next.js 15", "TypeScript", "OpenAI", "LangGraph", "Pinecone"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-wider text-white/60"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: chat interface */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 130, damping: 17, mass: 0.9, delay: 0.1 }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c] shadow-2xl">
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="grid h-7 w-7 place-items-center rounded-lg bg-white text-black">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-medium">Agent Studio</div>
                  <div className="text-[10px] text-white/40">Thread · support-triage-14d</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="grid h-7 w-7 place-items-center rounded-md text-white/50 hover:bg-white/5 hover:text-white">
                  <Plus className="h-4 w-4" />
                </button>
                <button className="grid h-7 w-7 place-items-center rounded-md text-white/50 hover:bg-white/5 hover:text-white">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Conversation */}
            <div className="relative h-[420px] overflow-y-auto px-4 py-6 sm:h-[460px]">
              <div className="mx-auto max-w-2xl space-y-5">
                {CONVERSATION.slice(0, visible).map((m, i) => (
                  <MessageBubble key={i} role={m.role} text={m.text} />
                ))}

                {visible < CONVERSATION.length && (
                  <div className="flex items-center gap-2 pl-1 text-xs text-white/40">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60" />
                    </span>
                    <span className="font-mono">agent is thinking</span>
                  </div>
                )}
              </div>
            </div>

            {/* Suggestions + composer */}
            <div className="border-t border-white/10 bg-[#0a0a0a] px-4 py-3">
              {visible >= CONVERSATION.length && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70 transition hover:border-white/30 hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5">
                <button className="grid h-7 w-7 place-items-center rounded-md text-white/50 hover:bg-white/5">
                  <Paperclip className="h-4 w-4" />
                </button>
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Message Agent Studio…"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
                <button className="grid h-7 w-7 place-items-center rounded-md text-white/50 hover:bg-white/5">
                  <Mic className="h-4 w-4" />
                </button>
                <button className="grid h-7 w-7 place-items-center rounded-md bg-white text-black transition hover:bg-white/90">
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-2 text-center text-[10px] text-white/30">
                Agent Studio can make mistakes. Verify critical actions.
              </div>
            </div>
          </div>

          {/* Helper caption */}
          <div className="mt-4 text-center font-mono text-[10px] uppercase tracking-widest text-white/30">
            live preview · mock interface
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MessageBubble({ role, text }: { role: "user" | "agent"; text: string }) {
  if (role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-white px-4 py-2.5 text-sm leading-relaxed text-black">
          {text}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/10 bg-white/5 text-white/70">
        <Sparkles className="h-3.5 w-3.5" />
      </div>
      <div className="max-w-[90%] whitespace-pre-line rounded-2xl rounded-tl-sm border border-white/10 bg-white/5 px-4 py-2.5 text-sm leading-relaxed text-white/85">
        {text}
      </div>
    </div>
  );
}

export function Tag({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "outline" | "solid" }) {
  const styles =
    tone === "solid"
      ? "bg-black text-white border-black"
      : tone === "outline"
      ? "border-black/15 text-black/70 hover:border-black/40 hover:text-black"
      : "border-black/10 bg-white/60 text-black/70 hover:border-black/30";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase transition ${styles}`}
    >
      {children}
    </span>
  );
}

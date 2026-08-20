export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 3 L28 9 L16 15 L4 9 Z" />
      <path d="M4 16 L16 22 L28 16" />
      <path d="M4 23 L16 29 L28 23" />
    </svg>
  );
}

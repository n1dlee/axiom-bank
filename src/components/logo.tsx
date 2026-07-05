export function AxiomLogo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="axiom-mark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818CF8" />
            <stop offset="1" stopColor="#4338CA" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#axiom-mark)" />
        <path
          d="M16 8.5L22.5 22.5H19.6L16 14.8L12.4 22.5H9.5L16 8.5Z"
          fill="white"
        />
        <rect x="14.7" y="18.2" width="2.6" height="2.6" rx="0.6" fill="#22C55E" />
      </svg>
      <span className={`font-semibold tracking-tight text-lg ${dark ? "text-white" : "text-axiom-ink"}`}>
        Axiom Bank
      </span>
    </div>
  );
}

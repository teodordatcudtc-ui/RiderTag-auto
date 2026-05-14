type LogoSize = "default" | "small" | "compact";

function IconMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 2L3 7l9 5 9-5-9-5z" />
      <path d="M3 12l9 5 9-5" />
    </svg>
  );
}

export function Logo({
  size = "default",
  variant = "dark",
}: {
  size?: LogoSize;
  variant?: "dark" | "light" | "inverse";
}) {
  const iconBox =
    size === "small" || size === "compact"
      ? "h-7 w-7 rounded-[3px]"
      : "h-11 w-11 rounded-[4px]";
  const iconSvg =
    size === "small" || size === "compact" ? "h-[15px] w-[15px]" : "h-6 w-6";
  const wordmark =
    size === "small" || size === "compact"
      ? "text-[22px] tracking-[0.04em]"
      : "text-4xl tracking-[0.04em]";

  const wordLight =
    variant === "light"
      ? "text-[#0A0A0A]"
      : variant === "inverse"
        ? "text-[#F0EDE6]"
        : "text-[#F0EDE6]";
  const tagColor =
    variant === "inverse" ? "text-[#F0EDE6]" : "text-[#E8402A]";
  const iconBg =
    variant === "inverse" ? "bg-[#0A0A0A] text-[#F0EDE6]" : "bg-[#E8402A] text-[#F0EDE6]";

  return (
    <div className="inline-flex items-center gap-0">
      <div
        className={`mr-3 flex shrink-0 items-center justify-center ${iconBg} ${iconBox}`}
      >
        <IconMark className={iconSvg} />
      </div>
      <div
        className={`font-[family-name:var(--font-barlow-condensed)] font-bold uppercase leading-none ${wordmark} ${wordLight}`}
      >
        RIDER<span className={tagColor}>TAG</span>
      </div>
    </div>
  );
}

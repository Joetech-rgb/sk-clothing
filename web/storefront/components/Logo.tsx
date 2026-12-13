/**
 * A stand-in logo until the client sends the real one (SVG or PNG on a transparent background).
 * To swap it, replace this file's contents with the real logo; everything else keeps working.
 */
export function Logo({ size = "md", stacked = false }: { size?: "md" | "lg"; stacked?: boolean }) {
  const large = size === "lg";
  return (
    <span className={`inline-flex items-center gap-2 ${stacked ? "flex-col text-center" : ""}`}>
      <svg
        viewBox="0 0 40 40"
        width={large ? 72 : 32}
        height={large ? 72 : 32}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="40" height="40" rx="10" className="fill-navy" />
        <text
          x="20"
          y="25"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="17"
          fontWeight="700"
          className="fill-white"
        >
          SK
        </text>
        <rect x="9" y="29" width="22" height="2.5" rx="1.25" className="fill-sky" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className={`font-display font-semibold tracking-tight text-ink ${large ? "text-3xl" : "text-xl"}`}>
          S.K Clothing
        </span>
        {large && (
          <span className="text-xs uppercase tracking-[0.25em] text-ink-muted">& Accessories</span>
        )}
      </span>
    </span>
  );
}

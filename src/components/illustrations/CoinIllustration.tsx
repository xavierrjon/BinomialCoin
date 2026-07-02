export function CoinIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Ilustração de uma moeda">
      <circle cx="50" cy="50" r="42" className="fill-bluemedium/10 dark:fill-bluemedium/20" />
      <circle
        cx="50"
        cy="50"
        r="34"
        className="fill-white stroke-bluemedium dark:fill-navy-light"
        strokeWidth="2.5"
      />
      <text
        x="50"
        y="60"
        textAnchor="middle"
        className="fill-navy dark:fill-white"
        style={{ font: '600 28px "Space Grotesk", sans-serif' }}
      >
        C
      </text>
    </svg>
  );
}

interface GoldCoinLogoProps {
  className?: string;
}

/**
 * Logo do Binomial Lab: uma moeda dourada com "C" (de "Coin"/sucesso),
 * remetendo diretamente ao experimento de Bernoulli que dá origem à
 * distribuição binomial.
 */
export function GoldCoinLogo({ className }: GoldCoinLogoProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Logo Binomial Lab">
      <defs>
        <linearGradient id="coin-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0D998" />
          <stop offset="55%" stopColor="#D4A72C" />
          <stop offset="100%" stopColor="#9C7A1B" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill="url(#coin-gradient)" />
      <circle cx="20" cy="20" r="18" fill="none" stroke="#9C7A1B" strokeWidth="1" opacity="0.4" />
      <circle
        cx="20"
        cy="20"
        r="14"
        fill="none"
        stroke="#FFFDF5"
        strokeWidth="1.25"
        opacity="0.6"
        strokeDasharray="1.5 2.5"
      />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fill="#4A3A0F"
        style={{ font: '700 18px "Space Grotesk", sans-serif' }}
      >
        C
      </text>
    </svg>
  );
}

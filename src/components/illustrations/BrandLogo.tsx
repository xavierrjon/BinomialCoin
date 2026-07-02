interface BrandLogoProps {
  className?: string;
}

/**
 * Logo do sistema: um livro aberto (estudo) com um pequeno histograma em
 * formato de sino (a distribuição binomial) "nascendo" da lombada —
 * remete a livros/aprendizado em vez de moeda/criptomoeda.
 */
export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg viewBox="0 0 44 44" className={className} role="img" aria-label="Logo do sistema">
      {/* Página esquerda */}
      <polygon points="22,36 8,31 8,11 22,16" className="fill-navy dark:fill-white" />
      {/* Página direita */}
      <polygon points="22,36 36,31 36,11 22,16" className="fill-bluedark dark:fill-graylight" />

      {/* Linhas de texto (página esquerda) */}
      <line x1="11" y1="16" x2="18" y2="18.2" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
      <line x1="11" y1="20" x2="18" y2="22.2" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
      <line x1="11" y1="24" x2="18" y2="26.2" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />

      {/* Linhas de texto (página direita) */}
      <line x1="33" y1="16" x2="26" y2="18.2" stroke="#0B1E3D" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
      <line x1="33" y1="20" x2="26" y2="22.2" stroke="#0B1E3D" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
      <line x1="33" y1="24" x2="26" y2="26.2" stroke="#0B1E3D" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />

      {/* Lombada */}
      <line x1="22" y1="16" x2="22" y2="36" className="stroke-navy/40 dark:stroke-white/40" strokeWidth="1" />

      {/* Histograma binomial "nascendo" do livro */}
      <rect x="12.5" y="13" width="3" height="3" rx="1" className="fill-bluemedium" />
      <rect x="16.5" y="9" width="3" height="7" rx="1" className="fill-bluemedium" />
      <rect x="20.5" y="6" width="3" height="10" rx="1" className="fill-bluemedium" />
      <rect x="24.5" y="9" width="3" height="7" rx="1" className="fill-bluemedium" />
      <rect x="28.5" y="13" width="3" height="3" rx="1" className="fill-bluemedium" />
    </svg>
  );
}

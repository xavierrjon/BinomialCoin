import { motion } from 'framer-motion';

/**
 * Elemento de assinatura visual do Binomial Lab: um Galton Board (quincunx) —
 * o aparato físico que gera visualmente uma distribuição binomial a partir de
 * decisões aleatórias (esquerda/direita) em cada pino, historicamente ligado
 * à origem do conceito. Usado no Hero da Home.
 */
export function GaltonBoardIllustration({ className }: { className?: string }) {
  const rows = 5;
  const pegSpacing = 34;
  const width = 380;
  const height = 260;
  const startX = width / 2;
  const startY = 24;

  const pegs: { x: number; y: number }[] = [];
  for (let row = 0; row < rows; row++) {
    const count = row + 1;
    const rowWidth = count * pegSpacing;
    const rowStartX = startX - rowWidth / 2 + pegSpacing / 2;
    for (let i = 0; i < count; i++) {
      pegs.push({ x: rowStartX + i * pegSpacing, y: startY + row * 34 });
    }
  }

  // Alturas finais representando o formato binomial (n=6, aproximação visual)
  const bins = [8, 24, 44, 52, 44, 24, 8];
  const binWidth = 26;
  const binsStartX = startX - (bins.length * binWidth) / 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label="Ilustração de um Galton Board mostrando bolinhas formando o formato de uma distribuição binomial"
    >
      {/* pinos */}
      {pegs.map((peg, i) => (
        <circle key={i} cx={peg.x} cy={peg.y} r={3.5} className="fill-navy/25 dark:fill-white/25" />
      ))}

      {/* bolinhas caindo (animadas) */}
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          r={4.5}
          className="fill-bluemedium"
          initial={{ cx: startX, cy: startY - 10, opacity: 0 }}
          animate={{
            cx: [startX, startX + (i - 1) * 30, startX + (i - 1) * 40],
            cy: [startY - 10, startY + 90, startY + 170],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            delay: i * 0.7,
            ease: 'easeIn',
          }}
        />
      ))}

      {/* barras finais formando a curva binomial */}
      {bins.map((h, i) => (
        <rect
          key={i}
          x={binsStartX + i * binWidth + 3}
          y={height - 20 - h}
          width={binWidth - 6}
          height={h}
          rx={3}
          className="fill-navy/80 dark:fill-white/70"
        />
      ))}

      {/* linha de base */}
      <line
        x1={20}
        y1={height - 20}
        x2={width - 20}
        y2={height - 20}
        className="stroke-navy/15 dark:stroke-white/15"
        strokeWidth={1}
      />
    </svg>
  );
}

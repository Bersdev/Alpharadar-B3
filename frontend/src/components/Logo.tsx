// Marca do ÁguiaInvest: uma águia de asas abertas com moedas de dólar levitando em órbita ao redor dela (SVG autoral).
// As cores vêm dos tokens do tema (--brand = verde-esmeralda, --gold = ouro das moedas).

/** Asa esquerda; a direita é o espelho dela. Pontas em "dedos", como as penas primárias. */
const ASA = "M30 27 C22 23 13 19 4 11 L7 21 L3 22 L10 28 L7 32 L15 34 L14 39 L22 38 L28 43 Z";

const MOEDAS = [0, 120, 240];

export function Logo({ size = 30, animada = true }: { size?: number; animada?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" overflow="visible">
      {/* Anel da órbita */}
      <circle cx="32" cy="32" r="27" fill="none" stroke="var(--gold)" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 3" />

      {/* Águia (reduzida a ~78% para sobrar espaço às moedas) */}
      <g transform="translate(7 8) scale(0.78)">
        <path d={ASA} fill="var(--brand)" />
        <path d={ASA} fill="var(--brand)" transform="translate(64 0) scale(-1 1)" />
        {/* cauda aberta, corpo, cabeça branca (águia-careca) e bico curvo dourado */}
        <path d="M26.5 41 L27.5 56 L30 53 L32 58 L34 53 L36.5 56 L37.5 41 Z" fill="var(--brand)" opacity="0.8" />
        <path d="M27 25 C27 24 29 23 32 23 C35 23 37 24 37 25 L36 42 C34 45 30 45 28 42 Z" fill="var(--brand)" />
        <path d="M26.5 19 C26.5 14.5 29 12 32 12 C35 12 37.5 14.5 37.5 19 C37.5 22 35 24 32 24 C29 24 26.5 22 26.5 19 Z" fill="#f1f5f9" />
        <path d="M29.2 19.5 L34.8 19.5 C35 22.5 34 25.5 32 27.5 C30 25.5 29 22.5 29.2 19.5 Z" fill="var(--gold)" />
        <path d="M28.3 16.6 L31 18 L28.3 18.4 Z" fill="#05070d" />
        <path d="M35.7 16.6 L33 18 L35.7 18.4 Z" fill="#05070d" />
      </g>

      {/* Moedas em órbita */}
      <g className={animada ? "logo-orbita" : undefined}>
        {MOEDAS.map((ang) => {
          const rad = ((ang - 90) * Math.PI) / 180;
          const cx = 32 + 27 * Math.cos(rad);
          const cy = 32 + 27 * Math.sin(rad);
          return (
            <g key={`m${ang}`}>
              <circle cx={cx} cy={cy} r="6" fill="var(--gold)" stroke="var(--bg)" strokeWidth="1.5" />
              <text
                x={cx}
                y={cy + 3.1}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="800"
                fill="var(--bg)"
                fontFamily="system-ui, sans-serif"
                className={animada ? "logo-moeda" : undefined}
              >
                $
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

import { C } from "./base";

export const Pessoa = ({ x = 0, y = 0, e = 1, cor = C.equipe, humor = "ok", op = 1, capacete = true }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`} opacity={op}>
    <path d="M -42 62 Q -42 4 0 4 Q 42 4 42 62 Z" fill={cor} />
    <circle cy={-22} r={27} fill="#ffd6a5" />
    {capacete ? <path d="M -33 -28 Q -30 -60 0 -60 Q 30 -60 33 -28 Z" fill={C.estoque} /> : <path d="M -28 -26 Q -28 -54 0 -54 Q 28 -54 28 -26 Q 10 -42 -28 -26 Z" fill="#5a3825" />}
    <circle cx={-9} cy={-18} r={3.4} fill={C.escuro} /><circle cx={9} cy={-18} r={3.4} fill={C.escuro} />
    <path d={humor === "triste" ? "M -9 -3 Q 0 -11 9 -3" : "M -9 -9 Q 0 0 9 -9"} stroke={C.escuro} strokeWidth={3.4} fill="none" strokeLinecap="round" />
  </g>
);

export const Sorvete = ({ x = 0, y = 0, e = 1, cor = "#ff8fab", giro = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${e}) rotate(${giro})`}>
    <rect x={-8} y={48} width={16} height={46} rx={8} fill="#e0b07a" />
    <path d="M -36 56 V -26 Q -36 -64 0 -64 Q 36 -64 36 -26 V 56 Q 36 62 30 62 H -30 Q -36 62 -36 56 Z" fill={cor} />
    <rect x={-20} y={-34} width={9} height={74} rx={4.5} fill="#fff" opacity={0.35} />
  </g>
);

export const Fabrica = ({ x = 0, y = 0, e = 1, f = 0, cor = C.capacidade }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    {[0, 1, 2].map((i) => {
      const p = ((f + i * 20) % 60) / 60;
      return <circle key={i} cx={118 + p * 40} cy={-185 - p * 110} r={14 + p * 26} fill="#fff" opacity={0.35 * (1 - p)} />;
    })}
    <rect x={95} y={-170} width={46} height={150} fill="#e9ecff" /><rect x={95} y={-150} width={46} height={18} fill={C.demanda} />
    <path d="M -180 100 V -30 L -90 -90 V -30 L 0 -90 V -30 L 90 -90 V -30 H 180 V 100 Z" fill={cor} />
    {[-140, -60, 20].map((a) => <rect key={a} x={a} y={0} width={46} height={36} rx={6} fill={C.escuro} opacity={0.55} />)}
    <rect x={100} y={20} width={54} height={80} rx={6} fill={C.escuro} opacity={0.7} />
  </g>
);

export const Caixa = ({ x = 0, y = 0, e = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <rect x={-30} y={-24} width={60} height={48} rx={5} fill={C.estoque} /><rect x={-8} y={-24} width={16} height={20} fill="#d99e2b" />
  </g>
);

export const Relogio = ({ x = 0, y = 0, e = 1, f = 0, vel = 6, cor = C.extra }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <circle r={60} fill="#fff" stroke={cor} strokeWidth={12} />
    <line y2={-40} stroke={C.escuro} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * vel})`} />
    <line y2={-26} stroke={C.escuro} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(f * vel) / 12 + 90})`} />
  </g>
);

export const Moeda = ({ x = 0, y = 0, e = 1, t = "R$" }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <circle r={44} fill={C.estoque} stroke="#d99e2b" strokeWidth={8} />
    <text y={13} textAnchor="middle" fontSize={36} fontWeight={900} fill="#8a5a00">{t}</text>
  </g>
);

export const Geladeira = ({ x = 0, y = 0, e = 1, cor = "#fff" }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <rect x={-60} y={-120} width={120} height={240} rx={16} fill={cor} />
    <rect x={-60} y={-44} width={120} height={6} fill={C.escuro} opacity={0.35} />
    <rect x={32} y={-92} width={10} height={36} rx={5} fill={C.escuro} opacity={0.5} /><rect x={32} y={-24} width={10} height={60} rx={5} fill={C.escuro} opacity={0.5} />
  </g>
);

export const Icone = ({ n, f = 0 }) =>
  n === "estoque" ? <g><Caixa x={-32} y={24} /><Caixa x={32} y={24} /><Caixa y={-26} /></g>
  : n === "equipe" ? <g><Pessoa x={-30} y={2} e={0.8} /><Pessoa x={30} y={2} e={0.8} /></g>
  : n === "extra" ? <Relogio e={0.85} f={f} /> : n === "sub" ? <Fabrica e={0.36} y={12} f={f} cor={C.bom} />
  : n === "promo" ? <g><rect x={-50} y={-50} width={100} height={100} rx={22} fill={C.demanda} transform="rotate(12)" /><text y={22} textAnchor="middle" fontSize={64} fontWeight={900} fill="#fff">%</text></g>
  : n === "campanha" ? <g fill={C.demanda}><path d="M -46 -16 H -10 L 40 -46 V 46 L -10 16 H -46 Z" /><rect x={-34} y={14} width={20} height={40} rx={6} /></g>
  : <Moeda />;

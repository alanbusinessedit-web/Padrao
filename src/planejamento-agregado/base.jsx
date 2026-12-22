import { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { fontFamily } from "../fonte";

// Cada cor tem um papel fixo no vídeo inteiro.
export const C = {
  fundo: "#161a3a", painel: "#232956", linha: "#3a4282", texto: "#ffffff", suave: "#b9c0ea",
  demanda: "#ff6b6b", capacidade: "#4cc9f0", estoque: "#ffd166", extra: "#ff9f43", equipe: "#b388ff",
  bom: "#2ee6a6", ruim: "#ff4d6d", setup: "#ff9f43", escuro: "#0e1129",
};
export const PECAS = { A: "#4cc9f0", B: "#ffd166", C: "#2ee6a6", D: "#ff6b6b" };

export const TempoCtx = createContext(null);

// T(i, fracao): frame (relativo à cena) em que a fala i está em determinada fração.
export const useTempo = () => {
  const falas = useContext(TempoCtx);
  const f = useCurrentFrame();
  const T = (i, k = 0) => falas[i][0] + (falas[i][1] - falas[i][0]) * k;
  const mola = (at, damping = 13) => spring({ frame: f - at, fps: 30, config: { damping, stiffness: 140 } });
  const rampa = (a, b, de = 0, ate = 1) =>
    interpolate(f, [a, Math.max(b, a + 1)], [de, ate], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return { f, T, mola, rampa };
};

export const Palco = ({ children, fundo = C.fundo }) => (
  <AbsoluteFill style={{ background: fundo }}>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" fontFamily={fontFamily} fontWeight={800}>{children}</svg>
  </AbsoluteFill>
);

// Grupo que "salta" para a tela em `at` e sai em `ate`.
export const Pop = ({ at = 0, ate, x = 0, y = 0, de = 0.4, dy = 0, dx = 0, giro = 0, children }) => {
  const { f, mola } = useTempo();
  if (f < at || (ate && f > ate + 9)) return null;
  const s = mola(at);
  const saida = ate ? interpolate(f, [ate, ate + 9], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  return (
    <g opacity={Math.min(1, s * 1.4) * saida}
      transform={`translate(${x + dx * (1 - s)} ${y + dy * (1 - s)}) rotate(${giro * (1 - s)}) scale(${(de + (1 - de) * s) * (0.9 + 0.1 * saida)})`}>
      {children}
    </g>
  );
};

export const Tx = ({ x = 0, y = 0, t = 40, cor = C.texto, peso = 800, a = "middle", children, ...p }) => (
  <text x={x} y={y} fontSize={t} fill={cor} fontWeight={peso} textAnchor={a} {...p}>{children}</text>
);

export const milhar = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const Cartao = ({ x = 0, y = 0, w, h, cor = C.painel, borda, r = 28, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={cor} stroke={borda} strokeWidth={borda ? 6 : 0} />
    {children}
  </g>
);

export const Som = ({ s, at = 0, v = 0.35 }) => (
  <Sequence from={Math.max(0, Math.round(at))} layout="none">
    <Audio src={staticFile(`planejamento-agregado/${s}.wav`)} volume={v} />
  </Sequence>
);

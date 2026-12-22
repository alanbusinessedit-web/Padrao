import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Transicao } from "../components/Transicao";
import { TRANSICAO } from "../config";
import { fontFamily } from "../fonte";
import { C, Som, TempoCtx } from "./base";
import * as A1 from "./cenas/Ato1";
import * as A2 from "./cenas/Ato2e3";
import * as A3 from "./cenas/Ato4e5";
import roteiro from "./roteiro.json";
import tempos from "./tempos.json";

const FPS = roteiro.fps;
const COMP = { gancho: A1.Gancho, conceito: A1.Conceito, mapa: A1.Mapa, botoes: A1.Botoes, caso: A2.Caso, custos: A2.Custos, estrategia1: A2.Estrategia1, estrategia2: A2.Estrategia2, estrategia3: A2.Estrategia3, placar: A2.Placar, setup: A3.Setup, dilema: A3.Dilema, formula: A3.Formula, exemplo: A3.Exemplo, reducao: A3.Reducao, resumo: A3.Resumo, desafio: A3.Desafio };

export const DURACAO_PA = Math.round(tempos.total * FPS);
const CENAS = roteiro.atos.flatMap((ato, a) => ato.cenas.map((c) => ({ ...c, ato: a, from: Math.round(tempos.cenas[c.id].inicio * FPS) })));
CENAS.forEach((c, i) => { c.fim = CENAS[i + 1]?.from ?? DURACAO_PA; c.tempos = tempos.cenas[c.id].falas.map(([a, b]) => [a * FPS - c.from, b * FPS - c.from]); });
const ATOS = roteiro.atos.map((a, i) => { const cs = CENAS.filter((c) => c.ato === i); return { nome: a.nome, de: cs[0].from, ate: cs[cs.length - 1].fim }; });

// Quebra cada fala em blocos curtos, de preferência na pontuação.
const blocos = (texto) => {
  const out = []; let b = [];
  for (const p of texto.split(" ")) { b.push(p); if ((b.length >= 5 && /[,.:?!]$/.test(p)) || b.join(" ").length > 42) { out.push(b); b = []; } }
  if (b.length) { if (b.length < 3 && out.length) out[out.length - 1].push(...b); else out.push(b); }
  return out;
};
const LEGENDAS = CENAS.flatMap((c) => c.falas.flatMap(([fala, leg], i) => {
  const texto = leg ?? fala.replace(/\[.*?\]\s*/g, "");
  const [a, b] = c.tempos[i], bl = blocos(texto); let n = 0;
  return bl.map((w) => { const t = w.join(" "); const de = a + ((b - a) * n) / texto.length; n += t.length + 1; return { t, de: c.from + de, ate: c.from + a + ((b - a) * n) / texto.length + 5 }; });
}));

const Legenda = () => {
  const f = useCurrentFrame();
  const l = LEGENDAS.filter((x) => f >= x.de - 1 && f < x.ate).pop();
  if (!l) return null;
  return <div style={{ position: "absolute", bottom: 46, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 42, color: "#fff" }}><span style={{ background: "rgba(8,10,28,.82)", padding: "12px 30px", borderRadius: 18 }}>{l.t}</span></div>;
};

const Capitulos = () => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", top: 26, left: 60, right: 60, display: "flex", gap: 14, fontFamily }}>
    {ATOS.map((a) => { const p = interpolate(f, [a.de, a.ate], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); const on = p > 0 && p < 100;
      return <div key={a.nome} style={{ flex: a.ate - a.de }}><div style={{ height: 10, borderRadius: 5, background: "rgba(255,255,255,.2)", overflow: "hidden" }}><div style={{ width: `${p}%`, height: "100%", background: "#fff" }} /></div><div style={{ marginTop: 8, fontWeight: 800, fontSize: 26, color: "#fff", opacity: on ? 1 : 0.45, whiteSpace: "nowrap" }}>{a.nome}</div></div>; })}
  </div>;
};

export const PlanejamentoAgregado = ({ legendas = true, musica = 0.1 }) => (
  <AbsoluteFill style={{ background: C.fundo }}>
    {CENAS.map((c, i) => { const Cena = COMP[c.id]; return (
      <Sequence key={c.id} name={c.id} from={c.from} durationInFrames={c.fim - c.from + (i < CENAS.length - 1 ? TRANSICAO : 0)}>
        <TempoCtx.Provider value={c.tempos}><Transicao ativa={i > 0}><Cena /></Transicao>{i > 0 && <Som s="whoosh" v={0.3} />}</TempoCtx.Provider>
      </Sequence>); })}
    <Capitulos />
    {legendas && <Legenda />}
    <Audio loop src={staticFile("planejamento-agregado/musica.wav")} volume={(f) => musica * interpolate(f, [0, 20, DURACAO_PA - 60, DURACAO_PA], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
    {tempos.audios.map((a) => <Sequence key={a.arquivo} from={Math.round(a.inicio * FPS)} layout="none"><Audio src={staticFile(`planejamento-agregado/${a.arquivo}`)} /></Sequence>)}
  </AbsoluteFill>
);

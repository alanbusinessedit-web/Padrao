import { C, Cartao, Palco, Pop, Som, Tx, milhar, useTempo } from "../base";
import { Caixa, Icone, Moeda, Pessoa } from "../pecas";

const DEM = [24, 26, 30, 36, 42, 34];
const MESES = ["Jan-Fev", "Mar-Abr", "Mai-Jun", "Jul-Ago", "Set-Out", "Nov-Dez"];
const X = (i) => 200 + i * 200;

const Titulo = ({ n, t, cor }) => (
  <Pop at={2} x={110} y={175} dx={-200}><rect x={0} y={-58} width={84} height={84} rx={22} fill={cor} /><Tx x={42} y={6} t={58} peso={900} cor={C.escuro}>{n}</Tx><Tx x={112} y={2} t={58} peso={900} a="start">{t}</Tx></Pop>
);
// Painel lateral com a conta e o custo final.
const Conta = ({ linhas, custo, at }) => {
  const { rampa } = useTempo();
  return (
    <g>
      {linhas.map(([a, b, cor, t0], j) => (
        <Pop key={j} at={t0} x={1600} y={330 + j * 150} dx={200}><Cartao w={500} h={130}><Tx y={-10} t={34} peso={600} cor={C.suave}>{a}</Tx><Tx y={42} t={46} peso={900} cor={cor}>{b}</Tx></Cartao></Pop>
      ))}
      <Pop at={at} x={1600} y={740} de={1.7}><Cartao w={520} h={220} cor={C.ruim}><Tx y={-42} t={40}>custo extra</Tx><Tx y={48} t={82} peso={900}>R$ {milhar(rampa(at, at + 24, 0, custo))}</Tx></Cartao></Pop>
    </g>
  );
};
const Rotulos = ({ y }) => MESES.map((m, i) => <Tx key={m} x={X(i)} y={y} t={34} peso={600} cor={C.suave}>{m}</Tx>);

export const Caso = () => {
  const { f, T, rampa, mola } = useTempo();
  const B = T(3) - 6, base = 800, k = 12.5;
  return (
    <>
      <Palco>
        {[...Array(16)].map((_, j) => <Pop key={j} at={4 + j * 2} ate={B} x={360 + (j % 8) * 172} y={330 + Math.floor(j / 8) * 210} dy={80}><Pessoa e={1.4} /></Pop>)}
        <Pop at={T(0, 0.6)} ate={B} x={420} y={770}><Tx t={110} peso={900} cor={C.equipe}>16</Tx><Tx y={56} t={38} peso={600}>funcionários</Tx></Pop>
        <Pop at={T(1)} ate={B} x={890} y={770}><Tx t={110} peso={900}>× 2.000</Tx><Tx y={56} t={38} peso={600}>peças por bimestre</Tx></Pop>
        <Pop at={T(2)} ate={B} x={1470} y={770} de={1.8}><Tx t={120} peso={900} cor={C.capacidade}>= 32.000</Tx><Tx y={56} t={38} peso={600}>capacidade</Tx></Pop>
        {f >= B && <g>
          <Pop at={B} x={110} y={190} dx={-150}><Tx a="start" t={58} peso={900}><tspan fill={C.demanda}>Demanda</tspan> por bimestre</Tx></Pop>
          <line x1={90} x2={1310} y1={base} y2={base} stroke={C.linha} strokeWidth={6} />
          {DEM.map((d, i) => {
            const at = T(3, [0.12, 0.3, 0.38, 0.45, 0.52, 0.85][i]), h = d * k * mola(at);
            return <g key={i} opacity={f >= at ? 1 : 0}><rect x={X(i) - 65} y={base - h} width={130} height={h} rx={12} fill={C.demanda} /><Tx x={X(i)} y={base - 26} t={31} peso={900} cor={C.escuro}>{d}.000</Tx></g>;
          })}
          <Rotulos y={base + 50} />
          {f >= T(5, 0.4) && <g><line x1={90} x2={rampa(T(5, 0.4), T(5, 0.8), 90, 1310)} y1={base - 32 * k} y2={base - 32 * k} stroke={C.capacidade} strokeWidth={9} strokeDasharray="24 14" /><Pop at={T(5, 0.6)} x={92} y={base - 32 * k - 26}><Tx a="start" t={38} peso={900} cor={C.capacidade}>capacidade 32.000</Tx></Pop></g>}
          <Pop at={T(4)} x={1600} y={360} dx={200}><Cartao w={500} h={180}><Tx y={-22} t={36} peso={600} cor={C.suave}>total do ano</Tx><Tx y={52} t={80} peso={900} cor={C.demanda}>192.000</Tx></Cartao></Pop>
          <Pop at={T(5)} x={1600} y={570} dx={200}><Cartao w={500} h={180}><Tx y={-22} t={36} peso={600} cor={C.suave}>÷ 6 bimestres</Tx><Tx y={52} t={80} peso={900} cor={C.capacidade}>32.000</Tx></Cartao></Pop>
          {f >= T(6, 0.35) && DEM.map((d, i) => <rect key={i} x={X(i) - 72} y={base - Math.max(d, 32) * k} width={144} height={Math.abs(d - 32) * k} fill={d < 32 ? C.estoque : "none"} fillOpacity={0.3} stroke={C.estoque} strokeWidth={6} opacity={0.6 + 0.4 * Math.sin(f / 5)} />)}
          <Pop at={T(6, 0.4)} x={1600} y={780}><Tx t={46} peso={900} cor={C.estoque}>sobra no começo,</Tx><Tx y={58} t={46} peso={900} cor={C.estoque}>falta no pico</Tx></Pop>
        </g>}
      </Palco>
      <Som s="pop" at={T(1)} /><Som s="ding" at={T(2)} /><Som s="pop" at={T(3, 0.12)} /><Som s="impacto" at={T(3, 0.52)} v={0.35} /><Som s="ding" at={T(5, 0.5)} /><Som s="pop" at={T(6, 0.35)} />
    </>
  );
};

export const Custos = () => {
  const { f, T } = useTempo();
  const Q = T(4) - 4;
  const itens = [["Contratar", "R$ 1.000", "por pessoa", 1, 0, C.bom], ["Demitir", "R$ 3.000", "por pessoa", 1, 0.6, C.ruim], ["Estocar", "R$ 1,00", "peça × bimestre", 2, 0, C.estoque], ["Hora normal", "R$ 2,00", "por peça", 3, 0, C.capacidade], ["Hora extra", "R$ 2,80", "por peça", 3, 0.55, C.extra]];
  const passo = Math.min(2, Math.floor(rampaLinear(f, T(6), T(6, 1)) * 3));
  return (
    <>
      <Palco>
        <Pop at={2} ate={Q} x={960} y={200}><Tx t={80} peso={900}>Tabela de custos</Tx></Pop>
        {itens.map(([a, b, c, i, q, cor], j) => (
          <Pop key={a} at={T(i, q)} ate={Q} x={j < 2 ? 660 + j * 600 : 380 + (j - 2) * 580} y={j < 2 ? 400 : 700} giro={-6}>
            <Cartao w={520} h={250} borda={cor}><Tx y={-55} t={44}>{a}</Tx><Tx y={32} t={84} peso={900} cor={cor}>{b}</Tx><Tx y={88} t={34} peso={600} cor={C.suave}>{c}</Tx></Cartao>
          </Pop>
        ))}
        <Pop at={T(4)} x={960} y={240}><Tx t={90} peso={900}>Qual sai <tspan fill={C.bom}>mais barata</tspan>?</Tx></Pop>
        {[["estoque", "Estocar", C.estoque, 0], ["equipe", "Contratar e demitir", C.equipe, 0.28], ["extra", "Hora extra", C.extra, 0.7]].map(([n, t, cor, q], j) => (
          <Pop key={n} at={T(5, q)} x={380 + j * 580} y={510} dy={120}><Cartao w={520} h={360} borda={cor}><g transform="translate(0 -40) scale(1.7)"><Icone n={n} f={f} /></g><Tx y={135} t={40}>{t}</Tx></Cartao></Pop>
        ))}
        {f >= T(6) && <Pop at={T(6, passo / 3)} x={960} y={820}><circle r={78} fill={C.ruim} /><Tx y={36} t={100} peso={900}>{3 - passo}</Tx></Pop>}
      </Palco>
      {itens.map(([a, , , i, q]) => <Som key={a} s="pop" at={T(i, q)} />)}{[0, 1, 2].map((j) => <Som key={j} s="tique" at={T(6, j / 3)} v={0.5} />)}
    </>
  );
};
const rampaLinear = (f, a, b) => Math.max(0, Math.min(1, (f - a) / (b - a)));

export const Estrategia1 = () => {
  const { f, T, rampa, mola } = useTempo();
  const EST = [8, 14, 16, 12, 2, 0], base = 570, k = 7.4;
  const at = (i) => (i < 3 ? T(2, 0.5 + i * 0.17) : T(3, 0.5 + (i - 3) * 0.18));
  return (
    <>
      <Palco>
        <Titulo n={1} t="Equipe fixa + estoque" cor={C.estoque} />
        {DEM.map((d, i) => { const h = d * k * mola(8 + i * 3); return <rect key={i} x={X(i) - 65} y={base - h} width={130} height={h} rx={10} fill={C.demanda} />; })}
        <line x1={90} x2={1310} y1={base} y2={base} stroke={C.linha} strokeWidth={6} /><Rotulos y={base + 42} />
        {f >= T(1) && <g><line x1={90} x2={rampa(T(1), T(1, 0.7), 90, 1310)} y1={base - 32 * k} y2={base - 32 * k} stroke={C.capacidade} strokeWidth={10} /><Pop at={T(1, 0.3)} x={92} y={base - 32 * k - 22}><Tx a="start" t={36} peso={900} cor={C.capacidade}>produção 32.000</Tx></Pop></g>}
        {DEM.map((d, i) => f >= at(i) && <rect key={i} x={X(i) - 65} y={base - Math.max(d, 32) * k} width={130} height={Math.abs(32 - d) * k} fill={d < 32 ? C.estoque : C.ruim} opacity={0.75} />)}
        <Pop at={T(2, 0.3)} x={92} y={672}><Tx a="start" t={34} peso={900} cor={C.estoque}>estoque final</Tx></Pop>
        {EST.map((e, i) => <g key={i}>
          {[...Array(e / 2)].map((_, j) => <Pop key={j} at={at(i) + j} x={X(i) - 48 + (j % 3) * 48} y={850 - Math.floor(j / 3) * 42} dy={-60}><Caixa e={0.76} /></Pop>)}
          <Pop at={at(i)} x={X(i)} y={i === 5 ? 860 : 910}><Tx t={36} peso={900} cor={C.estoque}>{e ? `${e}.000` : "0"}</Tx></Pop>
        </g>)}
        <Conta at={T(6)} custo={52000} linhas={[["contratações e demissões", "0", C.bom, T(4)], ["peças guardadas no ano", "52.000 × R$ 1", C.estoque, T(5, 0.4)]]} />
      </Palco>
      {EST.map((_, i) => <Som key={i} s="pop" at={at(i)} />)}<Som s="impacto" at={T(6)} v={0.5} />
    </>
  );
};

export const Estrategia2 = () => {
  const { f, T } = useTempo();
  const ini = [16, 12, 13, 15, 18, 21], fim = [12, 13, 15, 18, 21, 17];
  const at = (i) => T(2, [0.05, 0.32, 0.42, 0.5, 0.6, 0.85][i]);
  return (
    <>
      <Palco>
        <Titulo n={2} t="Contratar e demitir" cor={C.equipe} />
        {fim.map((q, i) => <g key={i} opacity={f >= at(i) ? 1 : 0.0}>
          {[...Array(Math.max(q, ini[i]))].map((_, j) => {
            const fora = j >= q, novo = j >= ini[i];
            const queda = fora ? Math.max(0, f - at(i) - 14) : 0;
            return <Pop key={j} at={at(i) + (novo ? 10 + (j - ini[i]) * 3 : 0)} x={X(i) - 54 + (j % 3) * 54} y={760 - Math.floor(j / 3) * 84 + (queda * queda) * 0.35}><Pessoa e={0.6} cor={fora ? C.ruim : novo ? C.bom : C.equipe} humor={fora ? "triste" : "ok"} op={fora ? Math.max(0, 1 - queda / 24) : 1} /></Pop>;
          })}
          <Pop at={at(i)} x={X(i)} y={895}><Tx t={44} peso={900} cor={q > ini[i] ? C.bom : C.ruim}>{q > ini[i] ? "+" : "−"}{Math.abs(q - ini[i])}<tspan fill={C.texto}> = {q}</tspan></Tx></Pop>
        </g>)}
        <line x1={90} x2={1310} y1={805} y2={805} stroke={C.linha} strokeWidth={6} /><Rotulos y={846} />
        {[...Array(16)].map((_, j) => <Pop key={j} at={6 + j} ate={T(2)} x={140 + (j % 8) * 160} y={600 + Math.floor(j / 8) * 125}><Pessoa e={0.85} /></Pop>)}
        <Pop at={T(1)} ate={T(2)} x={700} y={330}><Tx t={64} cor={C.ruim} peso={900}>↓ pedido = demite</Tx></Pop>
        <Pop at={T(1, 0.55)} ate={T(2)} x={700} y={440}><Tx t={64} cor={C.bom} peso={900}>↑ pedido = contrata</Tx></Pop>
        <Pop at={T(3)} ate={T(4) - 4} x={1600} y={400} de={1.8}><Tx t={60}>estoque</Tx><Tx y={150} t={170} peso={900} cor={C.bom}>0</Tx></Pop>
        <Conta at={T(6)} custo={33000} linhas={[["9 contratações × R$ 1.000", f >= T(5) ? "R$ 9.000" : "9", C.bom, T(4, 0.35)], ["8 demissões × R$ 3.000", f >= T(5, 0.5) ? "R$ 24.000" : "8", C.ruim, T(4, 0.7)]]} />
        {f >= T(7) && <g>{[0, 1, 2].map((j) => <Pop key={j} at={T(7) + j * 4} x={1430 + j * 170} y={205}><Pessoa e={0.8} humor="triste" /></Pop>)}</g>}
      </Palco>
      {fim.map((_, i) => <Som key={i} s="pop" at={at(i)} />)}<Som s="impacto" at={T(6)} v={0.5} />
    </>
  );
};

export const Estrategia3 = () => {
  const { f, T, mola } = useTempo();
  const base = 820, k = 13.4, ex = [0, 0, 0, 4, 10, 2], at = (i) => T(2, 0.22 + (i - 3) * 0.27);
  return (
    <>
      <Palco>
        <Titulo n={3} t="Hora extra no pico" cor={C.extra} />
        {DEM.map((d, i) => {
          const r = Math.min(d, 32), h = r * k * mola(T(1) - 10 + i * 4), e = ex[i] ? ex[i] * k * mola(at(i)) : 0;
          return <g key={i}><rect x={X(i) - 65} y={base - h} width={130} height={h} fill={C.capacidade} />{h > 80 && <Tx x={X(i)} y={base - h / 2} t={34} cor={C.escuro} peso={900}>{r}.000</Tx>}
            {ex[i] > 0 && f >= at(i) && <g><rect x={X(i) - 65} y={base - h - e} width={130} height={e} fill={C.extra} /><Tx x={X(i)} y={base - h - e - 16} t={38} peso={900} cor={C.extra}>+{ex[i]}.000</Tx></g>}</g>;
        })}
        <line x1={90} x2={1310} y1={base} y2={base} stroke={C.linha} strokeWidth={6} /><Rotulos y={base + 48} />
        <Pop at={8} x={92} y={base - 32 * k - 22}><Tx a="start" t={36} peso={900} cor={C.capacidade}>limite normal: 32.000</Tx></Pop>
        <line x1={90} x2={1310} y1={base - 32 * k} y2={base - 32 * k} stroke={C.capacidade} strokeWidth={6} strokeDasharray="20 14" />
        <Pop at={T(3)} x={1600} y={330} dx={200}><Cartao w={500} h={150}><Tx y={-18} t={36} peso={600} cor={C.suave}>em hora extra</Tx><Tx y={46} t={60} peso={900} cor={C.extra}>16.000 peças</Tx></Cartao></Pop>
        <Pop at={T(4, 0.5)} x={1600} y={520}><Cartao w={500} h={180} borda={f >= T(5) ? C.bom : C.ruim}>
          {f < T(5) ? <g><Tx y={24} t={74} peso={900}>× R$ 2,80</Tx><line x1={-210} x2={210} y1={40} y2={-40} stroke={C.ruim} strokeWidth={14} strokeLinecap="round" strokeDasharray={440} strokeDashoffset={440 * (1 - mola(T(4, 0.75), 30))} /></g>
            : <g><Tx y={-26} t={42} peso={600} cor={C.suave}>2,80 − 2,00 =</Tx><Tx y={54} t={76} peso={900} cor={C.bom}>× R$ 0,80</Tx></g>}
        </Cartao></Pop>
        <Conta at={T(6)} custo={12800} linhas={[]} />
      </Palco>
      {[3, 4, 5].map((i) => <Som key={i} s="pop" at={at(i)} />)}<Som s="erro" at={T(4, 0.75)} /><Som s="ding" at={T(5)} /><Som s="impacto" at={T(6)} v={0.5} />
    </>
  );
};

export const Placar = () => {
  const { f, T, mola, rampa } = useTempo();
  const est = [["Estoque", 52, C.estoque, "estoque", 0.15], ["Contratar/demitir", 33, C.equipe, "equipe", 0.42], ["Hora extra", 12.8, C.extra, "extra", 0.7]];
  const s = rampa(T(2) - 4, T(2) + 14), M = T(6) - 4;
  return (
    <>
      <Palco>
        <g transform={`translate(${-380 * s} 0)`} opacity={rampa(M, M + 9, 1, 0)}>
          {est.map(([t, v, cor, n, q], j) => { const h = v * 9.6 * mola(T(0, q)), x = 560 + j * 400 - s * j * 80; return (
            <g key={t} opacity={f >= T(0, q) ? 1 : 0}>
              <rect x={x - 120} y={800 - h} width={240} height={h} rx={16} fill={cor} />
              <Tx x={x} y={780 - h} t={52} peso={900}>R$ {milhar(v * 1000)}</Tx><Tx x={x} y={860} t={s > 0.5 ? 34 : 40}>{t}</Tx>
              {j === 2 && <Pop at={T(1)} x={x} y={535} giro={180}><g transform={`scale(${1 + 0.05 * Math.sin(f / 5)})`}><path d="M -70 -60 H 70 V -20 Q 70 50 0 50 Q -70 50 -70 -20 Z M -12 46 H 12 V 84 H 44 V 104 H -44 V 84 H -12 Z" fill={C.estoque} transform="translate(0 -60)" /><Tx y={-46} t={60} peso={900} cor={C.escuro}>1º</Tx></g></Pop>}
            </g>); })}
          <line x1={400} x2={1520 - s * 180} y1={802} y2={802} stroke={C.linha} strokeWidth={6} />
        </g>
        <Pop at={T(2)} ate={M} x={1530} y={220}><Tx t={54} peso={900} cor={C.ruim}>A conta ignora:</Tx></Pop>
        {[["Limite legal", "de horas extras"], ["Custo do capital", "de quem gasta antes"], ["Estoque de segurança", "imprevisto vira falta"]].map(([a, b], j) => (
          <Pop key={a} at={T(3 + j)} ate={M} x={1530} y={370 + j * 200} dx={300}><Cartao w={620} h={170} borda={C.ruim}><Tx y={-8} t={48} peso={900}>{a}</Tx><Tx y={46} t={38} peso={600} cor={C.suave}>{b}</Tx></Cartao></Pop>
        ))}
        {["estoque", "equipe", "extra"].map((n, j) => { const g = rampa(T(6, 0.45), T(6, 0.8)); return <Pop key={n} at={T(6) + j * 5} x={960 + (j - 1) * (500 - 330 * g)} y={500}><circle r={190} fill={[C.estoque, C.equipe, C.extra][j]} fillOpacity={0.35} stroke={[C.estoque, C.equipe, C.extra][j]} strokeWidth={8} /><g transform="scale(1.5)"><Icone n={n} f={f} /></g></Pop>; })}
        <Pop at={T(6, 0.6)} x={960} y={830}><Tx t={70} peso={900}>Vida real = <tspan fill={C.bom}>mistura</tspan></Tx></Pop>
      </Palco>
      {est.map((e) => <Som key={e[0]} s="pop" at={T(0, e[4])} />)}<Som s="ding" at={T(1)} v={0.5} />{[3, 4, 5].map((i) => <Som key={i} s="erro" at={T(i)} v={0.25} />)}<Som s="ding" at={T(6, 0.75)} />
    </>
  );
};

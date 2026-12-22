import { interpolateColors } from "remotion";
import { C, Cartao, PECAS, Palco, Pop, Som, Tx, milhar, useTempo } from "../base";
import { Geladeira, Icone, Pessoa, Relogio } from "../pecas";

const Frac = ({ a, b, cor = C.texto, w = 420, t = 44 }) => <g><Tx y={-18} t={t} cor={cor}>{a}</Tx><rect x={-w / 2} y={-3} width={w} height={6} fill={cor} /><Tx y={t + 8} t={t} cor={cor}>{b}</Tx></g>;

export const Setup = () => {
  const { f, T, rampa } = useTempo();
  const P = T(1) - 5, L = T(3) - 5;
  const cor = interpolateColors(f, [T(3, 0.75), T(3, 0.95)], ["#ffffff", "#8d5a3b"]);
  const varre = f > T(3, 0.5) && f < T(3, 0.78);
  return (
    <>
      <Palco>
        <Pop at={2} ate={P} x={960} y={440}><Tx t={80} peso={900}>Quanto produzir <tspan fill={C.bom}>✓</tspan></Tx></Pop>
        <Pop at={T(0, 0.6)} ate={P} x={960} y={600}><Tx t={80} peso={900} cor={C.setup}>Quanto fazer de cada vez?</Tx></Pop>
        <Pop at={T(1)} x={960} y={230}><Tx t={110} peso={900} cor={C.setup}>SET-UP</Tx></Pop>
        <Pop at={T(1, 0.35)} x={960} y={310}><Tx t={46} peso={600}>tempo de preparar a máquina na troca de produto</Tx></Pop>
        {f >= T(1, 0.6) && f < L + 9 && <g opacity={rampa(L, L + 9, 1, 0)}>
          {[0, 1, 2, 3].map((j) => <Pop key={j} at={T(1, 0.6) + j * 3} x={200 + j * 130} y={560}><Cartao w={114} h={114} cor={PECAS.A} r={18}><Tx y={20} t={56} peso={900} cor={C.escuro}>A</Tx></Cartao></Pop>)}
          <Pop at={T(2, 0.2)} x={955} y={560}><rect x={-255} y={-57} width={rampa(T(2, 0.2), T(2, 0.65), 0, 510)} height={114} rx={18} fill={C.setup} /><Tx y={18} t={48} peso={900} cor={C.escuro}>máquina parada</Tx></Pop>
          {[0, 1, 2, 3].map((j) => <Pop key={j} at={T(2, 0.68) + j * 4} x={1320 + j * 130} y={560}><Cartao w={114} h={114} cor={PECAS.B} r={18}><Tx y={20} t={56} peso={900} cor={C.escuro}>B</Tx></Cartao></Pop>)}
          <Pop at={T(2, 0.15)} x={590} y={690}><Tx t={40}>última peça A</Tx></Pop><Pop at={T(2, 0.7)} x={1320} y={690}><Tx t={40}>primeira peça <tspan fill={C.bom}>boa</tspan> B</Tx></Pop>
        </g>}
        {f >= L && <g>
          <Pop at={L + 4} x={760} y={640}><rect x={-310} y={-250} width={620} height={500} rx={30} fill={C.painel} stroke={C.linha} strokeWidth={8} /><Geladeira e={1.5} cor={cor} />
            {varre && [...Array(14)].map((_, j) => <circle key={j} cx={-240 + ((j * 71 + f * 9) % 480)} cy={-190 + ((j * 53) % 380)} r={12 + (j % 4) * 6} fill="#bfe6ff" opacity={0.75} />)}
            {f > T(3, 0.75) && f < T(3, 1) && [...Array(18)].map((_, j) => <circle key={j} cx={-280 + ((f * 14 + j * 37) % 330)} cy={-120 + ((j * 47) % 240)} r={7} fill="#8d5a3b" />)}
          </Pop>
          <Pop at={T(3, 0.35)} x={1440} y={560}><Relogio e={1.9} f={f} vel={14} /></Pop>
          <Pop at={T(4)} x={1440} y={800} de={1.8}><Cartao w={640} h={120} cor={C.ruim}><Tx y={20} t={56} peso={900}>0 peças produzidas</Tx></Cartao></Pop>
        </g>}
      </Palco>
      <Som s="pop" at={T(0, 0.6)} /><Som s="impacto" at={T(1)} v={0.4} /><Som s="pop" at={T(2, 0.2)} /><Som s="ding" at={T(2, 0.68)} /><Som s="pop" at={L + 4} /><Som s="erro" at={T(4)} />
    </>
  );
};

export const Dilema = () => {
  const { f, T, rampa } = useTempo();
  const X0 = 420, W = 1380, ate = T(3) - 5;
  // Mês desenhado como uma fita: blocos de produção e faixas de set-up.
  const Fita = ({ y, ciclos, a, b }) => {
    const n = ciclos * 4, w = W / n, su = 14, p = rampa(a, b) * W;
    return <g transform={`translate(${X0} ${y})`}><rect width={W} height={120} rx={12} fill={C.painel} />
      {[...Array(n)].map((_, j) => { const L = "ABCD"[j % 4]; const v = Math.max(0, Math.min(w, p - j * w)); return v > 0 && <g key={j}><rect x={j * w} width={Math.min(su, v)} height={120} fill={C.setup} /><rect x={j * w + su} width={Math.max(0, v - su)} height={120} fill={PECAS[L]} />{v > w * 0.8 && <Tx x={j * w + w / 2 + 6} y={78} t={ciclos > 1 ? 40 : 56} peso={900} cor={C.escuro}>{L}</Tx>}</g>; })}</g>;
  };
  const b = Math.sin(f / 10) * 6;
  return (
    <>
      <Palco>
        <Pop at={2} ate={ate} x={960} y={190}><Tx t={76} peso={900}>Lote grande ou pequeno?</Tx></Pop>
        {f < ate + 9 && <g opacity={rampa(ate, ate + 9, 1, 0)}>
          <Pop at={T(1)} x={220} y={390}><Tx t={54} peso={900}>GRANDE</Tx><Tx y={46} t={36} peso={600} cor={C.suave}>1.000 peças</Tx></Pop>
          {f >= T(1) && <Fita y={320} ciclos={1} a={T(1)} b={T(1, 0.9)} />}
          <Pop at={T(1, 0.22)} x={720} y={500}><Tx t={42} cor={C.bom}>✓ só 4 set-ups</Tx></Pop>
          <Pop at={T(1, 0.5)} x={1480} y={500}><Tx t={42} cor={C.ruim}>✗ D só na 4ª semana</Tx></Pop>
          <Pop at={T(2)} x={220} y={680}><Tx t={54} peso={900}>PEQUENO</Tx><Tx y={46} t={36} peso={600} cor={C.suave}>200 peças</Tx></Pop>
          {f >= T(2) && <Fita y={610} ciclos={5} a={T(2)} b={T(2, 0.9)} />}
          <Pop at={T(2, 0.3)} x={720} y={790}><Tx t={42} cor={C.bom}>✓ todos atendidos</Tx></Pop>
          <Pop at={T(2, 0.68)} x={1480} y={790}><Tx t={42} cor={C.ruim}>✗ 20 set-ups</Tx></Pop>
          <Pop at={T(1)} x={1110} y={878}><rect x={-190} y={-26} width={34} height={34} rx={6} fill={C.setup} /><Tx x={-140} y={4} t={36} peso={600} a="start" cor={C.suave}>= set-up (parada)</Tx></Pop>
        </g>}
        <Pop at={T(3)} x={960} y={270}><Tx t={110} peso={900} cor={C.bom}>LOTE MÍNIMO</Tx></Pop>
        <Pop at={T(3, 0.2)} x={960} y={480}><g transform={`rotate(${b})`}><rect x={-420} y={-10} width={840} height={20} rx={10} fill="#fff" /><g transform="translate(-340 -70)"><Relogio e={0.95} f={f} /></g><g transform="translate(340 -72)"><Pessoa e={1} cor={C.demanda} capacete={false} /></g></g><path d="M 0 10 L -70 170 H 70 Z" fill={C.linha} /></Pop>
        <Pop at={T(3, 0.5)} x={960} y={760}><Tx t={60}>o menor lote que <tspan fill={C.estoque}>ainda cabe no tempo</tspan></Tx></Pop>
      </Palco>
      <Som s="pop" at={T(1)} /><Som s="pop" at={T(2)} /><Som s="erro" at={T(1, 0.5)} v={0.25} /><Som s="erro" at={T(2, 0.68)} v={0.25} /><Som s="ding" at={T(3)} v={0.5} />
    </>
  );
};

export const Formula = () => {
  const { T } = useTempo();
  const Linha = ({ n, y, cor, at, children }) => <Pop at={at} x={960} y={y} dx={-300}><Cartao w={1680} h={210} borda={cor}><circle cx={-740} r={52} fill={cor} /><Tx x={-740} y={22} t={64} peso={900} cor={C.escuro}>{n}</Tx>{children}</Cartao></Pop>;
  return (
    <>
      <Palco>
        <Pop at={2} x={960} y={180}><Tx t={70} peso={900}>Lote mínimo em 3 passos</Tx></Pop>
        <Linha n={1} y={330} cor={C.capacidade} at={T(1)}>
          <Tx x={-650} y={16} t={46} peso={900} cor={C.capacidade} a="start">Tempo p/ ciclos =</Tx>
          <Pop at={T(1, 0.08)} x={10}><Tx y={-6} t={40}>horas</Tx><Tx y={40} t={40}>disponíveis</Tx></Pop>
          <Pop at={T(1, 0.35)} x={300}><Tx y={-6} t={40}><tspan fill={C.ruim}>−</tspan> tempo de</Tx><Tx y={40} t={40}>produção</Tx></Pop>
          <Pop at={T(1, 0.55)} x={620}><Tx y={-6} t={40}><tspan fill={C.ruim}>−</tspan> paradas</Tx><Tx y={40} t={40}>programadas</Tx></Pop>
        </Linha>
        <Linha n={2} y={560} cor={C.setup} at={T(2)}><Tx x={-650} y={16} t={46} peso={900} cor={C.setup} a="start">Nº de ciclos =</Tx><Pop at={T(2, 0.1)} x={180}><Frac a="tempo p/ ciclos" b="soma dos set-ups" w={460} /></Pop><Pop at={T(2, 0.65)} x={620}><Tx y={12} t={38} peso={600} cor={C.suave}>rodadas/mês</Tx></Pop></Linha>
        <Linha n={3} y={790} cor={C.bom} at={T(3)}><Tx x={-650} y={16} t={46} peso={900} cor={C.bom} a="start">Lote mínimo =</Tx><Pop at={T(3, 0.12)} x={180}><Frac a="demanda" b="nº de ciclos" w={460} /></Pop></Linha>
      </Palco>
      {[1, 2, 3].map((i) => <Som key={i} s="pop" at={T(i)} v={0.45} />)}<Som s="ding" at={T(3, 0.75)} v={0.5} />
    </>
  );
};

export const Exemplo = () => {
  const { T, rampa, f } = useTempo();
  const tab = [["A", "4.000", "0,56", "30"], ["B", "6.000", "0,38", "35"], ["C", "5.000", "0,60", "20"], ["D", "4.500", "0,58", "45"]];
  const XB = 130, WB = 1660, prod = (168.83 / 192) * WB;
  return (
    <>
      <Palco>
        <Pop at={4} x={510} y={420} dx={-200}><Cartao w={860} h={500}>
          {["Peça", "Demanda", "min/peça", "Set-up"].map((t, j) => <Tx key={t} x={-300 + j * 200} y={-180} t={36} peso={600} cor={C.suave}>{t}</Tx>)}
          {tab.map((l, i) => <Pop key={l[0]} at={T(0, 0.2) + i * 6} y={-100 + i * 88}>
            {i === 0 && f >= T(6) && <rect x={-410} y={-50} width={820} height={74} rx={14} fill={C.capacidade} opacity={0.25} />}
            <circle cx={-300} cy={-14} r={34} fill={PECAS[l[0]]} /><Tx x={-300} t={42} y={1} peso={900} cor={C.escuro}>{l[0]}</Tx><Tx x={-100} t={46}>{l[1]}</Tx><Tx x={100} t={46}>{l[2]}</Tx><Tx x={300} t={46} cor={C.setup}>{l[3]} min</Tx></Pop>)}
        </Cartao></Pop>
        <Pop at={T(1)} x={1340} y={215}><Tx t={46}>24 dias × 8 h = <tspan fill={C.capacidade} fontWeight={900}>192 h</tspan></Tx></Pop>
        <Pop at={T(2)} x={1340} y={295}><Tx t={46}>− produção <tspan fontWeight={900}>168,83 h</tspan></Tx></Pop>
        <Pop at={T(3)} x={1340} y={375}><Tx t={46}>= sobra <tspan fill={C.setup} fontWeight={900}>23,17 h</tspan></Tx></Pop>
        <Pop at={T(4)} x={1170} y={475}><Frac a="23,17 h" b="2,167 h" w={260} t={50} cor={C.setup} /></Pop>
        <Pop at={T(5, 0.35)} x={1555} y={495}><Tx t={64} peso={900}>= 10,69 ciclos</Tx></Pop>
        <Pop at={T(6)} x={1170} y={655}><Frac a="4.000" b="10,69" w={260} t={50} cor={C.capacidade} /></Pop>
        <Pop at={T(6, 0.65)} x={1575} y={655} de={2}><Cartao w={400} h={130} cor={C.bom}><Tx y={24} t={64} peso={900} cor={C.escuro}>374 peças</Tx></Cartao></Pop>
        {f >= T(1) && <g><rect x={XB} y={770} width={WB * rampa(T(1), T(1, 0.8))} height={90} rx={14} fill={C.painel} stroke={C.capacidade} strokeWidth={6} />
          {f >= T(2) && <rect x={XB} y={770} width={prod * rampa(T(2), T(2, 0.8))} height={90} rx={14} fill={C.capacidade} />}
          {f >= T(2, 0.5) && <Tx x={XB + prod / 2} y={832} t={46} peso={900} cor={C.escuro}>produção: 168,83 h</Tx>}
          {f >= T(3) && <g><rect x={XB + prod} y={770} width={WB - prod} height={90} rx={14} fill={C.setup} opacity={0.75 + 0.25 * Math.sin(f / 5)} /><Tx x={XB + prod + (WB - prod) / 2} y={832} t={42} peso={900} cor={C.escuro}>set-up</Tx></g>}</g>}
      </Palco>
      {[1, 2, 3, 4].map((i) => <Som key={i} s="pop" at={T(i)} />)}<Som s="pop" at={T(5, 0.35)} /><Som s="impacto" at={T(6, 0.65)} v={0.5} />
    </>
  );
};

export const Reducao = () => {
  const { T, rampa } = useTempo();
  const p = rampa(T(0, 0.55), T(0, 1)), q = rampa(T(1), T(1, 0.35)), r = rampa(T(1, 0.6), T(1, 0.95));
  const lin = [["Set-up total", 130, 68, p, "min", C.setup, 130, 0], ["Ciclos no mês", 10.69, 20.45, q, "", C.capacidade, 21, 0], ["Lote da peça A", 374, 195, r, "peças", C.bom, 374, 0]];
  return (
    <>
      <Palco>
        <Pop at={2} x={960} y={200}><Tx t={80} peso={900}>E se o set-up <tspan fill={C.setup}>cair</tspan>?</Tx></Pop>
        {lin.map(([t, a, b, k, u, cor, max], j) => { const v = a + (b - a) * k; const at = [6, T(1) - 4, T(1, 0.5)][j]; return (
          <Pop key={t} at={at} x={0} y={330 + j * 180} dx={-200}><Tx x={560} y={62} t={48} a="end">{t}</Tx><rect x={610} width={900} height={96} rx={18} fill={C.painel} /><rect x={610} width={(900 * v) / max} height={96} rx={18} fill={cor} /><Tx x={1545} y={66} t={52} peso={900} a="start" cor={cor}>{j === 1 ? v.toFixed(2).replace(".", ",") : milhar(v)} {u}</Tx></Pop>); })}
        <Pop at={T(2)} x={960} y={880}><Tx t={46} peso={900} cor={C.estoque}>mesma máquina · mesma equipe · mais flexibilidade</Tx></Pop>
      </Palco>
      <Som s="ding" at={T(0, 1)} /><Som s="ding" at={T(1, 0.35)} /><Som s="impacto" at={T(1, 0.95)} v={0.4} />
    </>
  );
};

export const Resumo = () => {
  const { f, T } = useTempo();
  return (
    <>
      <Palco>
        <Pop at={2} x={960} y={270}><Cartao w={1600} h={190} cor={C.capacidade}><Tx y={-14} t={60} peso={900} cor={C.escuro}>Planejamento agregado</Tx><Tx y={52} t={44} cor={C.escuro}>demanda × capacidade · 6 a 12 meses</Tx></Cartao></Pop>
        {[["estoque", "R$ 52.000", C.estoque], ["equipe", "R$ 33.000", C.equipe], ["extra", "R$ 12.800", C.extra]].map(([n, v, cor], j) => <Pop key={n} at={T(1, j * 0.17)} x={410 + j * 550} y={510} dy={80}><Cartao w={500} h={210} borda={cor}><g transform="translate(-140 0) scale(1.15)"><Icone n={n} f={f} /></g><Tx x={75} y={18} t={50} peso={900}>{v}</Tx></Cartao></Pop>)}
        {[["sobra de tempo", C.capacidade, 0.32], ["ciclos", C.setup, 0.55], ["lote mínimo", C.bom, 0.68]].map(([t, cor, q], j) => <Pop key={t} at={T(2, q)} x={410 + j * 550} y={770}><Cartao w={440} h={150} cor={cor} r={75}><Tx y={18} t={48} peso={900} cor={C.escuro}>{t}</Tx></Cartao>{j < 2 && <Tx x={275} y={20} t={64} peso={900}>→</Tx>}</Pop>)}
      </Palco>
      <Som s="pop" at={2} />{[0, 1, 2].map((j) => <Som key={j} s="pop" at={T(1, j * 0.17)} v={0.25} />)}{[0.32, 0.55, 0.68].map((q) => <Som key={q} s="pop" at={T(2, q)} />)}
    </>
  );
};

export const Desafio = () => {
  const { f, T } = useTempo();
  const passo = Math.max(0, Math.min(2, Math.floor((f - T(2, 0.4)) / Math.max(1, T(2, 1) - T(2, 0.4)) * 3)));
  const at = T(3);
  return (
    <>
      <Palco>
        <Pop at={2} ate={at - 4} x={960} y={230}><Tx t={100} peso={900} cor={C.estoque}>SUA VEZ!</Tx></Pop>
        <Pop at={T(0, 0.25)} ate={T(1)} x={960} y={540}><circle r={150} fill={C.painel} /><rect x={-60} y={-70} width={40} height={140} rx={10} fill="#fff" /><rect x={20} y={-70} width={40} height={140} rx={10} fill="#fff" /></Pop>
        <Pop at={T(0, 0.5)} ate={at - 4} x={960} y={340}><Tx t={54}>Lote mínimo da <tspan fill={PECAS.B}>peça B</tspan></Tx></Pop>
        <Pop at={T(1)} ate={at - 4} x={860} y={540}><Frac a="6.000" b="10,69" w={420} t={100} /><Tx x={330} y={34} t={100} peso={900}>= ?</Tx></Pop>
        {f >= T(2, 0.4) && f < at && <Pop at={T(2, 0.4 + passo * 0.2)} x={960} y={800}><circle r={78} fill={C.ruim} /><Tx y={36} t={100} peso={900}>{3 - passo}</Tx></Pop>}
        <Pop at={at} x={960} y={500} de={2}><Tx t={230} peso={900} cor={C.bom}>561</Tx><Tx y={90} t={70}>peças</Tx></Pop>
        {f >= at && [...Array(70)].map((_, k) => { const t = f - at, a = k * 2.4, v = 9 + (k % 9) * 2; return <rect key={k} x={960 + Math.cos(a) * v * t * 1.6 * Math.exp(-t / 90)} y={480 + Math.sin(a) * v * t * Math.exp(-t / 60) + t * t * 0.08} width={18} height={18} rx={4} fill={[C.estoque, C.demanda, C.capacidade, C.bom, C.equipe][k % 5]} transform-origin="center" opacity={Math.max(0, 1 - t / 130)} />; })}
        <Pop at={T(4, 0.3)} x={960} y={760}><Tx t={70} peso={900}>Pronto pra prova!</Tx></Pop>
      </Palco>
      <Som s="pop" at={T(1)} />{[0.4, 0.6, 0.8].map((q) => <Som key={q} s="tique" at={T(2, q)} v={0.5} />)}<Som s="vitoria" at={at} v={0.5} />
    </>
  );
};

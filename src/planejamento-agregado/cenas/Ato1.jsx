import { interpolateColors } from "remotion";
import { C, Cartao, Palco, Pop, Som, Tx, useTempo } from "../base";
import { Fabrica, Icone, Moeda, Pessoa, Sorvete } from "../pecas";

const SABORES = ["#ff8fab", "#b388ff", "#2ee6a6", "#ffd166", "#4cc9f0"];

export const Gancho = () => {
  const { f, T, rampa } = useTempo();
  const [v, i, p, q] = [T(1), T(2), T(3), T(6)];
  const fundo = interpolateColors(f, [v - 8, v + 8, i - 8, i + 8, p - 8, p + 8], [C.fundo, "#e8663c", "#e8663c", "#2b6cb0", "#2b6cb0", C.fundo]);
  const sai = rampa(T(1, 0.5), T(1, 1.1));
  return (
    <>
      <Palco fundo={fundo}>
        <Pop at={4} ate={p} x={960} y={640}><Fabrica e={2} f={f} />
          <Pop at={12} y={-60} x={-20}><Sorvete e={1.5} giro={Math.sin(f / 9) * 6} /></Pop>
        </Pop>
        <Pop at={v} ate={i} x={330} y={270}>
          <g transform={`rotate(${f})`}>{[...Array(12)].map((_, k) => <rect key={k} x={-9} y={-165} width={18} height={50} rx={9} fill={C.estoque} transform={`rotate(${k * 30})`} />)}</g>
          <circle r={96} fill={C.estoque} />
        </Pop>
        <Pop at={v + 6} ate={i} x={960} y={190}><Tx t={92} peso={900}>FALTA SORVETE</Tx></Pop>
        <Pop at={v + 12} ate={i} x={1480 + sai * 520} y={760}>
          <Pessoa e={2.4} cor={C.equipe} humor="triste" capacete={false} y={Math.abs(Math.sin(f / 4)) * -12 * (sai > 0 ? 1 : 0)} />
        </Pop>
        {f >= i && f < p + 9 && [...Array(40)].map((_, k) => (
          <circle key={k} cx={(k * 197 + Math.sin(f / 20 + k) * 30) % 1920} cy={(k * 131 + f * (3 + (k % 4))) % 1100} r={5 + (k % 5)} fill="#fff" opacity={0.6} />
        ))}
        <Pop at={i + 4} ate={p} x={960} y={190}><Tx t={92} peso={900}>SOBRA SORVETE</Tx></Pop>
        {[...Array(15)].map((_, k) => (
          <Pop key={k} at={i + 8 + k * 2} ate={p} x={190 + (k % 5) * 92} y={840 - Math.floor(k / 5) * 170} dy={-300}><Sorvete cor={SABORES[k % 5]} /></Pop>
        ))}
        <Pop at={T(2, 0.45)} ate={p} x={1580} y={640} giro={20}>
          <rect x={-150} y={-150} width={300} height={300} rx={26} fill="#bfe6ff" opacity={0.55} stroke="#fff" strokeWidth={8} />
          <Moeda e={2.1} /><path d="M -110 -110 L -60 -110 M -110 -110 L -110 -40" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        </Pop>
        {[["estoque", "Produzir igual?", 3, C.estoque], ["equipe", "Contratar e demitir?", 4, C.equipe], ["extra", "Hora extra?", 5, C.extra]].map(([n, t, k, cor], j) => (
          <Pop key={n} at={T(k)} ate={q} x={380 + j * 580} y={500} dy={160}>
            <Cartao w={520} h={480} borda={cor}><g transform="translate(0 -60) scale(2)"><Icone n={n} f={f} /></g><Tx y={180} t={40}>{t}</Tx></Cartao>
          </Pop>
        ))}
        <Pop at={T(6, 0.45)} x={960} y={600} de={2.4}><Tx t={430} peso={900} cor={C.ruim}>4×</Tx></Pop>
        <Pop at={q + 4} x={960} y={220}><Tx t={64}>A escolha errada custa</Tx></Pop>
        <Pop at={T(6, 0.62)} x={960} y={740}><Tx t={64}>mais do que a certa</Tx></Pop>
      </Palco>
      <Som s="pop" at={v} /><Som s="pop" at={i} /><Som s="pop" at={p} /><Som s="pop" at={T(4)} /><Som s="pop" at={T(5)} /><Som s="impacto" at={T(6, 0.45)} v={0.5} />
    </>
  );
};

export const Conceito = () => {
  const { f, T, rampa } = useTempo();
  const fimA = T(2) - 4, zoom = T(4), fimB = T(5) - 4;
  const ang = Math.sin(f / 11) * 11 * rampa(T(1, 0.6), T(1), 0, 1);
  const k = rampa(zoom, zoom + 16);
  return (
    <>
      <Palco>
        <Pop at={2} ate={fimA} x={960} y={230}><Tx t={118} peso={900}>PLANEJAMENTO <tspan fill={C.capacidade}>AGREGADO</tspan></Tx></Pop>
        <Pop at={T(1) - 6} ate={fimA} x={960} y={420} dy={100}>
          <path d="M 0 0 L -80 380 H 80 Z" fill={C.linha} />
          <g transform={`rotate(${ang})`}>
            <rect x={-470} y={-12} width={940} height={24} rx={12} fill="#fff" />
            {[[-1, "PRODUÇÃO", C.capacidade], [1, "DEMANDA", C.demanda]].map(([s, t, cor]) => (
              <g key={t} transform={`translate(${s * 450} 0) rotate(${-ang})`}>
                <path d="M 0 0 L -150 170 H 150 Z" fill="none" stroke={C.suave} strokeWidth={5} />
                <path d="M -190 170 H 190 Q 170 260 0 260 Q -170 260 -190 170 Z" fill={cor} /><Tx y={228} t={42} peso={900} cor={C.escuro}>{t}</Tx>
              </g>
            ))}
          </g>
        </Pop>
        <Pop at={T(1, 0.62)} ate={fimA} x={960} y={870}><Cartao w={560} h={92} cor={C.estoque} r={46}><Tx y={18} t={50} cor={C.escuro} peso={900}>6 a 12 meses</Tx></Cartao></Pop>

        <Pop at={T(2)} ate={T(3) - 4} x={960} y={560}><Tx t={130} peso={900}>Por que “agregado”?</Tx></Pop>
        {f >= T(3) - 2 && f < fimB + 9 && (
          <g opacity={rampa(fimB, fimB + 9, 1, 0)}>
            {[...Array(10)].map((_, j) => (
              <Pop key={j} at={T(3) + j * 2} x={960 + ((j % 5) - 2) * (290 - 215 * k)} y={400 + Math.floor(j / 5) * (290 - 200 * k) + k * 100} dy={90}>
                <Sorvete e={1.3 - 0.85 * k} cor={SABORES[(j * 2 + 1) % 5]} />
              </Pop>
            ))}
            <g opacity={k} transform={`translate(960 ${670}) scale(${0.95 + (1 - k)})`}><Fabrica e={2} f={f} /></g>
            <Pop at={zoom + 14} x={960} y={190}><Tx t={82} peso={900}>CAPACIDADE <tspan fill={C.capacidade}>TOTAL</tspan></Tx></Pop>
          </g>
        )}
        <Pop at={T(5)} ate={T(6) - 4} x={960} y={430}><Tx t={86} peso={900}>Atender a <tspan fill={C.demanda}>demanda</tspan></Tx><Tx t={86} y={110} peso={900}>com os recursos que existem</Tx></Pop>
        <Pop at={T(5, 0.65)} ate={T(6) - 4} x={960} y={700}><Cartao w={760} h={120} cor={C.bom} r={60}><Tx y={22} t={62} cor={C.escuro} peso={900}>custo mínimo</Tx></Cartao></Pop>
        <Pop at={T(6)} x={960} y={230}><Tx t={76} peso={900}>Ele define os níveis de:</Tx></Pop>
        {[["Mão de obra", "quantas pessoas", 0.35, C.equipe, "equipe"], ["Cadência", "peças por tempo", 0.58, C.capacidade, "extra"], ["Estoque", "quanto guardar", 0.8, C.estoque, "estoque"]].map(([t, s, q, cor, n], j) => (
          <Pop key={t} at={T(6, q)} x={380 + j * 580} y={580} dy={140}>
            <Cartao w={520} h={480} borda={cor}><g transform="translate(0 -90) scale(1.8)"><Icone n={n} f={f} /></g><Tx y={105} t={56} peso={900}>{t}</Tx><Tx y={170} t={38} peso={600} cor={C.suave}>{s}</Tx></Cartao>
          </Pop>
        ))}
      </Palco>
      <Som s="ding" at={3} /><Som s="pop" at={T(3)} /><Som s="impacto" at={zoom + 8} v={0.3} /><Som s="ding" at={T(5, 0.65)} />
      <Som s="pop" at={T(6, 0.35)} /><Som s="pop" at={T(6, 0.58)} /><Som s="pop" at={T(6, 0.8)} />
    </>
  );
};

export const Mapa = () => {
  const { f, T, rampa } = useTempo();
  const No = ({ x, y, t, s, at, cor, w = 470 }) => (
    <Pop at={at} x={x} y={y}><Cartao w={w} h={130} cor={cor || C.painel} borda={cor ? undefined : C.linha}><Tx y={s ? -2 : 15} t={42} cor={cor ? C.escuro : C.texto} peso={900}>{t}</Tx>{s && <Tx y={42} t={32} peso={600} cor={cor ? C.escuro : C.suave}>{s}</Tx>}</Cartao></Pop>
  );
  const Seta = ({ d, at, cor = C.suave }) => (
    <g opacity={f >= at ? 1 : 0}>
      <path d={d} pathLength={1} stroke={cor} strokeWidth={8} fill="none" strokeDasharray={1} strokeDashoffset={1 - rampa(at, at + 14)} />
      <path d={d} stroke="#fff" strokeWidth={8} fill="none" strokeDasharray="4 60" strokeLinecap="round" strokeDashoffset={-f * 4} opacity={rampa(at + 14, at + 20) * 0.9} />
    </g>
  );
  return (
    <>
      <Palco>
        <Seta d="M 380 270 L 860 440" at={T(1, 0.2)} /><Seta d="M 960 270 V 430" at={T(1, 0.5)} /><Seta d="M 1540 270 L 1060 440" at={T(1, 0.75)} />
        <Seta d="M 860 540 L 480 640" at={T(2)} cor={C.capacidade} /><Seta d="M 420 720 V 800" at={T(2, 0.65)} cor={C.capacidade} />
        <Seta d="M 1060 540 L 1440 640" at={T(3)} cor={C.bom} /><Seta d="M 1500 720 V 800" at={T(3, 0.6)} cor={C.bom} />
        <No x={380} y={220} t="Corporativo" s="estratégia da empresa" at={T(1, 0.12)} /><No x={960} y={220} t="Externo" s="condições externas" at={T(1, 0.42)} /><No x={1540} y={220} t="Demanda" s="projeções" at={T(1, 0.68)} />
        <Pop at={2} x={960} y={490}><g transform={`scale(${1 + Math.sin(f / 12) * 0.015})`}><Cartao w={800} h={150} cor={C.capacidade}><Tx y={18} t={52} cor={C.escuro} peso={900}>Planejamento agregado</Tx></Cartao></g></Pop>
        <No x={420} y={680} t="MPS" s="plano mestre de produção" at={T(2, 0.2)} w={560} /><No x={420} y={850} t="MRP" s="materiais" at={T(2, 0.75)} />
        <No x={1500} y={680} t="Mão de obra semanal" s="serviços" at={T(3, 0.25)} w={600} /><No x={1500} y={850} t="Programa diário" at={T(3, 0.7)} />
      </Palco>
      {[[1, .12], [1, .42], [1, .68], [2, .2], [2, .75], [3, .25], [3, .7]].map(([a, b]) => <Som key={`${a}${b}`} s="pop" at={T(a, b)} v={0.25} />)}
    </>
  );
};

export const Botoes = () => {
  const { f, T } = useTempo();
  const Botao = ({ x, cor, t, n, at, itens, fala }) => {
    const press = f >= at ? Math.max(0, 1 - Math.abs(f - at - 5) / 5) : 0;
    return (
      <g transform={`translate(${x} 0)`}>
        <Pop at={T(0, 0.55) + n * 5} y={330} dy={200}>
          <ellipse cy={56} rx={210} ry={66} fill={C.linha} />
          <g transform={`translate(0 ${press * 34})`}><path d="M -165 0 V 48 A 165 50 0 0 0 165 48 V 0 Z" fill={cor} opacity={0.6} /><ellipse rx={165} ry={50} fill={cor} /><Tx y={24} t={70} peso={900} cor={C.escuro}>{n}</Tx></g>
        </Pop>
        <Pop at={at + 4} y={522}><Tx t={64} peso={900} cor={cor}>{t}</Tx></Pop>
        {itens.map(([ic, tx], j) => (
          <Pop key={tx} at={T(fala, j / itens.length)} x={(j % 2 ? 1 : -1) * 215} y={640 + Math.floor(j / 2) * 176} dy={60}>
            <Cartao w={410} h={156}><g transform="translate(-130 0) scale(.85)"><Icone n={ic} f={f} /></g><Tx x={-55} y={13} t={35} a="start">{tx}</Tx></Cartao>
          </Pop>
        ))}
      </g>
    );
  };
  return (
    <>
      <Palco>
        <Pop at={2} ate={T(5) - 4} x={960} y={190}><Tx t={70} peso={900}>Demanda ≠ capacidade?</Tx></Pop>
        <Pop at={T(5)} x={960} y={190}><Tx t={70} peso={900} cor={C.estoque}>Todo botão tem um preço</Tx></Pop>
        <Botao n={1} x={490} cor={C.capacidade} t="OFERTA" at={T(1)} fala={2} itens={[["estoque", "Estoque"], ["equipe", "Contratar"], ["extra", "Hora extra"], ["sub", "Subcontratar"]]} />
        <Botao n={2} x={1430} cor={C.demanda} t="DEMANDA" at={T(3)} fala={4} itens={[["promo", "Promoção"], ["moeda", "Desconto"], ["campanha", "Campanha"]]} />
        {f > T(5) && [...Array(9)].map((_, k) => <Moeda key={k} x={150 + k * 205} y={-60 + ((f - T(5)) * 13 + k * 190) % 1250} e={0.8} />)}
      </Palco>
      <Som s="impacto" at={T(1) + 3} v={0.4} /><Som s="impacto" at={T(3) + 3} v={0.4} /><Som s="ding" at={T(5)} />
      {[0, 1, 2, 3].map((j) => <Som key={j} s="pop" at={T(2, j / 4)} v={0.22} />)}{[0, 1, 2].map((j) => <Som key={j} s="pop" at={T(4, j / 3)} v={0.22} />)}
    </>
  );
};

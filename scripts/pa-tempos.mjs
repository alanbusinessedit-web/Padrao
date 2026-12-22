// Estima os tempos de cada fala (sem áudio) e grava tempos.json.
// Quando houver narração, tempos.json passa a trazer os tempos reais das falas
// e os arquivos de áudio de cada ato; as animações acompanham sozinhas.
import fs from "node:fs";
const dir = "src/planejamento-agregado";
const r = JSON.parse(fs.readFileSync(`${dir}/roteiro.json`));
const CPS = 15.5, PAUSA_FALA = 0.28, PAUSA_CENA = 0.7;
let t = 0.3;
const cenas = {};
for (const ato of r.atos) for (const c of ato.cenas) {
  const inicio = t - 0.3;
  const falas = c.falas.map(([f]) => {
    const txt = f.replace(/\[.*?\]\s*/g, "");
    const d = Math.max(1.1, txt.length / CPS + (txt.match(/\.\.\./g) || []).length * 0.6);
    const ini = t; t += d; const fim = t; t += PAUSA_FALA;
    return [+ini.toFixed(3), +fim.toFixed(3)];
  });
  t += PAUSA_CENA - PAUSA_FALA;
  cenas[c.id] = { inicio: +inicio.toFixed(3), falas };
}
fs.writeFileSync(`${dir}/tempos.json`, JSON.stringify({ total: +(t + 1.2).toFixed(3), audios: [], cenas }, null, 1));
console.log("duração", t.toFixed(1), "s; caracteres p/ TTS:", r.atos.map(a => a.cenas.flatMap(c => c.falas.map(f => f[0])).join(" ").length));

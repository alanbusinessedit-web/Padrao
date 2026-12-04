# -*- coding: utf-8 -*-
"""Gera a video aula: slides (Pillow) + narracao (Piper TTS) + montagem (ffmpeg).

Uso: python3 build.py <modelo.onnx> <pasta_saida>
"""
import os
import re
import subprocess
import sys
import wave

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from roteiro import SLIDES, QUIZ, CLOSING  # noqa: E402

W, H = 1920, 1080
BG = (13, 24, 41)
PANEL = (22, 38, 61)
PANEL2 = (30, 50, 80)
TEAL = (50, 188, 173)
YELLOW = (255, 200, 87)
WHITE = (244, 246, 250)
MUTED = (150, 168, 196)
DIM = (110, 126, 150)
GREEN = (61, 220, 132)
RED = (255, 107, 107)
FONT_DIR = "/usr/share/fonts/opentype/inter/"
_fc = {}


def F(size, weight="Regular"):
    key = (size, weight)
    if key not in _fc:
        _fc[key] = ImageFont.truetype(FONT_DIR + f"Inter-{weight}.otf", size)
    return _fc[key]


def wrap(draw, text, font, maxw):
    lines = []
    for para in text.split("\n"):
        words, cur = para.split(), ""
        for w_ in words:
            t = (cur + " " + w_).strip()
            if draw.textlength(t, font=font) <= maxw:
                cur = t
            else:
                if cur:
                    lines.append(cur)
                cur = w_
        lines.append(cur)
    return lines


def text_block(draw, xy, text, font, fill, maxw, spacing=1.25):
    x, y = xy
    lh = int(font.size * spacing)
    lines = wrap(draw, text, font, maxw)
    for ln in lines:
        draw.text((x, y), ln, font=font, fill=fill)
        y += lh
    return y, len(lines) * lh


def block_h(draw, text, font, maxw, spacing=1.25):
    return len(wrap(draw, text, font, maxw)) * int(font.size * spacing)


def base(section, title, progress):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    # faixa decorativa
    d.rectangle([0, 0, 14, H], fill=TEAL)
    # secao
    sf = F(28, "SemiBold")
    tw = d.textlength(section.upper(), font=sf)
    d.rounded_rectangle([90, 60, 90 + tw + 48, 112], 26, fill=PANEL2)
    d.text((114, 70), section.upper(), font=sf, fill=TEAL)
    y = 140
    if title:
        tf = F(64, "Bold")
        y, _ = text_block(d, (90, 140), title, tf, WHITE, W - 180, 1.15)
        y += 20
    # rodape
    d.rectangle([90, H - 52, W - 90, H - 46], fill=PANEL2)
    d.rectangle([90, H - 52, 90 + int((W - 180) * progress), H - 46], fill=TEAL)
    d.text((90, H - 40), "Aula · Pix Pensão (Lei 15.479/2026)", font=F(22, "Medium"), fill=DIM)
    return im, d, y


def bullet_list(d, y0, items, k, x=110, maxw=W - 300, ymax=H - 90, number=False, color_last=TEAL):
    """Desenha itens revelados ate k, com auto-ajuste de fonte."""
    texts = [t for t, _ in items]
    for size in (48, 44, 40, 36, 33, 30, 27):
        f = F(size, "Medium")
        gap = int(size * 0.55)
        total = sum(block_h(d, t, f, maxw) + gap for t in texts)
        if y0 + total <= ymax:
            break
    y = y0
    for i, t in enumerate(texts):
        hgt = block_h(d, t, f, maxw)
        if i < k:
            last = i == k - 1
            col = WHITE if last else MUTED
            mk = color_last if last else DIM
            if number:
                r = int(size * 0.62)
                cx, cy = x + r, y + int(size * 0.62)
                d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=mk)
                nf = F(int(size * 0.7), "Bold")
                s = str(i + 1)
                d.text((cx - d.textlength(s, font=nf) / 2, cy - nf.size * 0.62), s, font=nf, fill=BG)
            else:
                d.rounded_rectangle([x, y + size * 0.28, x + 18, y + size * 0.28 + 18], 5, fill=mk)
            text_block(d, (x + (int(size * 1.6) if number else 48), y), t, f, col, maxw)
        y += hgt + gap
    return y


def render(slide, k, progress, extra=None):
    t = slide["type"]
    if t == "title":
        im = Image.new("RGB", (W, H), BG)
        d = ImageDraw.Draw(im)
        d.rectangle([0, 0, W, 10], fill=TEAL)
        d.ellipse([W - 620, -260, W + 260, 620], fill=PANEL)
        d.ellipse([W - 430, -80, W + 80, 430], fill=PANEL2)
        sf = F(30, "SemiBold")
        d.text((140, 300), slide["section"].upper(), font=sf, fill=TEAL)
        y, _ = text_block(d, (140, 350), slide["title"], F(120, "ExtraBold"), WHITE, W - 600, 1.1)
        y, _ = text_block(d, (140, y + 20), slide["subtitle"], F(48, "Medium"), YELLOW, W - 500)
        d.rectangle([140, y + 40, 260, y + 48], fill=TEAL)
        text_block(d, (140, y + 80), slide.get("foot", ""), F(32, "Regular"), MUTED, W - 400)
        d.rectangle([0, H - 10, int(W * progress), H], fill=TEAL)
        return im

    im, d, y = base(slide["section"], slide.get("title"), progress)

    if t == "bullets":
        bullet_list(d, y + 10, slide["items"], k)

    elif t == "questions":
        items = slide["items"]
        cw, ch, gx, gy = (W - 180 - 40) // 2, 170, 40, 30
        for i, (txt, _) in enumerate(items):
            r, c = divmod(i, 2)
            x0, y0 = 90 + c * (cw + gx), y + 20 + r * (ch + gy)
            if i < k:
                last = i == k - 1
                d.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], 22, fill=PANEL2 if last else PANEL,
                                    outline=TEAL if last else None, width=4)
                d.ellipse([x0 + 30, y0 + 45, x0 + 110, y0 + 125], fill=TEAL if last else DIM)
                qf = F(52, "Bold")
                d.text((x0 + 70 - d.textlength("?", font=qf) / 2, y0 + 52), "?", font=qf, fill=BG)
                ff = F(40, "SemiBold")
                hh = block_h(d, txt, ff, cw - 170)
                text_block(d, (x0 + 140, y0 + (ch - hh) / 2), txt, ff, WHITE if last else MUTED, cw - 170)
            else:
                d.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], 22, outline=PANEL2, width=3)

    elif t == "stats":
        items = slide["items"]
        cw, ch, gx, gy = (W - 180 - 40) // 2, 340, 40, 36
        for i, (big, lab, _) in enumerate(items):
            r, c = divmod(i, 2)
            x0, y0 = 90 + c * (cw + gx), y + 10 + r * (ch + gy)
            if i < k:
                last = i == k - 1
                d.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], 26, fill=PANEL2 if last else PANEL)
                d.rectangle([x0, y0 + 30, x0 + 10, y0 + ch - 30], fill=YELLOW if last else DIM)
                d.text((x0 + 50, y0 + 40), big, font=F(104, "ExtraBold"), fill=YELLOW if last else WHITE)
                text_block(d, (x0 + 50, y0 + 185), lab, F(34, "Medium"), WHITE if last else MUTED, cw - 90)
            else:
                d.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], 26, outline=PANEL2, width=3)

    elif t == "macete":
        # selo
        bf = F(30, "ExtraBold")
        label = "MACETE" if slide["section"] == "Macete" else slide["section"].upper()
        tw = d.textlength(label, font=bf)
        d.rounded_rectangle([W - 90 - tw - 60, 60, W - 90, 114], 27, fill=YELLOW)
        d.text((W - 90 - tw - 30, 70), label, font=bf, fill=BG)
        bigf = F(62, "ExtraBold")
        lines = wrap(d, slide["big"], bigf, W - 300)
        bh = len(lines) * 76 + (60 if slide.get("sub") else 0) + 70
        d.rounded_rectangle([90, y, W - 90, y + bh], 28, fill=(48, 42, 20), outline=YELLOW, width=4)
        yy = y + 35
        for ln in lines:
            d.text(((W - d.textlength(ln, font=bigf)) / 2, yy), ln, font=bigf, fill=YELLOW)
            yy += 76
        if slide.get("sub"):
            sf = F(40, "MediumItalic")
            s = slide["sub"]
            d.text(((W - d.textlength(s, font=sf)) / 2, yy + 5), s, font=sf, fill=WHITE)
        bullet_list(d, y + bh + 40, slide["items"], k, color_last=YELLOW)

    elif t == "example":
        bf = F(30, "ExtraBold")
        tw = d.textlength("EXEMPLO", font=bf)
        d.rounded_rectangle([W - 90 - tw - 60, 60, W - 90, 114], 27, fill=TEAL)
        d.text((W - 90 - tw - 30, 70), "EXEMPLO", font=bf, fill=BG)
        d.rounded_rectangle([90, y, W - 90, H - 80], 28, fill=PANEL)
        bullet_list(d, y + 40, slide["items"], k, x=130, maxw=W - 400, ymax=H - 110, number=True)

    elif t == "flow":
        items = slide["items"]
        n = len(items)
        avail = H - 90 - y
        rh = min(120, (avail - (n - 1) * 22) // n)
        for i, (lab, desc, _) in enumerate(items):
            y0 = y + i * (rh + 22)
            if i < k:
                last = i == k - 1
                col = YELLOW if lab in ("TRAVA", "FALA", "PENHORA", "TRANSFERE") else TEAL
                if lab == "Plano B":
                    col = RED
                d.rounded_rectangle([90, y0, W - 90, y0 + rh], 20, fill=PANEL2 if last else PANEL,
                                    outline=col if last else None, width=4)
                d.rounded_rectangle([110, y0 + 16, 440, y0 + rh - 16], 16, fill=col if last else DIM)
                lf = F(38, "ExtraBold")
                d.text((275 - d.textlength(lab, font=lf) / 2, y0 + rh / 2 - 24), lab, font=lf, fill=BG)
                df = F(36, "Medium")
                hh = block_h(d, desc, df, W - 620, 1.2)
                text_block(d, (480, y0 + (rh - hh) / 2), desc, df, WHITE if last else MUTED, W - 620, 1.2)
                if i < n - 1 and i + 1 < k:
                    d.polygon([(265, y0 + rh + 2), (285, y0 + rh + 2), (275, y0 + rh + 20)], fill=DIM)
            else:
                d.rounded_rectangle([90, y0, W - 90, y0 + rh], 20, outline=PANEL2, width=3)

    elif t == "compare":
        cw = (W - 180 - 50) // 2
        for side, (head, lines) in enumerate([slide["left"], slide["right"]]):
            x0 = 90 + side * (cw + 50)
            col = GREEN if side == 0 else RED
            if "estratégica" in head:
                col = YELLOW
            shown = k >= side + 1
            if shown:
                d.rounded_rectangle([x0, y, x0 + cw, H - 80], 26, fill=PANEL)
                d.rounded_rectangle([x0, y, x0 + cw, y + 100], 26, fill=col)
                d.rectangle([x0, y + 70, x0 + cw, y + 100], fill=col)
                hf = F(42, "ExtraBold")
                d.text((x0 + 40, y + 26), head, font=hf, fill=BG)
                yy = y + 140
                for ln in lines:
                    lf = F(38, "Medium")
                    d.ellipse([x0 + 40, yy + 14, x0 + 56, yy + 30], fill=col)
                    yy2, hh = text_block(d, (x0 + 80, yy), ln, lf, WHITE, cw - 120)
                    yy = yy2 + 22
            else:
                d.rounded_rectangle([x0, y, x0 + cw, H - 80], 26, outline=PANEL2, width=3)

    elif t == "quote":
        d.rounded_rectangle([90, y + 20, W - 90, H - 120], 30, fill=PANEL)
        d.text((150, y + 10), "“", font=F(260, "ExtraBold"), fill=TEAL)
        qf = F(68, "SemiBold")
        lines = wrap(d, slide["quote"], qf, W - 500)
        total = len(lines) * 90
        yy = y + 20 + ((H - 120 - y - 20) - total) / 2
        for ln in lines:
            d.text(((W - d.textlength(ln, font=qf)) / 2, yy), ln, font=qf, fill=WHITE)
            yy += 90

    elif t == "quiz":
        q = slide["quiz"]
        state = extra["state"]
        num = extra["num"]
        bf = F(30, "ExtraBold")
        lab = f"PERGUNTA {num}/{len(QUIZ)}"
        tw = d.textlength(lab, font=bf)
        d.rounded_rectangle([W - 90 - tw - 60, 60, W - 90, 114], 27, fill=YELLOW)
        d.text((W - 90 - tw - 30, 70), lab, font=bf, fill=BG)
        yq, _ = text_block(d, (90, 150), q["q"], F(56, "Bold"), WHITE, W - 180, 1.18)
        y = yq + 30
        letters = "ABCD"
        of = F(40, "Medium")
        oh = 100 if len(q["opts"]) > 2 else 120
        for i, o in enumerate(q["opts"]):
            y0 = y + i * (oh + 18)
            fill, outline, lc = PANEL, None, TEAL
            if state == "answer":
                if i == q["ans"]:
                    fill, outline, lc = (24, 70, 52), GREEN, GREEN
                else:
                    fill, lc = (18, 30, 48), (40, 55, 80)
            d.rounded_rectangle([90, y0, W - 90, y0 + oh], 20, fill=fill, outline=outline, width=4)
            d.ellipse([115, y0 + oh / 2 - 32, 179, y0 + oh / 2 + 32], fill=lc)
            lf = F(36, "ExtraBold")
            d.text((147 - d.textlength(letters[i], font=lf) / 2, y0 + oh / 2 - 23), letters[i], font=lf, fill=BG)
            tcol = DIM if (state == "answer" and i != q["ans"]) else WHITE
            hh = block_h(d, o, of, W - 400, 1.15)
            text_block(d, (215, y0 + (oh - hh) / 2), o, of, tcol, W - 400, 1.15)
        yb = y + len(q["opts"]) * (oh + 18) + 10
        if state == "think":
            s = extra["count"]
            cx, cy, r = W / 2, yb + 85, 70
            d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=YELLOW, width=8)
            nf = F(80, "ExtraBold")
            d.text((cx - d.textlength(str(s), font=nf) / 2, cy - 52), str(s), font=nf, fill=YELLOW)
            tf = F(30, "Medium")
            m = "Pense na sua resposta…"
            d.text((cx + r + 40, cy - 18), m, font=tf, fill=MUTED)
        elif state == "answer":
            d.rounded_rectangle([90, yb, W - 90, min(H - 75, yb + 150)], 20, fill=PANEL2)
            d.text((120, yb + 22), "✔", font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 52), fill=GREEN)
            text_block(d, (200, yb + 28), q["exp"], F(36, "SemiBold"), WHITE, W - 360, 1.2)
    return im


def build_steps():
    """Lista de passos: (slide, k, extra, fala, pausa_extra_seg, segundos_fixos)."""
    steps = []
    slides = list(SLIDES)
    for s in slides:
        t = s["type"]
        if t == "title":
            for txt in s["say"]:
                steps.append((s, 0, None, txt, 0.5, None))
            continue
        if t == "quote":
            for _, txt in s["items"]:
                steps.append((s, 0, None, txt, 0.6, None))
            continue
        if s.get("intro"):
            steps.append((s, 0, None, s["intro"], 0.4, None))
        for i, it in enumerate(s["items"]):
            steps.append((s, i + 1, None, it[-1], 0.45, None))
        if s.get("outro"):
            steps.append((s, len(s["items"]), None, s["outro"], 0.5, None))
    for n, q in enumerate(QUIZ, 1):
        s = dict(type="quiz", section="Quiz", title=None, quiz=q)
        letters = ["a", "bê", "cê", "dê"]
        opts = " ".join(f"Letra {letters[i]}: {o}" for i, o in enumerate(q["say_opts"]))
        if len(q["opts"]) == 2:
            opts = "Letra a: verdadeiro. Letra bê: falso."
        steps.append((s, 0, dict(state="ask", num=n), q["say_q"] + " " + opts, 0.3, None))
        for c in (5, 4, 3, 2, 1):
            steps.append((s, 0, dict(state="think", num=n, count=c), None, 0, 1.0))
        steps.append((s, 0, dict(state="answer", num=n), q["say_exp"], 1.0, None))
    for txt in CLOSING["say"]:
        steps.append((CLOSING, 0, None, txt, 0.6, None))
    return steps


def split_sub(text):
    parts = re.split(r"(?<=[.!?:])\s+", text.strip())
    out = []
    for p in parts:
        while len(p) > 90:
            cut = p.rfind(", ", 0, 90)
            if cut < 30:
                cut = p.rfind(" ", 0, 85)
            out.append(p[:cut + 1].strip())
            p = p[cut + 1:].strip()
        if p:
            out.append(p)
    return out


def ts(t):
    h, r = divmod(t, 3600)
    m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}"


def main():
    model, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    work = os.path.join(out, "_work")
    os.makedirs(work, exist_ok=True)
    from piper import PiperVoice, SynthesisConfig
    voice = PiperVoice.load(model)
    cfg = SynthesisConfig(length_scale=1.06, sentence_silence=0.28)

    steps = build_steps()
    n = len(steps)
    concat_v, audio_parts, subs = [], [], []
    t_cur = 0.0
    rate = None
    for i, (s, k, extra, txt, pad, fixed) in enumerate(steps):
        img = os.path.join(work, f"f{i:04d}.png")
        render(s, k, (i + 1) / n, extra).save(img)
        wav_path = os.path.join(work, f"a{i:04d}.wav")
        if txt:
            with wave.open(wav_path, "wb") as wf:
                voice.synthesize_wav(txt, wf, syn_config=cfg)
            with wave.open(wav_path, "rb") as wf:
                rate = wf.getframerate()
                speech = wf.getnframes() / rate
            dur = speech + pad
            # legendas proporcionais ao tamanho de cada frase
            chunks = split_sub(txt)
            tot = sum(len(c) for c in chunks)
            tt = t_cur
            for c in chunks:
                dd = speech * len(c) / tot
                subs.append((tt, tt + dd, c))
                tt += dd
        else:
            speech, dur = 0.0, fixed
        audio_parts.append((wav_path if txt else None, speech, dur, extra))
        concat_v.append((img, dur))
        t_cur += dur
        print(f"[{i + 1}/{n}] {dur:5.1f}s  {(txt or '(pausa)')[:60]}", flush=True)

    # ---- audio: concatena com silencios (e tique-taque no quiz)
    rate = rate or 22050
    import array
    allpcm = array.array("h")
    tick = array.array("h")
    import math
    for j in range(int(rate * 0.07)):
        env = 1 - j / (rate * 0.07)
        tick.append(int(5000 * env * math.sin(2 * math.pi * 1000 * j / rate)))
    for wav_path, speech, dur, extra in audio_parts:
        total_n = int(round(dur * rate))
        seg = array.array("h")
        if wav_path:
            with wave.open(wav_path, "rb") as wf:
                seg.frombytes(wf.readframes(wf.getnframes()))
        elif extra and extra.get("state") == "think":
            seg.extend(tick)
        seg.extend([0] * max(0, total_n - len(seg)))
        allpcm.extend(seg[:total_n])
    full_wav = os.path.join(work, "narracao.wav")
    with wave.open(full_wav, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(allpcm.tobytes())

    # ---- lista de imagens para o ffmpeg
    lst = os.path.join(work, "frames.txt")
    with open(lst, "w") as f:
        for img, dur in concat_v:
            f.write(f"file '{img}'\nduration {dur:.3f}\n")
        f.write(f"file '{concat_v[-1][0]}'\n")

    srt = os.path.join(out, "aula-pix-pensao.srt")
    with open(srt, "w", encoding="utf-8") as f:
        for j, (a, b, c) in enumerate(subs, 1):
            f.write(f"{j}\n{ts(a)} --> {ts(b)}\n{c}\n\n")

    mp4 = os.path.join(out, "aula-pix-pensao.mp4")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst,
           "-i", full_wav, "-i", srt,
           "-map", "0:v", "-map", "1:a", "-map", "2:s",
           "-vf", "fps=24,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-tune", "stillimage", "-crf", "20",
           "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-c:s", "mov_text", "-metadata:s:s:0", "language=por",
           "-movflags", "+faststart", "-shortest", mp4]
    subprocess.run(cmd, check=True)
    print("OK", mp4, f"{t_cur / 60:.1f} min")


if __name__ == "__main__":
    main()

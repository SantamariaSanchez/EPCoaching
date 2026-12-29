# Voix de la VSL v5 (Microsoft Edge TTS). Une phrase = un fichier : chaque phrase peut
# être refaite seule, et remplacée par un enregistrement d'Emmanuel du même nom.
#   python3 scripts/voix-v5.py          -> public/v5/voix.mp3 + src/v5/voix.json
import asyncio, json, os, re, subprocess
import edge_tts
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
VOIX = os.environ.get("VOIX", "fr-FR-VivienneMultilingualNeural")
RYTHME = os.environ.get("RYTHME", "+6%")
SR = 24000
AVANT, PHRASE, SCENE, FIN = 0.35, 0.30, 0.62, 2.6   # secondes de silence
LONG = {"Tu fais attention 2 semaines, y'a un resto le samedi, et tu lâches tout.": 1.15, "On t'a juste jamais montré comment faire.": 0.8}  # le blanc avant et après la réponse
LECTURE = {"EP Coaching": "E.P. Coaching"}

async def synth(texte):
    lu = texte
    for a, b in LECTURE.items(): lu = lu.replace(a, b)
    com = edge_tts.Communicate(lu, VOIX, rate=RYTHME, boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY"))
    son, mots = b"", []
    async for c in com.stream():
        if c["type"] == "audio": son += c["data"]
        elif c["type"] == "WordBoundary": mots.append((c["text"], c["offset"] / 1e7, (c["offset"] + c["duration"]) / 1e7))
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", "-", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], input=son, capture_output=True, check=True).stdout
    return pcm, mots

def cale(texte, mots):
    """Le temps de chaque mot affiché (la voix coupe « t'as » ou « E.P. » autrement que l'écran)."""
    affiches = re.findall(r"\S+", texte)
    net = lambda s: re.sub(r"[^a-z0-9àâçéèêëîïôûùüÿœ]", "", s.lower())
    lettres = [(ch, s + (e - s) * k / max(1, len(net(m)))) for m, s, e in mots for k, ch in enumerate(net(m))]
    out, i = [], 0
    for a in affiches:
        n = net(a)
        if not n:
            out.append(out[-1] if out else 0); continue
        out.append(lettres[min(i, len(lettres) - 1)][1]); i += len(n)
    return [{"m": a, "s": round(t, 3)} for a, t in zip(affiches, out)]

async def main():
    raw = "\n".join(l for l in open(os.path.join(ROOT, "script/v5.txt"), encoding="utf8").read().splitlines() if not l.startswith("#"))
    scenes = [[l.strip() for l in b.splitlines() if l.strip()] for b in re.split(r"\n\s*\n", raw) if b.strip()]
    plat = [p for sc in scenes for p in sc]
    sons = await asyncio.gather(*(synth(p) for p in plat))
    buf, t, res, k = bytearray(), 0.0, [], 0
    def blanc(d):
        nonlocal t
        buf.extend(b"\x00" * (int(d * SR) * 2)); t += int(d * SR) / SR
    blanc(AVANT)
    for i, sc in enumerate(scenes):
        phrases = []
        debut = t if i else 0.0
        for j, p in enumerate(sc):
            pcm, mots = sons[k]; k += 1
            fin = min(len(pcm) // 2, int((mots[-1][2] + 0.10) * SR))
            deb = max(0, int((mots[0][1] - 0.03) * SR))
            phrases.append({"texte": p, "s": round(t, 3), "e": round(t + (fin - deb) / SR, 3), "mots": [{"m": w["m"], "s": round(t + w["s"] - deb / SR, 3)} for w in cale(p, mots)]})
            buf.extend(pcm[deb * 2:fin * 2]); t += (fin - deb) / SR
            blanc(LONG.get(p) or (PHRASE if j < len(sc) - 1 else SCENE if i < len(scenes) - 1 else FIN))
        res.append({"debut": round(debut, 3), "phrases": phrases})
    wav = os.path.join(ROOT, "public/v5/voix.mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-16:TP=-1.5:LRA=7", "-ar", "44100", "-b:a", "160k", wav], input=bytes(buf), check=True)
    json.dump({"duree": round(t, 3), "scenes": res}, open(os.path.join(ROOT, "src/v5/voix.json"), "w"), ensure_ascii=False, indent=1)
    print(f"{t:.1f} s"); [print(f"{s['debut']:.1f}", " / ".join(p["texte"] for p in s["phrases"])) for s in res]
asyncio.run(main())

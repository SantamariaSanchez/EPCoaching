# Range les captures de l'appli (3x, 1170 × 2532) dans public/v5/ecrans et note la couleur du haut.
# python3 scripts/ecrans-v5.py <dossier des captures>
import glob, json, os, sys
from PIL import Image
src, out = sys.argv[1] + "/", "public/v5/ecrans/"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "*.jpg"): os.remove(f)
keep = ["h-0", "k-0", "k-1", "k-2", "k-3", "c-0", "c-2", "o-1", "o-2", "o-3", "o-4", "o-j", "o-pret"] + [os.path.basename(f)[:-4] for f in sorted(glob.glob(src + "r-[0-9]*.png"))]
haut = {}
for k in keep:
    i = Image.open(src + k + ".png").convert("RGB")
    haut[k] = "#%02x%02x%02x" % i.getpixel((30, 4))
    i.resize((936, round(936 * i.height / i.width)), Image.LANCZOS).save(out + k + ".jpg", quality=90)
json.dump({"haut": haut, "saisie": [k for k in keep if k.startswith("r-")]}, open("src/v5/ecrans.json", "w"), indent=1)
print(len(keep), "écrans")

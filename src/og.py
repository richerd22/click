"""OG image + touch icon for The Click: two inks, slightly out of register."""
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageChops
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("CLICK_OUT", "/home/claude/click"); F = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", int(s))
BLUE, RED, INK = "#1f3bff", "#ff3a2f", "#0a0a10"; S = 2; Z = (1200 * S, 630 * S)
def plate(size, ink, draw):
    im = Image.new("RGB", size, "white"); draw(ImageDraw.Draw(im), ink); return im
def both(size, a, b): return ImageChops.multiply(plate(size, BLUE, a), plate(size, RED, b))
f = F("dela-gothic-one-latin-400-normal", 188 * S); drift = [0, .05, -.05, 0, .1, -.08, .02, 0, -.12]
def sheet(off, late):
    def go(d, ink):
        d.text((50 * S + off * S, 108 * S), "The Click", font=f, fill=ink)
        for n in range(9):
            x = (70 + n * 132 + (drift[n] * 132 if late else 0)) * S; d.rectangle([x, (372 if n % 4 == 0 else 404) * S, x + 27 * S, 540 * S], fill=ink)
    return go
im = both(Z, sheet(0, False), sheet(11, True)); d = ImageDraw.Draw(im); m = F("ibm-plex-mono-latin-600-normal", 22 * S); n = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((58 * S, 52 * S), "COLD.FYI DEEP DIVE NO. 38", font=m, fill=INK); d.text((58 * S, 568 * S), "CLICK.COLD.FYI" + (f"  -  {n} SOURCES" if n else ""), font=m, fill=INK)
im.resize((1200, 630), Image.LANCZOS).save(f"{OUT}/og.png")
def ic(off): return lambda d, ink: [d.rectangle([x + off * (k - 1), y, x + 120 + off * (k - 1), 600], fill=ink) for k, (x, y) in enumerate(((110, 110), (300, 250), (490, 250)))]
both((720, 720), ic(0), ic(44)).resize((180, 180), Image.LANCZOS).save(f"{OUT}/apple-touch-icon.png"); print("og ok")

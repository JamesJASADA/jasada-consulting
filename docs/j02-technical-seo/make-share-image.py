"""Builds app/opengraph-image.png and app/twitter-image.png (1200x630).

Uses the existing white-and-gold emblem (public/WhtGldEmblem.jpg) on black, scaled
uniformly (original proportions, not stretched), with the "JASADA, LLC" wordmark text.
Run from the repository root:  python3 docs/j02-technical-seo/make-share-image.py
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
GOLD = (201, 162, 39)
WHITE = (255, 255, 255)
MUTED = (200, 200, 200)

emblem = Image.open("public/WhtGldEmblem.jpg").convert("RGB")
# Trim the black matte only (uniform crop; no change to the artwork or its aspect ratio).
mask = emblem.convert("L").point(lambda p: 255 if p > 24 else 0)
emblem = emblem.crop(mask.getbbox())

target_w = 440
scale = target_w / emblem.width
emblem = emblem.resize((target_w, round(emblem.height * scale)), Image.LANCZOS)

canvas = Image.new("RGB", (W, H), (0, 0, 0))
d = ImageDraw.Draw(canvas)

georgia = "/System/Library/Fonts/Supplemental/Georgia.ttf"
title_font = ImageFont.truetype(georgia, 84)
sub_font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 26)

def text_w(text, font, tracking=0):
    return sum(font.getlength(c) + tracking for c in text) - tracking

def draw_tracked(y, text, font, fill, tracking=0):
    x = (W - text_w(text, font, tracking)) / 2
    for c in text:
        d.text((x, y), c, font=font, fill=fill)
        x += font.getlength(c) + tracking

total_h = emblem.height + 40 + 84 + 36 + 26
top = (H - total_h) // 2 - 6
canvas.paste(emblem, ((W - emblem.width) // 2, top))
y = top + emblem.height + 30
draw_tracked(y, "JASADA, LLC", title_font, WHITE, tracking=2)
y += 84 + 34
d.line([(W // 2 - 60, y), (W // 2 + 60, y)], fill=GOLD, width=3)
y += 22
draw_tracked(y, "BUSINESS CONSULTING AND TECHNOLOGY  \u00b7  ESTABLISHED 1983", sub_font, GOLD, tracking=2)

canvas.save("app/opengraph-image.png", optimize=True)
canvas.save("app/twitter-image.png", optimize=True)
print("ok", canvas.size)

#!/usr/bin/env python3
"""Generate display-size WebP variants for the site's real photography.

Card images are displayed at ~320-460px wide (2x retina ≈ 640-920px), so cards
get a 640px-wide WebP copy saved as <name>.card.webp. Full-bleed backgrounds
use a 1024px WebP copy saved as <name>.full.webp. Sources are JPEGs in
src/assets/ generated from the organization's own event photos.

Only regenerate when sources change. Requires Python + Pillow.
"""
from PIL import Image
import os

CARD_SOURCES = [
    "community_group",
    "girls_gifts",
    "gift_bags",
    "volunteer_water",
    "family_hug",
    "volunteer_team",
]
FULL_SOURCES = [
    "community_group",
    "community_gifts",
]
CARD_WIDTH = 640
CARD_QUALITY = 74
FULL_QUALITY = 78
ASSET_DIR = os.path.join(os.path.dirname(__file__), "..", "src", "assets")

for name in CARD_SOURCES:
    src = os.path.join(ASSET_DIR, f"{name}.jpg")
    im = Image.open(src).convert("RGB")
    if im.width > CARD_WIDTH:
        height = round(im.height * CARD_WIDTH / im.width)
        card = im.resize((CARD_WIDTH, height), Image.LANCZOS)
    else:
        card = im
    card_dst = os.path.join(ASSET_DIR, f"{name}.card.webp")
    card.save(card_dst, "WEBP", quality=CARD_QUALITY, method=6)
    print(f"{name:20s} card {os.path.getsize(card_dst) / 1024:7.1f} KB ({card.width}x{card.height})")

for name in FULL_SOURCES:
    src = os.path.join(ASSET_DIR, f"{name}.jpg")
    im = Image.open(src).convert("RGB")
    full_dst = os.path.join(ASSET_DIR, f"{name}.full.webp")
    im.save(full_dst, "WEBP", quality=FULL_QUALITY, method=6)
    print(f"{name:20s} full {os.path.getsize(full_dst) / 1024:7.1f} KB ({im.width}x{im.height})")

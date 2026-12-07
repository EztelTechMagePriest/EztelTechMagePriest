"""Strip metadata from source/me.jpg and write small WebP copies for both projects.

Usage: python tools/process_photo.py   (run from the folder that holds source/, profile/, site/)
"""
import io
import pathlib
import sys

from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "source" / "me.jpg"
OUTS = [ROOT / "profile" / "assets" / "me.webp", ROOT / "site" / "public" / "me.webp"]
MAX_SIDE, QUALITY, BUDGET = 480, 80, 60_000


def encode(img: Image.Image, quality: int) -> bytes:
    buf = io.BytesIO()
    # Fresh RGB pixels + no exif/icc/xmp kwargs = nothing but pixels in the output.
    img.save(buf, "WEBP", quality=quality, method=6)
    return buf.getvalue()


def main() -> None:
    with Image.open(SRC) as raw:
        exif = raw.getexif()
        print(f"source: {raw.size}, {len(exif)} EXIF tags, GPS present: {0x8825 in exif}")
        img = ImageOps.exif_transpose(raw)  # bake orientation in before dropping EXIF
        img.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        clean = Image.new("RGB", img.size)
        clean.paste(img.convert("RGB"))

    q = QUALITY
    data = encode(clean, q)
    while len(data) > BUDGET and q > 40:
        q -= 5
        data = encode(clean, q)

    for out in OUTS:
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
        with Image.open(out) as check:
            leftover = {k for k in ("exif", "icc_profile", "xmp") if check.info.get(k)}
            assert not leftover and len(check.getexif()) == 0, f"metadata left in {out}: {leftover}"
        print(f"wrote {out.relative_to(ROOT)}: {clean.size}, q={q}, {len(data)} bytes, metadata: none")


if __name__ == "__main__":
    sys.exit(main())

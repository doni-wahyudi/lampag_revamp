"""
Convert and place curated LAMPAG client assets from additional/new_assets/
into optimized .webp files under src/assets/ and public/.

Run from workspace root in Command Prompt (cmd):
    python scripts\\import_client_assets.py
"""

from pathlib import Path
import shutil
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    print("ERROR: Pillow is required. Install it with: pip install pillow")
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
SRC_ASSETS = ROOT / "src" / "assets"
HERO_DIR = SRC_ASSETS / "hero"
CLIENT_DIR = SRC_ASSETS / "client"
NEW_ASSETS = ROOT / "additional" / "new_assets"
PUBLIC_DIR = ROOT / "public"
CERT_DIR = PUBLIC_DIR / "certificates"


def backup_existing_once(src: Path, dst: Path) -> None:
    """Copy an existing asset to a preserved path only if destination does not yet exist."""
    dst.parent.mkdir(parents=True, exist_ok=True)
    if dst.exists():
        print(f"[skip backup] {dst.relative_to(ROOT)} already exists")
        return
    if not src.exists():
        print(f"[warn] backup source missing: {src.relative_to(ROOT)}")
        return
    shutil.copy2(src, dst)
    print(f"[backup] {src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")


def convert_to_webp(src: Path, dst: Path, max_width: int = 1600, quality: int = 85) -> None:
    if not src.exists():
        raise FileNotFoundError(f"Source asset not found: {src}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as img:
        img = ImageOps.exif_transpose(img)
        if img.mode not in ("RGB", "RGBA"):
            img = img.convert("RGB")
        if img.width > max_width:
            ratio = max_width / float(img.width)
            new_height = max(1, int(round(img.height * ratio)))
            img = img.resize((max_width, new_height), Image.Resampling.LANCZOS)
        img.save(dst, "WEBP", quality=quality, method=6)
    size_kb = dst.stat().st_size / 1024
    print(f"[webp] {src.name} -> {dst.relative_to(ROOT)} ({size_kb:.1f} KB)")


def create_og_image(src: Path, dst: Path, size=(1200, 630), quality: int = 86) -> None:
    if not src.exists():
        raise FileNotFoundError(f"Source asset not found: {src}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as img:
        img = ImageOps.exif_transpose(img).convert("RGB")
        fitted = ImageOps.fit(img, size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))
        fitted.save(dst, "WEBP", quality=quality, method=6)
    size_kb = dst.stat().st_size / 1024
    print(f"[og]   {src.name} -> {dst.relative_to(ROOT)} ({size_kb:.1f} KB)")


def main() -> None:
    print("=== Phase A: Preserving specialized card images before hero overwrite ===")
    backups = [
        (HERO_DIR / "services_hero.webp", CLIENT_DIR / "services_consultation_3d.webp"),
        (HERO_DIR / "home_hero.webp", CLIENT_DIR / "sector_commercial_office.webp"),
        (HERO_DIR / "portfolio_hero.webp", CLIENT_DIR / "sector_hospitality.webp"),
        (HERO_DIR / "about_hero.webp", CLIENT_DIR / "service_maintenance_detail.webp"),
    ]
    for src, dst in backups:
        backup_existing_once(src, dst)

    print("\n=== Phase B: Converting curated client assets to WebP ===")
    curated = NEW_ASSETS / "02-Curated Images"
    all_raw = NEW_ASSETS / "01-All"

    conversions = [
        # Slide 7: Homepage Hero - Lampag Dortmund factory exterior
        (curated / "Lampag factory exterior with loading bays (1).png", HERO_DIR / "home_hero.webp", 1600),
        # Slide 8: Homepage About project - Nighttime diamond-lit facade
        (curated / "Nighttime diamond-lit facade (1).png", CLIENT_DIR / "home_about_project.webp", 1400),
        # Slide 11 / Page 2: About Us Hero - Lampag Dortmund interior production hall
        (curated / "20261119_112552.jpg", HERO_DIR / "about_hero.webp", 1600),
        # Slide 14 / Page 4: Services Hero - Lampag Dortmund engineering team at work
        (curated / "Three colleagues at work.png", HERO_DIR / "services_hero.webp", 1600),
        # Slide 19 / Page 5: Products Hero & Phase 05 - Schueco AF 500 CNC center
        (curated / "20261119_113120.jpg", HERO_DIR / "products_hero.webp", 1600),
        # Slide 25 / Page 6: Portfolio Hero - Bentley showroom facade
        (curated / "Crisp Bentley Showroom Street Scene.png", HERO_DIR / "portfolio_hero.webp", 1600),
        # Slide 28 / Page 7: Contact Hero - Lampag HQ Dortmund facade sign
        (curated / "Industrial Facade with LAMPAG Sign.png", HERO_DIR / "contact_hero.webp", 1600),
        # Enriched facility, conference room & craftsmanship photos
        (curated / "Brightened Lampag Conference Room.png", CLIENT_DIR / "hq_conference_room.webp", 1400),
        (all_raw / "20261119_112608.jpg", CLIENT_DIR / "factory_hall_overview.webp", 1600),
        (all_raw / "20261119_112902.jpg", CLIENT_DIR / "factory_cnc_profile_line.webp", 1200),
        (all_raw / "20261119_113406.jpg", CLIENT_DIR / "factory_frame_assembly.webp", 1200),
    ]
    for src, dst, max_w in conversions:
        convert_to_webp(src, dst, max_width=max_w)

    # Update OpenGraph preview image with real Lampag Dortmund factory (1200x630)
    create_og_image(
        curated / "Lampag factory exterior with loading bays (1).png",
        PUBLIC_DIR / "og-image.webp",
    )

    print("\n=== Phase C: Copying Schuco Carbon Control Certificate PDF ===")
    cert_src = NEW_ASSETS / "03-Carbon Certificate" / "CaCo-Umstellung Alugroup GmbH.pdf"
    cert_dst = CERT_DIR / "schueco-carbon-control.pdf"
    if not cert_src.exists():
        raise FileNotFoundError(f"Certificate PDF not found: {cert_src}")
    cert_dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(cert_src, cert_dst)
    print(f"[pdf]  {cert_src.name} -> {cert_dst.relative_to(ROOT)} ({cert_dst.stat().st_size / 1024:.1f} KB)")

    print("\nDone! All curated client assets are ready in src/assets/ and public/.")


if __name__ == "__main__":
    main()

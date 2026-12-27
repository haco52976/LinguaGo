#!/usr/bin/env python3
"""
Generate unique, content-matched WebP cover illustrations for all 176 LinguaGo Reading articles
locally on NVIDIA GPU using Hugging Face Diffusers (stabilityai/sdxl-turbo, fp16).

Usage:
  python generate_reading_covers.py --limit 4           # Generate first 4 for visual inspection
  python generate_reading_covers.py --limit 0           # Generate all remaining 176 covers
  python generate_reading_covers.py --ids 362,364,246   # Regenerate specific MaBH IDs
  python generate_reading_covers.py --force --limit 4   # Overwrite existing files
"""

from __future__ import annotations

import argparse
import json
import os
import re
import time
from pathlib import Path

import psycopg2
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")

# Always store Hugging Face weights on D: workspace cache (never fill C: drive!)
HF_CACHE_DIR = ROOT / ".hf_cache"
HF_CACHE_DIR.mkdir(parents=True, exist_ok=True)
os.environ.setdefault("HF_HOME", str(HF_CACHE_DIR))
os.environ.setdefault("HF_HUB_CACHE", str(HF_CACHE_DIR / "hub"))
os.environ.setdefault("HF_XET_CACHE", str(HF_CACHE_DIR / "xet"))
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")

OUT_DIR = ROOT / "database" / "media" / "reading-covers"
MODEL_ID = os.environ.get("SDXL_TURBO_MODEL", "stabilityai/sdxl-turbo")

# Keyword-to-visual-scene enrichment rules (checked against title + passage)
# Strict word boundaries (\b) prevent false substring hits (e.g. "cat" in "location").
SCENE_RULES: list[tuple[str, str]] = [
    (r"\b(soyuz|space\s+capsule|astronaut|orbit|space\s+ship)\b", "space capsule landing on a wide grassy steppe under a bright sky-blue horizon"),
    (r"\b(comic-?con|marvel|superhero|cinema|movie)\b", "vibrant cinema festival hall with warm spotlights and movie enthusiasts"),
    (r"\b(tennis|nadal|clay-court|racket)\b", "sunlit clay tennis court mid-match with a player serving and spectators"),
    (r"\b(football|soccer|striker|arsenal|stadium)\b", "lush green football stadium pitch with players under crisp daylight"),
    (r"\b(schumacher|f1|formula\s*1|rehabilitation)\b", "serene sunlit Swiss alpine lakeside terrace overlooking mountains and calm water"),
    (r"\b(washington,?\s*d\.?c|monument|capitol)\b", "sunny tree-lined Washington avenue with white neoclassical monuments"),
    (r"\b(los\s+angeles|california|palm\s+tree)\b", "sunlit California coastal boulevard lined with palm trees, cafes, and ocean breeze"),
    (r"\b(kitchen|cook|cooking|eggs|breakfast|blender|noodle|dumpling|culinary)\b", "warm sunlit kitchen counter with fresh cooking ingredients, blue pot, and bowls"),
    (r"\b(dishwasher|washing\s+machine|laundry)\b", "sleek modern open-plan kitchen with a built-in dishwasher and sparkling plates"),
    (r"\b(catering|lunch\s+box|sandwich|salad|cafe|coffee\s+shop|bakery|restaurant)\b", "inviting gourmet office lunch spread with artisan boxes, sandwiches, and warm tea"),
    (r"\b(cathedral|city\s+flat|two-bedroom|apartment|sofa|furniture|showroom)\b", "bright sunlit city apartment living room with cozy sofas and skyline window"),
    (r"\b(car\s+company|car\s+sales|dealership|automobile|vehicles?)\b", "bright modern car dealership showroom with sleek vehicles and smiling advisors"),
    (r"\b(mountain|mountains|cottage|flower\s+garden|small\s+house|backyard)\b", "charming cozy house with a blooming garden and blue mountain peaks behind"),
    (r"\b(bathroom|nail\s+in|wall\s+repair|renovation|woodcraft|carpenter)\b", "tidy sunlit home workshop and room renovation with wooden tools and paint"),
    (r"\b(rose\s+queen|parade|contest|trophy|green\s+business\s+award)\b", "cheerful sunny outdoor celebration stage with flowers, ribbons, and golden trophy"),
    (r"\b(stray\s+animal|puppy|kitten|dog|cat|veterinarian)\b", "heartwarming sunlit street corner where a young person helps a cute stray kitten"),
    (r"\b(supermarket|grocery|refrigerator|fabrics|clothing\s+store)\b", "bright organized supermarket aisle filled with fresh produce and colorful shelves"),
    (r"\b(elevator|lift\s+inspection|facilities\s+team|water\s+main|industrial\s+park)\b", "friendly building engineer inspecting a bright glass-and-steel office lobby"),
    (r"\b(typhoon|storm|rainstorm|weather\s+bureau)\b", "cozy office window looking out at windswept trees and rain clouds as staff prepare"),
    (r"\b(parking\s+lot|car\s+park|parking\s+permit|garage\s+resurfacing)\b", "clean sunlit corporate parking lot with freshly painted sky-blue lane markings"),
    (r"\b(electric\s+bus|airport\s+shuttle|commute|transit\s+authority|train\s+station)\b", "sleek sky-blue electric city bus gliding along a sunlit tree-lined boulevard"),
    (r"\b(ferry|island|harbor|harbour|maritime|pier|summer\s+vacation|beach)\b", "scenic coastal harbor pier with a white ferry gliding across sparkling blue water"),
    (r"\b(courier|delivery|shipment|freight|logistics|cargo|warehouse|fulfilment|storage)\b", "bright organized logistics hub with stacked parcels, friendly courier, and delivery van"),
    (r"\b(solar\s+panel|solar\s+services|rooftop|renewable)\b", "technicians installing gleaming blue solar panels on a sunny rooftop overlooking hills"),
    (r"\b(pottery|ceramic|ceramics|kiln|science\s+museum|exhibit)\b", "warm sunlit ceramic pottery studio with handcrafted vases and wooden shelves"),
    (r"\b(portraits|photographer|camera\s+studio)\b", "bright photography studio with softbox lights, camera tripod, and smiling team"),
    (r"\b(library|bookshelves|college\s+student|professor|spreadsheet|workshop|course|attend\s+a\s+class)\b", "cozy sunlit university library and study room with bookshelves, notebooks, and laptops"),
    (r"\b(recycling|sorting\s+stations|clean-?up|riverbank|volunteer)\b", "smiling volunteers along a clean sunlit riverbank park with blue recycling bins"),
    (r"\b(phishing|security|cloudvault|cloud\s+storage|software|analytics|livechat|online\s+chat)\b", "crisp modern workspace desk with laptop, coffee mug, indoor plant, and bright window"),
    (r"\b(relocation|floor\s+move|moving\s+boxes|coworking|desks\s+available|lease|real\s+estate)\b", "bright sunlit modern office floor with neatly stacked moving boxes and glass walls"),
    (r"\b(travel\s+mug|insulated|thermos)\b", "sleek insulated stainless travel mug on a wooden desk beside a sunlit window"),
    (r"\b(sports\s+hall|gym|health\s+check|fitness)\b", "bright airy community indoor sports hall with wooden floor and skylight windows"),
    (r"\b(exhibitor|expo|forum|conference|keynote)\b", "lively sunlit exhibition hall and conference stage with modern display booths"),
    (r"\b(architect|blueprints|drafting)\b", "architect sunlit drafting desk with rolled blueprints and a scale building model"),
    (r"\b(music\s+buying|vinyl|headphones|concert|trends\s+report)\b", "cozy sunlit desk with stylish headphones, vinyl records, and music notebook"),
    (r"\b(factory|manufacturing|components|tariffs|tires)\b", "clean modern industrial design facility and harbor cranes under a bright sky"),
    (r"\b(stationery|print\s+studio|brochure|invoice|office\s+supplies|meeting|memo|policy|hiring|team\s+chat|remote\s+work)\b", "bright modern office desk with tidy stationery, laptop, coffee cup, and colleagues"),
]


def strip_prefix(title: str) -> str:
    return re.sub(r"^(?:CEFR\s+[A-Z]\d|Part\s+[67])\s*#\d+\s*·\s*", "", title).strip()


def clean_excerpt(raw_json: str) -> str:
    try:
        data = json.loads(raw_json)
        text = data.get("passage") or " ".join(data.get("sentences") or [])
    except Exception:
        text = raw_json
    # Remove headers, placeholders, markdown
    text = re.sub(r"\*{1,2}", "", text)
    text = re.sub(r"_\(\d+\)_", " ", text)
    text = re.sub(r"\b(TO|FROM|DATE|SUBJECT|DEAR)\s*:?[^\n]{0,60}", " ", text, flags=re.IGNORECASE)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:260]


def build_prompt(mabh: int, title: str, raw_json: str) -> str:
    clean_title = strip_prefix(title)
    excerpt = clean_excerpt(raw_json)
    haystack = f"{clean_title}. {excerpt}".lower()

    matched_scene = None
    for pattern, scene_desc in SCENE_RULES:
        if re.search(pattern, haystack, flags=re.IGNORECASE):
            matched_scene = scene_desc
            break

    if not matched_scene:
        matched_scene = "a peaceful everyday lifestyle and modern workspace scene with warm daylight and natural details"

    # Extract concise visual anchor (<= 6 words) so total prompt stays <= 60 CLIP tokens!
    visual_anchor = re.sub(r"[0-9#@$%&*()\[\]{}:;\"'—–\-]+", " ", clean_title)
    visual_anchor = " ".join(visual_anchor.split()[:6])

    angles = [
        "morning sunlight",
        "bright afternoon daylight",
        "warm golden daylight",
        "soft pastel daylight",
    ]
    angle = angles[mabh % len(angles)]

    prompt = (
        f"Editorial ink-line and watercolor illustration of {matched_scene}, "
        f"{visual_anchor}, {angle}, sky-blue and cream pastel palette, "
        f"fine dark outlines, clean composition, no text, no letters"
    )
    return prompt


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate unique Reading covers with SDXL-Turbo on CUDA")
    parser.add_argument("--limit", type=int, default=4, help="Max covers to generate (0 = all 176)")
    parser.add_argument("--ids", type=str, default="", help="Comma-separated MaBH IDs to target")
    parser.add_argument("--force", action="store_true", help="Overwrite existing .webp files")
    parser.add_argument("--width", type=int, default=640, help="Output image width (multiple of 16)")
    parser.add_argument("--height", type=int, default=400, help="Output image height (multiple of 16)")
    parser.add_argument("--steps", type=int, default=4, help="Inference steps (SDXL-Turbo sweet spot: 4)")
    args = parser.parse_args()

    db_url = os.environ.get("DATABASE_URL")
    if not db_url:
        raise RuntimeError("Missing DATABASE_URL in .env")

    OUT_DIR.mkdir(parents=True, exist_ok=True)

    conn = psycopg2.connect(db_url)
    cur = conn.cursor()

    if args.ids.strip():
        id_list = [int(x.strip()) for x in args.ids.split(",") if x.strip().isdigit()]
        cur.execute(
            """
            SELECT b.MaBH, k.CapDo, b.TieuDe, b.NoiDung, b.HinhAnhURL
            FROM BAI_HOC b JOIN KHOA_HOC k ON k.MaKH = b.MaKH
            WHERE b.LoaiKyNang = 'DocHieu' AND b.MaBH = ANY(%s)
            ORDER BY k.CapDo, b.ThuTu, b.MaBH
            """,
            (id_list,),
        )
    else:
        cur.execute(
            """
            SELECT b.MaBH, k.CapDo, b.TieuDe, b.NoiDung, b.HinhAnhURL
            FROM BAI_HOC b JOIN KHOA_HOC k ON k.MaKH = b.MaKH
            WHERE b.LoaiKyNang = 'DocHieu' AND b.TrangThai = 'DaXuatBan' AND b.NoiDung LIKE '{%'
            ORDER BY k.CapDo, b.ThuTu, b.MaBH
            """
        )

    rows = cur.fetchall()
    print(f"Found {len(rows)} Reading articles in PostgreSQL.")

    pending = []
    synced_existing = 0
    for mabh, capdo, title, raw_json, existing_url in rows:
        out_path = OUT_DIR / f"{mabh}.webp"
        target_url = f"/media/reading-covers/{mabh}.webp"
        if not args.force and out_path.exists() and out_path.stat().st_size > 3000:
            if existing_url != target_url:
                cur.execute("UPDATE BAI_HOC SET HinhAnhURL = %s WHERE MaBH = %s", (target_url, mabh))
                synced_existing += 1
            continue
        pending.append((mabh, capdo, title, raw_json))

    if synced_existing:
        conn.commit()
        print(f"Synced {synced_existing} existing cover URLs to PostgreSQL.")

    if args.limit and args.limit > 0:
        pending = pending[: args.limit]

    if not pending:
        print("All target Reading covers already exist and are synced in PostgreSQL!")
        conn.close()
        return

    print(f"Will generate {len(pending)} unique WebP covers ({args.width}x{args.height}, {args.steps} steps) using {MODEL_ID}...")

    import torch
    from diffusers import AutoPipelineForText2Image

    if not torch.cuda.is_available():
        raise RuntimeError("CUDA GPU is not available! Check PyTorch CUDA install.")

    gpu_name = torch.cuda.get_device_name(0)
    print(f"GPU Ready: {gpu_name} | PyTorch {torch.__version__}")

    t_load = time.time()
    import warnings
    warnings.filterwarnings("ignore", category=FutureWarning)
    warnings.filterwarnings("ignore", category=UserWarning)

    # Full GPU fp16 (~7s/img on RTX 4060); auto-falls back to CPU offload if VRAM is tight
    pipe = AutoPipelineForText2Image.from_pretrained(
        MODEL_ID,
        dtype=torch.float16,
        variant="fp16",
    )
    try:
        pipe.to("cuda")
    except RuntimeError as gpu_err:
        print(f"Direct GPU load fallback ({gpu_err}); using enable_model_cpu_offload()")
        pipe.enable_model_cpu_offload()
    if hasattr(pipe, "enable_attention_slicing"):
        pipe.enable_attention_slicing()
    if hasattr(pipe, "vae") and hasattr(pipe.vae, "enable_slicing"):
        pipe.vae.enable_slicing()
    pipe.set_progress_bar_config(disable=True)
    print(f"Loaded {MODEL_ID} on CUDA in {time.time() - t_load:.1f}s.")

    t_start = time.time()
    for idx, (mabh, capdo, title, raw_json) in enumerate(pending, start=1):
        prompt = build_prompt(mabh, title, raw_json)
        seed = 406000 + mabh * 17
        gen = torch.Generator(device="cuda").manual_seed(seed)

        with torch.inference_mode():
            img = pipe(
                prompt=prompt,
                num_inference_steps=args.steps,
                guidance_scale=0.0,
                width=args.width,
                height=args.height,
                generator=gen,
            ).images[0]

        out_path = OUT_DIR / f"{mabh}.webp"
        img.save(out_path, format="WEBP", quality=86, method=4)
        size_kb = out_path.stat().st_size / 1024.0

        target_url = f"/media/reading-covers/{mabh}.webp"
        cur.execute("UPDATE BAI_HOC SET HinhAnhURL = %s WHERE MaBH = %s", (target_url, mabh))
        conn.commit()

        elapsed = time.time() - t_start
        avg = elapsed / idx
        eta = avg * (len(pending) - idx)
        if idx <= 5 or idx % 5 == 0 or idx == len(pending):
            print(
                f"[{idx:03d}/{len(pending):03d}] MaBH={mabh} ({capdo}) | {strip_prefix(title)[:48]} "
                f"-> {size_kb:.1f} KB | avg {avg:.2f}s/img | ETA {eta/60:.1f}m"
            )

    conn.close()
    print(f"DONE! Generated {len(pending)} covers in {(time.time() - t_start)/60:.2f} minutes.")


if __name__ == "__main__":
    main()

"""Optimize local image payloads once and record dimensions for rendered images."""
import hashlib
import io
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
manifest_path = root / "lib/image-assets.json"
state_path = root / "scripts/seo-image-state.json"
manifest = json.loads(manifest_path.read_text())
state = json.loads(state_path.read_text()) if state_path.exists() else {}
saved = 0
optimized = 0
for path in sorted((root / "public/images").rglob("*")):
    if path.suffix.lower() not in (".webp", ".png", ".jpg", ".jpeg"):
        continue
    key = "/" + str(path.relative_to(root / "public"))
    original = path.read_bytes()
    digest = hashlib.sha256(original).hexdigest()
    if state.get(key) == digest and key in manifest:
        continue
    with Image.open(path) as opened:
        if getattr(opened, "is_animated", False):
            continue
        image = opened.copy()
        target = path
        if len(original) > 100000:
            image.thumbnail((1600, 1200), Image.Resampling.LANCZOS)
            if path.suffix.lower() in (".png", ".jpg", ".jpeg"):
                target = path.with_suffix(".webp")
            for quality in (82, 78, 74, 70):
                output = io.BytesIO()
                image.save(output, "WEBP", quality=quality, method=6)
                if output.tell() <= 100000:
                    break
            data = output.getvalue()
            if target != path or len(data) < len(original) * 0.92:
                target.write_bytes(data)
                saved += max(0, len(original) - len(data))
                optimized += 1
            else:
                image = opened.copy()
        manifest[key] = {"src": "/" + str(target.relative_to(root / "public")), "width": image.width, "height": image.height}
        state[key] = hashlib.sha256(path.read_bytes()).hexdigest()
        if target != path:
            target_key = "/" + str(target.relative_to(root / "public"))
            manifest[target_key] = {"src": target_key, "width": image.width, "height": image.height}
            state[target_key] = hashlib.sha256(target.read_bytes()).hexdigest()
manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + chr(10))
state_path.write_text(json.dumps(state, ensure_ascii=False, indent=2) + chr(10))
print(json.dumps({"images_optimized": optimized, "bytes_saved_for_rendered_sources": saved}, ensure_ascii=False))

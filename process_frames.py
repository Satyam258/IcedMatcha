import os
import glob
from pathlib import Path

# Create output sequence folder
out_dir = Path('./public/sequence')
out_dir.mkdir(parents=True, exist_ok=True)

# Find all jpegs in raw_frames and sort them
files = sorted(glob.glob('./raw_frames/ezgif-frame-*.jpg'))
print(f"Found {len(files)} files")

# We only want the first 120 frames as requested
files = files[:120]
print(f"Processing {len(files)} frames...")

try:
    from PIL import Image
    has_pil = True
except ImportError:
    has_pil = False
    print("PIL not found, falling back to powershell rename/copy (Warning: WebP conversion will be skipped)")
    
import subprocess

for idx, fpath in enumerate(files):
    out_path = out_dir / f"frame_{idx}.webp"
    if has_pil:
        with Image.open(fpath) as img:
            img.save(out_path, format="webp", quality=80)
    else:
        # Fallback if Pillow is missing, simply copy and we will have to use extension .webp but keeping jpeg format might fail,
        # but modern browsers can actually read jpeg even if the ext is webp usually, 
        # or we just copy as frame_idx.jpg and change our code later!
        import shutil
        shutil.copy(fpath, out_dir / f"frame_{idx}.jpg")

print(f"Done processing {len(files)} frames.")

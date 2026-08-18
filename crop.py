from PIL import Image
import os
import sys

def analyze_image(path):
    img = Image.open(path)
    print(f"{os.path.basename(path)}: size {img.size}")

def crop_and_save(img_path, box, out_name):
    img = Image.open(img_path)
    cropped = img.crop(box)
    cropped.convert('RGB').save(out_name, 'JPEG', quality=95)
    print(f"Saved {out_name}")

uploaded_dir = r"C:\Users\Hi\.gemini\antigravity\brain\c6869961-02ce-44bc-8255-07fec0d437ce\.user_uploaded"
files = [
    "media_1786169239858.png",
    "media_1786169260857.png",
    "media_1786169270814.png"
]

for f in files:
    analyze_image(os.path.join(uploaded_dir, f))

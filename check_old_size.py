import os
from PIL import Image

try:
    img = Image.open("public/products/classic_blockboard_rotated_new_backup.jpg")
    print(f"Old image size: {img.size}")
except:
    print("Old image not found")

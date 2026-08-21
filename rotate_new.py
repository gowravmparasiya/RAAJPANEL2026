import os
from PIL import Image

def rotate_image(path):
    try:
        img = Image.open(path)
        rotated = img.rotate(-90, expand=True)
        rotated.save(path)
        print(f"Rotated {path}")
    except Exception as e:
        print(f"Error rotating {path}: {e}")

rotate_image("public/products/goldclass-blockboard-bwp.png")
rotate_image("public/products/goldclass-blockboard-mr.png")

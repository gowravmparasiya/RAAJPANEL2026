import os
from PIL import Image

def rotate_image(path):
    try:
        img = Image.open(path)
        rotated = img.rotate(90, expand=True)
        rotated.save(path)
        print(f"Rotated {path}")
    except Exception as e:
        print(f"Error rotating {path}: {e}")

images = [
    "classic-blockboard-mr.png",
    "classic-plywood-bwp.png",
    "classic-plywood-mr.png",
    "goldclass-blockboard-bwp.png",
    "goldclass-blockboard-mr.png",
    "goldclass-plywood-bwp.png",
    "goldclass-blockboard-mr-rotated.png"
]

for img_name in images:
    rotate_image(os.path.join("public/products", img_name))

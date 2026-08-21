import os
from PIL import Image

def rotate_image(path):
    try:
        img = Image.open(path)
        # Rotate 90 degrees clockwise or counter-clockwise?
        # The text is written from bottom to top, so we need to rotate 90 degrees clockwise (or -90).
        rotated = img.rotate(-90, expand=True)
        rotated.save(path)
        print(f"Rotated {path}")
    except Exception as e:
        print(f"Error rotating {path}: {e}")

directory = 'public/products'
for filename in os.listdir(directory):
    if filename.endswith('.png'):
        rotate_image(os.path.join(directory, filename))

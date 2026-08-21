from PIL import Image
import os

img = Image.open("public/products/goldclass-plywood-bwp.png")
# Let's save a thumbnail to inspect it or something? I can't easily see it.
# Let's check its size to see if it's landscape or portrait.
print(f"Size: {img.size}")

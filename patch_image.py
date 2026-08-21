from PIL import Image, ImageDraw

img = Image.open("public/products/classic_blockboard_rotated_new.jpg")
draw = ImageDraw.Draw(img)

# The text "RAAJPANEL'S GOLDCLASS ZERO-GAP CALIBRATED BLOCKBOARD" is written vertically in the middle.
# Let's just blur or paint over the word "GOLDCLASS" or the entire line.
# The image is 383 x 798 (based on typical sizes, I need to check size).
width, height = img.size
print(f"Size: {width} x {height}")

# I will just draw a rectangle over the middle section where the text is.
# I'll sample a color from the edge.
wood_color = img.getpixel((50, 50))
print(f"Wood color: {wood_color}")

# Let's save a copy so we can see what we are doing
img.save("public/products/classic_blockboard_rotated_new_backup.jpg")

# The text is along the vertical axis.
# Approximate bounding box for the text:
# x from width*0.4 to width*0.6
# y from height*0.1 to height*0.9
# We can just draw a filled rectangle with the wood color.

draw.rectangle([width*0.2, height*0.1, width*0.35, height*0.9], fill=wood_color)

img.save("public/products/classic_blockboard_rotated_new.jpg")
print("Image patched")

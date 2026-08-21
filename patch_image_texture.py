from PIL import Image

img = Image.open("public/products/classic_blockboard_rotated_new_backup.jpg")
width, height = img.size

# We need to cover the area from x=width*0.2 to width*0.35
# Let's copy a strip of wood texture from x=width*0.75 to width*0.9
strip = img.crop((int(width*0.75), int(height*0.1), int(width*0.9), int(height*0.9)))
# Resize strip to exactly match the target area
target_box = (int(width*0.23), int(height*0.1), int(width*0.32), int(height*0.9))
strip = strip.resize((target_box[2] - target_box[0], target_box[3] - target_box[1]))

img.paste(strip, (target_box[0], target_box[1]))
img.save("public/products/classic_blockboard_rotated_new.jpg")
print("Image patched with texture")

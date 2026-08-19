from PIL import Image
import os

input_path = r'C:\Users\Hi\.gemini\antigravity\brain\c6869961-02ce-44bc-8255-07fec0d437ce\.user_uploaded\media_1787136426412.jpg'
output_path = r'public\products\goldclass-blockboard-bwp-rotated.jpg'

try:
    img = Image.open(input_path)
    # Rotate 90 degrees counter-clockwise
    rotated_img = img.rotate(90, expand=True)
    rotated_img.save(output_path)
    print('SUCCESS')
except Exception as e:
    print('ERROR:', e)

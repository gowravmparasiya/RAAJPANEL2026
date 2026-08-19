from PIL import Image

input_path = r'C:\Users\Hi\.gemini\antigravity\brain\c6869961-02ce-44bc-8255-07fec0d437ce\.user_uploaded\media_1787120133085.jpg'
output_path = r'public\products\classic_blockboard_rotated_new.jpg'

try:
    img = Image.open(input_path)
    # Rotate 90 degrees counter-clockwise to make it vertical
    rotated_img = img.rotate(90, expand=True)
    rotated_img.save(output_path)
    print('SUCCESS')
except Exception as e:
    print('ERROR:', e)

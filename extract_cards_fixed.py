import cv2
import os

uploaded_dir = r"C:\Users\Hi\.gemini\antigravity\brain\c6869961-02ce-44bc-8255-07fec0d437ce\.user_uploaded"
out_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\public"

crops = [
    ("media_1786169239858.png", (12, 10, 661, 271), "app-luxury.jpg"),
    ("media_1786169239858.png", (690, 10, 322, 271), "app-kitchen.jpg"), # Assumed same height 271
    ("media_1786169260857.png", (25, 11, 321, 244), "app-wardrobe.jpg"),
    ("media_1786169260857.png", (362, 11, 321, 244), "app-office.jpg"),
    ("media_1786169260857.png", (699, 11, 321, 244), "app-hospitality.jpg"),
    ("media_1786169270814.png", (51, 8, 567, 432), "app-retail.jpg")
]

for fname, (x, y, w, h), outname in crops:
    path = os.path.join(uploaded_dir, fname)
    img = cv2.imread(path)
    if img is not None:
        cropped = img[y:y+h, x:x+w]
        out_path = os.path.join(out_dir, outname)
        cv2.imwrite(out_path, cropped, [cv2.IMWRITE_JPEG_QUALITY, 100])
        print(f"Saved {outname}")

print("Done extracting!")

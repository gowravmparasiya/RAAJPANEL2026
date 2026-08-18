import cv2
import os

uploaded_dir = r"C:\Users\Hi\.gemini\antigravity\brain\c6869961-02ce-44bc-8255-07fec0d437ce\.user_uploaded"
out_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\public"
fname = "media_1786177720435.png"
path = os.path.join(uploaded_dir, fname)

img = cv2.imread(path)
if img is not None:
    # 3 equal cards, assuming standard spacing
    # Based on previous rects, the cards start at y=214 and have height ~227
    crops = [
        ("blog-1.jpg", 15, 214, 310, 227),
        ("blog-2.jpg", 345, 214, 310, 227),
        ("blog-3.jpg", 675, 214, 310, 227)
    ]
    for outname, x, y, w, h in crops:
        cropped = img[y:y+h, x:x+w]
        out_path = os.path.join(out_dir, outname)
        cv2.imwrite(out_path, cropped, [cv2.IMWRITE_JPEG_QUALITY, 95])
        print(f"Saved {outname}")

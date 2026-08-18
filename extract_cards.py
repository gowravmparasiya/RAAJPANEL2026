import cv2
import numpy as np
import os

uploaded_dir = r"C:\Users\Hi\.gemini\antigravity\brain\c6869961-02ce-44bc-8255-07fec0d437ce\.user_uploaded"
out_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\public"

# The names in order of appearance across the 3 screenshots
# Screenshot 1: Luxury (left), Kitchen (right)
# Screenshot 2: Wardrobe (left), Office (middle), Hospitality (right)
# Screenshot 3: Retail (center)

mapping = {
    "media_1786169239858.png": ["app-luxury.jpg", "app-kitchen.jpg"],
    "media_1786169260857.png": ["app-wardrobe.jpg", "app-office.jpg", "app-hospitality.jpg"],
    "media_1786169270814.png": ["app-retail.jpg"]
}

for fname, names in mapping.items():
    path = os.path.join(uploaded_dir, fname)
    if not os.path.exists(path):
        print(f"Skipping {fname}, not found.")
        continue
        
    img = cv2.imread(path)
    if img is None:
        print(f"Could not read {fname}")
        continue
        
    # Convert to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Threshold to find non-background (assuming background is light/white)
    # Background is #FAFAFA (250) or white (255)
    _, thresh = cv2.threshold(gray, 245, 255, cv2.THRESH_BINARY_INV)
    
    # Find contours
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    # Filter small contours and get bounding rects
    rects = []
    for cnt in contours:
        x, y, w, h = cv2.boundingRect(cnt)
        area = w * h
        # Cards should be large
        if area > 10000:
            rects.append((x, y, w, h))
            
    # Sort rects from left to right
    rects.sort(key=lambda r: r[0])
    
    print(f"Found {len(rects)} rects in {fname}")
    
    # Match with names
    for i, rect in enumerate(rects):
        if i < len(names):
            x, y, w, h = rect
            # Crop
            cropped = img[y:y+h, x:x+w]
            out_path = os.path.join(out_dir, names[i])
            cv2.imwrite(out_path, cropped, [cv2.IMWRITE_JPEG_QUALITY, 95])
            print(f"Saved {out_path} from rect {rect}")
            
print("Done!")

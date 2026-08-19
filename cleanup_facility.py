import os

images_in_file = [
  "media_1786948984909.jpg",
  "media_1786948992530.jpg",
  "media_1786948998715.jpg",
  "media_1786949034248.jpg",
  "media_1786949067730.jpg",
  "media_1786949074765.jpg",
  "media_1786949080400.jpg",
  "media_1786949089397.jpg",
  "media_1786949095423.jpg",
  "media_1786949122320.jpg",
  "media_1786949135767.jpg",
  "media_1786949142432.jpg",
  "media_1786949149065.jpg",
  "media_1786949166580.jpg",
  "media_1786949172043.jpg",
  "media_1786949177950.jpg",
  "media_1786949184494.jpg",
  "media_1786949195501.jpg",
  "media_1786949201005.jpg",
  "media_1786949206418.jpg",
  "media_1786949212310.jpg",
  "media_1786949217632.jpg",
  "media_1786949234934.jpg",
  "media_1786949240456.jpg",
  "media_1786949246314.jpg"
]

facility_dir = os.path.join('public', 'facility')
for f in os.listdir(facility_dir):
    if f not in images_in_file:
        os.remove(os.path.join(facility_dir, f))
        print(f'Deleted {f}')

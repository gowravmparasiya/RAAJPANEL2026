const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "public", "facility");
const IMAGES = [
  "media_1786948984909.jpg", "media_1786948992530.jpg", "media_1786948998715.jpg", "media_1786949034248.jpg",
  "media_1786949067730.jpg", "media_1786949074765.jpg", "media_1786949080400.jpg", "media_1786949089397.jpg",
  "media_1786949095423.jpg", "media_1786949122320.jpg", "media_1786949135767.jpg", "media_1786949142432.jpg",
  "media_1786949149065.jpg", "media_1786949160284.jpg", "media_1786949166580.jpg", "media_1786949172043.jpg",
  "media_1786949177950.jpg", "media_1786949184494.jpg", "media_1786949195501.jpg", "media_1786949201005.jpg",
  "media_1786949206418.jpg", "media_1786949212310.jpg", "media_1786949217632.jpg", "media_1786949234934.jpg",
  "media_1786949240456.jpg", "media_1786949246314.jpg"
];

async function getHash(file) {
  const { data } = await sharp(path.join(dir, file))
    .resize(16, 16, { fit: "fill" })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  
  const sum = data.reduce((a, b) => a + b, 0);
  const avg = sum / data.length;
  
  let hash = "";
  for (let i = 0; i < data.length; i++) {
    hash += data[i] > avg ? "1" : "0";
  }
  return hash;
}

function hammingDistance(h1, h2) {
  let dist = 0;
  for(let i = 0; i < h1.length; i++) {
    if(h1[i] !== h2[i]) dist++;
  }
  return dist;
}

async function check() {
  const h6 = await getHash(IMAGES[6]);
  const h13 = await getHash(IMAGES[13]);
  const h14 = await getHash(IMAGES[14]);
  const h15 = await getHash(IMAGES[15]);

  console.log("6 vs 13:", hammingDistance(h6, h13));
  console.log("6 vs 14:", hammingDistance(h6, h14));
  console.log("6 vs 15:", hammingDistance(h6, h15));
}
check();

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "public", "facility");
const files = fs.readdirSync(dir).filter(f => f.endsWith(".jpg"));

async function getHash(file) {
  const { data } = await sharp(path.join(dir, file))
    .resize(8, 8, { fit: "fill" })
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

async function main() {
  const hashes = [];
  for (const file of files) {
    const hash = await getHash(file);
    hashes.push({ file, hash });
  }
  
  for (let i = 0; i < hashes.length; i++) {
    for (let j = i + 1; j < hashes.length; j++) {
      const dist = hammingDistance(hashes[i].hash, hashes[j].hash);
      if (dist <= 2) { // 0, 1, or 2 difference
        console.log(`Potential Match: ${hashes[i].file} and ${hashes[j].file} (Distance: ${dist})`);
      }
    }
  }
}
main();

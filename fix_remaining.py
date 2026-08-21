import re

content = open('src/components/sections/JourneySection.tsx', 'r', encoding='utf-8').read()

# Change title
content = content.replace("The Manufacturing Journey", "Journey of Blockboards")
content = content.replace("Eight controlled stages", "Seven controlled stages")

# Replace the old array with the new one
old_array = """  const journeySteps = [
    { num: "01", title: "Raw Material", desc: "100% imported pine timber, graded and sorted." },
    { num: "02", title: "Seasoning", desc: "Kiln-dried to the ideal moisture content." },
    { num: "03", title: "Core Assembly", desc: "Zero-gap core battens laid with precision." },
    { num: "04", title: "Hot Press", desc: "Four-times pressed under controlled heat." },
    { num: "05", title: "Calibration", desc: "Sanded to a uniform, exact thickness." },
    { num: "06", title: "Quality Testing", desc: "Bonding, moisture and flatness verified." },
    { num: "07", title: "Packing", desc: "Edge-protected and batch-labelled." },
    { num: "08", title: "Dispatch", desc: "Delivered through a Robust Network." },
  ];"""

new_array = """  const journeySteps = [
    { num: "01", title: "Raw Material", desc: "100% imported pine timber, graded and sorted." },
    { num: "02", title: "Core Assembly", desc: "Zero-gap core battens laid with precision." },
    { num: "03", title: "Hot Press", desc: "Four-times pressed under controlled heat." },
    { num: "04", title: "Calibration", desc: "Sanded to a uniform, exact thickness." },
    { num: "05", title: "Quality Testing", desc: "Bonding, moisture and flatness verified." },
    { num: "06", title: "Packing", desc: "Edge-protected and batch-labelled." },
    { num: "07", title: "Dispatch", desc: "Delivered through a Robust Network." },
  ];"""

content = content.replace(old_array, new_array)

open('src/components/sections/JourneySection.tsx', 'w', encoding='utf-8').write(content)
print("Updated JourneySection")

# Update HomeClient.tsx
content_home = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()

content_home = content_home.replace(
    'desc: "A robust logistics network ensuring reliable supply across the country."',
    'desc: "A strong and growing dealer network ensuring reliable supply across markets."'
)

open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(content_home)
print("Updated HomeClient")

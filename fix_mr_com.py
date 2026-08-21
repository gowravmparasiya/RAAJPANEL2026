import os

files_to_update = [
    'src/app/HomeClient.tsx',
    'src/data/blog.ts',
    'src/data/products.ts'
]

for file_path in files_to_update:
    content = open(file_path, 'r', encoding='utf-8').read()
    content = content.replace("MR-COM Grade", "MR Grade")
    content = content.replace("Grade : MR-COM", "Grade : MR")
    content = content.replace("MR-COM (Moisture Resistant Commercial)", "MR (Moisture Resistant)")
    content = content.replace("Our MR-COM calibrated plywood", "Our MR calibrated plywood")
    
    open(file_path, 'w', encoding='utf-8').write(content)
    print(f"Updated {file_path}")


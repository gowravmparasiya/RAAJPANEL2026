import os

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content

    replacements = {
        'text-[#4B5563]': 'text-brand-primary/80',
        'text-[#6B7280]': 'text-brand-primary/70',
        'text-[#1F2937]': 'text-brand-primary/90',
        'text-[#111827]': 'text-brand-primary',
        'text-gray-900': 'text-brand-primary',
        'text-gray-800': 'text-brand-primary/90',
        'text-gray-700': 'text-brand-primary/80',
        'text-gray-600': 'text-brand-primary/70',
        'text-gray-500': 'text-brand-primary/60',
        'text-black': 'text-brand-primary'
    }

    for k, v in replacements.items():
        content = content.replace(k, v)

    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        return True
    return False

src_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\src"
changed = 0

for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith('.tsx') or f.endswith('.ts'):
            if process_file(os.path.join(root, f)):
                changed += 1

print(f"Updated {changed} files to replace black/gray with brand blue.")

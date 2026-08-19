import sys
content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if '{/* Right Image Section */}' in line:
        for j in range(i, i+300):
            if 'WhatsApp' in lines[j] or '</section>' in lines[j] or 'Feature Highlights' in lines[j]:
                print(f'{j}: {lines[j].strip()}')

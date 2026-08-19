import subprocess

result = subprocess.run(['git', 'show', 'a060c13^:src/app/HomeClient.tsx'], capture_output=True, text=True, encoding='utf-8')
lines = result.stdout.split('\n')

for i, line in enumerate(lines):
    if 'div' in line and 'relative' in line and 'aspect-' in line:
        for j in range(i-5, i+20):
            print(f'{j+1}: {lines[j]}')
        break

import subprocess

# Get old graphic
result = subprocess.run(['git', 'show', 'a105eaf:src/app/HomeClient.tsx'], capture_output=True, text=True, encoding='utf-8')
old_lines = result.stdout.split('\n')

old_start = -1
old_end = -1
for i, line in enumerate(old_lines):
    if '{/* Right Image Section */}' in line:
        old_start = i
    if old_start != -1 and '{/* Scroll Indicator */}' in line:
        old_end = i
        break

old_graphic_block = '\n'.join(old_lines[old_start:old_end-1])

# Read current file
current = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
current_lines = current.split('\n')

cur_start = -1
cur_end = -1
for i, line in enumerate(current_lines):
    if '{/* Right Image Section */}' in line:
        cur_start = i
    if cur_start != -1 and '{/* Scroll Indicator */}' in line:
        cur_end = i
        break

# Replace
if cur_start != -1 and cur_end != -1:
    new_content = '\n'.join(current_lines[:cur_start]) + '\n' + old_graphic_block + '\n        </div>\n\n' + '\n'.join(current_lines[cur_end:])
    open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
    print('SUCCESS')
else:
    print('Failed to find blocks')

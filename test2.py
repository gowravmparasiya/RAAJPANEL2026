import subprocess
out = subprocess.check_output(['git', 'log', '-n', '50', '--oneline']).decode('utf-8')
lines = out.split('\n')
for i, line in enumerate(lines):
    if 'a4da301' in line:
        print('Target:', line)
        print('Parent:', lines[i+1])
        break

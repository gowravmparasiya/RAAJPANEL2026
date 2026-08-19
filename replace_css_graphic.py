content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
start_idx = -1
end_idx = -1
for i, line in enumerate(lines):
    if '{/* Blockboard Graphic */}' in line:
        start_idx = i
        break

if start_idx != -1:
    # Find matching closing div
    open_divs = 0
    for i in range(start_idx + 1, len(lines)):
        if '<div' in lines[i]:
            open_divs += lines[i].count('<div')
        if '</div' in lines[i]:
            open_divs -= lines[i].count('</div')
        if open_divs == 0:
            end_idx = i
            break

if start_idx != -1 and end_idx != -1:
    new_lines = lines[:start_idx]
    new_lines.append('                {/* Blockboard Graphic */}')
    new_lines.append('                <div className="relative z-10 w-full max-w-[420px] mx-auto transform transition-transform duration-700 hover:scale-105 shadow-amber-900/20">')
    new_lines.append('                  <img src="/products/home-hero-blockboard.png" alt="100% Zero-Gap Calibrated Blockboard" className="w-full h-auto drop-shadow-2xl" />')
    new_lines.append('                </div>')
    new_lines.extend(lines[end_idx+1:])
    open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write('\n'.join(new_lines))
    print("SUCCESS")
else:
    print("NOT FOUND")

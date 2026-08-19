import os
import glob

def search_and_replace():
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith(('.tsx', '.ts', '.css')):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                new_content = content
                # Task 2: Goldclass single word
                new_content = new_content.replace('Gold Class', 'Goldclass')
                new_content = new_content.replace('GOLD CLASS', 'GOLDCLASS')
                
                # Task 3: Blockboard single word
                new_content = new_content.replace('Block Board', 'Blockboard')
                new_content = new_content.replace('Block board', 'Blockboard')
                new_content = new_content.replace('BLOCK BOARD', 'BLOCKBOARD')
                
                # Task 4: BWP thickness 18mm -> 19mm
                # We need to be careful. Let's just do it manually for Task 4 after inspecting.
                
                if new_content != content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Updated {filepath}")

search_and_replace()

import os
import glob

def replace_in_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replacements
    new_content = content.replace("RAAJ PANEL", "RAAJPANEL")
    new_content = new_content.replace("Raaj Panel", "Raajpanel")
    
    # Also "RAAJ  PANEL" or other double spaces just in case, but let's stick to strict first
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        return True
    return False

def main():
    src_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\src"
    changed_files = 0
    
    # Iterate through all .ts and .tsx files
    for root, dirs, files in os.walk(src_dir):
        for file in files:
            if file.endswith('.ts') or file.endswith('.tsx'):
                filepath = os.path.join(root, file)
                if replace_in_file(filepath):
                    changed_files += 1
                    
    print(f"Updated {changed_files} files to enforce single-word branding.")

if __name__ == "__main__":
    main()

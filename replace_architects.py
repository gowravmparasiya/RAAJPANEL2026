import os, re

def replace_case_insensitive(match):
    word = match.group(1)
    s_suffix = match.group(2) or ""
    
    if word.istitle():
        replacement = "Dealer"
    elif word.isupper():
        replacement = "DEALER"
    else:
        replacement = "dealer"
        
    if s_suffix.islower():
        replacement += "s"
    elif s_suffix.isupper():
        replacement += "S"
        
    return replacement

for r, _, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx') or f.endswith('.ts'):
            path = os.path.join(r, f)
            with open(path, 'r', encoding='utf-8') as f_in:
                text = f_in.read()
            
            new_text = re.sub(r'(?i)\b(architect)(s?)\b', replace_case_insensitive, text)
            
            if new_text != text:
                with open(path, 'w', encoding='utf-8') as f_out:
                    f_out.write(new_text)
                print(f"Updated {path}")

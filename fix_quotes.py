import os
import re

def fix_unescaped_entities(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.tsx', '.jsx')):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()

                # A simplistic regex for fixing "India's", "Let's", etc. inside JSX text.
                # We specifically look for common patterns to avoid breaking attributes like className='...'
                fixed_content = content
                fixed_content = re.sub(r'\bIndia\'s\b', 'India&apos;s', fixed_content)
                fixed_content = re.sub(r'\bLet\'s\b', 'Let&apos;s', fixed_content)
                fixed_content = re.sub(r'\bLET\'S\b', 'LET&apos;S', fixed_content)
                fixed_content = re.sub(r'\bdon\'t\b', 'don&apos;t', fixed_content)
                fixed_content = re.sub(r'\bwe\'ll\b', 'we&apos;ll', fixed_content)
                fixed_content = re.sub(r'\bit\'s\b', 'it&apos;s', fixed_content)
                fixed_content = re.sub(r'\bIt\'s\b', 'It&apos;s', fixed_content)
                fixed_content = re.sub(r'\byou\'re\b', 'you&apos;re', fixed_content)
                fixed_content = re.sub(r'\bWe\'re\b', 'We&apos;re', fixed_content)
                fixed_content = re.sub(r'\bworld\'s\b', 'world&apos;s', fixed_content)
                fixed_content = re.sub(r'\bindustry\'s\b', 'industry&apos;s', fixed_content)
                fixed_content = re.sub(r'\bbrand\'s\b', 'brand&apos;s', fixed_content)
                fixed_content = re.sub(r'\bRaajPanel\'s\b', 'RaajPanel&apos;s', fixed_content)

                # Fix for arbitrary ' in JSX text between > and <
                # This is more dangerous but catches things like `Don't` or `"Quote"`
                # Actually, let's just stick to the specific words causing errors or just run it and see.
                
                # Check for bare double quotes inside JSX text:
                # We can just let the user see the page and ignore the warnings if they are just warnings. 
                # Wait, react/no-unescaped-entities is an ERROR by default in next.js!
                
                if content != fixed_content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(fixed_content)
                    print(f"Fixed {filepath}")

fix_unescaped_entities('src')

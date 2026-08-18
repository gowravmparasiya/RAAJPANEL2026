import os

filepath = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\components\layout\Navbar.tsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace "Raajpanel's " with "" in the Navbar
content = content.replace("Raajpanel's ", "")
content = content.replace("RAAJPANEL's ", "")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated Navbar.tsx")

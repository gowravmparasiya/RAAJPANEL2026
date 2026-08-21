import re

def replace_in_file(filepath, replacements):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        for old, new in replacements:
            content = content.replace(old, new)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")
    except Exception as e:
        print(f"Error {filepath}: {e}")

# 1. products/[slug]/page.tsx
replace_in_file("src/app/products/[slug]/page.tsx", [
    ('href="/enquire"', 'href="/contact"'),
    ('ENQUIRE NOW', 'CONTACT SALES')
])

# 2. ArticleCTA.tsx
replace_in_file("src/components/layout/ArticleCTA.tsx", [
    ('href="/enquire"', 'href="/contact"'),
    ('Enquire Now', 'Contact Sales')
])

# 3. GlobalCTA.tsx
replace_in_file("src/components/layout/GlobalCTA.tsx", [
    ('href="/enquire"', 'href="/contact"'),
    ('Start an Enquiry', 'Contact Sales')
])

# 4. Navbar.tsx
replace_in_file("src/components/layout/Navbar.tsx", [
    ('href="/enquire"', 'href="/contact"'),
    ('Enquire Now', 'Contact Us')
])

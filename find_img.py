content = open('src/data/products.ts', 'r', encoding='utf-8').read()
import json
print([line for line in content.split('\n') if '10x4' in line or '100-zero-gap-mr-grade' in line or '100-zero-gap-bwp-grade' in line])

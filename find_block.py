content = open('src/data/products.ts', 'r', encoding='utf-8').read()
start_idx = content.find('slug: "100-zero-gap-mr-grade"')
end_idx = content.find('slug: "classic-blockboards"')
print(content[start_idx-10:end_idx])

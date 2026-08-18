import os
import json

for r, _, files in os.walk('.next'):
    for f in files:
        if f.endswith('.map'):
            try:
                with open(os.path.join(r, f), 'r', encoding='utf-8') as map_file:
                    data = json.load(map_file)
                sources = data.get('sources', [])
                contents = data.get('sourcesContent', [])
                for i, p in enumerate(sources):
                    if i < len(contents) and contents[i]:
                        if 'src/app/' in p or 'src/components/' in p:
                            idx = p.find('src/app/')
                            if idx == -1:
                                idx = p.find('src/components/')
                            
                            if '__nextjs' in p or '%' in p and '%5B' not in p:
                                continue
                                
                            rel_path = p[idx:]
                            rel_path = rel_path.split('?')[0]
                            
                            if not rel_path.endswith('.tsx') and not rel_path.endswith('.ts'):
                                continue
                                
                            out_path = rel_path.replace('%5B', '[').replace('%5D', ']')
                            os.makedirs(os.path.dirname(out_path), exist_ok=True)
                            
                            with open(out_path, 'w', encoding='utf-8') as out:
                                out.write(contents[i])
                            print('Recovered', out_path)
            except Exception as e:
                pass

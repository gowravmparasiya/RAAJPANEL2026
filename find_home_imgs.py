content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
import re
images = re.findall(r'<img.*?src=[\"\'](.*?)[\"\'].*?>', content)
print(images)

import re

try:
    with open('homepage.html', 'r', encoding='utf-16') as f:
        content = f.read()
except:
    try:
        with open('homepage.html', 'r', encoding='utf-8') as f:
            content = f.read()
    except:
        with open('homepage.html', 'r', errors='ignore') as f:
            content = f.read()

imgs = re.findall(r'src=["\'](.*?)["\']', content)
for img in imgs:
    if 'jpg' in img or 'png' in img or 'jpeg' in img or 'webp' in img or 'svg' in img:
        print(img)

import re

with open('homepage_utf8.html', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Look for all src="..."
srcs = re.findall(r'src=["\'](.*?)["\']', content)

for s in srcs:
    if 'wp-content' in s or '.png' in s or '.jpg' in s or '.svg' in s:
        print(s)

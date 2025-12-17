import re

try:
    with open('homepage.html', 'rb') as f:
        content_bytes = f.read()
        content = content_bytes.decode('utf-16le', errors='ignore')
except Exception as e:
    print(e)
    content = ""

# Look for http/https URLs that end in image extensions
urls = re.findall(r'https?://[^\s<>"]+?\.(?:png|jpg|jpeg|webp|svg)', content)
for url in urls:
    print(url)

"""Inline local <script src>, <link rel=stylesheet> and <img src> (png/webp) into one HTML file."""
import base64, os, re, sys
src, dst = sys.argv[1], sys.argv[2]
base = os.path.dirname(os.path.abspath(src))
html = open(src, encoding="utf-8").read()
def rd(p): return open(os.path.join(base, p), encoding="utf-8").read()
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f"<style>\n{rd(m.group(1))}\n</style>", html)
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: f"<script>\n{rd(m.group(1))}\n</script>", html)
def img(m):
    p = m.group(1)
    full = os.path.join(base, p)
    if not os.path.exists(full): return m.group(0)
    mime = "image/webp" if p.endswith(".webp") else "image/png"
    return f'src="data:{mime};base64,{base64.b64encode(open(full,"rb").read()).decode()}"'
html = re.sub(r'src="((?:current/)?[\w\-]+\.(?:png|webp))"', img, html)
# template-literal image paths used by board JS
def tpl(m):
    out = []
    for i in range(1, 9):
        p = os.path.join(base, f"current/paper-0{i}.webp")
        out.append("data:image/webp;base64," + base64.b64encode(open(p, "rb").read()).decode())
    return "const PORTRAITS = " + repr(out).replace("'", '"') + ";\n" + m.group(0)
if "current/paper-0${i}.webp" in html:
    html = html.replace('`<img src="current/paper-0${i}.webp" alt="">`', '`<img src="${PORTRAITS[i-1]}" alt="">`')
    html = html.replace('<script>\nconst M = AlanMascot;', '<script>\n' + tpl(re.match(r"x", "x")).replace("x", "") + 'const M = AlanMascot;', 1)
open(dst, "w", encoding="utf-8").write(html)
print(dst, len(html) // 1024, "KB")

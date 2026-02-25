#!/usr/bin/env python3
"""Generate simple cross icons for the PWA in 192x192 and 512x512."""

def make_svg(size):
    s = size
    bg = "#1a1510"
    gold = "#c9a96e"
    cx = s // 2
    cy = s // 2
    # Cross proportions
    arm_w = int(s * 0.12)
    v_h = int(s * 0.55)
    h_w = int(s * 0.45)
    h_y = int(s * 0.36)
    pad = int(s * 0.08)
    r = int(s * 0.18)  # border radius

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{s}" height="{s}" viewBox="0 0 {s} {s}">
  <rect width="{s}" height="{s}" rx="{r}" fill="{bg}"/>
  <!-- Vertical bar -->
  <rect x="{cx - arm_w//2}" y="{cy - v_h//2}" width="{arm_w}" height="{v_h}" rx="{arm_w//4}" fill="{gold}"/>
  <!-- Horizontal bar -->
  <rect x="{cx - h_w//2}" y="{h_y - arm_w//2}" width="{h_w}" height="{arm_w}" rx="{arm_w//4}" fill="{gold}"/>
</svg>'''
    return svg

for size in [192, 512]:
    svg_content = make_svg(size)
    filename = f"icon-{size}.svg"
    with open(f"/home/claude/prayer-app/{filename}", "w") as f:
        f.write(svg_content)
    print(f"Created {filename}")

# Also create a simple HTML page showing how to generate PNGs
html = '''<!DOCTYPE html>
<html>
<head><title>Générateur d'icônes</title></head>
<body>
<p>Ouvrez ce fichier dans un navigateur, faites clic-droit sur chaque image → "Enregistrer sous" → nommez-les icon-192.png et icon-512.png</p>
<img src="icon-192.svg" width="192" height="192"><br><br>
<img src="icon-512.svg" width="512" height="512">
</body>
</html>'''
with open("/home/claude/prayer-app/gen-icons.html", "w") as f:
    f.write(html)
print("Created gen-icons.html")
print("Done!")

import os
import cairosvg

base_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'public', 'images')
svg_files = [
    'arnica-montana.svg',
    'nux-vomica.svg',
    'belladonna.svg',
    'calcarea-carb.svg',
    'rhus-tox.svg',
    'pulsatilla.svg',
    'sulphur.svg',
    'ignatia-amara.svg',
    'placeholder.svg',
]

if not os.path.isdir(base_path):
    raise FileNotFoundError(f'Images folder not found: {base_path}')

for svg_name in svg_files:
    svg_path = os.path.join(base_path, svg_name)
    png_name = svg_name.replace('.svg', '.png')
    png_path = os.path.join(base_path, png_name)
    if os.path.exists(svg_path):
        print(f'Converting {svg_name} -> {png_name}')
        cairosvg.svg2png(url=svg_path, write_to=png_path, output_width=400, output_height=400)
    else:
        print(f'Missing SVG file: {svg_name}')

print('Conversion complete.')
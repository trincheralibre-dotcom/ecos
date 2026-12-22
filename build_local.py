from pathlib import Path
import re
p=Path(__file__).parent
s=(p/'index.html').read_text()
for name in ['c2.js','fear.js','extras.js','clara.js','cinematic.js','timeline.js']:
    src=(p/name).read_text().replace('</script','<\\/script')
    s,n=re.subn(r'<script type="module" src="'+re.escape(name)+r'(?:\?[^"]*)?"></script>',lambda _:f'<script type="module">\n{src}\n</script>',s)
    if n!=1: raise RuntimeError(f'No se encontró exactamente un módulo: {name}')
css=(p/'cinematic.css').read_text()
s,n=re.subn(r'<link rel="stylesheet" href="cinematic\.css(?:\?[^"]*)?">',lambda _:f'<style>\n{css}\n</style>',s)
if n!=1: raise RuntimeError('No se encontró la hoja cinematográfica')
css=(p/'timeline.css').read_text()
s,n=re.subn(r'<link rel="stylesheet" href="timeline\.css(?:\?[^"]*)?">',lambda _:f'<style>\n{css}\n</style>',s)
if n!=1: raise RuntimeError('No se encontró la hoja de la aventura temporal')
(p/'JUGAR.html').write_text(s)

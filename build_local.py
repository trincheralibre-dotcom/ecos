from pathlib import Path
p=Path(__file__).parent
s=(p/'index.html').read_text()
for name in ['c2.js','fear.js','extras.js','clara.js','cinematic.js']:
    src=(p/name).read_text().replace('</script','<\\/script')
    s=s.replace(f'<script type="module" src="{name}"></script>',f'<script type="module">\n{src}\n</script>')
(p/'JUGAR.html').write_text(s)

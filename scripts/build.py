import pathlib, json
W = pathlib.Path(__file__).resolve().parent.parent
css = (W/'src/style.css').read_text()
content = "var U=function(u){(window.__UNITS=window.__UNITS||[]).push(u)};var EXAM;var X=function(id,x){(window.__X=window.__X||[]).push([id,x])};var D=function(id,d){(window.__D=window.__D||[]).push([id,d])};var LEX=function(a){window.__LEX=a};var TALKEN=function(m){window.__TALKEN=m};\n"
for f in ['a1_part1','a1_part2','a1_part3','a1_part4','a2_part1','a2_part2','a2_part3','books_a1','books_a1b','books_a2','dialogues','lexicon','talk_en','exam']:
    content += (W/'content'/(f+'.js')).read_text() + "\n"
content += "window.__EXAM=EXAM;\n"
app = (W/'src/app.js').read_text()
html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0a5bd3"><link rel="manifest" href="manifest.json"><link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon.png"><meta name="apple-mobile-web-app-capable" content="yes">
<title>Eesti keel · A1→A2</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<header class="top"><div class="in"><button class="brand" data-go="home">Eesti keel <small>A1 → A2</small></button><button class="pill" id="who" data-act="switch" aria-label="Switch learner">…</button><span class="pill" id="streak">0 🔥</span><span class="pill" id="xp">0 XP</span></div><nav class="tabs" id="tabs"></nav></header>
<main id="app"><p class="mute">Laen… Loading…</p></main>
<script>{content.replace('</script','<\\/script')}</script>
<script>{app}</script>
</body></html>'''
(W/'index.html').write_text(html)
print(len(html))

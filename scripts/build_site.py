"""Builds the website in docs/ from units/*.md, figures/*.svg, diagnostic.py and tracker.js. Run: python build_site.py
Only the Python standard library is needed. KaTeX lies in docs/assets/katex, so the site also works offline."""
import glob, html, json, os, random, re
from diagnostic import Q
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); U = os.path.join(ROOT, 'units'); D = os.path.join(ROOT, 'docs')
REPO = 'https://github.com/goelkiran/ai-maths'
ORDER = ['U01', 'U02', 'U03', 'U04', 'U05', 'U06', 'U07', 'P01', 'U08', 'P02', 'U09', 'U10', 'U11', 'U12', 'U13', 'U14', 'U15']
DARK = '--bg:#14181f;--fg:#e4e8ee;--mut:#9aa5b5;--line:#323a47;--soft:#1c222c;--acc:#7fb0ff;--two:#ff9d57;--good:#6fd39a;color-scheme:dark'
CSS = """:root{--bg:#fff;--fg:#1d2430;--mut:#5b6575;--line:#d9dee6;--soft:#f5f7fa;--acc:#1f5fbf;--two:#c2570c;--good:#1b7a43;color-scheme:light}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){""" + DARK + """}}:root[data-theme=dark]{""" + DARK + """}
*{box-sizing:border-box}html{scroll-padding-top:12px}body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.65 "Segoe UI",system-ui,sans-serif}
main{max-width:780px;margin:0 auto;padding:20px 20px 96px}h1{font-size:2rem;line-height:1.2;margin:0 0 16px;text-wrap:balance}
h2{font-size:1.4rem;margin:56px 0 12px;padding-top:16px;border-top:1px solid var(--line)}h3{font-size:1.1rem;margin:32px 0 8px}
a{color:var(--acc)}p,ul,ol{margin:0 0 14px}li{margin:4px 0}
.top{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:.95em;padding:8px 0 24px}.top a{white-space:nowrap}.top a:first-child{font-weight:600;margin-right:auto}
.pager{display:flex;justify-content:space-between;gap:20px;margin-top:56px;padding-top:16px;border-top:1px solid var(--line)}.pager a:last-child{text-align:right;margin-left:auto}
.scroll{overflow-x:auto;margin:0 0 16px}table{border-collapse:collapse;width:100%;font-size:.95em}th,td{text-align:left;vertical-align:top;padding:8px 12px;border-bottom:1px solid var(--line)}th{color:var(--mut);font-weight:600}thead.empty{display:none}
pre{background:var(--soft);padding:14px 16px;overflow-x:auto;font:14px/1.55 Consolas,monospace;border-radius:6px}code{font-family:Consolas,monospace;font-size:.92em}
blockquote{margin:0 0 16px;padding:12px 16px;background:var(--soft);border-radius:6px}blockquote p{margin:0}
.katex-display{overflow-x:auto;overflow-y:hidden;padding:6px 0}figure{margin:16px 0 24px}figure svg{width:100%;height:auto}figcaption{color:var(--mut);font-size:.9em}
.ax path{stroke:var(--mut);fill:none}.l1 path{stroke:var(--acc);stroke-width:3;fill:none}.l2 path{stroke:var(--two);stroke-width:3;fill:none}.l2 .dash{stroke-dasharray:8 8}figure circle{fill:var(--fg)}figure text{fill:var(--fg);font:14px "Segoe UI",system-ui,sans-serif}
button{font:inherit;font-size:.92em;padding:5px 12px;min-height:34px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--fg);cursor:pointer}button:hover{border-color:var(--acc)}
a:focus-visible,button:focus-visible,summary:focus-visible,input:focus-visible{outline:3px solid var(--acc);outline-offset:2px;border-radius:3px}
.top button{margin:-4px 0}.view{display:flex;gap:8px;margin:0 0 8px}
blockquote.say{background:none;border-radius:0;padding:2px 0 2px 16px;border-left:3px solid var(--acc);font-size:1.08em}
details{margin:0 0 16px}summary{cursor:pointer;padding:5px 0;color:var(--acc);font-size:.95em;width:fit-content}details.note[open]{padding-bottom:4px}details.note>.in{padding:4px 0 0 18px;border-left:1px solid var(--line)}details.note table{font-size:.93em}
details.sec{margin:0}details.sec>summary{display:flex;align-items:baseline;gap:10px;width:auto;color:var(--fg);font-size:1em;border-top:1px solid var(--line);margin:48px 0 12px;padding:16px 0 0;list-style:none}details.sec>summary::-webkit-details-marker{display:none}
details.sec>summary h2{margin:0;padding:0;border:0}details.sec>summary::after{content:"Show";margin-left:auto;color:var(--acc);font-size:.9em}details.sec[open]>summary::after{content:"Hide"}
.live{margin:20px 0 26px;padding:16px 18px 12px;background:var(--soft);border-radius:8px}.live svg{width:100%;height:auto;display:block}.live-title{font-weight:600;margin:0 0 6px}.live text{fill:var(--fg);font:14px "Segoe UI",system-ui,sans-serif}
.live .axis{stroke:var(--mut);fill:none}.live .line-a{stroke:var(--acc);stroke-width:3;fill:none}.live .line-b{stroke:var(--two);stroke-width:3;fill:none}.live .line-ink{stroke:var(--fg);stroke-width:3;fill:none}.live .ink{fill:var(--fg)}.live .thin{stroke:var(--line);stroke-width:1.5;fill:none}.live .band{stroke:var(--acc);stroke-width:12;stroke-opacity:.35;fill:none}.live .tint{fill:var(--acc);fill-opacity:.18}.live .dots{stroke:var(--two);stroke-width:8;stroke-linecap:round;fill:none}.live .dash{stroke:var(--mut);stroke-dasharray:5 5;fill:none}.live .fill-a{fill:var(--acc)}.live .fill-b{fill:var(--two)}.live .empty{fill:none;stroke:var(--mut)}
.control{display:grid;grid-template-columns:13em 1fr 3.4em;gap:12px;align-items:center;min-height:34px}.control input{width:100%;accent-color:var(--acc);min-height:28px}.control output{text-align:right;font-variant-numeric:tabular-nums}.presets{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.now{margin:8px 0 4px;min-height:3.3em}
nav.toc{font-size:.95em;color:var(--mut);margin:0 0 24px}nav.toc a{margin-right:14px;white-space:nowrap}.mut{color:var(--mut)}
@media(max-width:560px){.control{grid-template-columns:1fr 3.4em}.control label{grid-column:1/-1;margin-bottom:-8px}.live{padding:12px}.live text{font-size:21px}body{font-size:16px}p{overflow-x:auto;overflow-y:hidden}main{overflow-x:clip}main{padding-inline:16px}h1{font-size:1.6rem}nav.toc a{white-space:normal}}
@media print{.view,.presets,.controls{display:none}:root,:root[data-theme=dark]{--bg:#fff;--fg:#000;--soft:#f5f5f5}body{font-size:11pt}nav,.top,.pager{display:none}main{max-width:none;padding:0}h2,h3{break-after:avoid}table,pre,figure,.katex-display{break-inside:avoid}}
"""
TRACKER_CSS = """[hidden]{display:none!important}
header{display:flex;flex-wrap:wrap;gap:8px 24px;align-items:baseline;margin-bottom:24px}header h1{margin:0;font-size:1.6rem;flex:1 1 auto}
.tabs{display:flex;gap:4px}button,.file{font:inherit;font-size:.95rem;padding:8px 14px;min-height:40px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--fg);cursor:pointer}
button:hover,.file:hover{border-color:var(--acc)}button:focus-visible,input:focus-visible,a:focus-visible,.file:focus-within{outline:3px solid var(--acc);outline-offset:2px}
.tabs [aria-current=page],button.main{background:var(--acc);border-color:var(--acc);color:var(--bg)}h2:first-child{border-top:0;margin-top:0;padding-top:0}.small{font-size:.9em}
.item{padding:18px 0;border-bottom:1px solid var(--line)}.item h3{margin:0 0 6px}.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}
fieldset{border:0;border-bottom:1px solid var(--line);margin:0;padding:20px 0;min-width:0}legend{float:left;width:100%;padding:0;margin-bottom:8px}legend+*{clear:both}
label.opt{display:flex;gap:10px;align-items:baseline;padding:7px 8px;border-radius:6px;cursor:pointer}label.opt:hover{background:var(--soft)}
input[type=text],input[type=date]{font:inherit;padding:8px 10px;min-height:40px;border:1px solid var(--mut);border-radius:6px;background:var(--bg);color:var(--fg)}input.num{width:9em}input.note{flex:1 1 16em;min-width:0}
.right{color:var(--good);font-weight:600}.wrong{color:var(--two);font-weight:600}.why{background:var(--soft);border-radius:6px;padding:10px 14px;margin-top:8px}
.sum{font-size:1.1rem;margin-bottom:8px}.file input{position:absolute;opacity:0;width:1px;height:1px}.warn{background:var(--soft);padding:12px 16px;border-radius:6px;margin-bottom:16px}td button{padding:4px 10px;min-height:32px}
"""
read = lambda *p: open(os.path.join(ROOT, *p), encoding='utf8').read()
def unit(name):
    """The units use GitHub's safe maths syntax, $`x`$ and ```math blocks. The converter below works with $x$ and $$x$$."""
    s = read('units', name); s = re.sub(r'^( *)```math\n(.*?)\n *```$', lambda m: m[1] + '$$' + m[2].strip() + '$$', s, flags=re.S | re.M)
    return re.sub(r'\$`([^`]+)`\$', lambda m: '$' + m[1] + '$', s)
def write(path, text):
    os.makedirs(os.path.dirname(os.path.join(D, path)) or D, exist_ok=True); open(os.path.join(D, path), 'w', encoding='utf8', newline='\n').write(text)

# ---------- Markdown to HTML (only the subset used in the units) ----------
def inline(s):
    keep = []
    def hold(x): keep.append(x); return f'\x00{len(keep)-1}\x00'
    s = re.sub(r'`([^`]+)`', lambda m: hold('<code>' + html.escape(m[1], quote=False) + '</code>'), s)
    s = re.sub(r'\$\$.+?\$\$|\$[^$]+?\$', lambda m: hold(html.escape(m[0], quote=False)), s, flags=re.S)
    s = html.escape(s, quote=False)
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', lambda m: f'<a href="{m[2].replace(".md", ".html")}">{m[1]}</a>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s, flags=re.S); s = re.sub(r'\*(.+?)\*', r'<em>\1</em>', s, flags=re.S)
    while '\x00' in s: s = re.sub(r'\x00(\d+)\x00', lambda m: keep[int(m[1])], s)
    return s
def cells(r):
    k = []; r = re.sub(r'\$[^$]+\$', lambda m: (k.append(m[0]), f'\x01{len(k)-1}\x01')[1], r.strip().strip('|'))
    return [re.sub(r'\x01(\d+)\x01', lambda m: k[int(m[1])], c).strip() for c in r.split('|')]
def figure(name, caption):
    svg = re.sub(r'<style>.*?</style>', '', read('figures', name), flags=re.S)
    return f'<figure>{svg}<figcaption>{inline(caption)}</figcaption></figure>'
def convert(md):
    L = md.split('\n'); o = []; i = 0; toc = []
    special = re.compile(r'(#{1,3} |```|\||> |!\[|\$\$|[-*] |\d+\. |</?details|<!-- live:)')
    while i < len(L):
        s = L[i]
        if not s.strip(): i += 1; continue
        if s.startswith('```'):
            j = i + 1
            while not L[j].startswith('```'): j += 1
            o.append('<pre><code>' + html.escape('\n'.join(L[i+1:j]), quote=False) + '</code></pre>'); i = j + 1
        elif m := re.match(r'<details( open)?><summary>(.*?)</summary>$', s): o.append(f'<details class="note"{m[1] or ""}><summary>{inline(m[2])}</summary><div class="in">'); i += 1
        elif s.startswith('</details>'): o.append('</div></details>'); i += 1
        elif m := re.match(r'<!-- live:(\w+) -->$', s): o.append(f'<div class="live" data-live="{m[1]}"></div>'); i += 1
        elif m := re.match(r'!\[[^\]]*\]\(\.\./figures/([\w.]+)\)', s):
            o.append(figure(m[1], L[i+2].strip().strip('*'))); i += 3
        elif s.startswith('$$'):
            j = i
            while not (L[j].rstrip().endswith('$$') and (j > i or len(s.strip()) > 2)): j += 1
            o.append('<div>' + html.escape('\n'.join(L[i:j+1]), quote=False) + '</div>'); i = j + 1
        elif m := re.match(r'(#{1,3}) (.*)', s):
            n = len(m[1]); a = re.sub(r'\W+', '-', m[2].lower()).strip('-')
            if n == 2: toc.append((a, re.sub(r'^\d+\. ', '', m[2])))
            o.append(f'<h{n} id="{a}">{inline(m[2])}</h{n}>'); i += 1
        elif s.startswith('|'):
            j = i
            while j < len(L) and L[j].startswith('|'): j += 1
            h = cells(L[i]); e = '' if any(h) else ' class="empty"'
            o.append(f'<div class="scroll"><table><thead{e}><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in h) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in cells(r)) + '</tr>' for r in L[i+2:j]) + '</tbody></table></div>'); i = j
        elif s.startswith('> '):
            j = i
            while j < len(L) and L[j].startswith('> '): j += 1
            t = ' '.join(x[2:] for x in L[i:j]); say = t.startswith('**Say it:**'); o.append(('<blockquote class="say"><p>' if say else '<blockquote><p>') + inline(t) + '</p></blockquote>'); i = j
        elif m := re.match(r'([-*]|\d+\.) ', s):
            ordered = s[0].isdigit(); it = []; start = int(re.match(r'\d+', s)[0]) if ordered else 1
            while i < len(L) and (re.match(r'\d+\. ' if ordered else r'[-*] ', L[i]) or (L[i].startswith('  ') and L[i].strip())):
                if L[i].startswith('  '): it[-1] += '\n' + L[i].strip()
                else: it.append(re.sub(r'^([-*]|\d+\.) ', '', L[i]))
                i += 1
            t = 'ol' if ordered else 'ul'
            o.append(f'<{t}' + (f' start="{start}"' if start > 1 else '') + '>' + ''.join(f'<li>{inline(x)}</li>' for x in it) + f'</{t}>')
        else:
            j = i
            while j < len(L) and L[j].strip() and (j == i or not special.match(L[j])): j += 1
            o.append('<p>' + '<br>'.join(inline(x) for x in L[i:j]) + '</p>'); i = j
    return o, toc

# ---------- pages ----------
def page(title, body, up='', extra='', math=True, desc=''):
    k = f'{up}assets/katex/'
    head = f'<link rel="stylesheet" href="{k}katex.min.css">' if math else ''
    foot = f'''<script src="{k}katex.min.js"></script><script src="{k}auto-render.min.js"></script>''' if math else ''
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc or title)}">{head}<link rel="stylesheet" href="{up}assets/style.css">{extra}<script>try{{const t=localStorage.getItem('ai-maths-theme');if(t)document.documentElement.dataset.theme=t}}catch(e){{}}</script></head><body><main>
<nav class="top"><a href="{up}index.html">Maths for AI</a><a href="{up}index.html#units">Units</a><a href="{up}reading.html">How to read maths</a><a href="{up}tracker.html">Test and tracker</a><a href="{REPO}">GitHub</a><button type="button" id="theme">Theme</button></nav>
{body}
</main>{foot}<script src="{up}assets/page.js"></script></body></html>
'''
PAGE_JS = """// Theme switch, and opening or closing the notes
(() => {
  const root = document.documentElement, b = document.getElementById('theme'), key = 'ai-maths-theme', names = { auto: 'Theme: auto', light: 'Theme: light', dark: 'Theme: dark' }, next = { auto: 'light', light: 'dark', dark: 'auto' };
  const now = () => root.dataset.theme || 'auto', label = () => { b.textContent = names[now()]; b.setAttribute('aria-label', names[now()] + '. Change to ' + next[now()]); };
  b.onclick = () => { const t = next[now()]; if (t === 'auto') delete root.dataset.theme; else root.dataset.theme = t; try { t === 'auto' ? localStorage.removeItem(key) : localStorage.setItem(key, t); } catch (e) { } label(); }; label();
  const notes = [...document.querySelectorAll('details.note')]; document.querySelectorAll('[data-notes]').forEach(x => x.onclick = () => notes.forEach(d => { d.open = x.dataset.notes === 'open'; }));
  const reveal = () => { const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!t) return; for (let d = t.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; t.scrollIntoView(); };
  addEventListener('hashchange', reveal); document.querySelectorAll('nav.toc a').forEach(a => a.addEventListener('click', () => setTimeout(reveal))); reveal();
  let shut = []; addEventListener('beforeprint', () => { shut = [...document.querySelectorAll('details:not([open])')]; shut.forEach(d => { d.open = true; }); }); addEventListener('afterprint', () => shut.forEach(d => { d.open = false; }));
})();
"""
def sections(parts):
    """Makes every section that starts with an h2 collapsible."""
    out = []; inside = False
    for x in parts:
        if x.startswith('<h2'):
            if inside: out.append('</details>')
            out.append(f'<details class="sec" open><summary>{x}</summary>'); inside = True
        else: out.append(x)
    return out + (['</details>'] if inside else [])
RENDER = '<script>renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false})</script>'
def load():
    units = []
    for u in ORDER:
        f = next(os.path.basename(n)[:-3] for n in glob.glob(os.path.join(U, u + '_*.md')) if 'Solutions' not in n)
        md, sol = unit(f + '.md'), unit(f + '_Solutions.md'); t = re.search(r'\*\*Time:\*\* about ([\d½]+)', md)[1]
        units.append(dict(id=u, name=re.match(r'# Unit \w+: (.*)', md)[1], label='Unit ' + (u[0] + u[2:] if u[0] == 'P' else str(int(u[1:]))), file='units/' + f, hours=float(t.replace('½', '.5')),
                          blank=inline(re.search(r'\*\*Blank-page test\.\*\*\s*(.*)', md)[1]), problems=len(re.findall(r'^### Problem \d+', sol, re.M)), can=re.search(r'\*\*After this unit you can:\*\* (.*)', md)[1]))
    return units
def unit_pages(units):
    for n, u in enumerate(units):
        base = u['file'][6:]
        for suffix in ('', '_Solutions'):
            o, toc = convert(unit(base + suffix + '.md')); nav = '<nav class="toc">' + ' '.join(f'<a href="#{a}">{inline(t)}</a>' for a, t in toc) + '</nav>'
            link = lambda i, word: f'<a href="{units[i]["file"][6:]}.html">{word}<br>{units[i]["label"]}: {inline(units[i]["name"])}</a>' if 0 <= i < len(units) else ''
            pager = f'<nav class="pager">{link(n-1, "Previous")}{link(n+1, "Next")}</nav>' if not suffix else f'<nav class="pager"><a href="{base}.html">Back to the unit</a></nav>'
            title = u['label'] + (' solutions' if suffix else '') + ': ' + u['name']
            notes = any('class="note"' in x for x in o); view = '<div class="view"><button type="button" data-notes="open">Open all notes</button><button type="button" data-notes="close">Close all notes</button></div>' if notes else ''
            tail = RENDER + ('<script src="../assets/live.js"></script>' if any('class="live"' in x for x in o) else '')
            write(f'units/{base}{suffix}.html', page(title, '\n'.join([o[0], nav, view] + sections(o[1:]) + [pager]), '../').replace('<script src="../assets/page.js">', tail + '<script src="../assets/page.js">'))
def reading_page():
    s = read('How_to_Read_Maths.md'); s = re.sub(r'^```math\n(.*?)\n```$', lambda m: '$$' + m[1].strip() + '$$', s, flags=re.S | re.M); o, toc = convert(re.sub(r'\$`([^`]+)`\$', lambda m: '$' + m[1] + '$', s))
    nav = '<nav class="toc">' + ' '.join(f'<a href="#{a}">{inline(t)}</a>' for a, t in toc) + '</nav>'
    write('reading.html', page('How to read maths', '\n'.join([o[0], nav] + sections(o[1:])), desc='How to read formulas: signs, letters, Greek, sums and proofs in plain words').replace('<script src="assets/page.js">', RENDER + '<script src="assets/page.js">'))
def tracker_page(units):
    rnd = random.Random(7); qs = []
    text = lambda s: html.escape(s.replace("\\'", "'"), quote=False).replace('&lt;b&gt;', '<b>').replace('&lt;/b&gt;', '</b>')
    for u, kind, q, a, why in Q:
        d = dict(u=u, q=text(q), why=text(why))
        if kind == 'num': d['a'] = a
        else: o = list(a); rnd.shuffle(o); d['o'] = [text(x) for x in o]; d['a'] = o.index(a[0])
        qs.append(d)
    js = read('scripts', 'tracker.js').replace('/*UNITS*/[]', json.dumps([{k: v for k, v in u.items() if k != 'can'} for u in units], ensure_ascii=False)).replace('/*QUESTIONS*/[]', json.dumps(qs, ensure_ascii=False))
    assert '</script' not in js
    write('assets/tracker.js', js); write('assets/tracker.css', TRACKER_CSS)
    body = '<header><h1>Test and tracker</h1><div class="tabs"><button id="tab-today">Today</button><button id="tab-test">Diagnostic</button></div></header>\n<div id="app"></div>'
    write('tracker.html', page('Test and tracker', body, extra='<link rel="stylesheet" href="assets/tracker.css">', desc='A diagnostic test and a review tracker for Maths for AI').replace('</body>', '<script src="assets/tracker.js"></script></body>'))
def index_page(units):
    live = len(re.findall(r'<!-- live:', ''.join(read(u['file'] + '.md') for u in units))); total = sum(u['hours'] for u in units); hrs = lambda h: str(h).replace('.0', '').replace('.5', '½') + ' h'
    rows = ''.join(f'<tr><td><a href="{u["file"]}.html">{u["label"]}: {inline(u["name"])}</a><br><span class="mut">{inline(u["can"][0].upper() + u["can"][1:])}</span></td><td>{hrs(u["hours"])}</td><td><a href="{u["file"]}_Solutions.html">{u["problems"]} problems</a></td></tr>' for u in units)
    body = f'''<h1>Maths for AI, from linear systems to transformers</h1>
<p>Seventeen units build the mathematics behind most AI and machine-learning algorithms. Each starts with a picture, proves what it uses, and works with real numbers from <strong>physics</strong> and from <strong>AI</strong>. The last unit follows a sentence through a transformer by hand.</p>
<p>You need school algebra and a little patience. It takes about {total:.0f} hours with the practice.</p>
<p>The important formulas come with a sentence that says what they mean, and many are taken apart piece by piece in a table. Stories, proofs and code are folded away until you want them, and {live} graphs have sliders to play with.</p>
<h2 id="start">Where to start</h2>
<ol><li>If formulas look like a foreign language, read <a href="reading.html">How to read maths</a> first. It takes 15 minutes.</li>
<li>Take the <a href="tracker.html#test">diagnostic test</a>: {len(Q)} short questions, about 50 minutes. It shows which units you can skim.</li>
<li>Work through the units in order. Use paper. Leave the even-numbered problems for later.</li>
<li>Mark each unit as finished in the <a href="tracker.html">tracker</a>. It brings the unit back after 1, 3, 7, 21 and 60 days, because that is how it stays in your head.</li></ol>
<h2 id="units">The units</h2>
<div class="scroll"><table><thead><tr><th>Unit</th><th>Time</th><th>Practice</th></tr></thead><tbody>{rows}</tbody></table></div>
<h2>What is in every unit</h2>
<ul><li>Why the topic exists, and one picture that carries the idea</li><li>A list of the symbols, how to say them, and why these letters were chosen</li><li>True stories about where the ideas came from, with sources</li><li>The maths, with proofs short enough to remember</li><li>A worked example by hand, then the same in a few lines of Python</li><li>Scenarios from physics and from AI</li><li>Common mistakes, a formula card and a blank-page test</li><li>Practice problems with full solutions</li></ul>
<h2>Good to know</h2>
<p>Your test answers and review dates stay in your own browser. Nothing is sent anywhere, so save a backup from time to time.</p>
<p>The material was written by Kiran Kumar with AI assistance. The numbers are recomputed by <a href="{REPO}/tree/main/scripts">check scripts</a>. If you find a mistake, please <a href="{REPO}/issues">open an issue</a>.</p>
<p class="mut">Text and figures: CC BY 4.0. Code: MIT. Formulas are drawn with KaTeX (MIT).</p>'''
    write('index.html', page('Maths for AI', body, desc='Maths for AI and machine learning: 17 units with physics and AI examples, from linear systems to transformers').replace('<script src="assets/page.js">', RENDER + '<script src="assets/page.js">'))
def main():
    units = load(); write('assets/style.css', CSS); write('assets/page.js', PAGE_JS); write('assets/live.js', read('scripts', 'live.js')); unit_pages(units); tracker_page(units); reading_page(); index_page(units)
    print(len(units), 'units,', sum(u['problems'] for u in units), 'problems,', len(Q), 'questions,', sum(u['hours'] for u in units), 'hours')
if __name__ == '__main__': main()

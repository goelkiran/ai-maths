"""Runs every check script, then tests links, figures and the structure of all units. Run: python check_all.py"""
import glob, os, re, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..'); bad = 0
for f in sorted(glob.glob(os.path.join(H, 'check_*.py'))):
    if f.endswith('check_all.py'): continue
    p = subprocess.run([sys.executable, f], capture_output=True, text=True, cwd=H); last = (p.stdout.strip().split('\n') or [''])[-1]
    if p.returncode: bad += 1; print('FAILED', os.path.basename(f), p.stderr.strip().split('\n')[-1])
    else: print(last)
for f in sorted(glob.glob(os.path.join(R, 'units', '*.md'))) + [os.path.join(R, 'README.md'), os.path.join(R, 'How_to_Read_Maths.md')]:
    s = open(f, encoding='utf8').read(); n = os.path.basename(f)
    for l in re.findall(r'\]\(([^)#]+)(?:#[^)]*)?\)', re.sub(r'\$[^$]+\$', '', s)):
        if re.search(r'\.(md|svg|html)$|^LICENSE', l) and not l.startswith('http') and not os.path.exists(os.path.join(os.path.dirname(f), l)): bad += 1; print('BROKEN LINK', n, l)
    if '$$' in s or len(re.findall(r'\$`', s)) != len(re.findall(r'`\$', s)): bad += 1; print('MATHS SYNTAX', n)
    if len(re.findall(r'^<details', s, re.M)) != len(re.findall(r'^</details>', s, re.M)): bad += 1; print('NOTES NOT CLOSED', n)
    for g in re.findall(r'<!-- live:(\w+) -->', s):
        if f'    {g}(box)' not in open(os.path.join(H, 'live.js'), encoding='utf8').read(): bad += 1; print('NO SUCH GRAPH', n, g)
    if n[0] in 'UP' and 'Solutions' not in n:
        k = len(re.findall(r'^\d+\. ', re.search(r'## 8\. Practice(.*?)^## 9', s, re.S | re.M)[1], re.M)); m = len(re.findall(r'^### Problem ', open(f[:-3] + '_Solutions.md', encoding='utf8').read(), re.M))
        if k != m or [int(x) for x in re.findall(r'^## (\d)\.', s, re.M)] != list(range(1, 10)): bad += 1; print('STRUCTURE', n, k, 'problems', m, 'solutions')
print('ALL GOOD' if not bad else f'{bad} problem(s)'); sys.exit(bool(bad))

#!/usr/bin/env python3
"""수정일·버전 갱신: sw.js 의 BUILD(한국 오늘 날짜)와 CACHE 번호를 올리고
index.html 의 #aver 대체 글자를 같은 값으로 맞춘 뒤, 결과를 다시 읽어 검증한다."""
import re, sys, datetime
kst = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date()
sw = open('sw.js', encoding='utf-8').read()
n = int(re.search(r"andamiro-v(\d+)", sw).group(1)) + 1
sw = re.sub(r"^const BUILD = '[\d-]+';", f"const BUILD = '{kst.isoformat()}';", sw, flags=re.M)
sw = re.sub(r"andamiro-v\d+", f"andamiro-v{n}", sw, count=1)
open('sw.js', 'w', encoding='utf-8').write(sw)
h = open('index.html', encoding='utf-8').read()
txt = f"{kst.year}.{kst.month:02d}.{kst.day:02d}({n})고침"
h, c = re.subn(r'(id="aver">)[^<]*', r'\g<1>' + txt, h, count=1)
open('index.html', 'w', encoding='utf-8').write(h)
sw2 = open('sw.js', encoding='utf-8').read(); h2 = open('index.html', encoding='utf-8').read()
ok = (f"BUILD = '{kst.isoformat()}'" in sw2 and f"andamiro-v{n}'" in sw2 and f'id="aver">{txt}<' in h2 and c == 1)
print(txt, 'OK' if ok else 'FAIL'); sys.exit(0 if ok else 1)

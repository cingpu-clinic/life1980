#!/usr/bin/env python3
"""預先合成 1980 廟口籤的台語解籤音檔（一支籤一個 mp3）。

資料：research/fortune-taigi.txt（籤號|台語漢字）。
流程：漢字 → 意傳科技 hokbu.ithuan.tw/tau 轉臺羅 → hapsing.ithuan.tw/bangtsam 合成 mp3。
注意：該服務限制「1 IP 每分鐘約 3 句」，所以這裡每次請求之間間隔 25 秒；音檔只在建置時產生，
玩家的瀏覽器不會呼叫意傳的服務。

用法：python3 tools/gen-taigi.py kip          # 只轉臺羅，輸出 research/fortune-taigi-kip.json
      python3 tools/gen-taigi.py audio [n ...] # 合成缺少的音檔（可指定籤號）
      python3 tools/gen-taigi.py manifest      # 依 audio/taigi/ 現有檔案更新 js/fortune-audio.js
"""
import json, os, re, subprocess, sys, time, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'research', 'fortune-taigi.txt')
KIPF = os.path.join(ROOT, 'research', 'fortune-taigi-kip.json')
OUT = os.path.join(ROOT, 'audio', 'taigi')
CN = '零一二三四五六七八九'
def cn(n):
    if n < 10: return CN[n]
    if n == 10: return '十'
    if n < 20: return '十' + CN[n % 10]
    return CN[n // 10] + '十' + (CN[n % 10] if n % 10 else '')
def load_grades():
    t = open(os.path.join(ROOT, 'js', 'fortune-data.js'), encoding='utf-8').read()
    m = re.search(r'const FORTUNE_DATA = (\[.*?\]);\s*\n', t, re.S)
    return {f['n']: f['g'] for f in json.loads(m.group(1))}
def load_src():
    d = {}
    for line in open(SRC, encoding='utf-8'):
        if re.match(r'^\d+\|', line):
            n, s = line.rstrip('\n').split('|', 1); d[int(n)] = s
    return d
def han_text(n, s, g):
    return '第%s籤，%s籤。%s' % (cn(n), g, s)
def curl(args):
    return subprocess.run(['curl', '-s', '-m', '60'] + args, capture_output=True)
def to_kip(han):
    r = curl(['-X', 'POST', 'https://hokbu.ithuan.tw/tau', '--data-urlencode', 'taibun=' + han])
    d = json.loads(r.stdout.decode('utf-8'))
    return d['KIP']
# 轉臺羅器對少數詞會選錯音，這裡統一修正（左：轉出來的；右：改成）。pattern 皆為 NFC、不分大小寫。
KIP_FIX = [
    (r'\ba bó\b', 'a-má'),
    (r'\biân (?:pun|hun)\b', 'iân-hūn'),
    (r'\bhue hâm í-king', 'hue-phuh í-king'),
    (r'\bhue khui koh tsiā\b', 'hue khui koh siā'),
    (r'\bú hiō\b', 'hōo-āu'),
    (r'\bpā\b', 'lah'),
    (r'\bpàng sim-hīng\b', 'pàng-sim kiânn'),
    (r'\bbān bān-kiânn\b', 'bān-bān kiânn'),
    (r'\bsim tsiânn\b', 'sim sîng'),
    (r'\bm̄ sī-bô kè-ta̍t\b', 'm̄-sī bô kè-ta̍t'),
]
def clean_kip(k):
    k = unicodedata.normalize('NFC', k).lower()
    k = re.sub(r'[.。？?！!、；;：:]', ',', k)
    k = re.sub(r',+', ',', k).strip(',')
    k = re.sub(r',(?=\S)', ', ', k)
    for pat, rep in KIP_FIX:
        k = re.sub(unicodedata.normalize('NFC', pat), unicodedata.normalize('NFC', rep), k)
    return k
def duration(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True)
    try: return float(r.stdout.strip())
    except: return 0.0
def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'kip'
    src, grades = load_src(), load_grades()
    kips = json.load(open(KIPF, encoding='utf-8')) if os.path.exists(KIPF) else {}
    if mode == 'kip':
        for n in sorted(src):
            han = han_text(n, src[n], grades[n])
            kips[str(n)] = {'han': han, 'kip': to_kip(han)}
            time.sleep(1)
        json.dump(kips, open(KIPF, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('kip ok', len(kips)); return
    if mode == 'manifest':
        have = sorted(int(f[:2]) for f in os.listdir(OUT) if re.match(r'^\d\d\.mp3$', f) and duration(os.path.join(OUT, f)) > 3)
        open(os.path.join(ROOT, 'js', 'fortune-audio.js'), 'w', encoding='utf-8').write(
            "/* 預先合成的台語解籤音檔清單（tools/gen-taigi.py manifest 產生）。檔案在 audio/taigi/NN.mp3。 */\n"
            "'use strict';\nconst TAIGI_AUDIO = " + json.dumps(have) + ";\n")
        print('manifest', len(have)); return
    want = [int(x) for x in sys.argv[2:]] or (sorted(n for n in src if n not in (6, 13, 56, 58)) + [6, 13, 56, 58])
    os.makedirs(OUT, exist_ok=True)
    for n in want:
        path = os.path.join(OUT, '%02d.mp3' % n)
        if os.path.exists(path) and duration(path) > 3: continue
        k = kips[str(n)]
        txt = clean_kip(k['kip'])
        need = max(4.0, len(k['han']) / 9.0)
        for attempt in range(6):
            r = curl(['-G', 'https://hapsing.ithuan.tw/bangtsam', '--data-urlencode', 'taibun=' + txt, '-o', path + '.tmp', '-w', '%{http_code}'])
            code = r.stdout.decode().strip()
            d = duration(path + '.tmp') if os.path.exists(path + '.tmp') else 0
            print(n, 'try', attempt, code, round(d, 1), 'need>=', round(need, 1), flush=True)
            if code == '200' and d >= need:
                os.replace(path + '.tmp', path); break
            time.sleep(75)
        else:
            print(n, 'FAILED', flush=True)
            if os.path.exists(path + '.tmp'): os.remove(path + '.tmp')
        time.sleep(25)
if __name__ == '__main__': main()

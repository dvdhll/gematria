# -*- coding: utf-8 -*-
# בונה את data/values_list.json מקובץ ה-DOCX של הרב ("ערכים ומראי מקומות").
# מחליף את מסלול ה-RTF הישן (build_values_list.js) — מאלול תשפ"ו ואילך המקור הוא docx.
#
# מבנה המסמך: שני אינדקסים. אנחנו בונים מ*האינדקס המספרי* בלבד (מתחיל בפסקה עם "1"
# חשוף ורץ עד הסוף). כותרת = מספר חשוף בפסקה משלו (וריאנט נדיר: "300 ו700" = כותרת
# זוגית → הערכים מתויקים תחת שני המספרים). אחרי כל כותרת באות פסקאות הערכים.
# הדגשה = w:b או w:bCs (bCs = בולד עברי/complex-script). הערות שוליים (w:footnoteReference)
# משורשרות אינליין במקום הסימון — כפי שעשה הבילד הישן (רשת הערכים כוללת אותן).
#
# שימוש: python data/build_values_list_docx.py "<path to docx>"  [out.json]
import sys, os, re, json, zipfile
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

def bold_style_ids(z):
    """מזהי סגנונות-תווים שהם בולד (כולל שרשרת basedOn). ההדגשה של מונחי-הערך
    במסמך הזה נעשית ע"י סגנון-תווים (rStyle=aff9), לא ע"י w:b ישיר."""
    try:
        st = ET.fromstring(z.read('word/styles.xml'))
    except KeyError:
        return set()
    info = {}
    for s in st.findall(W + 'style'):
        sid = s.get(W + 'styleId')
        rpr = s.find(W + 'rPr')
        b = False
        if rpr is not None:
            for tag in ('b', 'bCs'):
                e = rpr.find(W + tag)
                if e is not None and e.get(W + 'val') not in ('0', 'false', 'off'):
                    b = True
        based = s.find(W + 'basedOn')
        info[sid] = (b, based.get(W + 'val') if based is not None else None,
                     s.get(W + 'type'))
    def is_bold(sid, seen=None):
        seen = seen or set()
        if sid in seen or sid not in info:
            return False
        seen.add(sid)
        b, based, _ = info[sid]
        return b or (based is not None and is_bold(based, seen))
    # רק סגנונות-תווים (character) — סגנונות-פסקה בולד (כותרות) לא רלוונטיים לערכים
    return {sid for sid in info if info[sid][2] == 'character' and is_bold(sid)}

def run_bold(r, bold_styles):
    rpr = r.find(W + 'rPr')
    if rpr is None:
        return False
    for tag in ('b', 'bCs'):          # הדגשה ישירה (מנצחת, כולל כיבוי מפורש)
        e = rpr.find(W + tag)
        if e is not None:
            return e.get(W + 'val') not in ('0', 'false', 'off')
    rs = rpr.find(W + 'rStyle')       # הדגשה דרך סגנון-תווים
    if rs is not None and rs.get(W + 'val') in bold_styles:
        return True
    return False

def load_footnotes(z, bold_styles):
    """מפה id -> רשימת runs [(text, bold)], בלי סימן ההערה עצמו."""
    fn = {}
    try:
        fr = ET.fromstring(z.read('word/footnotes.xml'))
    except KeyError:
        return fn
    for f in fr.findall(W + 'footnote'):
        fid = f.get(W + 'id')
        runs = []
        for r in f.iter(W + 'r'):
            # דלג על ריצת סימן-ההערה (footnoteRef) — אין בה w:t
            if r.find(W + 'footnoteRef') is not None:
                continue
            b = run_bold(r, bold_styles)
            txt = ''
            for c in r:
                if c.tag == W + 't':
                    txt += (c.text or '')
                elif c.tag in (W + 'tab', W + 'br'):
                    txt += ' '
            if txt:
                runs.append((txt, b))
        fn[fid] = runs
    return fn

def para_base(p):
    """טקסט הפסקה עצמה (w:t בלבד), בלי הערות-שוליים — לזיהוי כותרות."""
    return ''.join((c.text or '') for c in p.iter(W + 't')).strip()

def para_fn_ids(p):
    """מזהי הערות-השוליים המסומנות בפסקה, לפי הסדר."""
    return [c.get(W + 'id') for c in p.iter(W + 'footnoteReference')]

def para_runs(p, fn, bold_styles):
    """runs של פסקה כ-[(text, bold)], עם הערות-שוליים משורשרות אינליין."""
    out = []
    for r in p.iter(W + 'r'):
        b = run_bold(r, bold_styles)
        ref = r.find(W + 'footnoteReference')
        # טקסט הריצה
        txt = ''
        for c in r:
            if c.tag == W + 't':
                txt += (c.text or '')
            elif c.tag in (W + 'tab', W + 'br'):
                txt += ' '
        if txt:
            out.append((txt, b))
        if ref is not None:
            fid = ref.get(W + 'id')
            fnruns = fn.get(fid)
            if fnruns:
                out.append((' ', False))          # רווח מפריד (כמו בבילד הישן)
                out.extend(fnruns)
    return out

def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def to_html(runs):
    html = ''.join(('<b>' + esc(t) + '</b>') if b else esc(t) for t, b in runs)
    html = html.replace('</b><b>', '')
    html = re.sub(r'\s+', ' ', html).strip()
    return html

PAIR_RE = re.compile(r'^(\d+)\s*ו[־_\-]?\s*(\d+)\.?$')  # "300 ו700" / "300 ו_700"
BARE_RE = re.compile(r'^\d+$')

def main():
    docx = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
        os.path.dirname(__file__), '..', '..', 'ערכים ומראי מקומות - עדכון טבת תשפז - עם השלמות מפתח הרמזים.docx')
    out_path = sys.argv[2] if len(sys.argv) > 2 else os.path.join(
        os.path.dirname(__file__), 'values_list.json')

    z = zipfile.ZipFile(docx)
    bold_styles = bold_style_ids(z)
    fn = load_footnotes(z, bold_styles)
    root = ET.fromstring(z.read('word/document.xml'))
    body = root.find(W + 'body')
    pels = body.findall(W + 'p')

    # מצא את תחילת האינדקס המספרי = פסקת המספר-החשוף הראשונה
    start = None
    for i, p in enumerate(pels):
        if BARE_RE.match(para_base(p)):
            start = i
            break
    if start is None:
        print('ERROR: no numerical index found'); sys.exit(1)

    lst = {}
    current = []
    headers = 0
    for p in pels[start:]:
        # זיהוי כותרת לפי טקסט הפסקה עצמו (בלי הערות-שוליים!) — יש כותרות-מספר
        # שההערה עצמה היא הערך הראשון (57, 165, 167, 443, 1166), ואסור שהיא תשבור את הזיהוי.
        base = para_base(p)
        m = PAIR_RE.match(base)
        nums = None
        if BARE_RE.match(base):
            nums = [int(base)]
        elif m and len(base) < 40:
            nums = [int(m.group(1)), int(m.group(2))]
        if nums is not None:
            headers += 1
            current = nums
            for n in current:
                lst.setdefault(str(n), [])
            # הערת-שוליים על מספר-הכותרת = הערך הראשון של אותו מספר
            hdr_fn = []
            for fid in para_fn_ids(p):
                if fn.get(fid):
                    if hdr_fn:
                        hdr_fn.append((' ', False))
                    hdr_fn.extend(fn[fid])
            html = to_html(hdr_fn)
            if html:
                for n in current:
                    lst[str(n)].append(html)
            continue
        if not current:
            continue
        html = to_html(para_runs(p, fn, bold_styles))
        if html:
            for n in current:
                lst[str(n)].append(html)

    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(lst, f, ensure_ascii=False, separators=(',', ':'))

    total = sum(len(v) for v in lst.values())
    size = os.path.getsize(out_path)
    print('headers: %d | numbers: %d | entries: %d | KB: %d'
          % (headers, len(lst), total, size // 1024))
    # בדיקות שפיות
    def t(n, i):
        return (lst.get(str(n)) or [''])[i] if lst.get(str(n)) else ''
    for n in (913, 248, 26, 8, 300, 700):
        e = lst.get(str(n), [])
        print('%s (%d entries): %s' % (n, len(e), (e[0][:70] if e else '—')))

if __name__ == '__main__':
    main()

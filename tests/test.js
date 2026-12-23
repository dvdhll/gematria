// בדיקות מול הדוגמאות המדויקות שבמסמך "מבוא לגימטריא"
const Gem = require('../js/gematria.js');

let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) { pass++; }
  else { fail++; console.log(`✗ ${name}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`); }
}

const V = 'בראשית ברא אלהים את השמים ואת הארץ';

// ערכי מילים בודדות (עמ' ב)
eq('בראשית hechrechi', Gem.hechrechi('בראשית'), 913);
eq('ברא hechrechi', Gem.hechrechi('ברא'), 203);
eq('אלהים hechrechi', Gem.hechrechi('אלהים'), 86);
eq('את hechrechi', Gem.hechrechi('את'), 401);
eq('השמים hechrechi', Gem.hechrechi('השמים'), 395);
eq('ואת hechrechi', Gem.hechrechi('ואת'), 407);
eq('הארץ hechrechi', Gem.hechrechi('הארץ'), 296);

// הפסוק כולו — 5 רמות (עמ' ב-ג)
eq('פסוק הכרחי = 2701', Gem.hechrechi(V), 2701);
eq('פסוק סידורי = 298', Gem.siduri(V), 298);
eq('פסוק קטן = 82', Gem.katan(V), 82);
eq('פסוק קטן מספרי = 37', Gem.katanMispari(V), 37);

// מספר קטן: נח = 13, קטן מספרי = 4 (עמ' ב)
eq('נח קטן = 13', Gem.katan('נח'), 13);
eq('נח קטן מספרי = 4', Gem.katanMispari('נח'), 4);
eq('חן קטן = 13', Gem.katan('חן'), 13);

// ערך סידורי של מילים בפסוק (עמ' ב): בראשית=76, ברא=23, אלהים=41...
eq('בראשית סידורי = 76', Gem.siduri('בראשית'), 76);
eq('ברא סידורי = 23', Gem.siduri('ברא'), 23);
eq('אלהים סידורי = 41', Gem.siduri('אלהים'), 41);
eq('השמים סידורי = 62', Gem.siduri('השמים'), 62);
eq('הארץ סידורי = 44', Gem.siduri('הארץ'), 44);

// הכאה (עמ' ג-ד): אני = 500 ; יהוה = 1500
eq('אני הכאה = 500', Gem.hakaah('אני'), 1 * 50 * 10);
eq('יהוה הכאה = 1500', Gem.hakaah('יהוה'), 10 * 5 * 6 * 5);

// הכאה פרטית: אדם·חיה = רמח (248) (עמ' ד)
eq('אדם·חיה הכאה פרטית = 248', Gem.hakaahPratit('אדם', 'חיה').total, 248);
eq('רמח = 248', Gem.hechrechi('רמח'), 248);

// ממוצע (עמ' ד): יוסף=156 -> /4 = 39 = יהוה = אחד
eq('יוסף = 156', Gem.hechrechi('יוסף'), 156);
eq('יוסף ממוצע = 39', Gem.memutza('יוסף').avg, 39);
eq('יהוה = 26', Gem.hechrechi('יהוה'), 26);
eq('אחד = 13', Gem.hechrechi('אחד'), 13);
// אדם חוה = 64 -> /2 = 32 = לב
eq('אדם חוה = 64', Gem.hechrechi('אדם חוה'), 64);
eq('אדם חוה ממוצע(אותיות) = ...', Gem.memutza('אדם חוה').value, 64);
eq('לב = 32', Gem.hechrechi('לב'), 32);

// טבלת אותיות — נ (עמ' א): הכרחי50 סידורי14 קטן5 קדמי195
eq('נ הכרחי', Gem.LETTER['נ'].hechrechi, 50);
eq('נ סידורי', Gem.LETTER['נ'].siduri, 14);
eq('נ קטן', Gem.LETTER['נ'].katan, 5);
eq('נ קדמי', Gem.LETTER['נ'].kidmi, 195);
eq('א קדמי', Gem.LETTER['א'].kidmi, 1);
eq('ב קדמי', Gem.LETTER['ב'].kidmi, 3);
eq('ג קדמי', Gem.LETTER['ג'].kidmi, 6);
eq('ד קדמי', Gem.LETTER['ד'].kidmi, 10);
eq('י קדמי', Gem.LETTER['י'].kidmi, 55);
eq('ת קדמי', Gem.LETTER['ת'].kidmi, 1495);

// סופיות: ברירת מחדל = פשוטה ; גדול = 500..900
eq('ן רגיל = 50', Gem.hechrechi('ן'), 50);
eq('ן גדול = 700', Gem.hechrechi('ן', { sofit: true }), 700);

// מספרים צורניים — סדרות (עמ' ז-טז)
eq('משולש', Gem.figurateSeries('triangle', 10), [1,3,6,10,15,21,28,36,45,55]);
eq('מרובע', Gem.figurateSeries('square', 8), [1,4,9,16,25,36,49,64]);
eq('השראה', Gem.figurateSeries('inspire', 8), [1,5,13,25,41,61,85,113]);
eq('יהלם', Gem.figurateSeries('yahalom', 8), [2,6,12,20,30,42,56,72]);
eq('חוה', Gem.figurateSeries('chava', 8), [1,5,11,19,29,41,55,71]);
eq('ברית', Gem.figurateSeries('brit', 8), [1,3,7,13,21,31,43,57]);
eq('חשמל', Gem.figurateSeries('chashmal', 8), [1,5,12,22,35,51,70,92]);
eq('בית', Gem.figurateSeries('bayit', 8), [2,7,15,26,40,57,77,100]);
eq('שבת', Gem.figurateSeries('shabbat', 8), [1,7,19,37,61,91,127,169]);
eq('מגן דוד', Gem.figurateSeries('magenDavid', 8), [1,13,37,73,121,181,253,337]);
eq('טטרהדרל', Gem.figurateSeries('tetra', 6), [1,4,10,20,35,56]);

// המשולש של 26 = 351 (עמ' ח)
eq('משולש של 26 = 351', Gem.figurateOf('triangle', 26), 351);
// מגן דוד של 5 = 181 ; המגן-דוד ה-5 = 121 (עמ' לד)
eq('מגן דוד של 5 = 181', Gem.figurateOf('magenDavid', 5), 181);
eq('המגן-דוד ה-5 = 121', Gem.figurateSeries('magenDavid', 5)[4], 121);

// חתך זהב: gs(1000) = (382 עליון, 618 תחתון) (עמ' יט-כ)
const gs = Gem.goldenSection(1000);
eq('gs(1000) lower = 618', gs.lower, 618);
eq('gs(1000) upper = 382', gs.upper, 382);
// שחזור הסדרה החיבורית של 1000: ...2,10,12,22,34,56,90,146,236,382,618,1000
eq('סדרת 1000 מכילה 2,10', Gem.additiveSeriesFor(1000, 20).slice(0,2), [2,10]);

// פיבונאצ'י (עמ' יט)
eq('פיבונאצי', Gem.fibonacci(12), [1,1,2,3,5,8,13,21,34,55,89,144]);

// זיהוי צורני: 26 מופיע כ...(יהלם? לא). 351 משולש של 26.
eq('351 הוא משולש', Gem.identifyFigurate(351).some(h => h.type==='triangle'), true);

// ראשוניים — הדוגמה של הרב: 913
eq('913 = 11×83', Gem.factorize(913), [{p:11,k:1},{p:83,k:1}]);
eq('סכום מחלקי 913 = 1008', Gem.divisorsOf(913).sum, 1008);
eq('מחלקי 913', Gem.divisorsOf(913).list, [1,11,83,913]);
eq('1008 = 7×144', 1008 / 144, 7);
eq('יסוד 913 = 94', Gem.yesod(913), 94);
eq('מיקום 11 (מונים את 1) = 6', Gem.primeIndex(11), 6);
eq('מיקום 83 (מונים את 1) = 24', Gem.primeIndex(83), 24);
eq('מקור 913 = 144', Gem.makor(913).value, 144);
eq('קדם = 144', Gem.hechrechi('קדם'), 144);
eq('יסוד+מקור 913 = 238 = רחל', Gem.yesod(913) + Gem.makor(913).value, Gem.hechrechi('רחל'));
// מקרי קצה
eq('primeIndex(1) = 1', Gem.primeIndex(1), 1);
eq('primeIndex(2) = 2', Gem.primeIndex(2), 2);
eq('primeIndex(7) = 5', Gem.primeIndex(7), 5);
eq('8 = 2^3', Gem.factorize(8), [{p:2,k:3}]);
eq('יסוד 8 = 6 (עם כפילויות)', Gem.yesod(8), 6);
eq('מקור 8 = 8 (2→2, 2·2·2)', Gem.makor(8).value, 8);
eq('26 ראשוני? לא', Gem.isPrimeNum(26), false);
eq('83 ראשוני? כן', Gem.isPrimeNum(83), true);

// קרי/כתיב, פרשה, מסורה — החישוב לפי הכתיב בלבד
eq('כתיב בלבד (עגולים נכללים, מרובעים מושמטים)',
   Gem.hechrechi('וְלָ֣מָּה (תנואון) [תְנִיא֔וּן] אֶת־לֵ֖ב'),
   Gem.hechrechi('ולמה תנואון את לב'));
eq('הקרי לא נספר', Gem.hechrechi('(תנואון) [תניאון]'), Gem.hechrechi('תנואון'));
eq('words: כתיב בלבד', Gem.words('(תנואון) [תניאון]'), ['תנואון']);
eq('סימן פרשה {פ} מושמט', Gem.hechrechi('נח {פ}'), Gem.hechrechi('נח'));
eq('סימן פרשה {ס} מושמט', Gem.hechrechi('את {ס}'), Gem.hechrechi('את'));
eq('מסורה *(עיגול+אסטריסק) מושמטת', Gem.hechrechi('שלום *(מסורה)'), Gem.hechrechi('שלום'));
eq('כתיב (עיגול בלי אסטריסק) נשמר, מסורה *(עם) מושמטת',
   Gem.hechrechi('(כתיב) *(מסורה)'), Gem.hechrechi('כתיב'));
eq('טקסט רגיל ללא סימונים — ללא שינוי', Gem.hechrechi('בראשית'), 913);


// ---- סוגריים בביטויי חשבון -------------------------------------------------
const EV = s => { const e = Gem.parseExpr(s); return e.isExpr ? Gem.evalExprWith(e.tokens, Gem.hechrechi) : 'NOT-EXPR'; };
eq('סוגריים קודמים לכפל', EV('(2+3)*4'), 20);
eq('בלי סוגריים — קדימות רגילה', EV('2+3*4'), 14);
eq('שני זוגות', EV('(1+2)*(3+4)'), 21);
eq('קינון', EV('(((1+2)*3)+4)*2'), 26);
eq('סוגריים כפולים', EV('((2+3))*4'), 20);
eq('סוגריים בחזקה', EV('2^(1+2)'), 8);
eq('סוגריים משנים אסוציאטיביות של חזקה', EV('(2^3)^2'), 64);
eq('חזקה בלי סוגריים — מימין לשמאל', EV('2^3^2'), 512);
eq('חילוק בתוך סוגריים', EV('100/(2+3)'), 20);
eq('תוצאת ביניים שברית', EV('(7/2)+1'), 4.5);
eq('מילים בסוגריים', EV('(א+ב)*ג'), 9);
eq('אותן מילים בלי סוגריים', EV('א+ב*ג'), 7);
eq('אופרנד יחיד בסוגריים', EV('(אב)+1'), 4);
eq('תוצאת ביניים ענקית עוברת דרך הסוגריים', EV('(913^9)+1'), (913n ** 9n + 1n).toString());
// קלט פגום — אינו ביטוי, בדיוק כמו היום
eq('סוגר שלא נסגר', EV('(2+3'), 'NOT-EXPR');
eq('סוגר בלי פתיחה', EV('2+3)'), 'NOT-EXPR');
eq('סוגריים ריקים', EV('()+2'), 'NOT-EXPR');
eq('כפל מרומז לא נתמך', EV('2(3+4)'), 'NOT-EXPR');
eq('שני אופרנדים צמודים בסוגריים', EV('(2 3)+1'), 'NOT-EXPR');
eq('סוגריים בלי אופרטור אינם ביטוי', EV('(אבג)'), 'NOT-EXPR');
eq('כתיב וקרי אינם ביטוי', EV('(תנואון) [תניאון]'), 'NOT-EXPR');
eq('סוגריים ברוחב מלא', EV('（2+3）*4'), 20);

// מקף עליון מפריד בין מילים ואינו אות (הערת משתמש, 20.12.2026)
eq('מקף: מספר מילים', Gem.wordCount('כל־הארץ'), 2);
eq('מקף: מספר אותיות', Gem.letterCount('וַיְהִי־עֶרֶב'), 7);
eq('מקף: ערך', Gem.hechrechi('כל־הארץ'), 346);

// מספר מספרי / מספר גדול — מבוא לגימטריא הערה א, פרדס רימונים ל, ח, ודוגמאות הרב
const MALE = { male: true };
eq('מספרי: י נקבה = 570', Gem.misparMispari('י'), 570);
eq('מספרי: י זכר = 575', Gem.misparMispari('י', MALE), 575);
eq('מספרי: ה זכר = 353 (פרדס)', Gem.misparMispari('ה', MALE), 353);
eq('מספרי: שם הוי\' זכר = 1886', Gem.misparMispari('יהוה', MALE), 1886);
eq('מספרי: ע = 422', Gem.misparMispari('ע'), 422);
eq('מספרי: חפזון = 2205', Gem.misparMispari('חפזון'), 2205);
eq('מספרי: חן = 793', Gem.misparMispari('חן'), 793);
eq('מספרי: מקשה = 1794', Gem.misparMispari('מקשה'), 1794);
eq('מספרי: בחג זכר = 1430', Gem.misparMispari('בחג', MALE), 1430);
eq('מספרי: יה זכר = 928', Gem.misparMispari('יה', MALE), 928);
eq('מספרי: א זכר = 13 (אהבה)', Gem.misparMispari('א', MALE), 13);
eq('גדול: י = 620 = כתר', Gem.misparGadol('י'), Gem.hechrechi('כתר'));
eq('גדול: זכר ונקבה שוים ב-י', Gem.misparGadol('י', MALE), 620);
eq('גדול: סופית כפשוטה', Gem.misparGadol('ן'), Gem.misparGadol('נ'));
eq('שם: 33', Gem.numberName(33), 'שלשים ושלש');
eq('שם: 14 זכר', Gem.numberName(14, true), 'ארבעה עשר');
eq('שם: 16', Gem.numberName(16), 'שש עשרה');
eq('שם: 111', Gem.numberName(111), 'מאה ואחת עשרה');
eq('שם: 434', Gem.numberName(434), 'ארבע מאות שלשים וארבע');
eq('שם: 200', Gem.numberName(200), 'מאתים');
eq('שם: 510 זכר', Gem.numberName(510, true), 'חמש מאות ועשרה');
eq('שם: כל 1–999 קיימים', Array.from({ length: 999 }, (_, i) => Gem.numberName(i + 1)).every(s => s && !/undefined/.test(s)), true);

// גרסת הקבצים ב-index.html תואמת לגרסת ה-service worker (מונע ערבוב קבצים ישנים וחדשים)
{
  const fs = require('fs'), path = require('path'), rd = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const v = rd('sw.js').match(/gematria-v(\d+)/)[1];
  eq('?v= תואם ל-sw.js', [...rd('index.html').matchAll(/(?:css|js)\/\w+\.(?:css|js)\?v=(\d+)/g)].map(m => m[1]), [v, v, v, v]);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

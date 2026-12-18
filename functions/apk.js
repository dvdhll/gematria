// Cloudflare Pages Function — מגיש את ה-APK האחרון מ-GitHub Release,
// אבל מאותו מקור (gematria.lishkod.app) כדי שיישאר עמיד לסינון.
// הקישור לעולם לא משתנה; כל build חדש מעדכן את ה-Release ואוטומטית נגיש כאן.
const UPSTREAM = 'https://github.com/dvdhll/gematria-apk/releases/latest/download/gimatria.apk';

export async function onRequest() {
  let res;
  try {
    res = await fetch(UPSTREAM, { cf: { cacheEverything: true, cacheTtl: 300 } });
  } catch (e) {
    return new Response('שגיאה בהורדת קובץ ההתקנה', { status: 502 });
  }
  if (!res.ok) return new Response('קובץ ההתקנה אינו זמין כרגע', { status: 502 });
  const headers = new Headers();
  headers.set('Content-Type', 'application/vnd.android.package-archive');
  headers.set('Content-Disposition', 'attachment; filename="gimatria.apk"');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Cache-Control', 'public, max-age=300');
  const len = res.headers.get('content-length');
  if (len) headers.set('Content-Length', len);
  return new Response(res.body, { status: 200, headers });
}

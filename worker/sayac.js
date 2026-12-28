/**
 * Şehir ve indirme sayacı. Site statik kalır; bu Worker yalnızca /api/sayac
 * isteğini karşılar, geri kalan her şeyi dist/ içindeki dosyalara bırakır.
 *
 * Neyi kaydeder: olay türü, il kodu, ülke, davet bağlantısındaki il, sayfa yolu.
 * Neyi KAYDETMEZ: IP adresi, tarayıcı bilgisi, çerez, kişiyi tanıtan herhangi bir şey.
 * İl, Cloudflare'in IP'den yaptığı tahmindir (request.cf); IP'nin kendisi yazılmaz.
 *
 * Veri Workers Analytics Engine'e gider. Sütun sırası DEĞİŞTİRİLMEMELİ:
 * masaüstündeki ziyaretçi paneli aynı sırayla okuyor.
 */
const TURLER = new Set(['ziyaret', 'indirme']);
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|facebookexternalhit|preview/i;

const bos = (status) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/sayac') return env.ASSETS.fetch(request);

    if (request.method !== 'POST') return bos(405);
    if (request.headers.get('Origin') !== url.origin) return bos(403);
    if (BOT.test(request.headers.get('User-Agent') ?? '')) return bos(204);

    const metin = await request.text();
    if (metin.length > 500) return bos(413);
    let olay;
    try {
      olay = JSON.parse(metin);
    } catch {
      return bos(400);
    }
    if (!TURLER.has(olay?.tur) || typeof olay.yol !== 'string') return bos(400);

    const il = typeof olay.il === 'string' && /^[a-z]{2,20}$/.test(olay.il) ? olay.il : '';
    const { country = '', regionCode = '' } = request.cf ?? {};
    env.SAYAC?.writeDataPoint({
      indexes: [olay.tur],
      blobs: [olay.tur, String(regionCode), String(country), il, olay.yol.slice(0, 200)],
      doubles: [1],
    });
    return bos(204);
  },
};

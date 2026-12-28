# Yayına alma — adım adım

Yerel taraf hazır: git deposu kuruldu, ilk commit atıldı, domain
`abdullaheryetkin.com` olarak ayarlandı.

Aşağıdakiler **senin hesabınla** yapılman gerekenler. Her adım 5–10 dakika.

---

## 1. GitHub reposu (5 dk)

1. https://github.com/new adresine git (Aptik33 hesabınla giriş yapmış olarak)
2. **Repository name:** `website`
3. **Public** seç (Cloudflare Pages ücretsiz katmanı private repoyu da destekler,
   ama public olması giscus yorumları için gerekli)
4. **README, .gitignore, license ekleme** — hepsi zaten var, çakışır
5. "Create repository" de

### Push

`git remote` zaten eklendi. Terminali **projenin klasöründe** açıp tek komut
çalıştırman yeterli:

```bash
git push -u origin main
```

Proje klasörü: `C:\Users\abdul\Desktop\website`

Bu makinede **Git Credential Manager** kurulu; ilk push'ta bir tarayıcı
penceresi açılıp GitHub girişi isteyecek. **Personal Access Token'a gerek yok** —
tarayıcıda "Authorize" de, gerisi otomatik. Giriş bir kez yapılır, sonraki
push'lar sessiz geçer.

Tarayıcı hiç açılmaz da kullanıcı adı/parola sorarsa o zaman token gerekir:
https://github.com/settings/tokens → "Generate new token (classic)" →
`repo` yetkisi → parola alanına yapıştır.

### Terminali doğru klasörde açmak

- **En kolay:** Dosya Gezgini'nde proje klasörünü aç, adres çubuğuna `cmd` yazıp
  Enter'a bas — terminal o klasörde açılır.
- Veya PowerShell açıp: `cd $HOME\Desktop\website`
- Veya bu uygulamanın Terminal panelini kullan; zaten doğru klasörde açılır.

---

## 2. Domain (10 dk, ~200-400 TL/yıl)

`abdullaheryetkin.com` şu an **müsait** (7 Eylül 2026 itibarıyla kontrol edildi).

Öneri: domaini doğrudan **Cloudflare Registrar**'dan al — maliyet fiyatına satar,
ilk yıl indirim/sonraki yıl zam oyunu yoktur ve DNS zaten orada olur.

1. https://dash.cloudflare.com → hesap aç
2. Sol menü → **Domain Registration → Register Domain**
3. `abdullaheryetkin.com` ara, satın al

Cloudflare Registrar Türkiye'den kart kabul etmezse alternatif: Namecheap veya
Porkbun. O durumda domaini aldıktan sonra nameserver'ları Cloudflare'e yönlendir.

---

## 3. Cloudflare Pages (5 dk)

1. https://dash.cloudflare.com → **Workers & Pages → Create → Pages →
   Connect to Git**
2. GitHub'ı bağla, `Aptik33/website` reposunu seç
3. Ayarlar:

   | alan | değer |
   |---|---|
   | Framework preset | `Astro` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | (boş bırak) |

4. **Environment variables** → Add variable:

   | isim | değer |
   |---|---|
   | `NODE_VERSION` | `22` |
   | `PUBLIC_WEB3FORMS_KEY` | (4. adımdan gelecek) |

5. Save and Deploy

İlk build ~2 dakika sürer. Sonunda `website-xxx.pages.dev` adresi verir.

### Domaini bağla

Pages projesi → **Custom domains → Set up a custom domain** →
`abdullaheryetkin.com` ve `www.abdullaheryetkin.com` ekle. Domain de
Cloudflare'deyse DNS kaydı otomatik açılır.

---

## 4. İletişim formu (3 dk, ücretsiz)

1. https://web3forms.com → e-postanı gir (`abdullaheryetkin033@gmail.com`)
2. Gelen access key'i kopyala
3. **Cloudflare Pages → Settings → Environment variables** →
   `PUBLIC_WEB3FORMS_KEY` = anahtar
4. Deployments → son deploy → **Retry deployment**

Yerelde denemek için kök dizine `.env` dosyası aç:

```
PUBLIC_WEB3FORMS_KEY=buraya_anahtar
```

`.env` git'e girmez (`.gitignore`'da).

Anahtar tanımlı değilken form gizlenir, yerine e-posta bağlantısı gösterilir —
sessizce çalışmayan bir form canlıya çıkmaz.

---

## 5. Yorumlar (5 dk)

1. https://github.com/apps/giscus → **Install** → `Aptik33/website` reposunu seç
2. Repo → **Settings → Features → Discussions** kutusunu işaretle
3. https://giscus.app adresine git, `Aptik33/website` yaz
4. Sayfa sana `data-repo-id` ve `data-category-id` verir
5. `src/consts.mjs` içindeki `YORUMLAR` bloğunu doldur:

```js
export const YORUMLAR = {
  aktif: true,                 // ← false'tan true'ya
  repo: 'Aptik33/website',
  repoId: 'giscus.app verecek',
  kategori: 'Announcements',
  kategoriId: 'giscus.app verecek',
};
```

6. `git add -A && git commit -m "Yorumları aç" && git push`

---

## 6. Arama motoru (5 dk)

1. https://search.google.com/search-console → **Add property → URL prefix** →
   `https://abdullaheryetkin.com`
2. Doğrulama: Cloudflare DNS ile tek tıkla ya da HTML etiketi
3. **Sitemaps** → `sitemap-index.xml` gönder
4. Aynısını https://www.bing.com/webmasters için de yap

---

## 7. Analitik (3 dk, çerezsiz)

Cloudflare Pages projesi → **Analytics → Web Analytics → Enable**.
Çerez kullanmaz, KVKK banner'ı gerektirmez, sayfa hızını etkilemez.

---

## 8. Gerçek performans ölçümü

Yayına aldıktan sonra:

https://pagespeed.web.dev/ → `https://abdullaheryetkin.com`

Bundle boyutlarını ölçtük ama **Lighthouse'u hiç çalıştırmadık**. Motion'ın
~80 KB'ı sonrası Performance skoru 100 çıkmayabilir. Gerçek sayıyı gör, 90'ın
altındaysa haber ver.

---

## Yayın sonrası ilk iş

**Uydurma metrikleri değiştir.** Şu anda sitede duran ve benim tahmin olarak
yazdığım sayılar:

| dosya | ne uydurma |
|---|---|
| `src/content/projeler/puantaj-bordro-capraz-kontrol.mdx` | "2–3 sa → ~10 dk", "80+ personel" |
| `src/content/projeler/offline-gorsel-analiz-uygulamasi.mdx` | "~%90 geçerli JSON", "8–14 sn", "0 bayt" |
| `src/content/yazilar/yerel-llm-vram-hiz-kalite-takasi.mdx` | token/sn tablosunun tamamı |
| `src/components/Terminal.astro` | "elle 2-3 saat / burada 0,4 sn" satırı |

`9 kural` ve `0 harici bağımlılık` gerçek — scriptten sayılabiliyor.

Ölç ya da sil. Sitenin tek iddiası ölçüm dürüstlüğü; ilk okuyan kontrol ederse
bütün konum çöker.

---

## Günlük akış (bundan sonra)

```bash
npm run dev                    # yaz, gör
npx astro check                # 0 hata olmalı
npm run build                  # geçmeli
git add -A
git commit -m "Yeni yazı: ..."
git push                       # Cloudflare otomatik yayınlar
```

Push'tan ~90 saniye sonra site canlıda.

---

## Cloudflare: statik mi, Worker mı? (önemli)

Cloudflare, Astro projesini görünce otomatik olarak `@astrojs/cloudflare`
adaptörünü ekleyip build'i **SSR (`mode: "server"`)** yapmaya çalışıyor.
Bu sitede bu YANLIŞ ve build'i kırıyor:

```
__dirname is not defined
at dist/_worker.js/chunks/canvaskit_*.mjs
```

Sebep: OG görsellerini üreten `canvaskit`, Node API'lerine ihtiyaç duyuyor;
Workers çalışma zamanında bunlar yok.

**Çözüm depoda var** — `wrangler.jsonc` sayfaları `assets` ile statik dağıtır.
`main` alanı yalnızca şehir sayacını (`worker/sayac.js`) gösterir; Astro'nun
SSR çıktısıyla ilgisi yoktur. `astro.config.mjs` içinde de `output: 'static'` ve `adapter: undefined`
açıkça yazılıdır. Bu üçünü silme.

### Yine de SSR'a zorlarsa

Cloudflare build loglarında tekrar `adapter: @astrojs/cloudflare` görürsen,
Workers yerine **Pages** projesi aç:

1. Workers & Pages → **Create** → **Pages** sekmesi → **Connect to Git**
2. `Aptik33/website` seç
3. Framework preset: **Astro**, build command `npm run build`, output `dist`

Pages statik hosting için adaptör kullanmaz; bu sorun orada hiç çıkmaz.
Eski Worker projesini silebilirsin.

---

## Ücretsiz adres seçenekleri (domain parası yokken)

Site şu an **https://website.abdullaheryetkin033.workers.dev** adresinde ve
bu adres ücretsiz, süresiz. Ama uzun ve akılda kalmıyor.

### Önerilen: `eryetkin.is-a.dev` — ücretsiz, kalıcı, taşınabilir

[is-a.dev](https://is-a.dev), geliştiricilere ücretsiz alt alan adı veren bir
servis. Cloudflare'in Project Alexandria programı destekliyor. Ücret yok,
yenileme yok, reklam yok.

`eryetkin.is-a.dev` **boş** (7 Eylül 2026 kontrolü).

Nasıl alınır:
1. https://docs.is-a.dev adresindeki adımları oku
2. https://github.com/is-a-dev/register deposunu fork'la
3. `domains/eryetkin.json` dosyasını oluştur — içine sahiplik bilgin ve
   sitenin adresi girer
4. Pull request aç, incelenip birleştirilmesini bekle

> **Not:** is-a.dev, README'lerinde başvuruyu yapay zekâya yazdırmamanı açıkça
> istiyor ("Do not use AI to generate your request"). Bu yüzden dosyayı sana
> ben yazmıyorum — dokümanı takip edip kendin yaz, hem daha hızlı onaylanır.

PR birleştikten sonra bana haber ver; Cloudflare tarafındaki bağlamayı ve
`PUBLIC_SITE_URL` ayarını ben yaparım.

### Alternatifler

| seçenek | adres | not |
|---|---|---|
| Şimdiki | `website.abdullaheryetkin033.workers.dev` | Çalışıyor, uzun |
| Cloudflare Pages | `eryetkin.pages.dev` | Tek etiket, daha kısa; Pages projesi açmak gerekir |
| GitHub Pages | `aptik33.github.io` | Depoyu `Aptik33.github.io` diye yeniden adlandırmak gerekir |
| `.com` | `abdullaheryetkin.com` | ~400-500 TL/yıl; para olunca |

### Adres değiştiğinde ne yapılır

`SITE.url` artık ortam değişkeninden okunuyor. Yeni adrese geçmek için **kod
değiştirmeye gerek yok**:

Cloudflare → Worker → **Settings → Variables** → ekle:

```
PUBLIC_SITE_URL = https://eryetkin.is-a.dev
```

Sonra son deploy'u **Retry** et. Canonical, og:image, sitemap ve RSS
kendiliğinden yeni adrese döner. `public/robots.txt` içindeki sitemap satırını
da elle güncelle.

---

## Domain bağlama: abdullaheryetkin.com.tr (Turhost → Cloudflare)

Domain Turhost'tan alındı. DNS yönetimi Cloudflare'e taşınacak; Turhost'ta
hosting satın alınmadı ve gerekmiyor.

### Adım 1 — Domaini Cloudflare'e ekle

1. https://dash.cloudflare.com → giriş yap
2. Ana sayfada **+ Add** / **Add a domain** butonu (sol menüde **Domains** de olur)
3. `abdullaheryetkin.com.tr` yaz
4. Plan seçiminde **Free** ($0) seç — ücretli plana gerek yok
5. Cloudflare mevcut kayıtları taramaya çalışır, boş çıkması normal → **Continue**

Sonunda sana **iki ad sunucusu** verir, şuna benzer:

```
alice.ns.cloudflare.com
bob.ns.cloudflare.com
```

Bu ikisi her hesapta farklıdır. Kopyala.

### Adım 2 — Turhost'ta ad sunucularını değiştir

1. https://panel.turhost.com → giriş
2. **Alan Adlarım / Domainlerim** → `abdullaheryetkin.com.tr`
3. **Ad Sunucuları** (Nameserver / DNS Yönetimi) bölümü
4. Varsayılan Turhost NS'lerini sil, Cloudflare'in verdiği ikisini yaz
5. Kaydet

> `.tr` uzantılarda bu değişiklik TRABIS üzerinden gider; **birkaç saat**
> sürebilir, bazen 24 saati bulur. Panelde "beklemede" görünmesi normaldir.

### Adım 3 — Yayılmayı bekle

Cloudflare panelinde domain **Active** olarak görünene kadar bekle.
E-posta ile de haber verir.

### Adım 4 — Domaini siteye bağla

Domain Active olduktan sonra:

1. Cloudflare → **Workers & Pages** → `website` → **Domains** (veya Settings →
   Domains & Routes)
2. **Add** → **Custom domain**
3. `abdullaheryetkin.com.tr` ve `www.abdullaheryetkin.com.tr` ekle

Cloudflare SSL sertifikasını otomatik alır, ücretsizdir.

### Adım 5 — Site adresini güncelle

Cloudflare → Worker → **Settings → Variables and Secrets** → ekle:

```
PUBLIC_SITE_URL = https://abdullaheryetkin.com.tr
```

Sonra **Deployments → Retry deployment**. Canonical, og:image, sitemap ve RSS
otomatik olarak yeni adrese döner.

Son olarak `public/robots.txt` içindeki sitemap satırını yeni adrese güncelle
ve push et.

# Bakım Atlası | Web Programlama Projesi

**Öğrenci:** Ilhan Mohamed Ibrahim (200101132)  
**Referans:** Watsons Türkiye (https://www.watsons.com.tr/)  
**Proje:** Özgün kişisel bakım e-ticaret eğitim uygulaması. Watsons işlevlerinden esinlenir; marka, görsel ve arayüz birebir kopya değildir. Ürünler, fiyatlar ve siparişler demodur. Gerçek ödeme alınmaz.

## Teknoloji ve kurulum

Nuxt 3, Vue 3 Composition API, TypeScript (strict), Pinia, Express (JSON), Firebase Authentication ve Firestore. Node.js 22 veya 24 LTS ve VS Code önerilir.

1. ZIP dosyasını çıkarın ve VS Code ile `beauty-shop` klasörünü açın.
2. Terminal: `npm install` (veya kilitli kurulum için `npm ci`).
3. `.env.example` dosyasını kopyalayıp `.env` olarak adlandırın. Aşağıdaki Firebase bilgilerini doldurun.
4. İlk terminalde `npm run api` çalıştırın. API http://127.0.0.1:3001/api/health adresinde hazır olur.
5. İkinci terminalde `npm run dev` çalıştırın. Terminalde gösterilen localhost adresini açın (genellikle http://localhost:3000).
6. Windows PowerShell npm komutu engellenirse `npm.cmd install`, `npm.cmd run api`, `npm.cmd run dev` kullanın. İki terminali açık tutun.

Firebase olmadan katalog, arama, misafir sepeti ve favoriler çalışır. Üyelik ve kullanıcıya özel bulut verisi için Firebase zorunludur.

## Firebase

Firebase Console > Project settings > General > Your apps > Web app > SDK setup and configuration > Config. Kullanıcının mevcut `watsons-clone` projesindeki değerleri kullanın. Firebase web yapılandırması bir servis hesabı anahtarı değildir; servis hesabı veya yönetici anahtarını istemciye eklemeyin.

```dotenv
NUXT_PUBLIC_API_BASE=http://127.0.0.1:3001/api
NUXT_PUBLIC_FIREBASE_API_KEY=apiKey-degeri
NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN=authDomain-degeri
NUXT_PUBLIC_FIREBASE_PROJECT_ID=projectId-degeri
NUXT_PUBLIC_FIREBASE_APP_ID=appId-degeri
NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET=storageBucket-degeri
NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=messagingSenderId-degeri
```

- Authentication > Sign-in method > Email/Password etkin.
- Authentication > Settings > Authorized domains: localhost varsa bırakın, yoksa ekleyin.
- Firestore Database > Rules: `firestore.rules` dosyasının tamamını yapıştırıp Publish düğmesine basın.
- Altı koleksiyon: users, carts, favorites, addresses, orders, reviews. Her belge kimliği Firebase Auth UID'dir. Belgeler kullanıldıkça oluşur. Kurallar yalnız belge sahibinin erişimine izin verir.
- İki farklı test hesabıyla ayrılmış verileri kontrol edin. Kullanıcı olarak kayıt olun, giriş yapın, adres ve favori ekleyin, yorum ekleyin, demo siparişi tamamlayın, çıkış ve yeniden giriş yapın. Firebase Console'da ilgili belgeleri doğrulayın.
- Firebase web ayarları doldurulmadığı için canlı bulut entegrasyonu teslim öncesinde kullanıcı tarafından test edilmelidir.

## Mimari

- `components/atoms/`: temel düğme, giriş, fiyat, etiket, ikon, ürün görseli.
- `components/molecules/`: ürün kartı, form alanı, arama, filtre ve sayfalama.
- `components/organisms/`: header/footer, katalog, mini sepet, modal, formlar.
- `layouts/`: default, auth, account, checkout.
- `pages/`: Nuxt dosya tabanlı rotalar.
- `stores/`: cart, auth, favorites, catalog, ui.
- `composables/`: API, auth, cart, products, catalog, debounce, validation, toast.
- `middleware/`: auth, guest, cart-not-empty.
- `server-api/`: Express uygulaması ve özgün JSON veri seti.
- `types/`: TypeScript veri sözleşmeleri.
- `plugins/`: Firebase ve misafir kalıcılığı.

## Rotalar ve render stratejileri

| Tür | Rotalar |
|---|---|
| SSR | /, /categories, /category/:slug, /product/:id, /search, /brand/:slug, /campaigns |
| SSG | /about, /help, /contact, /privacy, /returns, /terms |
| CSR | /cart, /checkout, /confirmation, /favorites, /login, /register, /forgot-password, /account, /account/addresses, /account/orders, /account/orders/:id, /account/reviews |
| Hata | /[...slug], error.vue |

SSR üretiminde API ve Nuxt birlikte çalışmalı. SSG oluştururken API çalışmalıdır. Generate altı bilgi sayfasını açıkça prerender eder; tüm dinamik SSR kataloğu statik olarak dışa aktarılmaz. SSR için üretim Node sunucusunu kullanın. Statik yayın kişiye özel sayfaları istemcide çalıştırır. Local API adresiyle uzak hosting üzerinde katalog çalışmaz; uzak yayın için ayrı erişilebilir API ve doğru CORS/runtime config gerekir.

## REST API

Temel adres: http://127.0.0.1:3001/api

GET /health, /products, /products/:id, /categories, /categories/:id, /categories/:id/products, /brands, /brands/:id, /brands/:id/products, /campaigns, /banners, /search, /suggestions, /recommendations/:id, /featured.

Liste uçları q, category, brand, maxPrice, sort, page ve limit parametrelerini destekler. Örnek: `/products?category=cilt&sort=price-asc&page=2&limit=3`. Katalog JSON dosyasında 100 ürün, 10 kategori, 8 özgün marka bulunur.

## Testler ve üretim

```sh
npm run typecheck
npm test
npm run build
node .output/server/index.mjs
```

API'yi açık tutun. SSG kontrolü: `npm run generate`. Browser testleri için Chromium kurulu olmalı; CHROMIUM_PATH ve TEST_BASE ortam değişkenleriyle `npm run test:browser`. Test sonuçları TEST-RESULTS.md dosyasında. Yayınlanan ürün gerçek ödeme veya gerçek müşteri bilgisi toplamak için tasarlanmamıştır.

## GitHub ve teslim

ZIP içindeki .git klasörü, asistanın ayrı ve anlamlı değişiklik commitlerini içerir. Kendi GitHub hesabınızda boş bir repository oluşturun (README eklemeden). VS Code terminalinde:
```sh
git log --oneline
git status
git branch -M main
git remote add origin https://github.com/KULLANICI/REPO.git
git push -u origin main
```
GitHub oturumunu kendi hesabınızla doğrulayın. Öğretmen özel repository istiyorsa collaborator erişimini verin. .env, node_modules, .nuxt, .output ve dist commit etmeyin. AI-LOG.md, REPORT.pdf, REPORT.md, AGENTS.md, SETUP-SOMALI.md, DEMO-SCRIPT.md ve DEFENSE-SOMALI.md dosyalarını okuyun. Videoyu bizzat çalışan uygulamada kaydedin.

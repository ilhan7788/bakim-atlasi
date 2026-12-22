# Gereksinim kontrol listesi

Bu liste PDF'deki teknik asgari sayıların ve ana kullanıcı akışlarının proje içindeki karşılıklarını gösterir. Gerçek servis hesabı ile yapılan test, GitHub erişimi ve video öğrencinin teslimden önce tamamlayacağı adımlardır.

| Gereksinim | Projedeki karşılık |
|---|---|
| Nuxt 3 ve Vue 3 Composition API | nuxt.config.ts, pages, components, script setup lang="ts" |
| TypeScript strict, açık any yok | tsconfig, types, TypeScript kontrolü |
| 15 sayfa | 26 .vue rota dosyası (catch-all dahil) |
| 4 layout | default, auth, account, checkout |
| 15 atom, 12 molecule, 8 organism | 15, 13, 12; tüm bileşenler arayüzde kullanılır |
| 5 store | cart, auth, favorites, catalog, ui |
| 6 composable | 8: API, auth, cart, catalog, debounce, validation, products, toast |
| 3 middleware | auth, guest, cart-not-empty |
| 4 dinamik/iç içe rota | category/:slug, brand/:slug, product/:id, account/orders/:id, catch-all |
| 12 API endpoint, liste işlemleri | 15 GET; products, search, category products ve brand products filtre/sıralama/sayfalama |
| 100 ürün, 10 kategori, 8 marka | JSON dosyaları, otomatik API testi |
| Firebase Auth/Firestore | Auth e-posta/şifre, 6 UID koleksiyonu ve sahiplik kuralları |
| 6 SSR sayfa | 7 route pattern: home, category, categories, brand, product, search, campaigns |
| 4 SSG sayfa | 6 bilgi sayfası (about, help, contact, privacy, returns, terms) |
| 2 CSR sayfa | 12 kişisel/işlem rotası |
| 12 TypeScript interface | 15 interface |
| Responsive | mobil 390px, tablet 820px, masaüstü 1440px tarayıcı testi |
| 4 doğrulamalı form | login, register, reset, address; ek olarak review ve profile |
| Ana akış | home, kategori, arama, ürün, marka, kampanya, sepet, checkout, onay |
| Hesap | login, register, reset, profil, sipariş listesi/detay, adres, favori, yorum |
| Bilgi ve hata | about/help/contact/privacy/returns/terms, catch-all 404, error.vue |
| Dialog/drawer | mini sepet, mobil menü, mobil filtre, adres ekleme/düzenleme, login, ürün önizleme, toast |
| Vue temel konuları | ref, reactive, computed, watch, directives, event modifiers, props, emit, slot, lifecycle |
| SEO | useSeoMeta, sayfa başlık ve açıklamaları, SSR |
| Geliştirme ve test | npm test, typecheck, build, generate, browser senaryosu |
| README, AGENTS, AI-LOG | Repo içinde (AI-LOG 13 gerçek iş kaydı) |
| Rapor | REPORT.pdf (1 sayfa) ve düzenlenebilir REPORT.md |
| 50 anlamlı commit | Git geçmişi dahil; asistanın gerçek geliştirme katkıları |
| Video ve GitHub | DEMO-SCRIPT.md ve README rehberleri; öğrenci kendi hesabı ile tamamlar |

## Teslimden önce
- Firebase proje ayarlarını .env içinde doldur ve kuralları Publish yap.
- Kayıt, giriş, çıkış, favori, adres, yorum ve demo siparişi test et.
- GitHub'a kendi hesabınla yükle ve öğretmene erişim sağla.
- Referans ve özgün sitenin işlevlerinin karşılaştırıldığı 3–5 dakikalık videoyu kaydet.
- Kendi anlatımın için DEFENSE-SOMALI.md'yi çalış. Orijinal Watsons arayüzünün birebir görsel kopyası değildir.

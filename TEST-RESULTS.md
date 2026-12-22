# Test sonuçları | 22.12.2026

Ortam: Node.js 24, Nuxt 3.21.11, Chromium headless. Express ve Nuxt üretim sunucusu ayrı yerel portlarda çalıştı. Firebase proje değerleri kullanıcıya aittir ve bu test ortamında yoktur.

| Kontrol | Sonuç |
|---|---|
| npm run typecheck | PASS |
| npm test | PASS, 4 API test grubu (katalog sayıları, filtre/sıralama/sayfalama, arama/404, endpoint kontrolleri) |
| npm run build | PASS |
| npm run generate | PASS, 14 prerender çıktısı (6 SSG bilgi sayfası ve payload'ları ile fallback) |
| Chromium | PASS: ana sayfa, favorilerin yeniden yüklemede korunması, arama, ürün detayı, mini sepet, sepetin yeniden yüklemede korunması, giriş koruması, boş form hata doğrulaması |
| SSR | PASS, kategori HTML yanıtında ürün adı JavaScript çalıştırmadan bulundu |
| Responsive | PASS, 390, 820 ve 1440 px ekranlarda yatay taşma yok |
| Browser error/hydration | PASS, son tarayıcı senaryosunda 0 hata |

İlk geniş statik crawl denemesi bir kez başarılı oldu fakat sonraki denemelerde rastlantısal 500 üretti. Öğretmenin SSR/SSG ayrımı için SSG açıkça altı bilgi sayfası ile sınırlandı, SSR rotaları Node sunucuda dinamik kalır. Son generate başarılı.

İlk tarayıcı run'ında iki aynı isimli düğme test locator'ı düzeltilmiş; sonraki run'da misafir kalıcılığı nedeniyle oluşan hydration mismatch Nuxt suspense çözülene kadar veri yüklemeyi erteleyerek giderilmiştir. Son Chromium run'ı başarılı. Build sırasında Firebase paket boyutu uyarısı vardır (hata değildir). Sandbox'ta Nuxt dev IPC kısıtına rastlandığı için üretim sunucusu ile doğrulandı.

Test edilmeyen: gerçek Firebase Authentication, Firestore yazma/okuma ve kullanıcıların birbirinden izolasyonunun canlı proje üzerinde doğrulanması; gerçek tarayıcı login/checkout uçtan uca testi. Kullanıcı kurulumdan sonra README adımlarını tamamlamalıdır. Demo ödeme gerçek ödeme değildir.

Tarayıcı ekran görüntüleri: screenshots/desktop.png, screenshots/tablet.png, screenshots/mobile.png.

# Web Programlama Proje Raporu

Öğrenci: Ilhan Mohamed Ibrahim, 200101132  
Proje: Bakım Atlası (Watsons Türkiye işlevsel referansı)  
Tarih: 22.12.2026

## Amaç ve kapsam
Watsons Türkiye'deki kişisel bakım e-ticaret işlevlerinden esinlenen özgün bir eğitim uygulaması geliştirildi. Kategoriler, ürün arama ve filtreleme, ürün detayı, favoriler, sepet, üyelik, teslimat adresleri, üç aşamalı ödeme simülasyonu, sipariş geçmişi ve kullanıcıya özel ürün değerlendirmeleri desteklenir. Gerçek Watsons API'si, logosu ve ürün görselleri kullanılmaz. Ürün ve sipariş verileri simülasyondur.

## Mimari
Arayüz Nuxt 3, Vue 3 Composition API ve TypeScript strict kullanır. Atomic Design bileşenleri yeniden kullanılabilir parçalara ayrılmıştır. Nuxt dosya tabanlı Router, dört layout, üç route middleware, Pinia store'ları ve composable'lar kullanılır. Express, yerel JSON veri setinden 15 GET endpoint sunar. Katalogda 100 ürün, 10 kategori ve 8 demo marka vardır. SSR katalog sayfalarında arama motorları için HTML sağlar. Bilgi sayfaları SSG ile statik oluşturulur. Hesap, sepet ve ödeme sayfaları CSR kullanır.

Firebase Authentication e-posta/şifre, Firestore ise kullanıcıya özel veriler için kullanılır. UID temelli güvenlik kuralları sahip olmayan kullanıcılara erişim vermez. Firebase ayarları .env içinde tutulur. Gerçek ödeme alınmaz.

## Uygulama, test ve sınırlamalar
Vue ref, reactive, computed, watch, v-model, v-if, v-for, v-bind, v-on, props, emits, slots ve lifecycle örnekleri içerir. Responsive tasarım mobil, tablet ve masaüstü boyutlarını hedefler. SEO başlıkları ve açıklamalar, yükleniyor/boş/hata durumları vardır. TypeScript, API, build/generate ve tarayıcı kontrolü gerçekleştirilmiştir; sonuçların ayrıntısı TEST-RESULTS.md dosyasındadır. Firebase'in gerçek öğrenci projesindeki canlı doğrulaması teslim öncesinde tamamlanmalıdır. AI kullanım kaydı AI-LOG.md dosyasındadır. Uygulama canlı ticari ürün değildir.

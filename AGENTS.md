# Proje kuralları
Nuxt 3, Vue 3 Composition API, TypeScript strict, Pinia, Express JSON ve Firebase Auth/Firestore.
Her Vue dosyasında script setup lang="ts"; Options API ve açık any yasak.
Atoms bağımsız, API/store yok; molecules yalnız prop/emit; organisms store/composable kullanabilir; layouts sadece iskelet ve slot; pages veri çeker. Üst katmana ters import yok.
Dosya adları PascalCase (components), camelCase (composables), rota adları küçük harf. API yanıtları types/ altında tanımlanır. Computed içinde kaynak veri mutasyona uğratılmaz. Liste anahtarları sabit ID.
Gerçek Watsons logosu, fotoğrafı, metni, API'si veya ödeme bilgisi kullanılmaz. Demo markaları ve tasarım özgündür. Kullanıcıya özel Firestore verisi sahiplik kurallarıyla korunur. Gizli anahtarlar commit edilmez.
Önce plan, sonra küçük değişiklik, typecheck/test ve gerçek commit. AI çıktısı test edilir. AI-LOG.md gerçek kullanımı kaydeder; uydurma kullanıcı testleri veya commitler yok.

# Kısa sınavlar

Bunlar, ... için ders öncesi ve sonrası kısa sınavlardır: [IoT for Beginners](https://aka.ms/iot-beginners). Uygulama; geliştirme ve üretim derlemeleri için Vite kullanılarak Vue 3, Vue Router 4 ve Vue I18n 11 ile oluşturulmuştur.

Kısa sınav soruları şu dosyadan paketlenir: `src/assets/translations`. Soruları düzenlerken mevcut JSON biçimini koruyun; soru metni HTML veya çeviri mesajı ifadeleri olarak değil, düz metin olarak görüntülenir.

## Proje kurulumu

Node 22 serisinde Node.js 22.12 veya daha yeni bir sürüm ya da Node 24 veya daha yeni bir sürüm yükleyin. Ardından şu `quiz-app` klasöründen, kilit dosyasında kayıtlı tam sürümleri yükleyin:

```sh
npm ci
```

Geliştirme sunucusunu başlatın ve ardından terminalde yazdırılan localhost URL'sini açın:

```sh
npm run serve
```

Geliştirme sunucusu şu adrese bağlanır: `127.0.0.1`. Sunucuyu yerel tutun: bu bir üretim sunucusu değildir ve İnternet'e açılmamalıdır.

## Derleme ve denetleme

Statik üretim dosyalarını şu dizinde oluşturun: `dist`, ardından kaynağı ESLint ile denetleyin:

```sh
npm run build
npm run lint
```

Üretim derlemesini yerel olarak denemek için şu komutu çalıştırın: `npm run preview`. Hem geliştirme hem de önizleme komutları yalnızca yerel kullanım içindir.

Tarayıcı gerileme testleri; desteklenen dört yerel ayarın tümünü, kısa sınav yanıtlarını ve tamamlanmasını, gezinmeyi ve desteklenmeyen yerel ayar girdilerini kapsar. Yukarıda kısa sınav uygulamasını derledikten sonra, test bağımlılıklarını ve tarayıcıyı yüklemek, ardından testleri çalıştırmak için bu komutları depo kök dizininden çalıştırın:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Azure'a dağıtım

Şunun içeriğini dağıtın: `quiz-app/dist`, kaynak ağacını veya geliştirme sunucusunu değil. Şu hizmette [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), deponuzun çatallanmış kopyasını bağlayın ve şu derleme ayarlarını kullanın:

| Ayar | Değer |
| --- | --- |
| Uygulama konumu | `quiz-app` |
| API konumu | Boş bırakın |
| Çıktı konumu | `dist` |
| Node.js | tarafından desteklenen bir sürüm `package.json` |

Azure'un dağıtım iş akışını oluşturmasına izin verin ve dağıtım belirtecini GitHub Actions sırrı olarak saklayın. Belirteci asla kaynak koduna koymayın.

Dahil edilen `public/staticwebapp.config.json` şu gibi istemci tarafı rotalarını `/quiz/1` adresine yönlendirir `index.html`, böylece bir kısa sınav URL'sini yenilemek çalışır. Diğer statik barındırma hizmetlerinde de aynı geçmiş yedeği gerekir. Bir alt dizine dağıtmak için Vite'ın `base` seçeneğini `vite.config.mjs`içinde ayarlayın; yönlendirici bu temel yolu otomatik olarak kullanır.

Katkılar: Şundan temel alınmıştır: [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
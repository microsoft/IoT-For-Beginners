# Twilio kullanarak bildirim gönderme

## Talimatlar

Şimdiye kadarki kodunuzda yalnızca coğrafi sınıra olan mesafeyi günlüğe kaydettiniz. Bu ödevde, GPS koordinatları coğrafi sınırın içindeyken bir bildirim, yani kısa mesaj veya e-posta eklemeniz gerekecek.

Azure Functions, iletişim platformu Twilio gibi üçüncü taraf hizmetlere yönelik olanlar da dahil olmak üzere birçok bağlama seçeneği sunar.

* Şu adresten ücretsiz bir hesap oluşturun: [Twilio.com](https://www.twilio.com)
* Twilio SMS için Azure Functions'ı bağlama belgelerini şu sayfada okuyun: [Microsoft Docs'taki Azure Functions için Twilio bağlaması sayfası](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* E-posta göndermek için Azure Functions'ı Twilio SendGrid'e bağlama belgelerini şu sayfada okuyun: [Microsoft Docs'taki Azure Functions SendGrid bağlamaları sayfası](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* GPS koordinatları coğrafi sınırın içinde veya dışında olduğunda (ikisi birden değil) bildirim almak için bağlamayı Functions uygulamanıza ekleyin.

## Değerlendirme Ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmeli |
| -------- | --------- | -------- | ----------------- |
| İşlev bağlamalarını yapılandırma ve e-posta veya SMS alma | Coğrafi sınırın içinde veya dışında olunduğunda (ikisi birden değil) işlev bağlamalarını yapılandırıp e-posta veya SMS alabildi | Bağlamaları yapılandırabildi ancak e-posta veya SMS gönderemedi ya da yalnızca koordinatlar hem coğrafi sınırın içinde hem de dışında olduğunda gönderebildi | Bağlamaları yapılandırıp e-posta veya SMS gönderemedi |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
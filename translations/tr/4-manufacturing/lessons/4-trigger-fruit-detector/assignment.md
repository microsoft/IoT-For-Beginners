# Meyve kalitesi algılayıcısı oluşturun

## Talimatlar

Meyve kalitesi algılayıcısını oluşturun!

Şimdiye kadar öğrendiğiniz her şeyi kullanarak prototip meyve kalitesi algılayıcısını oluşturun. Uçta çalışan bir yapay zeka modeliyle, yakınlığa bağlı olarak görüntü sınıflandırmasını tetikleyin; sınıflandırma sonuçlarını depolama alanına kaydedin ve meyvenin olgunluğuna bağlı olarak bir LED'i kontrol edin.

Bunu, şimdiye kadarki derslerde daha önce yazdığınız kodları kullanarak bir araya getirebilmelisiniz.

## Değerlendirme ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmeli |
| -------- | --------- | -------- | ----------------- |
| Tüm hizmetleri yapılandırın | IoT Hub, Azure Functions uygulaması ve Azure Storage'ı kurabildi | IoT Hub'ı kurabildi ancak Azure Functions uygulamasını veya Azure Storage'ı kuramadı | İnternet üzerinden hiçbir IoT hizmetini kuramadı |
| Yakınlığı izleyin ve bir nesne önceden tanımlanmış bir mesafeden daha yakınsa verileri IoT Hub'a gönderip kamerayı bir komutla tetikleyin | Mesafeyi ölçebildi ve bir nesne yeterince yakındayken IoT Hub'a mesaj gönderebildi; ayrıca kamerayı tetiklemek için bir komut gönderebildi | Yakınlığı ölçüp IoT Hub'a gönderebildi ancak kameraya komut gönderemedi | Mesafeyi ölçüp IoT Hub'a mesaj gönderemedi veya bir komut tetikleyemedi  |
| Bir görüntü yakalayın, sınıflandırın ve sonuçları IoT Hub'a gönderin | Bir görüntü yakalayabildi, uç cihaz kullanarak sınıflandırdı ve sonuçları IoT Hub'a gönderdi | Görüntüyü sınıflandırabildi ancak uç cihaz kullanmadı veya sonuçları IoT Hub'a gönderemedi | Bir görüntüyü sınıflandıramadı |
| Bir cihaza gönderilen komutu kullanarak sınıflandırma sonuçlarına göre LED'i açın veya kapatın | Meyve olgunlaşmamışsa bir komutla LED'i açabildi | Komutu cihaza gönderebildi ancak LED'i kontrol edemedi | LED'i kontrol etmek için komut gönderemedi |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
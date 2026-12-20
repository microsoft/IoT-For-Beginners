# Yeni bir IoT cihazı oluşturun

## Talimatlar

Son 6 ders boyunca dijital tarım ve bitki büyümesini tahmin etmek için veri toplamada IoT cihazlarının nasıl kullanılacağı ve toprak nemi ölçümlerine göre sulamanın nasıl otomatikleştirileceği hakkında bilgi edindiniz.

Öğrendiklerinizi kullanarak seçtiğiniz bir sensör ve aktüatörden yararlanan yeni bir IoT cihazı oluşturun. Telemetri verilerini bir IoT Hub'a gönderin ve sunucusuz kod aracılığıyla bir aktüatörü kontrol etmek için bu verileri kullanın. Bu projede veya önceki projede kullandığınız bir sensör ve aktüatörü kullanabilir ya da başka donanımlarınız varsa yeni bir şey deneyebilirsiniz.

## Değerlendirme Ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmeli |
| -------- | --------- | -------- | ----------------- |
| Bir sensör ve aktüatör kullanacak şekilde IoT cihazı için kod yazma | Bir sensör ve aktüatörle çalışan IoT cihazının kodunu yazdı | Bir sensör veya aktüatörle çalışan IoT cihazının kodunu yazdı | Bir sensör veya aktüatör kullanacak IoT cihazının kodunu yazamadı |
| IoT cihazını IoT Hub'a bağlama | Bir IoT Hub dağıtmayı, bu hub'a telemetri göndermeyi ve hub'dan komut almayı başardı | Bir IoT Hub dağıtmayı ve telemetri göndermeyi veya komut almayı başardı | Bir IoT Hub dağıtmayı ve bir IoT cihazından bu hub ile iletişim kurmayı başaramadı |
| Aktüatörü sunucusuz kod kullanarak kontrol etme | Telemetri olaylarıyla tetiklenen ve cihazı kontrol eden bir Azure Function dağıtmayı başardı | Telemetri olaylarıyla tetiklenen bir Azure Function dağıtmayı başardı ancak aktüatörü kontrol edemedi | Bir Azure Function dağıtmayı başaramadı |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
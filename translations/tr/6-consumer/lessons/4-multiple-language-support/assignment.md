# Evrensel bir çevirmen oluşturun

## Talimatlar

Evrensel çevirmen, birden çok dil arasında çeviri yapabilen ve farklı dilleri konuşan kişilerin iletişim kurmasını sağlayan bir cihazdır. Son birkaç derste öğrendiklerinizi kullanarak 2 IoT cihazıyla evrensel bir çevirmen oluşturun.

> 2 cihazınız yoksa, IoT cihazlarından biri olarak sanal bir IoT cihazı kurmak için önceki birkaç dersteki adımları izleyin.

Bir cihazı bir dil, diğer cihazı başka bir dil için yapılandırmalısınız. Her cihaz konuşmayı almalı, metne dönüştürmeli, IoT Hub ve bir Functions app aracılığıyla diğer cihaza göndermeli, ardından çevirip çevrilmiş konuşmayı oynatmalıdır.

> 💁 İpucu: Konuşmayı bir cihazdan diğerine gönderirken, çevirmeyi kolaylaştırmak için konuşmanın hangi dilde olduğunu da gönderin. Hatta önce her cihazın IoT Hub ve bir Functions app kullanarak kaydolmasını sağlayabilir, destekledikleri dili Azure Storage'da depolanmak üzere iletebilirsiniz. Ardından çevirileri yapmak ve çevrilmiş metni IoT cihazına göndermek için bir Functions app kullanabilirsiniz.

## Değerlendirme ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmeli |
| -------- | --------- | -------- | ----------------- |
| Evrensel bir çevirmen oluşturma | Bir cihazın algıladığı konuşmayı farklı bir dilde başka bir cihazda oynatılan konuşmaya dönüştüren evrensel bir çevirmen oluşturabildi | Konuşmayı yakalama veya çeviri gibi bazı bileşenleri çalıştırabildi ancak uçtan uca çözümü oluşturamadı | Çalışan bir evrensel çevirmenin hiçbir parçasını oluşturamadı |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
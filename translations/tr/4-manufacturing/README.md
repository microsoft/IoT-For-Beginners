# Üretim ve işleme - gıda işleme sürecini iyileştirmek için IoT kullanımı

Gıda merkezi bir dağıtım noktasına veya işleme tesisine ulaştığında her zaman doğrudan süpermarketlere gönderilmez. Çoğu zaman gıda, kaliteye göre ayırma gibi çeşitli işleme aşamalarından geçer. Eskiden elle yapılan bu işlem, tarlada toplayıcıların yalnızca olgun meyveleri toplamasıyla başlardı; ardından fabrikada meyveler bir taşıma bandında ilerlerken çalışanlar ezilmiş veya çürümüş meyveleri elle ayıklardı. Okul yıllarımda yaz işi olarak çilek toplayıp ayırdığım için bunun hiç eğlenceli bir iş olmadığını söyleyebilirim.

Daha modern sistemlerde ayıklama için IoT kullanılır. En eski cihazlardan bazıları, örneğin [Weco](https://wecotek.com) ayırıcılardır; bunlar ürünün kalitesini algılamak için optik sensörler kullanır ve örneğin yeşil domatesleri ayıklar. Bu sistemler, doğrudan tarladaki hasat makinelerine veya işleme tesislerine kurulabilir.

Yapay zekâ alanındaki gelişmelerle (AI) ve Makine Öğrenimi (ML)bu makineler daha gelişmiş hâle gelebilir; meyvelerle taş, toprak veya böcek gibi yabancı cisimleri ayırt etmek üzere eğitilmiş ML modellerini kullanabilir. Bu modeller yalnızca ezilmiş meyveleri değil, hastalıkları veya diğer ürün sorunlarını erken aşamada tespit etmek için de eğitilebilir.

> 🎓 *ML modeli* terimi, makine öğrenimi yazılımının bir veri kümesi üzerinde eğitilmesiyle elde edilen çıktıyı ifade eder. Örneğin, olgun ve olgunlaşmamış domatesleri ayırt etmesi için bir ML modelini eğitebilir, ardından domateslerin olgun olup olmadığını belirlemek için modeli yeni görüntüler üzerinde kullanabilirsiniz.

Bu 4 derste, meyve kalitesini tespit etmek için görüntü tabanlı AI modellerini nasıl eğiteceğinizi, bunları bir IoT cihazından nasıl kullanacağınızı ve bulut yerine bir IoT cihazında, yani uçta nasıl çalıştıracağınızı öğreneceksiniz.

> 💁 Bu derslerde bazı bulut kaynakları kullanılacaktır. Bu projedeki tüm dersleri tamamlamazsanız [projenizin kaynaklarını temizlediğinizden](../clean-up.md).

## Konular

1. [Meyve kalitesi algılayıcısını eğitin](./lessons/1-train-fruit-detector/README.md)
1. [Bir IoT cihazından meyve kalitesini kontrol edin](./lessons/2-check-fruit-from-device/README.md)
1. [Meyve algılayıcınızı uçta çalıştırın](./lessons/3-run-fruit-detector-edge/README.md)
1. [Bir sensörle meyve kalitesi algılamasını tetikleyin](./lessons/4-trigger-fruit-detector/README.md)

## Katkıda bulunanlar

Tüm dersler ♥️ ile [Jen Fox](https://github.com/jenfoxbot) ve [Jim Bennett tarafından yazıldı.](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
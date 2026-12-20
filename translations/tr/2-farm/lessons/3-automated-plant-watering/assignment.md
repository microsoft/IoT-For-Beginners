# Daha verimli bir sulama döngüsü oluşturun

## Talimatlar

Bu derste, sensör verileri aracılığıyla bir rölenin nasıl kontrol edileceğini ve bu rölenin de bir sulama sistemi için pompayı nasıl kontrol edebileceğini öğrendiniz. Belirli miktardaki bir toprak için pompayı sabit bir süre çalıştırmak, toprak nemini her zaman aynı ölçüde etkilemelidir. Bu, toprak nemi ölçümündeki belirli bir düşüşün kaç saniyelik sulamaya karşılık geldiğini belirleyebileceğiniz anlamına gelir. Bu verileri kullanarak daha kontrollü bir sulama sistemi oluşturabilirsiniz.

Bu ödevde, toprak nemindeki belirli bir artış için pompanın ne kadar süre çalışması gerektiğini hesaplayacaksınız.

> ⚠️ Sanal IoT donanımı kullanıyorsanız bu süreci uygulayabilirsiniz; ancak sonuçları, rölenin açık kaldığı her saniye toprak nemi ölçümünü sabit bir miktarda artırarak elle simüle edin.

1. Kuru toprakla başlayın. Toprak nemini ölçün.

1. Pompayı 1 saniye çalıştırarak veya sabit miktarda su dökerek belirli miktarda su ekleyin.

    > Pompa her zaman sabit bir hızda çalışmalıdır; dolayısıyla pompanın çalıştığı her saniyede aynı miktarda su vermelidir.

1. Toprak nemi düzeyi sabitlenene kadar bekleyin ve ölçüm alın.

1. Bunu birkaç kez tekrarlayın ve sonuçların bir tablosunu oluşturun. Bu tablonun bir örneği aşağıda verilmiştir.

    | Toplam pompa çalışma süresi | Toprak nemi | Azalma |
    | --- | --: | -: |
    | Kuru | 643 |  0 |
    | 1 sn  | 621 | 22 |
    | 2 sn  | 601 | 20 |
    | 3 sn  | 579 | 22 |
    | 4 sn  | 560 | 19 |
    | 5 sn  | 539 | 21 |
    | 6 sn  | 521 | 18 |

1. Her saniyelik su için toprak nemindeki ortalama artışı hesaplayın. Yukarıdaki örnekte, su verilen her saniyede ölçüm ortalama 20,3 azalıyor.

1. Pompayı toprak nemini gereken düzeye getirecek süre boyunca çalıştırarak sunucu kodunuzun verimliliğini artırmak için bu verileri kullanın.

## Değerlendirme Ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmeli |
| -------- | --------- | -------- | ----------------- |
| Toprak nemi verilerini toplama | Sabit miktarlarda su ekledikten sonra birden fazla ölçüm alabiliyor | Sabit miktarlarda su ekleyerek bazı ölçümler alabiliyor | Yalnızca bir veya iki ölçüm alabiliyor ya da sabit miktarlarda su kullanamıyor |
| Sunucu kodunu kalibre etme | Toprak nemi ölçümündeki ortalama düşüşü hesaplayabiliyor ve sunucu kodunu bunu kullanacak şekilde güncelleyebiliyor | Ortalama düşüşü hesaplayabiliyor ancak sunucu kodunu güncelleyemiyor ya da ortalamayı doğru hesaplayamıyor ancak bu değeri kullanarak sunucu kodunu doğru şekilde güncelliyor | Ortalama düşüşü hesaplayamıyor veya sunucu kodunu güncelleyemiyor |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
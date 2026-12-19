# Bir IoT cihazıyla meyve kalitesini kontrol edin

![Bu dersin çizimli notlarla genel görünümü](../../../../../translated_images/tr/lesson-16.215daf18b00631fb.webp)

> Çizimli not: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Giriş

Önceki derste görüntü sınıflandırıcıları ve bunları iyi ve kötü meyveleri algılayacak şekilde eğitmeyi öğrendiniz. Bu görüntü sınıflandırıcıyı bir IoT uygulamasında kullanmak için bir tür kamera kullanarak görüntü yakalayabilmeniz ve sınıflandırılması için bu görüntüyü buluta gönderebilmeniz gerekir.

Bu derste kamera sensörlerini ve bunları bir IoT cihazıyla görüntü yakalamak için nasıl kullanacağınızı öğreneceksiniz. Ayrıca görüntü sınıflandırıcıyı IoT cihazınızdan nasıl çağıracağınızı da öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Kamera sensörleri](#camera-sensors)
* [Bir IoT cihazıyla görüntü yakalama](#capture-an-image-using-an-iot-device)
* [Görüntü sınıflandırıcınızı yayımlama](#publish-your-image-classifier)
* [IoT cihazınızdan görüntüleri sınıflandırma](#classify-images-from-your-iot-device)
* [Modeli iyileştirme](#Improve-the-model)

## Kamera sensörleri

Adından da anlaşılacağı gibi kamera sensörleri, IoT cihazınıza bağlayabileceğiniz kameralardır. Bunlar sabit görüntüler çekebilir veya akış hâlinde video kaydedebilir. Bazıları ham görüntü verisi verirken bazıları görüntü verisini JPEG veya PNG gibi bir görüntü dosyasına sıkıştırır. IoT cihazlarıyla çalışan kameralar genellikle alışık olduğunuz kameralardan çok daha küçük ve düşük çözünürlüklüdür; ancak en üst düzey telefonlarla yarışabilecek yüksek çözünürlüklü kameralar da edinebilirsiniz. Değiştirilebilir lensler, çoklu kamera düzenekleri, kızılötesi termal kameralar veya UV kameralar gibi pek çok seçenek vardır.

![Bir sahneden gelen ışık lensten geçer ve CMOS sensör üzerine odaklanır](../../../../../translated_images/tr/cmos-sensor.75f9cd74decb1371.webp)

Çoğu kamera sensörü, her pikselin bir fotodiyot olduğu görüntü sensörlerini kullanır. Bir lens görüntüyü görüntü sensörüne odaklar; binlerce veya milyonlarca fotodiyot üzerlerine düşen ışığı algılar ve bunu piksel verisi olarak kaydeder.

> 💁 Lensler görüntüyü ters çevirir; kamera sensörü daha sonra görüntüyü doğru yöne çevirir. Gözlerinizde de durum aynıdır: gördükleriniz gözünüzün arka tarafında baş aşağı algılanır ve beyniniz bunu düzeltir.

> 🎓 Görüntü sensörüne Aktif Piksel Sensörü adı verilir (APS), en yaygın APS türü ise tamamlayıcı metal oksit yarı iletken sensör veya CMOS'tur. Kamera sensörleri için CMOS sensörü terimini duymuş olabilirsiniz.

Kamera sensörleri dijital sensörlerdir; görüntü verisini, genellikle iletişim sağlayan bir kitaplığın yardımıyla dijital veri olarak gönderirler. Kameralar, büyük miktarda veri gönderebilmek için SPI gibi protokoller kullanarak bağlanır. Görüntüler, sıcaklık sensörü gibi bir sensörden alınan tekil sayılardan çok daha büyüktür.

✅ IoT cihazlarında görüntü boyutuyla ilgili kısıtlamalar nelerdir? Özellikle mikrodenetleyici donanımlarındaki kısıtlamaları düşünün.

## Bir IoT cihazıyla görüntü yakalama

Sınıflandırılacak bir görüntüyü yakalamak için IoT cihazınızı kullanabilirsiniz.

### Görev - bir IoT cihazıyla görüntü yakalama

IoT cihazınızı kullanarak görüntü yakalamak için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-camera.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-camera.md)

## Görüntü sınıflandırıcınızı yayımlama

Görüntü sınıflandırıcınızı önceki derste eğittiniz. IoT cihazınızdan kullanabilmeniz için modeli yayımlamanız gerekir.

### Model yinelemeleri

Önceki derste modelinizi eğitirken, **Performans** sekmesinde yanda yinelemelerin gösterildiğini fark etmiş olabilirsiniz. Modeli ilk eğittiğinizde eğitim sırasında *Yineleme 1* görmüş olmalısınız. Tahmin görüntülerini kullanarak modeli iyileştirdiğinizde eğitim sırasında *Yineleme 2* görmüş olmalısınız.

Modeli her eğittiğinizde yeni bir yineleme oluşturulur. Bu, farklı veri kümeleriyle eğitilmiş modelinizin farklı sürümlerini takip etmenizi sağlar. Bir **Hızlı Test**, gerçekleştirdiğinizde, yinelemeyi seçmek için kullanabileceğiniz bir açılır menü bulunur; böylece birden fazla yinelemenin sonuçlarını karşılaştırabilirsiniz.

Bir yinelemeden memnun kaldığınızda, dış uygulamalarda kullanılabilir hâle getirmek için yayımlayabilirsiniz. Böylece cihazlarınızın kullanacağı yayımlanmış bir sürüme sahip olabilir, yeni bir sürüm üzerinde birkaç yineleme boyunca çalışabilir ve memnun kaldığınızda onu yayımlayabilirsiniz.

### Görev - bir yinelemeyi yayımlama

Yinelemeler Custom Vision portalından yayımlanır.

1. Custom Vision portalını şu adresten açın: [CustomVision.ai](https://customvision.ai) ve henüz oturum açmadıysanız oturum açın. Ardından `fruit-quality-detector` projenizi açın.

1. Üstteki seçeneklerden **Performans** sekmesini seçin

1. Yandaki *Yinelemeler* listesinden en son yinelemeyi seçin

1. Yineleme için **Yayımla** düğmesini seçin

    ![Yayımla düğmesi](../../../../../translated_images/tr/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Modeli Yayımla *Modeli Yayımla* iletişim kutusunda *Tahmin kaynağı* değerini `fruit-quality-detector-prediction` önceki derste oluşturduğunuz kaynağa ayarlayın. Adı olduğu gibi bırakın: `Iteration2`, ardından **Yayımla** düğmesini seçin.

1. Yayımlandıktan sonra **Tahmin URL'si** düğmesini seçin. Bu işlem tahmin API'sinin ayrıntılarını gösterir; modeli IoT cihazınızdan çağırmak için bu ayrıntılara ihtiyacınız olacak. Alt bölümün etiketi *Bir görüntü dosyanız varsa*, şeklindedir ve ihtiyacınız olan ayrıntılar bunlardır. Gösterilen URL'nin bir kopyasını alın; URL şu biçimde olabilir:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Burada `<location>` özel vision kaynağınızı oluştururken kullandığınız konum, `<id>` ise harf ve rakamlardan oluşan uzun bir kimliktir.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/tr/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Yeni bir yineleme yayımlandığında farklı bir adı olur. IoT cihazının kullandığı yinelemeyi nasıl değiştirebileceğinizi düşünüyorsunuz?

## IoT cihazınızdan görüntüleri sınıflandırma

Artık bu bağlantı ayrıntılarını kullanarak görüntü sınıflandırıcıyı IoT cihazınızdan çağırabilirsiniz.

### Görev - IoT cihazınızdan görüntüleri sınıflandırma

IoT cihazınızı kullanarak görüntüleri sınıflandırmak için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-classify-image.md)

## Modeli iyileştirme

IoT cihazınıza bağlı kamerayı kullanırken elde ettiğiniz sonuçların beklediğinizle uyuşmadığını görebilirsiniz. Tahminler, bilgisayarınızdan yüklediğiniz görüntülerle elde edilenler kadar doğru olmayabilir. Bunun nedeni, modelin tahminlerde kullanılanlardan farklı verilerle eğitilmiş olmasıdır.

Bir görüntü sınıflandırıcıdan en iyi sonuçları almak için modeli, tahminlerde kullanılacak görüntülere olabildiğince benzeyen görüntülerle eğitmeniz gerekir. Örneğin eğitim için telefon kameranızla görüntüler yakaladıysanız görüntü kalitesi, netlik ve renkler IoT cihazına bağlı kameranınkilerden farklı olacaktır.

![İki muz fotoğrafı: biri IoT cihazıyla düşük çözünürlükte ve yetersiz ışıkta, diğeri telefonla yüksek çözünürlükte ve iyi ışıkta çekilmiş](../../../../../translated_images/tr/banana-picture-compare.174df164dc326a42.webp)

Yukarıdaki görselde soldaki muz fotoğrafı Raspberry Pi Kamerasıyla, sağdaki ise aynı yerde duran aynı muzun iPhone'la çekilmiş fotoğrafıdır. Kalitede belirgin bir fark vardır: iPhone fotoğrafı daha nettir, renkleri daha canlı ve kontrastı daha yüksektir.

✅ IoT cihazınızla yakalanan görüntülerin yanlış tahminlere yol açmasına başka neler neden olabilir? IoT cihazının kullanılabileceği ortamı ve yakalanan görüntüyü etkileyebilecek faktörleri düşünün.

Modeli iyileştirmek için IoT cihazıyla yakalanan görüntüleri kullanarak modeli yeniden eğitebilirsiniz.

### Görev - modeli iyileştirme

1. IoT cihazınızı kullanarak hem olgun hem de olgunlaşmamış meyvelerin birden fazla görüntüsünü sınıflandırın.

1. Custom Vision portalında, modeli şu sekmedeki görüntüleri kullanarak yeniden eğitin: *Tahminler* sekmesi.

    > ⚠️ Gerekirse [1. dersteki sınıflandırıcıyı yeniden eğitme talimatlarına başvurabilirsiniz](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Görüntüleriniz modeli eğitmek için kullanılan orijinal görüntülerden çok farklı görünüyorsa orijinal görüntülerin tümünü *Eğitim Görüntüleri* sekmesinde seçip **Sil** düğmesini seçerek silebilirsiniz. Bir görüntüyü seçmek için imleci üzerine getirin; bir onay işareti görünür. Görüntüyü seçmek veya seçimini kaldırmak için bu işarete tıklayın.

1. Yukarıdaki adımları izleyerek modelin yeni bir yinelemesini eğitin ve yayımlayın.

1. Kodunuzdaki uç nokta URL'sini güncelleyin ve uygulamayı yeniden çalıştırın.

1. Tahmin sonuçlarından memnun kalana kadar bu adımları tekrarlayın.

---

## 🚀 Meydan okuma

Görüntü çözünürlüğü veya ışıklandırma tahmini ne ölçüde etkiliyor?

Cihaz kodunuzdaki görüntülerin çözünürlüğünü değiştirmeyi deneyin ve bunun görüntülerin kalitesini değiştirip değiştirmediğine bakın. Işıklandırmayı da değiştirmeyi deneyin.

Çiftliklere veya fabrikalara satılacak bir üretim cihazı tasarlayacak olsaydınız, her zaman tutarlı sonuçlar vermesini nasıl sağlardınız?

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Gözden geçirme ve bireysel çalışma

Özel vision modelinizi portalı kullanarak eğittiniz. Bu yöntem, görüntülerin elinizde olmasına bağlıdır; gerçek dünyada cihazınızdaki kameranın yakaladığı görüntülerle eşleşen eğitim verilerini bulamayabilirsiniz. Bunun üstesinden gelmek için eğitim API'sini kullanarak doğrudan cihazınızdan eğitim yapabilir ve IoT cihazınızla yakalanan görüntülerle bir model eğitebilirsiniz.

* Eğitim API'si hakkında bilgi edinmek için [Custom Vision SDK hızlı başlangıç kılavuzunu kullanma](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Ödev

[Sınıflandırma sonuçlarına yanıt verme](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
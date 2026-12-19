# Bir IoT cihazından stok kontrolü yapma

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-20.0211df9551a8abb3.webp)

> Sketchnote'un sahibi: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Giriş

Önceki derste, perakendede nesne algılamanın farklı kullanım alanlarını öğrendiniz. Ayrıca stokları belirlemek için bir nesne algılayıcının nasıl eğitileceğini de öğrendiniz. Bu derste, stokları saymak için IoT cihazınızdan nesne algılayıcınızı nasıl kullanacağınızı öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Stok sayımı](#stock-counting)
* [IoT cihazınızdan nesne algılayıcınızı çağırma](#call-your-object-detector-from-your-iot-device)
* [Sınırlayıcı kutular](#bounding-boxes)
* [Modeli yeniden eğitme](#retrain-the-model)
* [Stok sayma](#count-stock)

> 🗑 Bu, bu projedeki son derstir. Bu dersi ve ödevi tamamladıktan sonra bulut hizmetlerinizi temizlemeyi unutmayın. Ödevi tamamlamak için bu hizmetlere ihtiyacınız olacak, bu nedenle önce ödevi bitirdiğinizden emin olun.
>
> Gerekirse bunun nasıl yapılacağına ilişkin yönergeler için [projenizi temizleme kılavuzuna](../../../clean-up.md) bakın.

## Stok sayımı

Nesne algılayıcılar, stok sayımı yapmak veya stokların olması gereken yerde bulunduğundan emin olmak için stok kontrolünde kullanılabilir. Kameralı IoT cihazları, mağazanın her yerine yerleştirilerek stokları izleyebilir. Öncelikle, yüksek değerli az sayıda ürünün bulunduğu alanlar gibi ürünlerin yeniden stoklanmasının önemli olduğu noktalara odaklanılabilir.

Örneğin, 8 kutu domates salçası alabilen bir rafı gösteren kamerada nesne algılayıcı yalnızca 7 kutu algılarsa, bir kutu eksiktir ve yeniden stoklanması gerekir.

![Rafta 7 kutu domates salçası; üst sırada 4, altında 3 kutu](../../../../../translated_images/tr/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Yukarıdaki görselde, 8 kutu alabilen bir rafta nesne algılayıcı 7 kutu domates salçası algılamış. IoT cihazı yalnızca yeniden stoklama gereksinimiyle ilgili bir bildirim göndermekle kalmaz, eksik ürünün yerini de belirtebilir. Bu, rafları yeniden stoklamak için robot kullanıyorsanız önemli bir veridir.

> 💁 Mağazaya ve ürünün popülerliğine bağlı olarak, yalnızca 1 kutu eksikse muhtemelen yeniden stoklama yapılmaz. Ürünlerinizi, müşterilerinizi ve diğer ölçütleri temel alarak ne zaman yeniden stoklama yapılacağını belirleyen bir algoritma oluşturmanız gerekir.

✅ Nesne algılamayı ve robotları başka hangi senaryolarda bir arada kullanabilirsiniz?

Bazen raflarda yanlış ürün bulunabilir. Bunun nedeni, yeniden stoklama sırasında insan hatası ya da müşterilerin satın almaktan vazgeçip ürünü buldukları ilk boşluğa geri koymaları olabilir. Bu, konserve ürünler gibi bozulmayan bir üründeyse sorun yaratır. Dondurulmuş veya soğutulmuş ürünler gibi bozulabilir bir üründeyse, ürünün dondurucunun dışında ne kadar kaldığını anlamak imkânsız olabileceğinden artık satılamaz hâle gelebilir.

Nesne algılama, beklenmeyen ürünleri tespit etmek için kullanılabilir. Böylece ürün algılanır algılanmaz bir insanı veya robotu ürünü yerine koyması için uyarabilir.

![Domates salçası rafında yanlışlıkla bulunan bir kutu bebek mısırı](../../../../../translated_images/tr/stock-rogue-corn.be1f3ada8c457854.webp)

Yukarıdaki görselde, domates salçasının yanındaki rafa bir kutu bebek mısırı konmuş. Nesne algılayıcı bunu tespit ederek IoT cihazının bir insanı veya robotu kutuyu doğru yerine koyması için uyarmasını sağlamış.

## IoT cihazınızdan nesne algılayıcınızı çağırma

Son derste eğittiğiniz nesne algılayıcıyı IoT cihazınızdan çağırabilirsiniz.

### Görev - nesne algılayıcınızın bir yinelemesini yayımlama

Yinelemeler Custom Vision portalından yayımlanır.

1. Custom Vision portalını şu adresten açın: [CustomVision.ai](https://customvision.ai) ve henüz oturum açmadıysanız oturum açın. Ardından `stock-detector` projenizi

1. açın. Seçeneklerin üst kısmından **Performans** sekmesini seçin.

1. Kenar çubuğundaki *Yinelemeler* listesinden en son yinelemeyi seçin.

1. Yinelemenin **Yayımla** düğmesini seçin.

    ![Yayımla düğmesi](../../../../../translated_images/tr/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. dialogunda, *Modeli Yayımla* öğesini ayarlayın ve *Tahmin kaynağı* olarak `stock-detector-prediction` son derste oluşturduğunuz kaynağı seçin. Adı olduğu gibi bırakın `Iteration2`ve **Yayımla** düğmesini seçin.

1. Yayımlandıktan sonra **Tahmin URL'si** düğmesini seçin. Bu işlem tahmin API'sinin ayrıntılarını gösterir. Modeli IoT cihazınızdan çağırmak için bu bilgilere ihtiyacınız olacak. Alt bölümün adı *Bir görüntü dosyanız varsa*, şeklindedir ve ihtiyacınız olan ayrıntılar burada bulunur. Gösterilen URL'yi kopyalayın; URL şu örneğe benzer:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Burada `<location>` özel vision kaynağınızı oluştururken kullandığınız konum, `<id>` ise harf ve rakamlardan oluşan uzun bir kimlik olacaktır.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/tr/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Yeni bir yineleme yayımlandığında farklı bir adı olur. IoT cihazının kullandığı yinelemeyi nasıl değiştirebileceğinizi düşünüyorsunuz?

### Görev - IoT cihazınızdan nesne algılayıcınızı çağırma

IoT cihazınızdan nesne algılayıcısını kullanmak için aşağıdaki ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal cihaz](single-board-computer-object-detector.md)

## Sınırlayıcı kutular

Nesne algılayıcıyı kullandığınızda, algılanan nesneleri etiketleri ve olasılıklarıyla birlikte alırsınız; ayrıca nesnelerin sınırlayıcı kutularını da elde edersiniz. Bu kutular, nesne algılayıcının belirtilen olasılıkla nesneyi nerede algıladığını gösterir.

> 💁 Sınırlayıcı kutu, algılanan nesneyi içeren alanı ve dolayısıyla nesnenin sınırlarını tanımlayan bir kutudur.

Custom Vision'daki **Tahminler** sekmesinde yer alan tahmin sonuçlarında, tahmin için gönderilen görselin üzerine sınırlayıcı kutular çizilir.

![Rafta, algılanan 4 kutu için %35,8, %33,5, %25,7 ve %16,6 tahminlerinin gösterildiği 4 kutu domates salçası](../../../../../translated_images/tr/custom-vision-stock-prediction.942266ab1bcca341.webp)

Yukarıdaki görselde 4 kutu domates salçası algılanmış. Sonuçlarda, algılanan her nesnenin üzerine kırmızı bir kare yerleştirilmiş; bu kare, görseldeki nesnenin sınırlayıcı kutusunu gösteriyor.

✅ Custom Vision'da tahminleri açıp sınırlayıcı kutuları inceleyin.

Sınırlayıcı kutular 4 değerle tanımlanır: üst, sol, yükseklik ve genişlik. Görselin boyutuna göre konumları yüzde olarak gösteren bu değerler 0 ile 1 arasında değişir. Başlangıç noktası (0,0 konumu) görselin sol üst köşesidir. Bu nedenle üst değeri, kutunun üstten uzaklığını; sınırlayıcı kutunun alt kenarı ise üst değeri ile yüksekliğin toplamını gösterir.

![Bir kutu domates salçasını çevreleyen sınırlayıcı kutu](../../../../../translated_images/tr/bounding-box.1420a7ea0d3d15f7.webp)

Yukarıdaki görsel 600 piksel genişliğinde ve 800 piksel yüksekliğindedir. Sınırlayıcı kutu üstten 320 piksel aşağıda başlar; bu da 0,4'lük bir üst koordinatı verir (800 x 0,4 = 320). Soldan bakıldığında sınırlayıcı kutu 240 piksel ileride başlar; bu da 0,4'lük bir sol koordinatı verir (600 x 0,4 = 240). Sınırlayıcı kutunun yüksekliği 240 pikseldir; bu da 0,3'lük bir yükseklik değeri verir (800 x 0,3 = 240). Sınırlayıcı kutunun genişliği 120 pikseldir; bu da 0,2'lik bir genişlik değeri verir (600 x 0,2 = 120).

| Koordinat | Değer |
| ---------- | ----: |
| Üst        | 0.4   |
| Sol       | 0.4   |
| Yükseklik     | 0.3   |
| Genişlik      | 0.2   |

0 ile 1 arasındaki yüzde değerlerini kullanmak, görsel hangi boyuta ölçeklenirse ölçeklensin sınırlayıcı kutunun üstten ve yandan 0,4 oranında başladığı, yüksekliğin 0,3'ünü ve genişliğin 0,2'sini kapsadığı anlamına gelir.

Bir algılamanın ne kadar doğru olduğunu değerlendirmek için sınırlayıcı kutuları olasılıklarla birlikte kullanabilirsiniz. Örneğin, bir nesne algılayıcı birbiriyle örtüşen birden fazla nesne algılayabilir; söz gelimi bir kutunun içindeki başka bir kutuyu algılayabilir. Kodunuz sınırlayıcı kutuları inceleyip bunun imkânsız olduğunu anlayabilir ve başka nesnelerle önemli ölçüde örtüşen nesneleri yok sayabilir.

![Bir kutu domates salçasını örten iki sınırlayıcı kutu](../../../../../translated_images/tr/overlap-object-detection.d431e03cae75072a.webp)

Yukarıdaki örnekte bir sınırlayıcı kutu, %78,3 olasılıkla tahmin edilen bir kutu domates salçasını gösteriyor. İkinci sınırlayıcı kutu biraz daha küçük ve %64,3 olasılıkla ilk kutunun içinde yer alıyor. Kodunuz sınırlayıcı kutuları denetleyerek tamamen örtüştüklerini görebilir ve bir kutunun diğerinin içinde olması mümkün olmadığından olasılığı daha düşük olanı yok sayabilir.

✅ Bir nesnenin başka bir nesnenin içinde algılanmasının geçerli olduğu bir durum düşünebilir misiniz?

## Modeli yeniden eğitme

Görüntü sınıflandırıcısında olduğu gibi, IoT cihazınızın yakaladığı verileri kullanarak modelinizi yeniden eğitebilirsiniz. Bu gerçek dünya verilerini kullanmak, modelinizin IoT cihazınızdan kullanıldığında iyi çalışmasını sağlar.

Görüntü sınıflandırıcısından farklı olarak, bir görsele yalnızca etiket ekleyemezsiniz. Bunun yerine, modelin algıladığı her sınırlayıcı kutuyu gözden geçirmeniz gerekir. Kutu yanlış nesneyi çevreliyorsa silinmeli, yanlış konumdaysa düzeltilmelidir.

### Görev - modeli yeniden eğitme

1. IoT cihazınızı kullanarak çeşitli görüntüler yakaladığınızdan emin olun.

1. Aşağıdaki **Tahminler** sekmesinden bir görsel seçin. Algılanan nesnelerin sınırlayıcı kutularını gösteren kırmızı kutular göreceksiniz.

1. Her sınırlayıcı kutuyu tek tek inceleyin. Önce kutuyu seçtiğinizde etiketi gösteren bir açılır pencere görünür. Gerekirse boyutunu ayarlamak için sınırlayıcı kutunun köşelerindeki tutamaçları kullanın. Etiket yanlışsa **X** düğmesiyle kaldırıp doğru etiketi ekleyin. Sınırlayıcı kutu bir nesneyi içermiyorsa çöp kutusu düğmesiyle silin.

1. İşiniz bittiğinde düzenleyiciyi kapatın; görsel **Tahminler** sekmesinden **Eğitim Görselleri** sekmesine taşınır. Tüm tahminler için bu işlemi tekrarlayın.

1. Modelinizi yeniden eğitmek için **Eğit** düğmesini kullanın. Eğitim tamamlandığında yinelemeyi yayımlayın ve IoT cihazınızı yeni yinelemenin URL'sini kullanacak şekilde güncelleyin.

1. Kodunuzu yeniden dağıtın ve IoT cihazınızı test edin.

## Stok sayma

Algılanan nesnelerin sayısını ve sınırlayıcı kutuları birlikte kullanarak raftaki stokları sayabilirsiniz.

### Görev - stok sayma

IoT cihazınızdaki nesne algılayıcısının sonuçlarını kullanarak stok saymak için aşağıdaki ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal cihaz](single-board-computer-count-stock.md)

---

## 🚀 Meydan okuma

Yanlış stokları algılayabilir misiniz? Modelinizi birden fazla nesneyle eğitin, ardından yanlış stok algılandığında uyarı verecek şekilde uygulamanızı güncelleyin.

Bunu daha da ileri götürerek aynı raftaki yan yana duran stokları algılayabilir ve sınırlayıcı kutular için sınırlar belirleyerek bir şeyin yanlış yere konup konmadığını görebilirsiniz.

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Gözden Geçirme ve Bireysel Çalışma

* Uçtan uca bir stok algılama sisteminin mimarisini oluşturma hakkında daha fazla bilgi için şu kaynağa bakın: [Microsoft Docs'taki uçta stokta yok algılama örüntü kılavuzu](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Çeşitli IoT ve bulut hizmetlerini bir araya getirerek uçtan uca perakende çözümleri oluşturmanın diğer yollarını öğrenmek için şu videoyu izleyin: [Bir perakende çözümünün perde arkası - Uygulamalı! YouTube videosu](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Ödev

[Nesne algılayıcınızı uçta kullanın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
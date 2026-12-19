# Bir stok algılayıcı eğitin

![Bu dersin görsel notlarla özeti](../../../../../translated_images/tr/lesson-19.cf6973cecadf080c.webp)

> Görsel notlar [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu video, bu derste ele alınacak bir hizmet olan Azure Custom Vision hizmetiyle nesne algılamaya genel bir bakış sunuyor.

[![Custom Vision 2 - Nesne Algılamayı Kolayca Öğrenin | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

## Ders öncesi testi

[Ders öncesi testi](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Giriş

Önceki projede, yapay zekâyı kullanarak bir görüntü sınıflandırıcısı eğittiniz. Bu model, bir görüntünün olgun ya da olgunlaşmamış meyve gibi bir şey içerip içermediğini söyleyebilir. Görüntülerle kullanılabilecek başka bir yapay zekâ modeli türü de nesne algılamadır. Bu modeller bir görüntüyü etiketlere göre sınıflandırmaz; bunun yerine nesneleri tanıyacak şekilde eğitilir ve görüntülerdeki nesneleri bulabilir. Yalnızca nesnenin görüntüde bulunduğunu algılamakla kalmaz, görüntünün neresinde olduğunu da algılar. Böylece görüntülerdeki nesneleri sayabilirsiniz.

Bu derste, nesne algılamayı ve perakendede nasıl kullanılabileceğini öğreneceksiniz. Ayrıca bulutta bir nesne algılayıcısının nasıl eğitileceğini de öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Nesne algılama](#object-detection)
* [Perakendede nesne algılamayı kullanma](#use-object-detection-in-retail)
* [Bir nesne algılayıcısı eğitme](#train-an-object-detector)
* [Nesne algılayıcınızı test etme](#test-your-object-detector)
* [Nesne algılayıcınızı yeniden eğitme](#retrain-your-object-detector)

## Nesne algılama

Nesne algılama, yapay zekâ kullanarak görüntülerdeki nesneleri algılamayı içerir. Son projede eğittiğiniz görüntü sınıflandırıcısının aksine, nesne algılama bir görüntünün tümü için en iyi etiketi tahmin etmekle değil, görüntüdeki bir veya daha fazla nesneyi bulmakla ilgilidir.

### Nesne algılama ve görüntü sınıflandırma

Görüntü sınıflandırma, bir görüntünün tümünü sınıflandırmakla ilgilidir: Görüntünün tamamının her etiketle eşleşme olasılığı nedir? Modeli eğitmek için kullanılan her etiket için bir olasılık değeri alırsınız.

![Kaju fıstığı ve domates salçası görüntülerinin sınıflandırılması](../../../../../translated_images/tr/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Yukarıdaki örnekte iki görüntü, kaju fıstığı kaplarını veya domates salçası kutularını sınıflandırmak üzere eğitilmiş bir model kullanılarak sınıflandırılıyor. İlk görüntü bir kap kaju fıstığıdır ve görüntü sınıflandırıcısından iki sonuç alır:

| Etiket            | Olasılık |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

İkinci görüntü bir domates salçası kutusunu gösteriyor ve sonuçlar şöyle:

| Etiket            | Olasılık |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Görüntüde ne olduğunu tahmin etmek için bu değerleri bir eşik yüzdesiyle kullanabilirsiniz. Ancak görüntüde birden fazla domates salçası kutusu ya da hem kaju fıstığı hem de domates salçası varsa ne olur? Sonuçlar muhtemelen istediğiniz bilgiyi vermez. İşte nesne algılamanın devreye girdiği nokta budur.

Nesne algılama, nesneleri tanımak üzere bir model eğitmeyi içerir. Nesneyi içeren görüntüleri verip her görüntünün şu ya da bu etiket olduğunu söylemek yerine, belirli nesneyi içeren görüntü bölümünü vurgular ve bu bölüme etiket verirsiniz. Bir görüntüdeki tek bir nesneyi veya birden fazla nesneyi etiketleyebilirsiniz. Böylece model, yalnızca nesneyi içeren görüntülerin nasıl göründüğünü değil, nesnenin kendisinin nasıl göründüğünü öğrenir.

Görüntülerde tahmin yapmak için modeli kullandığınızda, etiket ve yüzdelerden oluşan bir liste yerine, algılanan nesnelerin listesini; sınırlayıcı kutularını ve nesnenin atanan etiketle eşleşme olasılığını alırsınız.

> 🎓 *Sınırlayıcı kutular* bir nesnenin çevresindeki kutulardır.

![Kaju fıstığı ve domates salçası için nesne algılama](../../../../../translated_images/tr/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Yukarıdaki görüntüde hem bir kap kaju fıstığı hem de üç kutu domates salçası bulunuyor. Nesne algılayıcısı kaju fıstığını algıladı ve sınırlayıcı kutunun nesneyi içerme olasılığını yüzde olarak veren sınırlayıcı kutuyu döndürdü; bu durumda olasılık %97,6. Nesne algılayıcısı ayrıca üç kutu domates salçası algıladı ve algılanan her kutu için bir tane olmak üzere üç ayrı sınırlayıcı kutu sağladı. Her kutu için, sınırlayıcı kutunun bir domates salçası kutusu içerme olasılığı yüzde olarak verilir.

✅ Görüntü tabanlı yapay zekâ modellerini kullanmak isteyebileceğiniz farklı senaryolar düşünün. Hangileri sınıflandırma, hangileri nesne algılama gerektirir?

### Nesne algılama nasıl çalışır?

Nesne algılama, karmaşık makine öğrenmesi modelleri kullanır. Bu modeller görüntüyü birden çok hücreye böler, ardından sınırlayıcı kutunun merkezinin, modeli eğitmek için kullanılan görüntülerden biriyle eşleşen bir görüntünün merkezi olup olmadığını kontrol eder. Bunu, eşleşme aramak için görüntünün farklı bölümlerinde bir görüntü sınıflandırıcısı çalıştırmaya benzetebilirsiniz.

> 💁 Bu, büyük ölçüde basitleştirilmiş bir açıklamadır. Nesne algılama için pek çok teknik vardır ve bunlar hakkında daha fazla bilgiye şu adresten ulaşabilirsiniz: [Wikipedia'daki Nesne algılama sayfası](https://wikipedia.org/wiki/Object_detection).

Nesne algılama yapabilen birçok farklı model vardır. Özellikle ünlü modellerden biri [YOLO (You Only Look Once)](https://pjreddie.com/darknet/yolo/)modelidir. Son derece hızlıdır ve insan, köpek, şişe ve araba gibi 20 farklı nesne sınıfını algılayabilir.

✅ YOLO modeli hakkında şu adreste bilgi edinin: [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Nesne algılama modelleri, özel nesneleri algılamak üzere aktarım öğrenmesi kullanılarak yeniden eğitilebilir.

## Perakendede nesne algılamayı kullanma

Nesne algılamanın perakendede birçok kullanım alanı vardır. Bunlardan bazıları:

* **Stok kontrolü ve sayımı** - Raflardaki stok azaldığında bunu algılama. Stok çok azsa rafları yeniden doldurmaları için çalışanlara veya robotlara bildirim gönderilebilir.
* **maske algılama** - Halk sağlığıyla ilgili olaylar sırasında maske zorunluluğu olan mağazalarda nesne algılama, maske takan ve takmayan kişileri tanıyabilir.
* **Otomatik ücretlendirme** - Otomatik mağazalarda raflardan alınan ürünleri algılama ve müşterilerden uygun ücreti alma.
* **Tehlike algılama** - Yerdeki kırık ürünleri veya dökülen sıvıları algılayıp temizlik ekiplerini uyarma.

✅ Araştırma yapın: Nesne algılamanın perakendede başka hangi kullanım alanları vardır?

## Bir nesne algılayıcısı eğitin

Bir nesne algılayıcısını, görüntü sınıflandırıcısını eğittiğinize benzer şekilde Custom Vision kullanarak eğitebilirsiniz.

### Görev - bir nesne algılayıcısı oluşturun

1. Bu proje için `stock-detector`

1. adlı bir Kaynak Grubu oluşturun. Ücretsiz bir Custom Vision eğitim kaynağı ve ücretsiz bir Custom Vision tahmin kaynağı oluşturun `stock-detector` kaynak grubunda. Bunlara şu adları verin: `stock-detector-training` ve `stock-detector-prediction`.

    > 💁 Yalnızca bir ücretsiz eğitim ve tahmin kaynağınız olabilir; bu nedenle önceki derslerdeki projenizi temizlediğinizden emin olun.

    > ⚠️ Gerekirse [4. proje, 1. dersteki eğitim ve tahmin kaynaklarını oluşturma talimatlarına başvurabilirsiniz](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Custom Vision portalını şu adresten açın: [CustomVision.ai](https://customvision.ai)ve Azure hesabınız için kullandığınız Microsoft hesabıyla oturum açın.

1. Microsoft Docs'taki nesne algılayıcısı oluşturma hızlı başlangıç kılavuzunun [Yeni proje oluşturma bölümündeki adımları izleyin](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) ve yeni bir Custom Vision projesi oluşturun. Kullanıcı arayüzü değişebilir; bu belgeler her zaman en güncel başvuru kaynağıdır.

    Projenize şu adı verin: `stock-detector`.

    Projenizi oluştururken şu kaynağı kullandığınızdan emin olun: `stock-detector-training` daha önce oluşturduğunuz kaynağı. Şu ayarları kullanın: *Nesne Algılama* proje türü ve *Raflardaki Ürünler* etki alanı.

    ![fruit-quality-detector adı, açıklaması olmayan, fruit-quality-detector-training kaynağını kullanan; proje türü sınıflandırma, sınıflandırma türü çok sınıflı ve etki alanı gıda olarak ayarlanmış özel görsel projesi ayarları](../../../../../translated_images/tr/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Raflardaki ürünler etki alanı, özellikle mağaza raflarındaki stokları algılamak üzere tasarlanmıştır. Farklı etki alanları hakkında daha fazla bilgi için [Microsoft Docs'taki Etki alanı seçme belgelerine bakın](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Nesne algılayıcınız için Custom Vision kullanıcı arayüzünü keşfetmeye biraz zaman ayırın.

### Görev - nesne algılayıcınızı eğitin

Modelinizi eğitmek için algılamak istediğiniz nesneleri içeren bir görüntü kümesine ihtiyacınız olacak.

1. Algılamak istediğiniz nesneyi içeren görüntüler toplayın. Algılanacak her nesne için farklı açılardan ve farklı ışık koşullarında çekilmiş en az 15 görüntüye ihtiyacınız olacak; ne kadar çok olursa o kadar iyi. Bu nesne algılayıcısı *Raflardaki ürünler* etki alanını kullanır; bu nedenle nesneleri bir mağaza rafındaymış gibi düzenlemeye çalışın. Modeli test etmek için de birkaç görüntüye ihtiyacınız olacak. Birden fazla nesne algılıyorsanız, tüm nesneleri içeren bazı test görüntüleri de kullanmak isteyebilirsiniz.

    > 💁 Birden fazla farklı nesne içeren görüntüler, görüntüdeki tüm nesneler için geçerli olan 15 görüntülük asgari sayıya dâhildir.

    Görüntüleriniz png veya jpeg biçiminde ve 6 MB'tan küçük olmalıdır. Örneğin, bunları bir iPhone ile çekerseniz yüksek çözünürlüklü HEIC görüntüleri olabilir; bu durumda dönüştürmeniz ve muhtemelen boyutlarını küçültmeniz gerekir. Ne kadar çok görüntü olursa o kadar iyi; olgun ve olgunlaşmamış örneklerin sayısı da birbirine yakın olmalıdır.

    Model raflardaki ürünler için tasarlanmıştır; bu nedenle nesnelerin fotoğraflarını raflarda çekmeye çalışın.

    Kullanabileceğiniz bazı örnek görüntüleri şu klasörde bulabilirsiniz: [images](../../../../../5-retail/lessons/1-train-stock-detector/images) kaju fıstığı ve domates salçası görüntülerinin bulunduğu klasör.

1. Microsoft Docs'taki nesne algılayıcısı oluşturma hızlı başlangıç kılavuzunun [Görüntüleri karşıya yükleme ve etiketleme bölümündeki adımları izleyin](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) eğitim görüntülerinizi karşıya yüklemek için. Algılamak istediğiniz nesne türlerine göre uygun etiketler oluşturun.

    ![Olgun ve olgunlaşmamış muz fotoğraflarının yüklenmesini gösteren karşıya yükleme iletişim kutuları](../../../../../translated_images/tr/image-upload-object-detector.77c7892c3093cb59.webp)

    Nesneler için sınırlayıcı kutular çizerken kutuları nesnenin çevresine sıkıca oturtun. Tüm görüntülerin ana hatlarını çıkarmak biraz zaman alabilir; ancak araç, sınırlayıcı kutuların nerede olduğunu düşündüğünü algılayarak bu işlemi hızlandırır.

    ![Domates salçası etiketleme](../../../../../translated_images/tr/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Her nesne için 15'ten fazla görüntünüz varsa, önce 15 görüntüyle eğitip ardından **Önerilen etiketler** özelliğini kullanabilirsiniz. Bu özellik, eğitilmiş modeli kullanarak etiketlenmemiş görüntüdeki nesneleri algılar. Ardından algılanan nesneleri onaylayabilir veya reddedip sınırlayıcı kutuları yeniden çizebilirsiniz. Bu, çok *fazla* zaman kazandırabilir.

1. Microsoft Docs'taki nesne algılayıcısı oluşturma hızlı başlangıç kılavuzunun [Algılayıcıyı eğitme bölümündeki adımları izleyin](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) etiketlediğiniz görüntülerle nesne algılayıcısını eğitmek için.

    Bir eğitim türü seçmeniz istenecek. Şunu seçin: **Hızlı Eğitim**.

Ardından nesne algılayıcısı eğitilecektir. Eğitimin tamamlanması birkaç dakika sürecektir.

## Nesne algılayıcınızı test edin

Nesne algılayıcınız eğitildikten sonra, nesneleri algılaması için yeni görüntüler vererek test edebilirsiniz.

### Görev - nesne algılayıcınızı test edin

1. Şu düğmeyi kullanın: **Hızlı Test** test görüntülerini yüklemek ve nesnelerin algılandığını doğrulamak için. Eğitim için kullandığınız görüntüleri değil, daha önce oluşturduğunuz test görüntülerini kullanın.

    ![%38, %35,5 ve %34,6 olasılıkla algılanan 3 kutu domates salçası](../../../../../translated_images/tr/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Erişiminiz olan tüm test görüntülerini deneyin ve olasılıkları gözlemleyin.

## Nesne algılayıcınızı yeniden eğitin

Nesne algılayıcınızı test ettiğinizde, önceki projedeki görüntü sınıflandırıcılarında olduğu gibi beklediğiniz sonuçları alamayabilirsiniz. Hatalı sonuç verdiği görüntülerle yeniden eğiterek nesne algılayıcınızı iyileştirebilirsiniz.

Hızlı test seçeneğiyle her tahmin yaptığınızda, görüntü ve sonuçlar kaydedilir. Modelinizi yeniden eğitmek için bu görüntüleri kullanabilirsiniz.

1. Şu sekmeyi kullanın: **Tahminler** test için kullandığınız görüntüleri bulmak üzere

1. Doğru algılamaları onaylayın, yanlış olanları silin ve eksik nesneleri ekleyin.

1. Modeli yeniden eğitin ve tekrar test edin.

---

## 🚀 Meydan okuma

Nesne algılayıcısını, aynı markanın domates salçası ve doğranmış domates kutuları gibi birbirine benzeyen ürünlerle kullanırsanız ne olur?

Birbirine benzeyen ürünleriniz varsa, bunların görüntülerini nesne algılayıcınıza ekleyip deneyin.

## Ders sonrası testi

[Ders sonrası testi](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Gözden Geçirme ve Kendi Kendine Çalışma

* Nesne algılayıcınızı eğitirken şu değerleri görmüş olmalısınız: *Kesinlik*, *Duyarlılık*, ve *mAP* oluşturulan modeli değerlendiren değerlerdir. Bu değerlerin ne olduğunu şu kaynağı kullanarak öğrenin: [Microsoft Docs'taki nesne algılayıcısı oluşturma hızlı başlangıç kılavuzunun Algılayıcıyı değerlendirme bölümü](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Nesne algılama hakkında daha fazla bilgi için [Wikipedia'daki Nesne algılama sayfasını okuyun](https://wikipedia.org/wiki/Object_detection)

## Ödev

[Etki alanlarını karşılaştırın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
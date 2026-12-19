# Meyve kalitesi algılayıcısı eğitin

![Bu dersin sketchnote tarzı özeti](../../../../../translated_images/tr/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote çizimi: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu video, bu derste ele alınacak bir hizmet olan Azure Custom Vision hizmetine genel bir bakış sunuyor.

[![Custom Vision – Makine Öğrenimini Kolaylaştırın | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Giriş

Yapay Zekâdaki son yükseliş (YZ) ve Makine Öğrenimi (MÖ) günümüz geliştiricilerine çok çeşitli olanaklar sunuyor. MÖ modelleri, olgunlaşmamış meyveler de dahil olmak üzere görüntülerdeki farklı nesneleri tanıyacak şekilde eğitilebilir. Bu özellik, ürünleri hasat edilirken veya fabrikalarda ya da depolarda işlenirken ayırmaya yardımcı olmak için IoT cihazlarında kullanılabilir.

Bu derste, farklı nesnelerin görüntülerini birbirinden ayırt etmek için MÖ modellerinden yararlanan görüntü sınıflandırmasını öğreneceksiniz. Bir görüntü sınıflandırıcısını; iyi durumdaki meyvelerle kötü durumdaki, az ya da fazla olgunlaşmış, ezilmiş veya çürümüş meyveleri ayırt edecek şekilde eğitmeyi öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Yiyecekleri ayırmak için YZ ve MÖ kullanımı](#using-ai-and-ml-to-sort-food)
* [Makine Öğrenimi ile görüntü sınıflandırması](#image-classification-via-machine-learning)
* [Bir görüntü sınıflandırıcısı eğitme](#train-an-image-classifier)
* [Görüntü sınıflandırıcınızı test etme](#test-your-image-classifier)
* [Görüntü sınıflandırıcınızı yeniden eğitme](#retrain-your-image-classifier)

## Yiyecekleri ayırmak için YZ ve MÖ kullanımı

Dünya nüfusunu doyurmak zordur; özellikle de yiyecekleri herkesin karşılayabileceği bir fiyata sunmak. En büyük maliyet kalemlerinden biri iş gücüdür. Bu nedenle çiftçiler, iş gücü maliyetlerini azaltmak için otomasyona ve IoT gibi araçlara giderek daha fazla yöneliyor. Elle hasat yapmak çok emek gerektirir (ve çoğu zaman insanı tüketen bir iştir), bu nedenle özellikle daha zengin ülkelerde yerini makinelere bırakıyor. Hasatta makine kullanmanın maliyet tasarrufuna rağmen bir dezavantajı var: Yiyecekleri hasat sırasında ayırabilme olanağının azalması.

Her ürün aynı anda olgunlaşmaz. Örneğin domateslerin çoğu hasada hazır olduğunda bile asmada hâlâ yeşil meyveler olabilir. Bunları erkenden hasat etmek israf olsa da çiftçinin her şeyi makinelerle hasat edip olgunlaşmamış ürünleri daha sonra ayıklaması daha ucuz ve kolaydır.

✅ Yakınınızdaki bir çiftlikte veya bahçenizde yetişen ya da mağazalarda satılan farklı meyve veya sebzelere bakın. Hepsi aynı olgunlukta mı, yoksa farklılıklar görüyor musunuz?

Otomatik hasadın yaygınlaşmasıyla ürünleri ayırma işi hasattan fabrikaya taşındı. Yiyecekler uzun konveyör bantlarında ilerlerken ekipler ürünleri gözden geçirip gerekli kalite standardını karşılamayanları ayıklıyordu. Makineler sayesinde hasat ucuzlamıştı, ancak yiyecekleri elle ayırmanın hâlâ bir maliyeti vardı.

![Kırmızı bir domates algılanırsa yoluna kesintisiz devam eder. Yeşil bir domates algılanırsa bir kol tarafından atık kutusuna fırlatılır.](../../../../../translated_images/tr/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Bir sonraki aşamada, hasat makinelerine entegre edilen veya işleme tesislerinde kullanılan makinelerle ürünler ayrılmaya başlandı. Bu makinelerin ilk nesli renkleri algılamak için optik sensörler kullanıyordu. Sensörler; kollar veya hava püskürtmeleriyle yeşil domatesleri atık kutusuna iten eyleyicileri kontrol ediyor, kırmızı domateslerin ise konveyör bantları ağı üzerinde ilerlemesini sağlıyordu.

Bu videoda, domatesler bir konveyör bandından diğerine düşerken yeşil domatesler algılanıp kollarla bir kutuya fırlatılıyor.

✅ Bu optik sensörlerin doğru çalışması için bir fabrikada veya tarlada hangi koşulların sağlanması gerekir?

Bu ayırma makinelerinin en yeni sürümleri YZ ve MÖ'den yararlanıyor. Yalnızca yeşil ve kırmızı domatesler gibi belirgin renk farklılıklarına değil, hastalık veya ezilme belirtisi olabilecek daha ince görünüm farklılıklarına göre de iyi ürünleri kötü ürünlerden ayırt etmek üzere eğitilmiş modeller kullanıyorlar.

## Makine Öğrenimi ile görüntü sınıflandırması

Geleneksel programlamada verileri alır, verilere bir algoritma uygular ve çıktı elde edersiniz. Örneğin son projede GPS koordinatlarını ve bir coğrafi sınırı almış, Azure Maps'in sağladığı bir algoritmayı uygulamış ve noktanın coğrafi sınırın içinde mi dışında mı olduğuna ilişkin bir sonuç elde etmiştiniz. Daha fazla girdi verisi verirsiniz, daha fazla çıktı alırsınız.

![Geleneksel geliştirme, girdi ile bir algoritma alıp çıktı üretir. Makine öğrenimi ise bir modeli eğitmek için girdi ve çıktı verilerini kullanır; bu model de yeni girdi verilerini kullanarak yeni çıktılar üretebilir.](../../../../../translated_images/tr/traditional-vs-ml.5c20c169621fa539.webp)

Makine öğrenimi bu süreci tersine çevirir: Veriler ve bilinen çıktılarla başlarsınız, makine öğrenimi algoritması da verilerden öğrenir. Ardından bu eğitilmiş algoritmayı ( *makine öğrenimi modeli* veya *model*, olarak adlandırılır) kullanıp yeni veriler girerek yeni çıktılar elde edebilirsiniz.

> 🎓 Makine öğrenimi algoritmasının verilerden öğrenme sürecine *eğitim*. denir. Girdiler ve bilinen çıktılar ise *eğitim verileri*.

olarak adlandırılır. Örneğin bir modele eğitim girdisi olarak milyonlarca olgunlaşmamış muz fotoğrafı verebilir, eğitim çıktısını `unripe`olarak ayarlayabilir; ardından eğitim verisi olarak milyonlarca olgun muz fotoğrafı verip çıktıyı `ripe`olarak ayarlayabilirsiniz. MÖ algoritması bu verilerden bir model oluşturur. Sonra bu modele yeni bir muz fotoğrafı verirsiniz; model de fotoğrafın olgun bir muzu mu yoksa olgunlaşmamış bir muzu mu gösterdiğini tahmin eder.

> 🎓 MÖ modellerinin ürettiği sonuçlara *tahminler*

![2 muz: biri %99,7 olgun ve %0,3 olgunlaşmamış olarak; diğeri %1,4 olgun ve %98,6 olgunlaşmamış olarak tahmin edilmiş](../../../../../translated_images/tr/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

MÖ modelleri ikili bir yanıt vermez; bunun yerine olasılıklar sunar. Örneğin bir modele muz fotoğrafı verildiğinde, muzun olgun olduğunu `ripe` olasılıkla, olgunlaşmamış olduğunu ise `unripe` olasılıkla tahmin edebilir. Kodunuz en iyi tahmini seçip muzun olgun olduğuna karar verir.

Bunun gibi görüntüleri algılamak için kullanılan MÖ modeline *görüntü sınıflandırıcısı* denir. Bu modele etiketlenmiş görüntüler verilir; model de bu etiketlere dayanarak yeni görüntüleri sınıflandırır.

> 💁 Bu, konunun aşırı basitleştirilmiş bir anlatımıdır. Denetimsiz öğrenme gibi, etiketlenmiş çıktılara her zaman ihtiyaç duymayan başka model eğitimi yöntemleri de vardır. MÖ hakkında daha fazla bilgi edinmek isterseniz şu kaynağa göz atın: [MÖ'ye giriş: Makine Öğrenimi üzerine 24 derslik bir müfredat](https://aka.ms/ML-beginners).

## Bir görüntü sınıflandırıcısı eğitin

Bir görüntü sınıflandırıcısını başarılı bir şekilde eğitmek için milyonlarca görüntü gerekir. Ancak milyonlarca hatta milyarlarca farklı görüntüyle eğitilmiş bir görüntü sınıflandırıcınız olduğunda, transfer öğrenimi adı verilen bir süreçle onu yeniden kullanıp az sayıda görüntüyle yeniden eğitebilir ve harika sonuçlar alabilirsiniz. *transfer öğrenimi*.

> 🎓 Transfer öğrenimi, mevcut bir MÖ modelinden öğrenilenleri alıp yeni verilere dayalı yeni bir modele aktarmaktır.

Bir görüntü sınıflandırıcısı çok çeşitli görüntülerle eğitildiğinde, iç yapısı şekilleri, renkleri ve desenleri tanımada oldukça başarılı olur. Transfer öğrenimi, modelin görüntü parçalarını tanımayı öğrenmiş olduklarından yararlanmasını ve bunları yeni görüntüleri tanımak için kullanmasını sağlar.

![Şekilleri tanımayı öğrendikten sonra onları farklı biçimlerde bir araya getirerek bir tekne veya kedi oluşturabilirsiniz.](../../../../../translated_images/tr/shapes-to-images.1a309f0ea88dd66f.webp)

Bunu, çocuklar için hazırlanmış şekil kitaplarına benzetebilirsiniz: Yarım daireyi, dikdörtgeni ve üçgeni tanımayı öğrendikten sonra, bu şekillerin dizilişine bağlı olarak bir yelkenliyi veya kediyi tanıyabilirsiniz. Görüntü sınıflandırıcısı şekilleri tanır; transfer öğrenimi ise hangi şekil birleşiminin bir tekne, kedi ya da olgun muz oluşturduğunu öğretir.

Modelinizi eğitmenize ve ardından web API'leri aracılığıyla kullanmanıza yardımcı olabilecek bulut tabanlı hizmetler de dahil olmak üzere, bunu yapmanıza yardımcı olacak çok çeşitli araçlar bulunur.

> 💁 Bu modelleri eğitmek, genellikle Grafik İşlem Birimleri (GPU'lar) aracılığıyla sağlanan yüksek miktarda işlem gücü gerektirir. Xbox'ınızdaki oyunların harika görünmesini sağlayan aynı özel donanım, makine öğrenimi modellerini eğitmek için de kullanılabilir. Bulutu kullanarak GPU'lu güçlü bilgisayarlarda eğitim süresi kiralayabilir, böylece ihtiyacınız olan işlem gücüne yalnızca ihtiyaç duyduğunuz süre boyunca erişebilirsiniz.

## Custom Vision

Custom Vision, görüntü sınıflandırıcılarını eğitmeye yönelik bulut tabanlı bir araçtır. Yalnızca az sayıda görüntü kullanarak bir sınıflandırıcı eğitmenizi sağlar. Görüntüleri web portalı, web API'si veya SDK aracılığıyla yükleyebilir ve her görüntüye, görüntünün sınıflandırmasını belirten bir *etiket* verebilirsiniz. Ardından modeli eğitir ve ne kadar iyi performans gösterdiğini görmek için test edersiniz. Modelden memnun kaldığınızda, web API'si veya SDK aracılığıyla erişilebilen sürümlerini yayımlayabilirsiniz.

![Azure Custom Vision logosu](../../../../../translated_images/tr/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Özel bir vision modelini her sınıflandırma için yalnızca 5 görüntüyle eğitebilirsiniz; ancak görüntü sayısı ne kadar fazlaysa o kadar iyidir. En az 30 görüntüyle daha iyi sonuçlar alabilirsiniz.

Custom Vision, Microsoft'un Cognitive Services adlı YZ araçları ailesinin bir parçasıdır. Bunlar, eğitim gerektirmeden veya az miktarda eğitimle kullanılabilen YZ araçlarıdır. Konuşma tanıma ve çeviri, dil anlama ve görüntü analizi gibi özellikler sunarlar. Azure'da hizmet olarak ücretsiz katmanla kullanılabilirler.

> 💁 Ücretsiz katman, bir model oluşturmak, eğitmek ve ardından geliştirme çalışmalarında kullanmak için fazlasıyla yeterlidir. Ücretsiz katmanın sınırlarını şu sayfada okuyabilirsiniz: [Microsoft belgelerindeki Custom Vision sınırları ve kotaları sayfası](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Görev - bilişsel hizmet kaynağı oluşturma

Custom Vision'ı kullanmak için önce Azure CLI aracılığıyla Azure'da iki bilişsel hizmet kaynağı oluşturmanız gerekir: biri Custom Vision eğitimi, diğeri Custom Vision tahmini için.

1. Bu proje için adlı bir Kaynak Grubu oluşturun: `fruit-quality-detector`

1. Ücretsiz bir Custom Vision eğitim kaynağı oluşturmak için aşağıdaki komutu kullanın:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Şunu `<location>` Kaynak Grubunu oluştururken kullandığınız konumla değiştirin.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Şunu kullanın: `S0` Cognitive Services hizmetlerinden herhangi birinde zaten ücretsiz bir hesabınız varsa sku.

1. Ücretsiz bir Custom Vision tahmin kaynağı oluşturmak için aşağıdaki komutu kullanın:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Şunu `<location>` Kaynak Grubunu oluştururken kullandığınız konumla değiştirin.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Görev - görüntü sınıflandırıcısı projesi oluşturma

1. Custom Vision portalını şu adresten açın: [CustomVision.ai](https://customvision.ai)ve Azure hesabınız için kullandığınız Microsoft hesabıyla oturum açın.

1. Microsoft belgelerindeki hızlı başlangıç kılavuzunun sınıflandırıcı oluşturma bölümünde yer alan [Yeni proje oluşturma](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) adımlarını izleyerek yeni bir Custom Vision projesi oluşturun. Kullanıcı arayüzü değişebilir; bu belgeler her zaman en güncel başvuru kaynağıdır.

    Projenize şu adı verin: `fruit-quality-detector`.

    Projenizi oluştururken daha önce oluşturduğunuz `fruit-quality-detector-training` kaynağı kullandığınızdan emin olun. Proje türü olarak *Classification* seçin; sınıflandırma türü olarak *Multiclass* seçin ve etki alanı olarak *Food* belirleyin.

    ![Özel vision projesinin ayarları: adı fruit-quality-detector, açıklama yok, kaynak fruit-quality-detector-training, proje türü classification, sınıflandırma türü multi class ve etki alanı food olarak ayarlanmış](../../../../../translated_images/tr/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Görüntü sınıflandırıcınız için Custom Vision kullanıcı arayüzünü keşfetmeye biraz zaman ayırın.

### Görev - görüntü sınıflandırıcısı projenizi eğitme

Bir görüntü sınıflandırıcısını eğitmek için, iyi ve kötü olarak etiketleyebileceğiniz, hem iyi hem de kötü kaliteli çeşitli meyve fotoğraflarına ihtiyacınız olacak; örneğin olgun ve fazla olgunlaşmış bir muz.

> 💁 Bu sınıflandırıcılar her türlü görüntüyü sınıflandırabilir. Elinizde farklı kalitede meyveler yoksa iki farklı meyve türü ya da kedi ve köpek görüntüleri kullanabilirsiniz.!

İdeal olarak her fotoğrafta yalnızca meyve bulunmalı ve arka plan ya tutarlı olmalı ya da çok çeşitli arka planlardan oluşmalıdır. Arka planda olgun ve olgunlaşmamış meyvelere özgü hiçbir şey olmadığından emin olun.

> 💁 Her etiket için belirli arka planlar veya sınıflandırılan nesneyle ilgisi olmayan belirli öğeler kullanmamak önemlidir; aksi takdirde sınıflandırıcı yalnızca arka plana göre sınıflandırma yapabilir. Normal ve kanserli benleri gösteren görüntülerle eğitilmiş bir cilt kanseri sınıflandırıcısı vardı. Kanserli benlerin tümünün yanında boyutlarını ölçmek için cetveller bulunuyordu. Sınıflandırıcının, kanserli benleri değil, fotoğraflardaki cetvelleri neredeyse %100 doğrulukla tanıdığı ortaya çıktı.

Görüntü sınıflandırıcıları çok düşük çözünürlükte çalışır. Örneğin Custom Vision, eğitim ve tahmin için 10240x10240 boyutuna kadar görüntüler alabilir, ancak modeli 227x227 boyutundaki görüntülerle eğitir ve çalıştırır. Daha büyük görüntüler bu boyuta küçültülür. Bu nedenle, sınıflandırdığınız şeyin görüntünün büyük bir bölümünü kapladığından emin olun; aksi takdirde sınıflandırıcının kullandığı küçük görüntüde çok küçük kalabilir.

1. Sınıflandırıcınız için görüntüler toplayın. Sınıflandırıcıyı eğitmek için her etiketten en az 5 görüntüye ihtiyacınız olacak, ancak ne kadar çok olursa o kadar iyi. Ayrıca sınıflandırıcıyı test etmek için birkaç ek görüntüye de ihtiyacınız olacak. Bu görüntülerin tümü aynı şeyin farklı görüntüleri olmalıdır. Örneğin:

    * 2 olgun muz kullanarak her birinin birkaç farklı açıdan en az 7 fotoğrafını çekin (Eğitim için 5, test için 2), ancak ideal olarak daha fazla.

        ![2 farklı muzun fotoğrafları](../../../../../translated_images/tr/banana-training-images.530eb203346d73bc.webp)

    * Aynı işlemi 2 olgunlaşmamış muz kullanarak tekrarlayın

    En az 10 eğitim görüntünüz olmalıdır: en az 5 olgun ve 5 olgunlaşmamış görüntü; ayrıca 4 test görüntüsü: 2 olgun ve 2 olgunlaşmamış. Görüntüleriniz png veya jpeg biçiminde ve 6 MB'tan küçük olmalıdır. Örneğin bunları bir iPhone ile çekerseniz yüksek çözünürlüklü HEIC görüntüler olabilir; bu nedenle dönüştürülmeleri ve muhtemelen küçültülmeleri gerekir. Görüntü sayısı ne kadar çok olursa o kadar iyidir ve olgun ve olgunlaşmamış görüntü sayıları birbirine yakın olmalıdır.

    Hem olgun hem de olgunlaşmamış meyveniz yoksa farklı meyveler ya da elinizdeki herhangi iki nesneyi kullanabilirsiniz. Ayrıca olgun ve olgunlaşmamış muzlardan oluşan bazı örnek görüntüleri şu klasörde bulabilirsiniz: [görüntüler](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) kullanabilirsiniz.

1. Microsoft Learn'deki sınıflandırıcı oluşturma hızlı başlangıç kılavuzunun [görüntüleri yükleme ve etiketleme bölümünü](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) izleyerek eğitim görüntülerinizi yükleyin. Olgun meyveleri şu şekilde etiketleyin: `ripe`, olgunlaşmamış meyveleri ise şu şekilde etiketleyin: `unripe`.

    ![Olgun ve olgunlaşmamış muz fotoğraflarının yüklendiğini gösteren yükleme iletişim kutuları](../../../../../translated_images/tr/image-upload-bananas.0751639f3815e0ec.webp)

1. Microsoft Learn'deki sınıflandırıcı oluşturma hızlı başlangıç kılavuzunun [sınıflandırıcıyı eğitme bölümünü](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) izleyerek yüklediğiniz görüntülerle görüntü sınıflandırıcısını eğitin.

    Bir eğitim türü seçmeniz istenecek. Şunu seçin: **Quick Training**.

Ardından sınıflandırıcı eğitilir. Eğitimin tamamlanması birkaç dakika sürer.

> 🍌 Sınıflandırıcı eğitilirken meyvelerinizi yemeye karar verirseniz öncelikle test etmek için yeterli sayıda görüntünüz olduğundan emin olun!

## Görüntü sınıflandırıcınızı test edin

Sınıflandırıcınız eğitildikten sonra sınıflandırması için yeni bir görüntü vererek onu test edebilirsiniz.

### Görev - görüntü sınıflandırıcınızı test edin

1. Microsoft Learn'deki [modelinizi test etme belgelerini](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) izleyerek görüntü sınıflandırıcınızı test edin. Daha önce oluşturduğunuz test görüntülerini kullanın; eğitim için kullandığınız görüntülerden hiçbirini kullanmayın.

    ![Olgunlaşmamış bir muzun %98,9 olasılıkla olgunlaşmamış, %1,1 olasılıkla olgun olarak tahmin edilmesi](../../../../../translated_images/tr/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Erişebildiğiniz tüm test görüntülerini deneyin ve olasılıkları gözlemleyin.

## Görüntü sınıflandırıcınızı yeniden eğitin

Sınıflandırıcınızı test ettiğinizde beklediğiniz sonuçları vermeyebilir. Görüntü sınıflandırıcıları, bir görüntüdeki belirli özelliklerin belirli bir etiketle eşleştiğini gösterme olasılıklarına dayanarak görüntüde ne olduğuna ilişkin tahminler yapmak için makine öğrenimini kullanır. Görüntünün içeriğini gerçekten anlamaz; muzun ne olduğunu bilmez veya bir muzu tekneden ayıran özellikleri kavrayamaz. Yanlış sonuç verdiği görüntülerle yeniden eğiterek sınıflandırıcınızı geliştirebilirsiniz.

Hızlı test seçeneğini kullanarak her tahmin yaptığınızda görüntü ve sonuçlar kaydedilir. Modelinizi yeniden eğitmek için bu görüntüleri kullanabilirsiniz.

### Görev - görüntü sınıflandırıcınızı yeniden eğitin

1. Microsoft Learn'deki [tahmin edilen görüntüyü eğitim için kullanma belgelerini](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) izleyerek her görüntü için doğru etiketi kullanıp modelinizi yeniden eğitin.

1. Modeliniz yeniden eğitildikten sonra yeni görüntülerle test edin.

---

## 🚀 Meydan okuma

Muzlarla eğitilmiş bir modelde çilek fotoğrafı, şişme muz fotoğrafı, muz kostümü giymiş bir kişinin fotoğrafı veya hatta Simpsonlar'dan bir karakter gibi sarı bir çizgi film karakterinin fotoğrafını kullansaydınız ne olacağını düşünüyorsunuz?

Deneyin ve tahminlerin ne olduğuna bakın. Denemek için kullanabileceğiniz görüntüleri [Bing Görsel Arama'da](https://www.bing.com/images/trending).

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Gözden geçirme ve bireysel çalışma

* Sınıflandırıcınızı eğitirken şu değerleri görmüş olmalısınız: *Kesinlik*, *Duyarlılık*, ve *AP* oluşturulan modeli değerlendiren bu değerlerin ne olduğunu öğrenmek için [Microsoft Learn'deki sınıflandırıcı oluşturma hızlı başlangıç kılavuzunun sınıflandırıcıyı değerlendirme bölümünü](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Microsoft Learn'deki [Custom Vision modelinizi geliştirme yolları belgesinden](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Ödev

[Sınıflandırıcınızı birden fazla meyve ve sebze için eğitin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
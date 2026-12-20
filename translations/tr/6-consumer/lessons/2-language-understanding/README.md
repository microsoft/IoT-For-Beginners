# Dili anlama

![Bu dersin çizim notlarıyla genel görünümü](../../../../../translated_images/tr/lesson-22.6148ea28500d9e00.webp)

> Çizim notu: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Giriş

Önceki derste konuşmayı metne dönüştürdünüz. Bunun akıllı bir zamanlayıcıyı programlamak için kullanılabilmesi için kodunuzun söylenenleri anlaması gerekir. Kullanıcının "3 dakikalık zamanlayıcı ayarla" gibi sabit bir ifade söyleyeceğini varsayıp zamanlayıcının ne kadar süreyle çalışması gerektiğini bulmak için bu ifadeyi ayrıştırabilirsiniz, ancak bu pek kullanıcı dostu olmaz. Kullanıcı "3 dakika için bir zamanlayıcı ayarla" derse siz veya ben ne demek istediğini anlardık, ama kodunuz anlayamazdı; sabit bir ifade bekliyor olurdu.

Dil anlama bu noktada devreye girer: metni yorumlamak ve gereken ayrıntıları döndürmek için yapay zekâ modellerinden yararlanır. Örneğin hem "3 dakikalık zamanlayıcı ayarla" hem de "3 dakika için bir zamanlayıcı ayarla" ifadelerini alıp 3 dakikalık bir zamanlayıcının gerektiğini anlayabilir.

Bu derste dil anlama modellerini, bunların nasıl oluşturulup eğitileceğini ve kodunuzda nasıl kullanılacağını öğreneceksiniz.

Bu derste ele alacaklarımız:

* [Dili anlama](#language-understanding)
* [Dil anlama modeli oluşturma](#create-a-language-understanding-model)
* [Amaçlar ve varlıklar](#intents-and-entities)
* [Dil anlama modelini kullanma](#use-the-language-understanding-model)

## Dili anlama

İnsanlar yüz binlerce yıldır iletişim kurmak için dili kullanıyor. Sözcüklerle, seslerle veya eylemlerle iletişim kuruyor ve söylenenleri; sözcüklerin, seslerin ya da eylemlerin hem anlamını hem de bağlamını anlıyoruz. İçtenliği ve alaycılığı anlayabiliyor, aynı sözcüklerin ses tonumuza bağlı olarak farklı anlamlara gelmesini sağlayabiliyoruz.

✅ Son zamanlarda yaptığınız konuşmalardan bazılarını düşünün. Bilgisayarın bağlama ihtiyaç duyacağı için konuşmanın ne kadarı bilgisayarın anlaması açısından zor olurdu?

Doğal dil anlama olarak da adlandırılan dil anlama, doğal dil işleme adı verilen yapay zekâ alanının bir parçasıdır (veya NLP), ayrıca okuduğunu anlamayla, sözcüklerin veya cümlelerin ayrıntılarını kavramaya çalışmakla ilgilenir. Alexa veya Siri gibi bir sesli asistan kullanıyorsanız dil anlama hizmetlerinden yararlanmışsınızdır. Bunlar, "Alexa, Taylor Swift'in en yeni albümünü çal" ifadesini kızımın oturma odasında en sevdiği şarkılar eşliğinde dans etmesine dönüştüren arka plandaki yapay zekâ hizmetleridir.

> 💁 Bilgisayarlar, kaydettikleri tüm ilerlemelere rağmen metni gerçekten anlamak için hâlâ katetmeleri gereken uzun bir yol var. Bilgisayarlarda dil anlamadan söz ettiğimizde, insan iletişimine yakın bir şeyden bahsetmiyoruz; bunun yerine bazı sözcükleri alıp önemli ayrıntıları çıkarmaktan bahsediyoruz.

İnsanlar olarak dili gerçekten düşünmeden anlarız. Başka bir insandan "Taylor Swift'in en yeni albümünü çalmasını" isteseydim, ne demek istediğimi içgüdüsel olarak anlardı. Bilgisayar için bu daha zordur. Konuşmadan metne dönüştürülen sözcükleri alıp aşağıdaki bilgileri çıkarması gerekir:

* Müzik çalınması gerekiyor
* Müzik, Taylor Swift adlı sanatçıya ait
* Belirli müzik, sırayla çalınan birden fazla parçadan oluşan bir albüm
* Taylor Swift'in birçok albümü var; bu nedenle albümlerin kronolojik sıraya konması ve en son yayımlananın seçilmesi gerekir

✅ Kahve siparişi verirken veya bir aile üyesinden size bir şey uzatmasını isterken söylediğiniz cümleler gibi başka istek cümleleri düşünün. Cümleyi parçalara ayırıp bilgisayarın anlamak için çıkarması gereken bilgileri belirlemeye çalışın.

Dil anlama modelleri, dilden belirli ayrıntıları çıkarmak üzere eğitilen yapay zekâ modelleridir. Ardından, küçük bir görüntü kümesi kullanarak Özel Görüntü modelinizi eğittiğiniz gibi, aktarım öğrenmesiyle belirli görevler için eğitilirler. Bir modeli alıp anlamasını istediğiniz metni kullanarak eğitebilirsiniz.

## Dil anlama modeli oluşturma

![LUIS logosu](../../../../../translated_images/tr/luis-logo.5cb4f3e88c020ee6.webp)

Cognitive Services'ın bir parçası olan Microsoft dil anlama hizmeti LUIS'i kullanarak dil anlama modelleri oluşturabilirsiniz.

### Görev - yazma kaynağı oluşturma

LUIS'i kullanmak için bir yazma kaynağı oluşturmanız gerekir.

1. Aşağıdaki komutu kullanarak şu konumda bir yazma kaynağı oluşturun: `smart-timer` kaynak grubunuzda:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Şunu değiştirin: `<location>` kaynak grubunu oluştururken kullandığınız konumla değiştirin.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > farklı bir bölge seçin.

    This will create a free-tier LUIS authoring resource.

### Görev - dil anlama uygulaması oluşturma

1. Tarayıcınızda LUIS portalını şu adresten açın: [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) ve Azure için kullandığınız hesabın aynısıyla oturum açın.

1. Azure aboneliğinizi seçmek için iletişim kutusundaki yönergeleri izleyin, ardından `smart-timer-luis-authoring` az önce oluşturduğunuz kaynağı seçin.

1. listesinden *Konuşma uygulamaları* öğesini seçin, ardından yeni bir uygulama oluşturmak için **Yeni uygulama** düğmesini seçin. Yeni uygulamaya bir ad verin: `smart-timer`ve *Kültür* ayarını dilinize göre yapın.

    > 💁 Tahmin kaynağı için bir alan bulunur. Yalnızca tahmin için ikinci bir kaynak oluşturabilirsiniz, ancak ücretsiz yazma kaynağı ayda 1.000 tahmine izin verir ve bu da geliştirme için yeterli olmalıdır; dolayısıyla bu alanı boş bırakabilirsiniz.

1. Dil anlama modelini eğitmek için uygulamanızı oluşturduktan sonra açılan kılavuzu okuyarak izlemeniz gereken adımları öğrenin. İşiniz bitince kılavuzu kapatın.

## Amaçlar ve varlıklar

Dil anlama şu kavramlara dayanır: *amaçlar* ve *varlıklar*. Amaçlar, sözcüklerin ne ifade ettiğini belirtir; örneğin müzik çalma, zamanlayıcı ayarlama veya yemek siparişi verme. Varlıklar ise amacın neye gönderme yaptığını belirtir; örneğin albüm, zamanlayıcının süresi veya yemek türü. Modelin yorumladığı her cümlede en az bir amaç ve isteğe bağlı olarak bir veya daha fazla varlık bulunmalıdır.

Bazı örnekler:

| Cümle                                            | Amaç           | Varlıklar                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Taylor Swift'in en yeni albümünü çal"             | *müzik çal*     | *Taylor Swift'in en yeni albümü*         |
| "3 dakikalık zamanlayıcı ayarla"                              | *zamanlayıcı ayarla*    | *3 dakika*                                |
| "Zamanlayıcımı iptal et"                                   | *zamanlayıcıyı iptal et* | Yok                                       |
| "3 büyük ananaslı pizza ve bir Sezar salatası sipariş et" | *yemek sipariş et*     | *3 büyük ananaslı pizza*, *Sezar salatası* |

✅ Daha önce düşündüğünüz cümlelerde amaç ne olurdu ve hangi varlıklar bulunurdu?

LUIS'i eğitmek için önce varlıkları ayarlarsınız. Bunlar sabit bir terim listesi olabilir veya metinden öğrenilebilir. Örneğin menünüzdeki yiyeceklerin sabit bir listesini, her sözcüğün farklı biçimleriyle birlikte sağlayabilirsiniz (veya eş anlamlılarıyla) her sözcüğün; örneğin *egg plant* ve *aubergine* sözcüklerinin *aubergine*. LUIS'te ayrıca sayılar ve konumlar gibi kullanıma hazır varlıklar bulunur.

Bir zamanlayıcı ayarlamak için, süreyi belirtmek üzere kullanıma hazır sayı varlıklarını kullanan bir varlık ve dakika ile saniye gibi birimleri belirten başka bir varlık oluşturabilirsiniz. Tekil ve çoğul biçimleri kapsamak için her birimin birden fazla biçimi olur; örneğin dakika ve dakikalar.

Varlıkları tanımladıktan sonra amaçları oluşturursunuz. Model bunları, sağladığınız örnek cümlelere göre öğrenir (bunlar ifade olarak bilinir). Örneğin, bir *zamanlayıcı ayarla* amacı için şu cümleleri sağlayabilirsiniz:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Ardından LUIS'e bu cümlelerin hangi bölümlerinin varlıklara karşılık geldiğini söylersiniz:

![Varlıklara ayrılmış "1 dakika 12 saniyeye zamanlayıcı ayarla" cümlesi](../../../../../translated_images/tr/sentence-as-intent-entities.301401696f992259.webp)

Cümlenin `set a timer for 1 minute and 12 seconds` amacı `set timer`. Ayrıca her biri 2 değere sahip 2 varlık içerir:

|            | süre | birim   |
| ---------- | ---: | ------ |
| 1 dakika   | 1    | dakika |
| 12 saniye | 12   | saniye |

İyi bir model eğitmek için, birinin aynı şeyi isteyebileceği birçok farklı biçimi kapsayan çeşitli örnek cümlelere ihtiyacınız vardır.

> 💁 Her yapay zekâ modelinde olduğu gibi, eğitim için ne kadar fazla ve ne kadar doğru veri kullanırsanız model o kadar iyi olur.

✅ Aynı şeyi bir insandan anlayış bekleyerek farklı şekillerde nasıl isteyebileceğinizi düşünün.

### Görev - dil anlama modeline varlık ekleme

Zamanlayıcı için 2 varlık eklemeniz gerekir: biri zaman birimi için (dakika veya saniye), diğeri dakika ya da saniye sayısı için.

LUIS portalını kullanma yönergelerini şu belgede bulabilirsiniz: [Microsoft Docs'taki LUIS portalında uygulamanızı oluşturma hızlı başlangıç kılavuzu](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUIS portalında *Varlıklar* sekmesini seçin ve *sayı* kullanıma hazır varlığını, **Kullanıma hazır varlık ekle** düğmesini ve ardından *sayı* öğesini listeden seçerek ekleyin.

1. Şu düğmeyi kullanarak zaman birimi için yeni bir varlık oluşturun: **Oluştur** düğmesi. Varlığa şu adı verin: `time unit` ve türünü şu şekilde ayarlayın: *Liste*. Şu öğeler için değerler ekleyin: `minute` ve `second` öğelerini şu listeye ekleyin: *Normalleştirilmiş değerler* tekil ve çoğul biçimleri de *eş anlamlılar* listesine ekleyin. Her eş anlamlıyı ekledikten sonra `return` düğmesine basarak listeye ekleyin.

    | Normalleştirilmiş değer | Eş anlamlılar        |
    | ---------------- | --------------- |
    | dakika           | dakika, dakikalar |
    | saniye           | saniye, saniyeler |

### Görev - dil anlama modeline amaç ekleme

1. sekmesinden *Amaçlar* sekmesini seçin ve yeni bir amaç oluşturmak için **Oluştur** düğmesini seçin. Bu amaca şu adı verin: `set timer`.

1. Örneklere, dakika ve saniyeleri ayrı ayrı veya birlikte kullanarak zamanlayıcı ayarlamanın farklı yollarını girin. Örnekler:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Modelin her iki biçimi de öğrenmesi için sayıları sözcüklerle ve rakamlarla karışık kullanın.

1. Her örneği girdikçe LUIS varlıkları algılamaya başlar ve bulduğu varlıkların altını çizip etiketler.

    ![LUIS'in altını çizdiği sayıları ve zaman birimlerini içeren örnekler](../../../../../translated_images/tr/luis-intent-examples.25716580b2d2723c.webp)

### Görev - modeli eğitme ve test etme

1. Varlıklar ve amaçlar yapılandırıldıktan sonra, modeli şu düğmeyle eğitebilirsiniz: **Eğit** üst menüdeki düğme. Bu düğmeyi seçtiğinizde model birkaç saniye içinde eğitilmelidir. Eğitim sırasında düğme gri görünür, işlem tamamlandığında yeniden etkinleşir.

1. Üst menüden **Test et** düğmesini seçerek dil anlama modelini test edin. Şu tür bir metin girin: `set a timer for 5 minutes and 4 seconds` ve Enter tuşuna basın. Cümle, yazdığınız metin kutusunun altındaki bir kutuda görünür; onun altında da *en üstteki amaç*, veya en yüksek olasılıkla algılanan amaç yer alır. Bu, `set timer`olmalıdır. Amaç adının ardından, algılanan amacın doğru olma olasılığı gösterilir.

1. Sonuçların ayrıntılarını görmek için **İncele** seçeneğini belirleyin. Algılanan varlıkların listeleriyle birlikte en yüksek puanlı amacı ve yüzde cinsinden olasılığını görürsünüz.

1. Test etmeyi bitirdiğinizde *Test* bölmesini kapatın.

### Görev - modeli yayımlama

Bu modeli koddan kullanmak için yayımlamanız gerekir. LUIS'te yayımlarken test için hazırlık ortamında veya tam sürüm için üretim ortamında yayımlayabilirsiniz. Bu derste hazırlık ortamı uygundur.

1. LUIS portalında **Yayımla** düğmesini üst menüden seçin.

1. Şunlardan emin olun: *Hazırlık yuvası* seçili; ardından **Bitti**. düğmesini seçin. Uygulama yayımlandığında bir bildirim görürsünüz.

1. Bunu curl kullanarak test edebilirsiniz. curl komutunu oluşturmak için üç değere ihtiyacınız var: uç nokta, uygulama kimliği (Uygulama Kimliği) ve bir API anahtarı. Bunlara üst menüden seçilebilen **YÖNET** sekmesinden erişebilirsiniz.

    1. şu bölümünden: *Ayarlar* bölümünden Uygulama Kimliğini kopyalayın

    1. şu bölümünden: *Azure Kaynakları* bölümünden *Yazma Kaynağı*, öğesini seçip *Birincil Anahtar* ve *Uç Nokta URL'sini*

1. komut isteminizde veya terminalinizde aşağıdaki curl komutunu çalıştırın:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Şunu değiştirin: `<endpoint url>` ile, şu konumda bulunan Uç Nokta URL'sini kullanın: *Azure Kaynakları* bölüm.

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Bu çağrının çıktısı; sorguyu, en üst intent'i ve türe göre ayrılmış varlıkların listesini ayrıntılandıran bir JSON belgesi olacaktır.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    Yukarıdaki JSON, şu ifadeyle sorgulama yapıldığında elde edildi: `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Dil anlama modelini kullanma

Yayımlandıktan sonra LUIS modeli koddan çağrılabilir. Önceki derslerde telemetri göndererek ve komutları dinleyerek bulut hizmetleriyle iletişimi yönetmek için bir IoT Hub kullandınız. Bu işlem oldukça eşzamansızdır: telemetri gönderildikten sonra kodunuz bir yanıt beklemez ve bulut hizmeti çalışmıyorsa bunu bilemezsiniz.

Akıllı bir zamanlayıcı için hemen yanıt almak istiyoruz; böylece kullanıcıya zamanlayıcının ayarlandığını bildirebilir veya bulut hizmetlerinin kullanılamadığını belirtebiliriz. Bunu yapmak için IoT cihazımız, IoT Hub'a güvenmek yerine doğrudan bir web uç noktasını çağıracaktır.

IoT cihazından LUIS'i çağırmak yerine farklı türde bir tetikleyiciyle, yani HTTP tetikleyicisiyle sunucusuz kod kullanabilirsiniz. Bu sayede işlev uygulamanız REST isteklerini dinleyip yanıt verebilir. Bu işlev, cihazınızın çağırabileceği bir REST uç noktası olacaktır.

> 💁 LUIS'i doğrudan IoT cihazınızdan çağırabilirsiniz; ancak sunucusuz kod gibi bir çözüm kullanmak daha iyidir. Böylece çağırdığınız LUIS uygulamasını değiştirmek istediğinizde (örneğin daha iyi bir model eğittiğinizde veya farklı bir dilde model eğittiğinizde) binlerce, hatta milyonlarca IoT cihazına kodu yeniden dağıtmak yerine yalnızca bulut kodunuzu güncellemeniz yeterli olur.

### Görev - sunucusuz bir işlev uygulaması oluşturma

1. Adı `smart-timer-trigger`olan bir Azure Functions uygulaması oluşturun ve bunu VS Code'da açın

1. Bu uygulamaya şu adı taşıyan bir HTTP tetikleyicisi ekleyin: `speech-trigger` VS Code terminalinde aşağıdaki komutu çalıştırarak:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Bu işlem, adı `text-to-timer`.

1. olan bir HTTP tetikleyicisi oluşturacaktır. İşlev uygulamasını çalıştırarak HTTP tetikleyicisini test edin. Çalıştığında çıktıda listelenen uç noktayı göreceksiniz:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Bunu, şu adresi yükleyerek test edin: [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL'yi tarayıcınızda açın.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Görev - dil anlama modelini kullanma

1. LUIS SDK'sı bir Pip paketi üzerinden kullanılabilir. Bu pakete bağımlılık eklemek için `requirements.txt` dosyasına aşağıdaki satırı ekleyin:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. VS Code terminalinde sanal ortamın etkin olduğundan emin olun ve Pip paketlerini yüklemek için aşağıdaki komutu çalıştırın:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Hata alırsanız aşağıdaki komutla pip'i yükseltmeniz gerekebilir:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. LUIS API Anahtarınız, Uç Nokta URL'niz ve Uygulama Kimliğiniz için yeni girdileri, LUIS portalının `local.settings.json` dosyasına, **MANAGE** sekmesinden ekleyin:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Şunu `<endpoint url>` yerine, *Azure Resources* bölümündeki **MANAGE** sekmesinde bulunan Uç Nokta URL'sini yazın. Bu değer `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. aşağıdaki içe aktarmaları `__init__.py` dosyasına ekleyin:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Bu işlem bazı sistem kitaplıklarının yanı sıra LUIS ile etkileşim kurmaya yarayan kitaplıkları da içe aktarır.

1. Dosyanın `main` yöntemindeki içeriği silin ve aşağıdaki kodu ekleyin:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Bu işlem, LUIS uygulamanız için `local.settings.json` dosyasına eklediğiniz değerleri yükler, API anahtarınızla bir kimlik bilgileri nesnesi oluşturur ve ardından LUIS uygulamanızla etkileşim kurmak için bir LUIS istemci nesnesi oluşturur.

1. Bu HTTP tetikleyicisi, anlaşılması gereken metin JSON olarak iletilerek çağrılacaktır. Metin, adı `text`olan bir özellikte bulunur. Aşağıdaki kod, değeri HTTP isteğinin gövdesinden çıkarır ve konsola kaydeder. Bu kodu `main` işlevine ekleyin:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. LUIS'ten tahmin istemek için tahmin edilecek metni içeren bir JSON belgesi olan tahmin isteği gönderilir. Aşağıdaki kodla bu isteği oluşturun:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Bu istek daha sonra, uygulamanızın yayımlandığı hazırlama yuvası kullanılarak LUIS'e gönderilebilir:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Tahmin yanıtı, tahmin puanı en yüksek olan intent'i (en üst intent'i) ve varlıkları içerir. En üst intent `set timer`ise, zamanlayıcı için gereken süreyi elde etmek üzere varlıklar okunabilir:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Varlıklar `number` bir sayı dizisi olacaktır. Örneğin, *"Dört dakika 17 saniyelik bir zamanlayıcı ayarla."*, dediyseniz, `number` dizisi 4 ve 17 olmak üzere 2 tam sayı içerir.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Bu kod ayrıca zamanlayıcının saniye cinsinden toplam süresi için bir sayaç tanımlar. Bu sayaç, varlıklardaki değerlerle doldurulacaktır.

1. Varlıklar birbiriyle ilişkilendirilmemiştir; ancak bazı varsayımlarda bulunabiliriz. Söylenme sırasına göre dizilirler, dolayısıyla dizideki konum, hangi sayının hangi zaman birimine karşılık geldiğini belirlemek için kullanılabilir. Örneğin:

    * *"30 saniyelik bir zamanlayıcı ayarla"* - bu, bir sayı içerecektir: `30`ve bir zaman birimi: `second` dolayısıyla tek sayı, tek zaman birimiyle eşleşecektir.
    * *"2 dakika 30 saniyelik bir zamanlayıcı ayarla"* - bu, iki sayı içerecektir: `2` ve `30`ve iki zaman birimi: `minute` ve `second` dolayısıyla ilk sayı ilk zaman birimini, yani (2 dakikayı,)ikinci sayı ise ikinci zaman birimini, yani (30 saniyeyi).

    Aşağıdaki kod, sayı varlıklarındaki öğe sayısını alır ve bunu her diziden önce ilk öğeyi, ardından ikinci öğeyi ve böyle devamını çıkarmak için kullanır. Bunu `if` bloğunun içine ekleyin.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Şu ifade için: *"Dört dakika 17 saniyelik bir zamanlayıcı ayarla."*, bu işlem iki kez döngüye girerek aşağıdaki değerleri verir:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Bu döngünün içinde, sayıyı ve zaman birimini kullanarak zamanlayıcının toplam süresini hesaplayın; her dakika için 60 saniye, saniyeler içinse belirtilen saniye sayısını ekleyin.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Varlıklar üzerindeki bu döngünün dışında, zamanlayıcının toplam süresini kaydedin:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Saniye cinsinden değer, işlevden bir HTTP yanıtı olarak döndürülmelidir. `if` bloğunun sonuna aşağıdakileri ekleyin:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Bu kod, zamanlayıcının toplam saniye sayısını içeren bir yük oluşturur, bunu JSON dizgesine dönüştürür ve çağrının başarılı olduğu anlamına gelen 200 durum koduyla bir HTTP sonucu olarak döndürür.

1. Son olarak, `if` bloğunun dışında, intent'in tanınmaması durumunu bir hata kodu döndürerek ele alın:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404, *bulunamadı*.

1. İşlev uygulamasını çalıştırın ve curl kullanarak test edin.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Şunu `<text>` isteğinizin metniyle değiştirin; örneğin `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    curl çağrısı aşağıdakini döndürür:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Zamanlayıcının saniye cinsinden süresi `"seconds"` değerindedir.

> 💁 Bu kodu [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) klasöründe bulabilirsiniz.

### Görev - işlevinizi IoT cihazınızın kullanımına açma

1. IoT cihazınızın REST uç noktanızı çağırabilmesi için URL'yi bilmesi gerekir. Daha önce uç noktaya erişirken `localhost`kullanmıştınız; bu, yerel makinenizdeki REST uç noktalarına erişmek için kullanılan bir kısayoldur. IoT cihazınızın erişebilmesi için uygulamayı buluta yayımlamanız veya yerel olarak erişmek üzere IP adresinizi kullanmanız gerekir.

    > ⚠️ Wio Terminal kullanıyorsanız işlev uygulamasını yerel olarak çalıştırmak daha kolaydır; çünkü daha önce yaptığınız şekilde işlev uygulamasını dağıtmanızı engelleyen kitaplık bağımlılıkları olacaktır. İşlev uygulamasını yerel olarak çalıştırın ve bilgisayarınızın IP adresi üzerinden erişin. Buluta dağıtmak isterseniz, bunu nasıl yapacağınızla ilgili bilgiler sonraki bir derste verilecektir.

    * Functions uygulamasını yayımlayın - işlev uygulamanızı buluta yayımlamak için önceki derslerdeki yönergeleri izleyin. Yayımlandıktan sonra URL şu biçimde olacaktır: `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`; burada `<APP_NAME>` işlev uygulamanızın adı olacaktır. Yerel ayarlarınızı da yayımladığınızdan emin olun.

      HTTP tetikleyicileri varsayılan olarak bir işlev uygulaması anahtarıyla korunur. Bu anahtarı almak için aşağıdaki komutu çalıştırın:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Şu girdinin değerini kopyalayın: `default` bölümündeki `functionKeys` girdisini.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Bu anahtarın URL'ye sorgu parametresi olarak eklenmesi gerekir; dolayısıyla son URL şu biçimde olacaktır: `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`; burada `<APP_NAME>` işlev uygulamanızın adı,  `<FUNCTION_KEY>` ise varsayılan işlev anahtarınız olacaktır.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Uç noktayı curl kullanarak erişip test edin.

---

## 🚀 Meydan Okuma

Aynı şeyi, örneğin bir zamanlayıcı ayarlamayı, istemenin birçok yolu vardır. Bunu yapmanın farklı yollarını düşünün ve bunları LUIS uygulamanızda örnek olarak kullanın. Zamanlayıcı isteğinin farklı şekillerini modelinizin ne kadar iyi karşılayabildiğini görmek için bunları test edin.

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Gözden Geçirme ve Bireysel Çalışma

* LUIS ve özellikleri hakkında daha fazlasını şu adreste okuyun: [Dil Anlama (LUIS) Microsoft Docs'taki belgeler sayfası](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Dil anlama hakkında daha fazlasını şu adreste okuyun: [Wikipedia'daki doğal dil anlama sayfası](https://wikipedia.org/wiki/Natural-language_understanding)
* HTTP tetikleyicileri hakkında daha fazlasını şu belgelerde okuyun: [Microsoft Docs'taki Azure Functions HTTP tetikleyicisi belgeleri](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Ödev

[Zamanlayıcıyı iptal et](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
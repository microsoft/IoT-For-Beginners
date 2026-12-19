# Konum verilerini görselleştirme

![Bu dersin çizim notu özeti](../../../../../translated_images/tr/lesson-13.a259db1485021be7.webp)

> Çizim notu: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu video, bu derste ele alınacak bir hizmet olan Azure Maps with IoT'ye genel bir bakış sunuyor.

[![Azure Maps - Microsoft Azure Kurumsal Konum Platformu](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Giriş

Son derste, sunucusuz kod kullanarak sensörlerinizden aldığınız GPS verilerini buluta, bir depolama kapsayıcısına nasıl kaydedeceğinizi öğrendiniz. Şimdi bu noktaları bir Azure haritasında nasıl görselleştireceğinizi keşfedeceksiniz. Bir web sayfasında harita oluşturmayı, GeoJSON veri biçimini ve yakalanan tüm GPS noktalarını haritanıza çizmek için bu biçimi nasıl kullanacağınızı öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Veri görselleştirme nedir?](#what-is-data-visualization)
* [Harita hizmetleri](#map-services)
* [Azure Maps kaynağı oluşturma](#create-an-azure-maps-resource)
* [Bir web sayfasında harita gösterme](#show-a-map-on-a-web-page)
* [GeoJSON biçimi](#the-geojson-format)
* [GeoJSON kullanarak GPS verilerini haritada çizme](#plot-gps-data-on-a-map-using-geojson)

> 💁 Bu derste az miktarda HTML ve JavaScript kullanılacak. HTML ve JavaScript kullanarak web geliştirme hakkında daha fazla bilgi edinmek isterseniz şu kaynağa göz atın: [Yeni başlayanlar için web geliştirme](https://github.com/microsoft/Web-Dev-For-Beginners).

## Veri görselleştirme nedir?

Adından da anlaşılacağı gibi veri görselleştirme, insanların verileri daha kolay anlamasını sağlayacak biçimlerde görselleştirmekle ilgilidir. Genellikle çizelge ve grafiklerle ilişkilendirilir; ancak insanların verileri yalnızca daha iyi anlamalarına değil, karar vermelerine de yardımcı olmak için verileri resimlerle ifade etmenin her türlüsünü kapsar.

Basit bir örnek ele alalım: Çiftlik projesinde toprak nemi değerlerini yakalamıştınız. 1 Haziran 2021 günü her saat başı yakalanan toprak nemi verilerinin tablosu şöyle olabilir:

| Tarih             | Ölçüm |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Bir insanın bu verileri anlaması zor olabilir. Anlam ifade etmeyen sayılardan oluşan bir yığın söz konusu. Bu verileri görselleştirmenin ilk adımı olarak bunları bir çizgi grafiğine aktarabilirsiniz:

![Yukarıdaki verilerin çizgi grafiği](../../../../../translated_images/tr/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Bu grafik, toprak nemi ölçümü 450 olduğunda otomatik sulama sisteminin ne zaman açıldığını gösteren bir çizgi eklenerek daha da geliştirilebilir:

![450 seviyesinde çizgi bulunan toprak nemi çizgi grafiği](../../../../../translated_images/tr/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Bu grafik, toprak nemi seviyelerinin ne olduğunu ve sulama sisteminin hangi noktalarda açıldığını hızla gösteriyor.

Verileri görselleştirmek için kullanılan tek araç grafikler değildir. Hava durumunu izleyen IoT cihazlarının web veya mobil uygulamaları; bulutlu günler için bulut simgesi, yağmurlu günler için yağmur bulutu gibi sembollerle hava koşullarını görselleştirebilir. Verileri görselleştirmenin ciddi ya da eğlenceli sayısız yolu vardır.

✅ Verilerin görselleştirildiği yöntemleri düşünün. Hangi yöntemler en anlaşılır olanlardı ve en hızlı karar vermenizi sağladı?

En iyi görselleştirmeler, insanların hızlıca karar vermesini sağlar. Örneğin, endüstriyel makinelerden alınan her tür ölçümü gösteren bir gösterge panelini anlamak zordur; ancak bir şeyler ters gittiğinde yanıp sönen kırmızı bir ışık, kişinin karar vermesini sağlar. Bazen en iyi görselleştirme yanıp sönen bir ışıktır!

GPS verileriyle çalışırken en anlaşılır görselleştirme, verileri bir haritada göstermektir. Örneğin, teslimat kamyonlarını gösteren bir harita, bir işleme tesisindeki çalışanların kamyonların ne zaman varacağını görmesine yardımcı olabilir. Bu harita kamyonların yalnızca mevcut konumlarının resimlerini göstermekle kalmayıp, kamyonun içeriği hakkında da bilgi veriyorsa tesisteki çalışanlar buna göre plan yapabilir. Yakındaki bir soğutmalı kamyonu gördüklerinde buzdolabında yer hazırlamaları gerektiğini bilirler.

## Harita hizmetleri

Haritalarla çalışmak ilgi çekici bir uğraştır ve Bing Maps, Leaflet, Open Street Maps ve Google Maps gibi birçok seçenek vardır. Bu derste, [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) hakkında bilgi edinecek ve GPS verilerinizi nasıl görüntüleyebileceğini öğreneceksiniz.

![Azure Maps logosu](../../../../../translated_images/tr/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps, “web ve mobil uygulamalara coğrafi bağlam sağlamak için güncel harita verilerini kullanan bir jeo-uzamsal hizmetler ve SDK koleksiyonudur.” Geliştiricilere; önerilen trafik rotaları sağlama, trafik olayları hakkında bilgi verme, iç mekân navigasyonu, arama özellikleri, yükseklik bilgileri ve hava durumu hizmetleri gibi işlevleri yerine getirebilen güzel, etkileşimli haritalar oluşturma araçları sunulur.

✅ Bazı [harita kodu örneklerini](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

deneyin. Haritaları boş bir tuval, döşemeler, uydu görüntüleri, üzerine yollar eklenmiş uydu görüntüleri, çeşitli gri tonlamalı haritalar, yüksekliği göstermek için gölgeli rölyef içeren haritalar, gece görünümü haritaları ve yüksek kontrastlı haritalar olarak görüntüleyebilirsiniz. Haritalarınızı [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)ile tümleştirerek gerçek zamanlı güncellemeler alabilirsiniz. Haritanın dokunma, sürükleme ve tıklama gibi olaylara tepki vermesini sağlayan çeşitli denetimleri etkinleştirerek haritalarınızın davranışını ve görünümünü kontrol edebilirsiniz. Haritanızın görünümünü kontrol etmek için baloncuklar, çizgiler, çokgenler, ısı haritaları ve daha fazlasını içeren katmanlar ekleyebilirsiniz. Uygulayacağınız harita stili, SDK seçiminize bağlıdır.

Azure Maps API'lerine şu seçeneklerden yararlanarak erişebilirsiniz: [REST API'si](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK'sı](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)veya mobil uygulama geliştiriyorsanız [Android SDK'sı](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Bu derste, harita çizmek ve sensörünüzün GPS konumunun izini görüntülemek için web SDK'sını kullanacaksınız.

## Azure Maps kaynağı oluşturma

İlk adımınız bir Azure Maps hesabı oluşturmaktır.

### Görev - Azure Maps kaynağı oluşturma

1. Azure Maps kaynağını `gps-sensor` kaynak grubunuzda oluşturmak için Terminal'inizden veya Komut İstemi'nden aşağıdaki komutu çalıştırın:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Bu işlem, `gps-sensor`adında bir Azure Maps kaynağı oluşturur. Kullanılan katman `S1`katmanıdır. Bu, çeşitli özellikler içeren ücretli bir katmandır; ancak ücretsiz olarak cömert miktarda çağrı hakkı sunar.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Harita kaynağı için bir API anahtarına ihtiyacınız olacak. Bu anahtarı almak için aşağıdaki komutu kullanın:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Şunun `PrimaryKey` değerinin bir kopyasını alın.

## Bir web sayfasında harita gösterme

Şimdi sıradaki adıma geçip haritanızı bir web sayfasında görüntüleyebilirsiniz. Küçük web uygulamanız için yalnızca bir `html` dosya kullanacağız; üretim veya ekip ortamında web uygulamanızın büyük olasılıkla daha fazla bileşeni olacağını unutmayın!

### Görev - bir web sayfasında harita gösterme

1. Yerel bilgisayarınızda bir klasör oluşturup içine index.html adlı bir dosya ekleyin. Haritayı içerecek HTML işaretlemesini ekleyin:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    Harita, `myMap` `div`içinde yüklenecek. Birkaç stil, sayfanın genişliği ve yüksekliği boyunca uzanmasını sağlar.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Açılış `<head>` etiketinin altına, harita görüntüsünü kontrol etmek için harici bir stil sayfası ve davranışını yönetmek için Web SDK'sından harici bir betik ekleyin:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Bu stil sayfası haritanın görünümüne ilişkin ayarları içerir; betik dosyası da haritayı yükleyen kodu içerir. Bu kodu eklemek, C++ başlık dosyalarını eklemeye veya Python modüllerini içe aktarmaya benzer.

1. Bu betiğin altına haritayı başlatacak bir betik bloğu ekleyin.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Şunu `<subscription_key>` Azure Maps hesabınızın API anahtarıyla değiştirin.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/tr/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Web uygulamalarıyla yerel olarak çalışmanın daha iyi bir yolu [http-server](https://www.npmjs.com/package/http-server)kurmaktır. Bu aracı kullanmadan önce [node.js](https://nodejs.org/) ve [npm](https://www.npmjs.com/) yüklenmiş olmalıdır. Bu araçlar yüklendikten sonra `index.html` dosyanızın bulunduğu konuma gidip `http-server`yazabilirsiniz. Web uygulaması yerel bir web sunucusunda açılır [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON biçimi

Haritanın görüntülendiği web uygulamanız hazır olduğuna göre, depolama hesabınızdan GPS verilerini alıp haritanın üzerine bir işaretçi katmanı olarak görüntülemeniz gerekiyor. Bunu yapmadan önce Azure Maps'in gerektirdiği [GeoJSON](https://wikipedia.org/wiki/GeoJSON) biçimine göz atalım.

[GeoJSON](https://geojson.org/) coğrafi verilere özel işlemler için tasarlanmış biçimlendirme kurallarına sahip, açık standartlı bir JSON belirtimidir. Örnek verileri kullanarak denemeler yapmak için [geojson.io](https://geojson.io)hakkında bilgi edinebilirsiniz. Bu araç, GeoJSON dosyalarında hata ayıklamak için de kullanışlıdır.

Örnek GeoJSON verileri şöyle görünür:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Özellikle ilgi çekici olan nokta, verilerin bir `Feature` olarak iç içe yerleştirilme biçimidir; bu, bir `FeatureCollection`içindedir. Bu nesnenin içinde `geometry` bulunur ve `coordinates` enlem ile boylamı belirtir.

✅ geoJSON'unuzu oluştururken nesnedeki `latitude` ve `longitude` sırasına dikkat edin; aksi takdirde noktalar olması gereken yerde görünmez! GeoJSON, noktalar için verileri `lon,lat` sırasında değil, `lat,lon`.

`Geometry` farklı türlerde olabilir; örneğin tek bir nokta veya çokgen. Bu örnekte, boylam ve enlem koordinatları belirtilmiş bir noktadır.

✅ Azure Maps, standart GeoJSON'un yanı sıra bazı [gelişmiş özellikleri](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) de destekler; bunlar arasında daireler ve diğer geometrileri çizme olanağı da bulunur.

## GeoJSON kullanarak GPS verilerini haritada çizme

Artık önceki derste oluşturduğunuz depolama alanındaki verileri kullanmaya hazırsınız. Hatırlatma olarak, veriler blob depolamada bir dizi dosya biçiminde saklanıyor; bu nedenle dosyaları alıp Azure Maps'in kullanabilmesi için ayrıştırmanız gerekecek.

### Görev - depolamayı bir web sayfasından erişilecek şekilde yapılandırma

Verileri almak için depolama alanınıza bir çağrı yaptığınızda, tarayıcınızın konsolunda hatalar oluştuğunu görmek sizi şaşırtabilir. Bunun nedeni, depolama alanınızda [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ayarlarını, harici web uygulamalarının verilerinizi okumasına izin verecek şekilde yapmanız gerekmesidir.

> 🎓 CORS, "Cross-Origin Resource Sharing" (Siteler Arası Kaynak Paylaşımı) anlamına gelir ve güvenlik nedeniyle genellikle Azure'da açıkça ayarlanmalıdır. Beklemediğiniz sitelerin verilerinize erişmesini engeller.

1. CORS'u etkinleştirmek için aşağıdaki komutu çalıştırın:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Şunu `<storage_name>` depolama hesabınızın adıyla değiştirin. Şunu `<key1>` depolama hesabınızın hesap anahtarıyla değiştirin.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Görev - GPS verilerini depolama alanından yükleme

1. İçeriğinin tamamını `init` işlevini aşağıdaki kodla değiştirin:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Şunu `<storage_name>` depolama hesabınızın adıyla değiştirin. Şunu `<subscription_key>` Azure Maps hesabınızın API anahtarıyla değiştirin.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Şu `loadJSON` işlevini, `init` işlevinin altındaki betik bloğunuza ekleyin:

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Bu işlev, JSON verilerini ayrıştırmak ve bunları GeoJSON biçiminde enlem ve boylam koordinatları olarak okunabilir hâle getirmek için fetch yordamı tarafından çağrılır.
    Ayrıştırıldıktan sonra veriler bir GeoJSON `Feature`öğesinin parçası olarak ayarlanır. Harita başlatılır ve verilerinizin çizdiği yol boyunca küçük baloncuklar görünür:

1. HTML sayfasını tarayıcınızda açın. Harita yüklendikten sonra depolama alanındaki tüm GPS verileri yüklenir ve haritada gösterilir.

    ![Seattle yakınlarındaki Saint Edward Eyalet Parkı haritası; parkın kenarı boyunca uzanan bir yolu gösteren daireler](../../../../../translated_images/tr/map-path.896832e72dc696ff.webp)

> 💁 Bu kodu [kod](../../../../../3-transport/lessons/3-visualize-location-data/code) klasöründe bulabilirsiniz.

---

## 🚀 Meydan Okuma

Haritada statik verileri işaretçiler olarak görüntülemek kullanışlıdır. Zaman damgalı json dosyalarını kullanarak animasyon eklemek ve işaretçilerin zaman içindeki yolunu göstermek için bu web uygulamasını geliştirebilir misiniz? Haritalarda animasyon kullanımıyla ilgili [bazı örnekleri](https://azuremapscodesamples.azurewebsites.net/) burada bulabilirsiniz.

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Gözden Geçirme ve Bireysel Çalışma

Azure Maps, IoT cihazlarıyla çalışmak için özellikle kullanışlıdır.

* Kullanım alanlarından bazılarını [Microsoft Docs'taki Azure Maps belgelerinde](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Harita oluşturma ve ara noktalar hakkındaki bilginizi [Microsoft Learn'deki Azure Maps ile ilk rota bulma uygulamanızı oluşturun adlı kendi hızınızda ilerleyebileceğiniz öğrenme modülüyle](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Ödev

[Uygulamanızı dağıtın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
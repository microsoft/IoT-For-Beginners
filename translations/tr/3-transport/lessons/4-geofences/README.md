# Geofence'ler

![Bu dersin çizim notu özeti](../../../../../translated_images/tr/lesson-14.63980c5150ae3c15.webp)

> Çizim notu: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

Bu videoda geofence'ler ve Azure Maps'te bunların nasıl kullanılacağı özetleniyor; bu derste şu konular ele alınacak:

[![Microsoft Developer IoT programında Azure Maps ile geofencing](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Giriş

Son 3 derste IoT'yi kullanarak çiftliğinizden işleme merkezine ürünlerinizi taşıyan kamyonların konumunu belirlediniz. GPS verilerini topladınız, depolanmaları için buluta gönderdiniz ve bir harita üzerinde görselleştirdiniz. Tedarik zincirinizin verimliliğini artırmak için atacağınız bir sonraki adım, kamyon işleme merkezine varmak üzereyken bir uyarı almaktır. Böylece boşaltma ekibi, araç gelir gelmez forkliftleri ve diğer ekipmanlarıyla hazır olabilir. Bu sayede yükü hızlıca boşaltabilirler; siz de kamyonun ve sürücünün beklemesi için ödeme yapmazsınız.

Bu derste geofence'leri, yani işleme merkezine arabayla 2 dakikalık mesafedeki alan gibi tanımlanmış coğrafi bölgeleri öğrenecek ve GPS koordinatlarının bir geofence'in içinde mi dışında mı olduğunu test edeceksiniz. Böylece GPS sensörünüzün bir alana varıp varmadığını veya alandan ayrılıp ayrılmadığını görebilirsiniz.

Bu derste şunları ele alacağız:

* [Geofence'ler nedir?](#what-are-geofences)
* [Bir geofence tanımlama](#defining-a-geofence)
* [Noktaları bir geofence'e göre test etme](#testing-points-against-a-geofence)
* [Sunucusuz koddan geofence'leri kullanma](#use-geofences-from-serverless-code)

> 🗑 Bu proje kapsamındaki son ders bu olduğundan, dersi ve ödevi tamamladıktan sonra bulut hizmetlerinizi temizlemeyi unutmayın. Ödevi tamamlamak için bu hizmetlere ihtiyacınız olacak; bu nedenle önce ödevi tamamladığınızdan emin olun.
>
> Gerekirse bunun nasıl yapılacağına ilişkin yönergeler için [projenizi temizleme kılavuzuna](../../../clean-up.md) bakın.

## Geofence'ler nedir?

Geofence, gerçek dünyadaki bir coğrafi bölgenin sanal sınırıdır. Geofence'ler, bir nokta ve yarıçapla tanımlanan daireler olabilir (örneğin bir binanın çevresinde 100 m genişliğinde bir daire)ya da okul bölgesi, şehir sınırları veya üniversite ya da ofis yerleşkesi gibi bir alanı kapsayan bir çokgen olabilir.

![Microsoft şirket mağazasının çevresindeki dairesel bir geofence'i ve Microsoft'un batı kampüsünün çevresindeki çokgen biçimli bir geofence'i gösteren bazı geofence örnekleri](../../../../../translated_images/tr/geofence-examples.172fbc534665769f.webp)

> 💁 Farkında olmadan daha önce geofence kullanmış olabilirsiniz. iOS Anımsatıcılar uygulamasını veya Google Keep'i kullanarak konuma bağlı bir anımsatıcı ayarladıysanız geofence kullanmışsınız demektir. Bu uygulamalar, verilen konuma göre bir geofence oluşturur ve telefonunuz geofence'e girdiğinde sizi uyarır.

Bir aracın geofence'in içinde mi dışında mı olduğunu bilmek istemenizin birçok nedeni olabilir:

* Boşaltmaya hazırlık - Bir aracın tesise vardığına dair bildirim almak, ekibin aracı boşaltmaya hazır olmasını sağlar ve aracın bekleme süresini azaltır. Böylece sürücü, daha az bekleyerek günde daha fazla teslimat yapabilir.
* Vergi uyumluluğu - Yeni Zelanda gibi bazı ülkelerde dizel araçlar için, yalnızca kamuya açık yollarda seyir hâlindeyken aracın ağırlığına göre yol vergisi alınır. Geofence kullanarak çiftlik veya ağaç kesim alanı gibi yerlerdeki özel yollar yerine kamuya açık yollarda yapılan kilometreyi izleyebilirsiniz.
* Hırsızlık takibi - Bir araç çiftlik gibi belirli bir alanda kalması gerekirken geofence'ten çıkarsa çalınmış olabilir.
* Konum uyumluluğu - Bir çalışma sahasının, çiftliğin veya fabrikanın bazı bölümleri; örneğin yapay gübre ve böcek ilacı taşıyan araçların organik ürün yetiştirilen tarlalardan uzak tutulması gibi nedenlerle belirli araçlara kapalı olabilir. Bir geofence'e girilirse araç kurallara uymuyor demektir ve sürücü bilgilendirilebilir.

✅ Geofence'lerin başka hangi amaçlarla kullanılabileceğini düşünebiliyor musunuz?

Son derste GPS verilerini görselleştirmek için kullandığınız hizmet olan Azure Maps, geofence tanımlamanıza ve ardından bir noktanın geofence'in içinde mi dışında mı olduğunu test etmenize olanak tanır.

## Bir geofence tanımlama

Geofence'ler, önceki derste haritaya eklenen noktalarla aynı şekilde GeoJSON kullanılarak tanımlanır. Bu durumda, bir `FeatureCollection` değerlerinden oluşan `Point` yerine, bir `FeatureCollection` içeren `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Çokgen üzerindeki her nokta, bir dizide boylam ve enlem çifti olarak tanımlanır; bu noktalar da şu değer olarak ayarlanan bir dizinin içindedir: `coordinates`Bir `Point` önceki derste, `coordinates` iki değer (enlem ve boylam) içeren bir diziydi; bir `Polygon` ise iki değer (boylam ve enlem) içeren dizilerden oluşan bir dizidir.

> 💁 Unutmayın, GeoJSON noktalar için `longitude, latitude` kullanır; `latitude, longitude`

Çokgen koordinatları dizisindeki öğe sayısı, çokgen üzerindeki nokta sayısından her zaman 1 fazladır; son öğe ilk öğeyle aynıdır ve böylece çokgen kapatılır. Örneğin bir dikdörtgen için 5 nokta olur.

![Koordinatlarıyla birlikte bir dikdörtgen](../../../../../translated_images/tr/polygon-points.302193da381cb415.webp)

Yukarıdaki görselde bir dikdörtgen bulunuyor. Çokgen koordinatları sol üst köşedeki 47,-122 noktasından başlar, ardından sağa 47,-121 noktasına, aşağı 46,-121 noktasına, sonra sağa 46, -122 noktasına ilerler ve ardından başlangıç noktası olan 47, -122'ye geri döner. Böylece çokgenin 5 noktası olur: sol üst, sağ üst, sağ alt, sol alt ve çokgeni kapatmak için yeniden sol üst.

✅ Evinizin veya okulunuzun çevresinde bir GeoJSON çokgeni oluşturmayı deneyin. Şu araçlardan birini kullanın: [GeoJSON.io](https://geojson.io/).

### Görev - geofence tanımlama

Azure Maps'te geofence kullanmak için önce Azure Maps hesabınıza yüklemeniz gerekir. Yükledikten sonra, bir noktayı geofence'e göre test etmek için kullanabileceğiniz benzersiz bir kimlik alırsınız. Azure Maps'e geofence yüklemek için Maps web API'sini kullanmanız gerekir. Azure Maps web API'sini [curl](https://curl.se).

> 🎓 Curl, web uç noktalarına istek göndermek için kullanılan bir komut satırı aracıdır

1. Linux, macOS veya Windows 10'un yeni bir sürümünü kullanıyorsanız curl büyük olasılıkla zaten yüklüdür. Kontrol etmek için terminalinizde veya komut satırınızda aşağıdakini çalıştırın:

    ```sh
    curl --version
    ```

    curl sürüm bilgilerini görmüyorsanız, curl'ü şu adresten yüklemeniz gerekir: [curl indirme sayfası](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Bir çokgen içeren GeoJSON dosyası oluşturun. Bunu GPS sensörünüzü kullanarak test edeceğiniz için bulunduğunuz konumun çevresinde bir çokgen oluşturun. Yukarıda verilen GeoJSON örneğini düzenleyerek kendiniz oluşturabilir veya şu araçlardan birini kullanabilirsiniz: [GeoJSON.io](https://geojson.io/).

    GeoJSON şu öğeyi içermelidir: `FeatureCollection`şu öğeyi içeren bir `Feature` şu türde bir `geometry` türündeki `Polygon`.

    Aynı düzeyde, **MUTLAKA** ayrıca bir `properties` öğesiyle aynı düzeyde bir öğe ekleyin; bu öğe şunu içermelidir: `geometry` öğesi ve bu öğe şunu içermelidir: `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Şunu kullanırsanız: [GeoJSON.io](https://geojson.io/)boş öğeye bu öğeyi el ile eklemeniz gerekir: `properties` JSON dosyasını indirdikten sonra veya uygulamadaki JSON düzenleyicisinde.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Bu dosyayı şu adla kaydedin: `geofence.json`ve terminalinizde veya konsolunuzda dosyanın kaydedildiği konuma gidin.

1. GeoFence'i oluşturmak için aşağıdaki curl komutunu çalıştırın:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    URL'deki `<subscription_key>` yerine Azure Maps hesabınızın API anahtarını yazın.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Bir web uç noktasını çağırırken, çağrıya parametreleri şu şekilde ekleyebilirsiniz: `?` ardından anahtar-değer çiftlerini `key=value`olarak ekleyin; anahtar-değer çiftlerini birbirinden ayırmak için şu karakteri kullanın: `&`.

1. Azure Maps bunu hemen işlemez. Bu nedenle yükleme isteğinin tamamlanıp tamamlanmadığını, `location` üstbilgisinde verilen URL'yi kullanarak kontrol etmeniz gerekir. Durumu görmek için bu konuma bir GET isteği gönderin. Abonelik anahtarınızı `location` URL'sinin sonuna `&subscription-key=<subscription_key>` eklemeniz ve `<subscription_key>` yerine Azure Maps hesabınızın API anahtarını yazmanız gerekir. Aşağıdaki komutu çalıştırın:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Şunu `<location>` yanıt üstbilgisinin `location` değeriyle, şunu da `<subscription_key>` Azure Maps hesabınızın API anahtarıyla değiştirin.

1. Yanıttaki `status` değerini kontrol edin. Değer `Succeeded`değilse bir dakika bekleyip tekrar deneyin.

1. Durum `Succeeded`olarak döndüğünde yanıttaki `resourceLocation` değerine bakın. Bu, benzersiz kimliğe ilişkin ayrıntıları içerir: (UDID olarak da bilinir) GeoJSON nesnesi için. UDID, `metadata/`öğesinden sonra gelen ve `api-version`öğesini içermeyen değerdir. Örneğin, `resourceLocation` şöyleyse:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID şu olur: `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Noktaları bir geofence'e göre test etme

Çokgen Azure Maps'e yüklendikten sonra bir noktanın geofence'in içinde mi dışında mı olduğunu test edebilirsiniz. Bunun için bir web API isteği gönderir, geofence'in UDID'sini ve test edilecek noktanın enlem ile boylamını iletirsiniz.

Bu isteği gönderirken, `searchBuffer`adlı bir değer de iletebilirsiniz. Bu değer, Maps API'sine sonuçları ne kadar hassas döndüreceğini belirtir. Bunun nedeni, GPS'in kusursuz doğrulukta olmaması ve konumların bazen birkaç metre, hatta daha fazla sapabilmesidir. Arama arabelleğinin varsayılanı 50 m'dir; ancak 0 m ile 500 m arasında bir değer ayarlayabilirsiniz.

API çağrısından sonuçlar döndüğünde, sonuçların bölümlerinden biri `distance` geofence'in kenarındaki en yakın noktaya olan mesafedir. Nokta geofence'in dışındaysa bu değer pozitif, içindeyse negatiftir. Bu mesafe arama arabelleğinden küçükse gerçek mesafe metre cinsinden döndürülür; aksi takdirde değer 999 veya -999 olur. 999, noktanın geofence'in dışında ve arama arabelleğinden daha uzakta olduğu; -999 ise geofence'in içinde ve arama arabelleğinden daha uzakta olduğu anlamına gelir.

![Çevresinde 50 m'lik arama arabelleği bulunan bir geofence](../../../../../translated_images/tr/search-buffer-and-distance.e6a79af3898183c7.webp)

Yukarıdaki görselde geofence'in çevresinde 50 m'lik bir arama arabelleği var.

* Geofence'in merkezinde, arama arabelleğinin oldukça içinde bulunan bir noktanın mesafe değeri **-999**
* Arama arabelleğinin oldukça dışında bulunan bir noktanın mesafe değeri **999**
* Geofence'in içinde ve arama arabelleğinin içinde, geofence'ten 6 m uzaktaki bir noktanın mesafe değeri **6 m**
* Geofence'in dışında ve arama arabelleğinin içinde, geofence'ten 39 m uzaktaki bir noktanın mesafe değeri **39 m**

Geofence'in kenarına olan mesafeyi bilmek ve bir aracın konumuna göre karar verirken bunu diğer GPS okumaları, hız ve yol verileri gibi bilgilerle birlikte değerlendirmek önemlidir.

Örneğin, GPS okumalarının bir aracın geofence'in yanından geçen bir yolda ilerlediğini gösterdiğini düşünün. Tek bir GPS değeri hatalı olup araç için yola erişim olmadığı hâlde onu geofence'in içinde gösteriyorsa bu değer göz ardı edilebilir.

![520 otoyolunda Microsoft kampüsünün yanından geçen bir aracı gösteren, yol boyunca GPS okumaları bulunan ancak bunlardan biri kampüsün içinde, bir coğrafi sınırın içinde yer alan GPS izi](../../../../../translated_images/tr/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Yukarıdaki görselde Microsoft kampüsünün bir kısmını çevreleyen bir coğrafi sınır var. Kırmızı çizgi, 520 boyunca ilerleyen bir kamyonu gösteriyor; daireler ise GPS okumalarını gösteriyor. Bunların çoğu doğru ve 520 boyunca, ancak hatalı bir okuma coğrafi sınırın içinde. Bu okumanın doğru olması mümkün değil; kamyonun 520'den kampüse sapıp sonra tekrar 520'ye dönmesini sağlayacak bir yol yok. Bu coğrafi sınırı denetleyen kodun, coğrafi sınır testi sonuçlarına göre işlem yapmadan önce önceki okumaları dikkate alması gerekir.

✅ Bir GPS okumasının doğru kabul edilip edilemeyeceğini anlamak için hangi ek verileri denetlemeniz gerekir?

### Görev - noktaları coğrafi sınıra göre test etme

1. Önce web API sorgusu için URL'yi oluşturun. Biçimi şöyledir:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Şunu değiştirin: `<subscription_key>` Azure Maps hesabınızın API anahtarıyla.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Bu URL'ye GET isteği göndermek için curl kullanın:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Şu yanıt kodunu alırsanız: `BadRequest`, hata şu olur:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > GeoJSON dosyanızda `properties` bölümü eksiktir: `geometryId`. GeoJSON dosyanızı düzeltmeniz, ardından yukarıdaki adımları tekrarlayarak dosyayı yeniden yükleyip yeni bir UDID almanız gerekir.

1. Yanıt, bir liste içerecektir: `geometries`, GeoJSON dosyasında tanımlanan her çokgen için bir tane. Her geometrinin ilgilenmeniz gereken 3 alanı vardır: `distance`, `nearestLat` ve `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` ve `nearestLon` test edilen konuma en yakın olan, coğrafi sınırın kenarındaki bir noktanın enlem ve boylamıdır.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Bunu, coğrafi sınırın içindeki ve dışındaki konumlarla birkaç kez tekrarlayın.

## Sunucusuz koddan coğrafi sınırları kullanma

Artık IoT Hub GPS olay verilerini coğrafi sınıra göre test etmek için Functions uygulamanıza yeni bir tetikleyici ekleyebilirsiniz.

### Tüketici grupları

Önceki derslerden hatırlayacağınız gibi, IoT Hub, hub tarafından alınmış ancak işlenmemiş olayları yeniden oynatmanıza olanak tanır. Peki birden fazla tetikleyici bağlanırsa ne olur? Hangi tetikleyicinin hangi olayları işlediğini nasıl bilecek?

Yanıt şu: bunu bilemez.! Bunun yerine, olayları okumak için birden fazla ayrı bağlantı tanımlayabilirsiniz ve her biri okunmamış iletilerin yeniden oynatılmasını yönetebilir. Bunlara *tüketici grupları*. denir. Uç noktaya bağlandığınızda hangi tüketici grubuna bağlanmak istediğinizi belirtebilirsiniz. Uygulamanızın her bileşeni farklı bir tüketici grubuna bağlanır.

![Aynı iletileri 3 farklı Functions uygulamasına dağıtan, 3 tüketici grubuna sahip tek bir IoT Hub](../../../../../translated_images/tr/consumer-groups.a3262e26fc27ba20.webp)

Teoride her tüketici grubuna en fazla 5 uygulama bağlanabilir ve gelen iletilerin tümünü alabilirler. Yinelenen ileti işlemeyi önlemek ve yeniden başlatma sırasında sıraya alınmış tüm iletilerin doğru şekilde işlenmesini sağlamak için her tüketici grubuna yalnızca bir uygulamanın erişmesi en iyi uygulamadır. Örneğin, Functions uygulamanızı hem yerel olarak başlatıp hem de bulutta çalıştırırsanız, her ikisi de iletileri işler ve depolama hesabında yinelenen blob'ların saklanmasına neden olur.

Daha önceki bir derste oluşturduğunuz IoT Hub tetikleyicisine ait `function.json` dosyasını incelerseniz, olay hub'ı tetikleyici bağlama bölümünde tüketici grubunu görürsünüz:

```json
"consumerGroup": "$Default"
```

Bir IoT Hub oluşturduğunuzda varsayılan olarak `$Default` tüketici grubu oluşturulur. Ek bir tetikleyici eklemek isterseniz, bunu yeni bir tüketici grubu kullanarak yapabilirsiniz.

> 💁 Bu derste, GPS verilerini depolamak için kullanılan işlevden farklı bir işlev kullanarak coğrafi sınırı test edeceksiniz. Bunun amacı, tüketici gruplarının nasıl kullanılacağını ve kodu daha kolay okunup anlaşılabilir hâle getirmek için nasıl ayırabileceğinizi göstermektir. Üretim uygulamalarında bunu tasarlamanın birçok yolu vardır: her ikisini de tek bir işlevde toplamak, coğrafi sınırı denetleyen bir işlevi çalıştırmak için depolama hesabında bir tetikleyici kullanmak ya da birden fazla işlev kullanmak. Tek bir 'doğru yol' yoktur; bu, uygulamanızın geri kalanına ve ihtiyaçlarınıza bağlıdır.

### Görev - yeni bir tüketici grubu oluşturma

1. IoT Hub'ınız için `geofence` adlı yeni bir tüketici grubu oluşturmak üzere şu komutu çalıştırın:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Şunu değiştirin: `<hub_name>` IoT Hub'ınız için kullandığınız adla.

1. Bir IoT Hub için tüm tüketici gruplarını görmek isterseniz şu komutu çalıştırın:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Şunu değiştirin: `<hub_name>` IoT Hub'ınız için kullandığınız adla. Bu komut tüm tüketici gruplarını listeler.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Önceki bir derste IoT Hub olay izleyicisini çalıştırdığınızda, `$Default` tüketici grubuna bağlanmıştı. Bu nedenle olay izleyicisini ve bir olay tetikleyicisini aynı anda çalıştıramazsınız. İkisini de çalıştırmak isterseniz tüm işlev uygulamalarınız için başka tüketici grupları kullanabilir ve `$Default` grubunu olay izleyicisine ayırabilirsiniz.

### Görev - yeni bir IoT Hub tetikleyicisi oluşturma

1. Daha önceki bir derste oluşturduğunuz `gps-trigger` işlev uygulamasına yeni bir IoT Hub olay tetikleyicisi ekleyin. Bu işlevi şu adla adlandırın: `geofence-trigger`.

    > ⚠️ Gerekirse [2. proje, 5. dersteki IoT Hub olay tetikleyicisi oluşturma yönergelerine başvurabilirsiniz](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. IoT Hub bağlantı dizesini `function.json` dosyasında yapılandırın. Bu `local.settings.json` Function App'teki tüm tetikleyiciler arasında paylaşılır.

1. Şu değeri güncelleyin: `consumerGroup` dosyasındaki `function.json` yeni `geofence` tüketici grubuna başvuracak şekilde:

    ```json
    "consumerGroup": "geofence"
    ```

1. Bu tetikleyicide Azure Maps hesabınızın abonelik anahtarını kullanmanız gerekir. Bu nedenle `local.settings.json` dosyasına `MAPS_KEY`.

1. adlı yeni bir girdi ekleyin. Functions uygulamasını çalıştırarak bağlandığından ve iletileri işlediğinden emin olun. Önceki dersteki `iot-hub-trigger` de çalışarak blob'ları depolama alanına yükleyecektir.

    > Blob depolama alanındaki yinelenen GPS okumalarını önlemek için bulutta çalışan Functions uygulamasını durdurabilirsiniz. Bunu yapmak için şu komutu kullanın:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Şunu değiştirin: `<functions_app_name>` Functions uygulamanız için kullandığınız adla.
    >
    > Daha sonra şu komutla yeniden başlatabilirsiniz:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Şunu değiştirin: `<functions_app_name>` Functions uygulamanız için kullandığınız adla.

### Görev - tetikleyiciden coğrafi sınırı test etme

Bu dersin başlarında, bir noktanın içeride mi yoksa dışarıda mı olduğunu görmek için coğrafi sınırı curl kullanarak sorguladınız. Benzer bir web isteğini tetikleyicinizin içinden de gönderebilirsiniz.

1. Coğrafi sınırı sorgulamak için UDID'sine ihtiyacınız var. Şu adlı yeni bir girdi ekleyin: `local.settings.json` dosyasına `GEOFENCE_UDID` ve bu değeri atayın.

1. Yeni `__init__.py` tetikleyicisine ait `geofence-trigger` dosyasını açın.

1. Dosyanın en üstüne şu import'u ekleyin:

    ```python
    import json
    import os
    import requests
    ```

    paketi, `requests` web API çağrıları yapmanızı sağlar. Azure Maps'in Python SDK'sı yoktur; Python kodundan kullanmak için web API çağrıları yapmanız gerekir.

1. Şu dosyanın başına aşağıdaki 2 satırı ekleyin: `main` Maps abonelik anahtarını almak için

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. yönteminin içinde, her olaydan enlem ve boylamı almak üzere şu kodu ekleyin: `for event in events` döngüsüne, her olaydan enlem ve boylamı almak için şu kodu ekleyin:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Bu kod, olay gövdesindeki JSON'u bir sözlüğe dönüştürür ve ardından `lat` ile `lon` alanından `gps` değerlerini çıkarır.

1. kullanırken, curl ile yaptığınız gibi uzun bir URL oluşturmak yerine yalnızca URL kısmını kullanıp parametreleri sözlük olarak iletebilirsiniz. Çağrılacak URL'yi tanımlamak ve parametreleri yapılandırmak için şu kodu ekleyin: `requests`kullanırken, curl ile yaptığınız gibi uzun bir URL oluşturmak yerine yalnızca URL kısmını kullanıp parametreleri sözlük olarak iletebilirsiniz. Çağrılacak URL'yi tanımlamak ve parametreleri yapılandırmak için şu kodu ekleyin:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Sözlükteki öğeler, `params` web API'sini curl ile çağırırken kullandığınız anahtar-değer çiftleriyle eşleşir.

1. Web API'sini çağırmak için aşağıdaki kod satırlarını ekleyin:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Bu, parametrelerle URL'yi çağırır ve bir yanıt nesnesi döndürür.

1. Bunun altına şu kodu ekleyin:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Bu kod tek bir geometri olduğunu varsayar ve o geometriden uzaklığı çıkarır. Ardından uzaklığa göre farklı iletiler kaydeder.

1. Bu kodu çalıştırın. Günlük çıktısında GPS koordinatlarının coğrafi sınırın içinde mi dışında mı olduğunu ve nokta 50 m içindeyse uzaklığı görebilirsiniz. Bu kodu GPS algılayıcınızın konumuna göre farklı coğrafi sınırlarla deneyin; algılayıcıyı hareket ettirmeyi deneyin (örneğin bir cep telefonundan Wi-Fi üzerinden internet paylaşımıyla ya da sanal IoT cihazında farklı koordinatlar kullanarak) değişikliği görmek için.

1. Hazır olduğunuzda bu kodu buluttaki Functions uygulamanıza dağıtın. Yeni Uygulama Ayarları'nı dağıtmayı unutmayın.

    > ⚠️ Gerekirse [2. proje, 5. dersteki Uygulama Ayarları'nı yükleme yönergelerine başvurabilirsiniz](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Gerekirse [2. proje, 5. dersteki Functions uygulamanızı dağıtma yönergelerine başvurabilirsiniz](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Bu kodu şu konumda bulabilirsiniz: [kod/functions](../../../../../3-transport/lessons/4-geofences/code/functions) klasörü.

---

## 🚀 Meydan okuma

Bu derste tek bir çokgen içeren bir GeoJSON dosyası kullanarak bir coğrafi sınır eklediniz. Birden fazla çokgeni aynı anda yükleyebilirsiniz; yeter ki farklı `geometryId` değerleri `properties` bölümünde olsun.

Birden fazla çokgen içeren bir GeoJSON dosyası yüklemeyi ve GPS koordinatlarının hangi çokgene en yakın olduğunu veya hangi çokgenin içinde bulunduğunu bulacak şekilde kodunuzu değiştirmeyi deneyin.

## Ders sonu sınavı

[Ders sonu sınavı](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Gözden geçirme ve bireysel çalışma

* Coğrafi sınırlar ve bazı kullanım alanları hakkında daha fazla bilgiyi şu sayfada okuyun: [Wikipedia'daki Geofencing sayfası](https://en.wikipedia.org/wiki/Geo-fence).
* Azure Maps coğrafi sınır API'si hakkında daha fazla bilgiyi şu sayfada okuyun: [Microsoft Azure Maps Spatial - Get Geofence belgeleri](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Tüketici grupları hakkında daha fazla bilgiyi şu belgede okuyun: [Microsoft belgelerindeki Azure Event Hubs özellikleri ve terminolojisi - Olay tüketicileri belgeleri](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Ödev

[Twilio kullanarak bildirim gönderme](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
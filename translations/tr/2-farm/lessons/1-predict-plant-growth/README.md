# IoT ile bitki büyümesini tahmin edin

![Bu dersin çizimli notlarla özeti](../../../../../translated_images/tr/lesson-5.42b234299279d263.webp)

> Çizimli notlar: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Giriş

Bitkilerin büyümesi için suya, karbondioksite, besin maddelerine, ışığa ve ısıya ihtiyacı vardır. Bu derste, hava sıcaklığını ölçerek bitkilerin büyüme ve olgunlaşma hızlarını nasıl hesaplayacağınızı öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Dijital tarım](#digital-agriculture)
* [Tarımda sıcaklık neden önemlidir?](#why-is-temperature-important-when-farming)
* [Ortam sıcaklığını ölçme](#measure-ambient-temperature)
* [Büyüme derece-günleri (GDD)](#growing-degree-days)
* [Sıcaklık sensörü verilerini kullanarak GDD hesaplama](#calculate-gdd-using-temperature-sensor-data)

## Dijital tarım

Dijital tarım; tarımdan veri toplamak, depolamak ve bu verileri analiz etmek için araçlar kullanarak tarım yapma biçimimizi dönüştürüyor. Şu anda Dünya Ekonomik Forumu'nun 'Dördüncü Sanayi Devrimi' olarak tanımladığı bir dönemdeyiz ve dijital tarımın yükselişi de 'Dördüncü Tarım Devrimi' ya da 'Tarım 4.0' olarak adlandırılıyor.

> 🎓 Dijital Tarım terimi, çiftlikten sofraya kadar tüm yolculuk olan 'tarımsal değer zincirinin' tamamını da kapsar. Ürünlerin sevkiyatı ve işlenmesi sırasında kalitesinin izlenmesini, depo ve e-ticaret sistemlerini, hatta traktör kiralama uygulamalarını içerir!

Bu değişiklikler, çiftçilerin verimi artırmasına, daha az gübre ve böcek ilacı kullanmasına ve suyu daha verimli kullanmasına olanak tanır. Sensörler ve diğer cihazlar çoğunlukla daha zengin ülkelerde kullanılsa da fiyatları giderek düşüyor ve bu da gelişmekte olan ülkelerde daha kolay erişilebilir olmalarını sağlıyor.

Dijital tarımın mümkün kıldığı bazı teknikler şunlardır:

* Sıcaklık ölçümü - sıcaklığı ölçmek, çiftçilerin bitki büyümesini ve olgunlaşmasını tahmin etmesini sağlar.
* Otomatik sulama - toprak nemini ölçüp, zaman ayarlı sulama yapmak yerine toprak çok kuru olduğunda sulama sistemlerini çalıştırma. Zaman ayarlı sulama, sıcak ve kurak bir dönemde ürünlerin yetersiz sulanmasına veya yağmur sırasında aşırı sulanmasına yol açabilir. Çiftçiler yalnızca toprak ihtiyaç duyduğunda sulama yaparak su kullanımını en iyi hâle getirebilir.
* Zararlı kontrolü - çiftçiler, zararlıları tespit etmek için otomatik robotlara veya dronlara takılı kameraları kullanabilir, ardından böcek ilaçlarını yalnızca gereken yerlere uygulayabilir. Böylece kullanılan böcek ilacı miktarı ve yerel su kaynaklarına karışan ilaç akışı azalır.

✅ Araştırma yapın. Tarımsal verimi artırmak için başka hangi teknikler kullanılıyor?

> 🎓 'Hassas Tarım' terimi, ürünleri tarla bazında, hatta tarlanın belirli bölümlerinde gözlemleme, ölçme ve bu ölçümlere göre müdahale etme yöntemini tanımlamak için kullanılır. Su, besin ve zararlı seviyelerinin ölçülmesini ve yalnızca tarlanın küçük bir bölümünü sulamak gibi hedefe yönelik müdahaleleri kapsar.

## Tarımda sıcaklık neden önemlidir?

Bitkiler hakkında bilgi edinirken çoğu öğrenciye suyun, ışığın, karbondioksitin (CO<sub>2</sub>) ve besin maddelerinin gerekliliği öğretilir. Bitkilerin büyümek için sıcaklığa da ihtiyacı vardır. Sıcaklık yükseldikçe bitkilerin ilkbaharda çiçek açmasının, kardelenlerin veya nergislerin kısa bir sıcak dönemin ardından erkenden filizlenebilmesinin ve seraların bitki yetiştirmede çok başarılı olmasının nedeni budur.

> 🎓 Seralar ve ısıtmalı seralar benzer işlev görür, ancak aralarında önemli bir fark vardır. Isıtmalı seralar yapay olarak ısıtılır ve çiftçilerin sıcaklığı daha hassas biçimde kontrol etmesini sağlar. Seralar ise ısınmak için güneşe güvenir; sıcaklığı kontrol etmek için genellikle yalnızca pencereler veya ısıyı dışarı atmaya yarayan başka açıklıklar kullanılır.

Bitkilerin günlük ortalama sıcaklıklara bağlı bir taban veya minimum sıcaklığı, optimum sıcaklığı ve maksimum sıcaklığı vardır.

* Taban sıcaklığı - bir bitkinin büyümesi için gereken minimum günlük ortalama sıcaklıktır.
* Optimum sıcaklık - en fazla büyümeyi sağlayan en uygun günlük ortalama sıcaklıktır.
* Maksimum sıcaklık - bir bitkinin dayanabileceği en yüksek sıcaklıktır. Bu sıcaklığın üzerinde bitki, suyu korumak ve canlı kalmak için büyümesini durdurur.

> 💁 Bunlar, gündüz ve gece sıcaklıklarının ortalaması alınarak hesaplanan ortalama sıcaklıklardır. Bitkilerin daha verimli fotosentez yapabilmesi ve geceleri enerji tasarrufu sağlayabilmesi için gündüz ve gece farklı sıcaklıklara da ihtiyacı vardır.

Her bitki türünün taban, optimum ve maksimum sıcaklık değerleri farklıdır. Bu nedenle bazı bitkiler sıcak ülkelerde, bazıları ise daha soğuk ülkelerde iyi gelişir.

✅ Araştırma yapın. Bahçenizde, okulunuzda veya yakındaki bir parkta bulunan bitkiler için taban sıcaklığını bulup bulamayacağınıza bakın.

![Sıcaklık arttıkça büyüme hızının yükseldiğini, sıcaklık çok yükseldiğinde ise düştüğünü gösteren grafik](../../../../../translated_images/tr/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Yukarıdaki grafik, sıcaklığa göre büyüme hızının bir örneğini gösteriyor. Taban sıcaklığına kadar büyüme olmaz. Büyüme hızı optimum sıcaklığa kadar artar, ardından zirveye ulaştıktan sonra düşer. Maksimum sıcaklıkta büyüme durur.

Bu grafiğin şekli bitki türüne göre değişir. Bazı türlerde optimum sıcaklığın üzerindeki düşüş daha keskindir; bazılarında ise taban sıcaklığından optimum sıcaklığa doğru artış daha yavaştır.

> 💁 En iyi büyümeyi sağlamak için çiftçinin, yetiştirdiği bitkilerin üç sıcaklık değerini bilmesi ve grafiklerinin şeklini anlaması gerekir.

Örneğin ticari bir ısıtmalı serada çiftçi sıcaklığı kontrol edebiliyorsa, bitkileri için en uygun koşulları sağlayabilir. Domates yetiştiren ticari bir serada, en hızlı büyümeyi sağlamak için sıcaklık gündüz yaklaşık 25°C, gece ise 20°C olacak şekilde ayarlanabilir.

> 🍅 Bu sıcaklıklar yapay ışıklar, gübreler ve kontrollü CO<sub>2</sub> seviyeleriyle bir araya getirildiğinde, ticari üreticiler yıl boyunca yetiştirip hasat yapabilir.

## Ortam sıcaklığını ölçme

Ortam sıcaklığını ölçmek için IoT cihazlarıyla sıcaklık sensörleri kullanılabilir.

### Görev - sıcaklığı ölçme

IoT cihazınızı kullanarak sıcaklıkları izlemek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-temp.md)
* [Tek kartlı bilgisayar - sanal cihaz](virtual-device-temp.md)

## Büyüme derece-günleri

Büyüme derece-günleri (büyüme derece birimleri olarak da bilinir) bitkilerin sıcaklığa bağlı büyümesini ölçmenin bir yoludur. Bir bitkinin yeterli suya, besin maddelerine ve CO<sub>2</sub>sahip olduğu varsayılırsa, büyüme hızını sıcaklık belirler.

Büyüme derece-günleri veya GDD, her gün için bitkinin taban sıcaklığının üzerindeki günlük ortalama Celsius sıcaklığı olarak hesaplanır. Her bitkinin büyümesi, çiçek açması veya ürün vermesi ve ürünün olgunlaşması için belirli sayıda GDD gerekir. Günlük GDD ne kadar fazlaysa bitki o kadar hızlı büyür.

> 🇺🇸 ABD'de büyüme derece-günleri Fahrenheit kullanılarak da hesaplanabilir. 5 GDD<sup>C</sup> (Celsius cinsinden büyüme derece-gün) 9 GDD'ye eşdeğerdir<sup>F</sup> (Fahrenheit cinsinden büyüme derece-gün).

GDD'nin tam formülü biraz karmaşıktır; ancak iyi bir yaklaşık değer olarak sıkça kullanılan basitleştirilmiş bir denklem vardır:

![GDD = T max + T min bölü 2, eksi T base](../../../../../translated_images/tr/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - bu, büyüme derece-günlerinin sayısıdır
* **T<sub>max</sub>** - bu, Celsius cinsinden günlük maksimum sıcaklıktır
* **T<sub>min</sub>** - bu, Celsius cinsinden günlük minimum sıcaklıktır
* **T<sub>base</sub>** - bu, bitkinin Celsius cinsinden taban sıcaklığıdır

> 💁 T<sub>max</sub> değerinin 30°C'nin üzerinde veya T<sub>min</sub> değerinin T<sub>base</sub>değerinin altında olduğu durumları ele alan farklı formüller vardır, ancak şimdilik bunları göz ardı edeceğiz.

### Örnek - Mısır/Mısır 🌽

Çeşidine bağlı olarak mısır (ya da maize) olgunlaşmak için 800 ile 2.700 arasında GDD'ye ve 10°C taban sıcaklığına ihtiyaç duyar.

Taban sıcaklığının üzerine çıkılan ilk günde şu sıcaklıklar ölçüldü:

| Ölçüm | Sıcaklık °C |
| :---------- | :-----: |
| Maksimum     | 16      |
| Minimum     | 12      |

Bu sayıları hesaplamamıza eklersek:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Hesaplama sonucunda şu değer elde edilir:

![GDD = 16 + 12 bölü 2, eksi 10; sonuç 4'tür](../../../../../translated_images/tr/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Mısır o gün 4 GDD aldı. Olgunlaşmak için 800 GDD gereken bir mısır çeşidi varsayarsak, olgunlaşmaya ulaşması için 796 GDD daha gerekir.

✅ Araştırma yapın. Bahçenizde, okulunuzda veya yakındaki bir parkta bulunan bitkiler için olgunlaşma ya da ürün verme aşamasına ulaşmak üzere gereken GDD sayısını bulup bulamayacağınıza bakın.

## Sıcaklık sensörü verilerini kullanarak GDD hesaplama

Bitkiler sabit tarihlerde büyümez; örneğin bir tohum ektiğinizde bitkinin tam 100 gün sonra meyve vereceğini bilemezsiniz. Bunun yerine çiftçi olarak, bir bitkinin büyümesinin kabaca ne kadar süreceğini tahmin edebilir, ardından ürünlerin hazır olup olmadığını görmek için her gün kontrol edebilirsiniz.

Bu durum büyük bir çiftlikte iş gücü üzerinde ciddi bir yük oluşturur ve çiftçinin beklenmedik şekilde erken olgunlaşan ürünleri kaçırma riskini doğurur. Çiftçi sıcaklıkları ölçerek bir bitkinin aldığı GDD'yi hesaplayabilir ve böylece yalnızca olgunlaşma zamanının yaklaşmasıyla birlikte kontrol yapabilir.

Bir çiftçi, IoT cihazı kullanarak sıcaklık verilerini toplayıp bitkilerin olgunlaşma zamanının yaklaştığına dair otomatik bildirim alabilir. Bunun için tipik bir mimaride IoT cihazları sıcaklığı ölçer ve ardından bu telemetri verilerini MQTT gibi bir yöntemle İnternet üzerinden yayımlar. Sunucu kodu da bu verileri dinleyerek örneğin bir veritabanına kaydeder. Böylece veriler daha sonra analiz edilebilir; örneğin günlük bir işlem günün GDD değerini hesaplayabilir, o ana kadar her ürün için biriken GDD değerlerini toplayabilir ve bir bitki olgunlaşmaya yaklaştığında uyarı verebilir.

![Telemetri verileri bir sunucuya gönderilir ve ardından bir veritabanına kaydedilir](../../../../../translated_images/tr/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Sunucu kodu, ek bilgiler ekleyerek verileri zenginleştirebilir. Örneğin IoT cihazı hangi cihaz olduğunu belirtmek için bir tanımlayıcı yayımlayabilir; sunucu kodu da bu tanımlayıcıyı kullanarak cihazın konumunu ve hangi ürünleri izlediğini bulabilir. Ayrıca bazı IoT cihazlarında doğru zamanı takip etmek için gerekli donanım bulunmadığından veya İnternet üzerinden geçerli saati okumak için ek kod gerektiğinden, geçerli saat gibi temel verileri de ekleyebilir.

✅ Sizce farklı tarlaların sıcaklıkları neden farklı olabilir?

### Görev - sıcaklık bilgilerini yayımlama

IoT cihazınızı kullanarak sıcaklık verilerini MQTT üzerinden yayımlamak ve daha sonra analiz edebilmek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-temp-publish.md)

### Görev - sıcaklık bilgilerini yakalama ve depolama

IoT cihazı telemetri yayımlamaya başladıktan sonra sunucu kodu bu verilere abone olacak ve verileri depolayacak şekilde yazılabilir. Sunucu kodu verileri bir veritabanına kaydetmek yerine, Virgülle Ayrılmış Değerler (CSV) dosyasına kaydedecek. CSV dosyaları verileri, her değerin virgülle ayrıldığı ve her kaydın yeni bir satırda bulunduğu metin satırları olarak depolar. Verileri dosya olarak kaydetmek için kullanışlı, insanlar tarafından okunabilir ve yaygın olarak desteklenen bir yöntemdir.

CSV dosyasında iki sütun olacak: *tarih* ve *sıcaklık*. Tarih *tarih* sütunu, sunucunun mesajı aldığı geçerli tarih ve saat olarak ayarlanır; *sıcaklık* ise telemetri mesajından alınır.

1. Telemetriye abone olacak sunucu kodunu oluşturmak için 4. dersteki adımları tekrarlayın. Komut yayımlamak için kod eklemeniz gerekmez.

    Bunun için gereken adımlar şunlardır:

    * Python Sanal Ortamını yapılandırın ve etkinleştirin

    * paho-mqtt pip paketini yükleyin

    * Telemetri konusunda yayımlanan MQTT mesajlarını dinleyecek kodu yazın

      > ⚠️ Gerekirse [telemetri almak için Python uygulaması oluşturma talimatlarına 4. dersten başvurabilirsiniz](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Bu proje için klasöre bir ad verin `temperature-sensor-server`.

1. Şunlardan emin olun: `client_name` bu projeyi yansıtıyor:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Mevcut içe aktarma ifadelerinin altına, dosyanın en üstüne aşağıdaki içe aktarma ifadelerini ekleyin:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Bu kod; dosyaları okumak için bir kitaplığı, CSV dosyalarıyla çalışmak için bir kitaplığı ve tarih ve saatlerle çalışmaya yardımcı olacak bir kitaplığı içe aktarır.

1. Aşağıdaki kodu `handle_telemetry` işlevinden önce ekleyin:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Bu kod, yazılacak dosyanın adı ve CSV dosyasındaki sütun başlıklarının adları için bazı sabitler tanımlar. Geleneksel olarak CSV dosyasının ilk satırında virgülle ayrılmış sütun başlıkları bulunur.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Aşağıdaki kodu ... sonuna ekleyin `handle_telemetry` işlevine:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Bu kod CSV dosyasını açar ve sonuna yeni bir satır ekler. Satırda, geçerli tarih ve saat insanların kolayca okuyabileceği bir biçimde yazılır; ardından IoT cihazından alınan sıcaklık eklenir. Veriler şu biçimde saklanır: [ISO 8601 biçimi](https://wikipedia.org/wiki/ISO_8601) saat dilimiyle, ancak mikrosaniyeler olmadan.

1. Bu kodu daha öncekiyle aynı şekilde çalıştırın ve IoT cihazınızın veri gönderdiğinden emin olun. Adı `temperature.csv` olan bir CSV dosyası aynı klasörde oluşturulur. Dosyayı görüntülediğinizde tarih/saatlerini ve sıcaklık ölçümlerini görebilirsiniz:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Verileri kaydetmek için bu kodu bir süre çalıştırın. İdeal olarak GDD hesaplamaları için yeterli veri toplamak üzere bunu bir gün boyunca çalıştırmalısınız.

    > 💁 Sanal IoT Cihazı kullanıyorsanız, her sıcaklık değeri döndürüldüğünde aynı sıcaklığı almamak için rastgele onay kutusunu seçin ve bir aralık belirleyin.
    ![Rastgele onay kutusunu seçin ve bir aralık belirleyin](../../../../../translated_images/tr/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Bunu bir gün boyunca çalıştırmak istiyorsanız, sunucu kodunuzun çalıştığı bilgisayarın uyku moduna geçmeyeceğinden emin olmanız gerekir. Bunun için güç ayarlarını değiştirebilir veya şu tür bir şey çalıştırabilirsiniz: [sistemi etkin tutan bu Python betiği](https://github.com/jaqsparow/keep-system-active).
    
> Bu kodu şu klasörde bulabilirsiniz: [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) klasöründe.

### Görev - kaydedilen verileri kullanarak GDD'yi hesaplama

Sunucu sıcaklık verilerini kaydettikten sonra bir bitkinin GDD değeri hesaplanabilir.

Bunu elle yapmak için izlenecek adımlar:

1. Bitkinin taban sıcaklığını bulun. Örneğin, çilekler için taban sıcaklığı 10°C'dir.

1. Dosyasından `temperature.csv`, günün en yüksek ve en düşük sıcaklıklarını bulun

1. GDD'yi hesaplamak için daha önce verilen GDD hesaplamasını kullanın

Örneğin, günün en yüksek sıcaklığı 25°C ve en düşük sıcaklığı 12°C ise:

![GDD = 25 ile 12'yi toplayıp 2'ye bölün, ardından sonuçtan 10 çıkarın; sonuç 8,5 olur](../../../../../translated_images/tr/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Dolayısıyla çilekler **8.5** GDD almıştır. Çileklerin meyve vermesi için yaklaşık 250 GDD gerekir; yani daha epey zaman var.

---

## 🚀 Meydan okuma

Bitkilerin büyümesi için ısıdan başka nelere ihtiyaç vardır?

Bunları ölçebilecek sensörler olup olmadığını araştırın. Bu seviyeleri kontrol etmek için kullanılabilecek aktüatörler neler olabilir? Bitki büyümesini en iyi hâle getirmek için bir veya daha fazla IoT cihazını nasıl bir araya getirirdiniz?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## İnceleme ve kendi kendine çalışma

* Dijital tarım hakkında daha fazlasını şu sayfada okuyun: [Dijital Tarım Wikipedia sayfası](https://wikipedia.org/wiki/Digital_agriculture). Ayrıca hassas tarım hakkında da şu sayfada daha fazlasını okuyun: [Hassas Tarım Wikipedia sayfası](https://wikipedia.org/wiki/Precision_agriculture).
* Büyüme derece-günlerinin tam hesabı, burada verilen basitleştirilmiş hesaptan daha karmaşıktır. Daha karmaşık denklem ve taban sıcaklığının altındaki sıcaklıklarla nasıl başa çıkılacağı hakkında daha fazlasını şu sayfada okuyun: [Büyüme Derece-Günü Wikipedia sayfası](https://wikipedia.org/wiki/Growing_degree-day).
* Tarımda hâlâ aynı yöntemleri kullansak bile gelecekte yiyecek kıtlığı yaşanabilir. Bu videoda yüksek teknolojili tarım teknikleri hakkında daha fazla bilgi edinin: [YouTube'daki Geleceğin Yüksek Teknolojili Çiftlikleri videosu](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Ödev

[Jupyter Notebook kullanarak GDD verilerini görselleştirme](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# IoT ile bitki büyümesini tahmin edin

![Bu dersin çizimli notlarla özeti](../../../../../translated_images/tr/lesson-5.42b234299279d263.webp)

> Çizimli notlar: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Giriş

Bitkilerin büyümek için su, karbondioksit, besin maddeleri, ışık ve ısı gibi belirli şeylere ihtiyacı vardır. Bu derste hava sıcaklığını ölçerek bitkilerin büyüme ve olgunlaşma hızlarını nasıl hesaplayacağınızı öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Dijital tarım](#digital-agriculture)
* [Tarımda sıcaklık neden önemlidir?](#why-is-temperature-important-when-farming)
* [Ortam sıcaklığını ölçme](#measure-ambient-temperature)
* [Büyüme derece günleri (BDG)](#growing-degree-days)
* [Sıcaklık sensörü verilerini kullanarak BDG hesaplama](#calculate-gdd-using-temperature-sensor-data)

## Dijital tarım

Dijital Tarım, tarımdan veri toplamak, depolamak ve analiz etmek için araçlar kullanarak tarım yapma biçimimizi dönüştürüyor. Şu anda Dünya Ekonomik Forumu'nun 'Dördüncü Sanayi Devrimi' olarak tanımladığı bir dönemdeyiz ve dijital tarımın yükselişi 'Dördüncü Tarım Devrimi' veya 'Tarım 4.0' olarak adlandırılıyor.

> 🎓 Dijital Tarım terimi, tarladan sofraya kadar olan tüm yolculuk olan 'tarım değer zincirinin' tamamını da kapsar. Ürünler taşınırken ve işlenirken kalitesinin izlenmesini, depo ve e-ticaret sistemlerini, hatta traktör kiralama uygulamalarını içerir!

Bu değişiklikler çiftçilerin verimi artırmasını, daha az gübre ve böcek ilacı kullanmasını ve suyu daha verimli kullanmasını sağlar. Öncelikli olarak daha zengin ülkelerde kullanılsalar da sensörlerin ve diğer cihazların fiyatı yavaş yavaş düşüyor ve gelişmekte olan ülkelerde daha erişilebilir hâle geliyor.

Dijital tarımın olanak sağladığı bazı teknikler şunlardır:

* Sıcaklık ölçümü - sıcaklığı ölçmek, çiftçilerin bitki büyümesini ve olgunlaşmasını tahmin etmesini sağlar.
* Otomatik sulama - toprağın nemini ölçerek, zaman ayarlı sulama yerine toprak fazla kuruduğunda sulama sistemlerini çalıştırma. Zaman ayarlı sulama, sıcak ve kurak bir dönemde ürünlerin yeterince sulanmamasına veya yağmur sırasında fazla sulanmasına yol açabilir. Çiftçiler yalnızca toprağın ihtiyaç duyduğu zaman sulama yaparak su kullanımını en iyi hâle getirebilir.
* Zararlı kontrolü - çiftçiler zararlıları kontrol etmek için otomatik robotlara veya dronlara kameralar takabilir, ardından yalnızca gerekli yerlerde böcek ilacı uygulayarak kullanılan böcek ilacı miktarını ve yerel su kaynaklarına karışan böcek ilacı akışını azaltabilir.

✅ Araştırma yapın. Tarımsal verimi artırmak için başka hangi teknikler kullanılıyor?

> 🎓 'Hassas Tarım' terimi, ürünleri tarla bazında, hatta tarlanın belirli bölümlerinde gözlemleme, ölçme ve bunlara göre hareket etme yöntemini tanımlamak için kullanılır. Bu yöntem; su, besin maddesi ve zararlı düzeylerini ölçmeyi ve örneğin tarlanın yalnızca küçük bir bölümünü sulamak gibi, ölçümlere uygun şekilde karşılık vermeyi kapsar.

## Tarımda sıcaklık neden önemlidir?

Bitkileri öğrenirken çoğu öğrenciye suyun, ışığın, karbondioksitin (CO<sub>2</sub>) ve besin maddelerinin gerekliliği öğretilir. Bitkilerin büyümek için sıcaklığa da ihtiyacı vardır. Sıcaklık yükseldiği için bitkiler ilkbaharda çiçek açar; kardelenler veya nergisler kısa bir sıcak dönemin ardından erken filizlenebilir ve seralar bitkilerin büyümesini sağlamakta çok başarılıdır.

> 🎓 Seralar ve ısıtmalı seralar benzer işlev görür, ancak aralarında önemli bir fark vardır. Isıtmalı seralar yapay olarak ısıtılır ve çiftçilerin sıcaklıkları daha hassas biçimde kontrol etmesini sağlar. Seralar ise ısınmak için güneşten yararlanır ve genellikle ısıyı dışarı çıkarmak için yalnızca pencereler veya başka açıklıklar kullanılır.

Bitkilerin günlük ortalama sıcaklıklara bağlı olarak bir taban veya minimum sıcaklığı, optimum sıcaklığı ve maksimum sıcaklığı vardır.

* Taban sıcaklığı - bir bitkinin büyümesi için gereken minimum günlük ortalama sıcaklıktır.
* Optimum sıcaklık - en fazla büyümeyi sağlayan en uygun günlük ortalama sıcaklıktır.
* Maksimum sıcaklık - bir bitkinin dayanabileceği en yüksek sıcaklıktır. Bu sıcaklığın üzerinde bitki, suyu korumak ve hayatta kalmak için büyümesini durdurur.

> 💁 Bunlar, gündüz ve gece sıcaklıklarının ortalaması alınarak hesaplanan ortalama sıcaklıklardır. Bitkilerin daha verimli fotosentez yapması ve geceleri enerji tasarrufu sağlaması için gündüz ve gece farklı sıcaklıklara da ihtiyacı vardır.

Her bitki türünün taban, optimum ve maksimum sıcaklık değerleri farklıdır. Bu nedenle bazı bitkiler sıcak ülkelerde, bazıları ise daha soğuk ülkelerde iyi yetişir.

✅ Araştırma yapın. Bahçenizde, okulunuzda veya yerel parkta bulunan bitkiler için taban sıcaklığını bulup bulamayacağınıza bakın.

![Sıcaklık arttıkça yükselen, sonra sıcaklık çok yükseldiğinde düşen büyüme hızını gösteren bir grafik](../../../../../translated_images/tr/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Yukarıdaki grafik, sıcaklığa bağlı örnek bir büyüme hızını gösteriyor. Taban sıcaklığına kadar büyüme olmaz. Büyüme hızı optimum sıcaklığa kadar artar, ardından bu zirveye ulaştıktan sonra düşer. Maksimum sıcaklıkta büyüme durur.

Bu grafiğin şekli bitki türüne göre değişir. Bazı türlerde optimum sıcaklığın üzerindeki düşüş daha keskindir; bazılarında ise taban sıcaklığından optimum sıcaklığa doğru artış daha yavaştır.

> 💁 Bir çiftçinin en iyi büyümeyi elde edebilmesi için üç sıcaklık değerini bilmesi ve yetiştirdiği bitkilerin grafiklerinin şeklini anlaması gerekir.

Bir çiftçi, örneğin ticari bir ısıtmalı serada sıcaklığı kontrol edebiliyorsa bitkileri için en uygun koşulları sağlayabilir. Örneğin domates yetiştiren ticari bir ısıtmalı serada, en hızlı büyümeyi sağlamak için sıcaklık gündüz yaklaşık 25°C, gece ise 20°C olarak ayarlanır.

> 🍅 Bu sıcaklıkları yapay ışıklar, gübreler ve kontrollü CO<sub>2</sub> düzeyleriyle birleştiren ticari üreticiler, yıl boyunca bitki yetiştirip hasat edebilir.

## Ortam sıcaklığını ölçme

Ortam sıcaklığını ölçmek için IoT cihazlarıyla sıcaklık sensörleri kullanılabilir.

### Görev - sıcaklığı ölçme

IoT cihazınızı kullanarak sıcaklıkları izlemek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-temp.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-temp.md)

## Büyüme derece günleri

Büyüme derece günleri (büyüme derece birimleri olarak da bilinir) sıcaklığa dayalı olarak bitki büyümesini ölçmenin bir yoludur. Bir bitkinin yeterli suya, besin maddelerine ve CO<sub>2</sub>sahip olduğu varsayıldığında, büyüme hızını sıcaklık belirler.

Büyüme derece günleri (BDG), bitkinin taban sıcaklığının üzerindeki günlük santigrat cinsinden ortalama sıcaklık olarak hesaplanır. Her bitkinin büyümek, çiçek açmak veya ürün vermek ve olgunlaşmak için belirli bir BDG değerine ihtiyacı vardır. Günlük BDG ne kadar yüksek olursa bitki o kadar hızlı büyür.

> 🇺🇸 Amerikalılar büyüme derece günlerini Fahrenheit kullanarak da hesaplayabilir. 5 BDG<sup>C</sup> (santigrat cinsinden büyüme derece gününe) 9 BDG<sup>F</sup> (Fahrenheit cinsinden büyüme derece gününe).

eşittir. BDG için formülün tamamı biraz karmaşıktır, ancak iyi bir yaklaşık değer olarak sıklıkla kullanılan basitleştirilmiş bir denklem vardır:

![BDG = T maks + T min bölü 2, eksi T taban](../../../../../translated_images/tr/gdd-calculation.79b3660f9c5757aa.webp)

* **BDG** - büyüme derece günlerinin sayısıdır
* **T<sub>maks</sub>** - günlük maksimum sıcaklığın santigrat derece cinsinden değeridir
* **T<sub>min</sub>** - günlük minimum sıcaklığın santigrat derece cinsinden değeridir
* **T<sub>taban</sub>** - bitkinin taban sıcaklığının santigrat derece cinsinden değeridir

> 💁 T<sub>maks</sub> 30°C'nin üzerinde olduğunda veya T<sub>min</sub> T<sub>taban</sub>değerinin altında olduğunda bunu hesaba katan farklı yöntemler vardır, ancak şimdilik bunları göz ardı edeceğiz.

### Örnek - Mısır/Mısır 🌽

Çeşidine bağlı olarak mısır (veya maize) olgunlaşmak için 800 ila 2.700 BDG'ye ve 10°C taban sıcaklığına ihtiyaç duyar.

Taban sıcaklığının üzerindeki ilk günde aşağıdaki sıcaklıklar ölçüldü:

| Ölçüm | Sıcaklık °C |
| :---------- | :-----: |
| Maksimum     | 16      |
| Minimum     | 12      |

Bu sayıları hesaplamamıza yerleştirirsek:

* T<sub>maks</sub> = 16
* T<sub>min</sub> = 12
* T<sub>taban</sub> = 10

Şu hesaplama elde edilir:

![BDG = 16 + 12 bölü 2, eksi 10; sonuç 4](../../../../../translated_images/tr/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Mısır o gün 4 BDG aldı. Olgunlaşmak için 800 BDG gününe ihtiyaç duyan bir mısır çeşidini varsayarsak, olgunlaşması için 796 BDG daha gerekir.

✅ Araştırma yapın. Bahçenizde, okulunuzda veya yerel parkta bulunan bitkilerin olgunlaşması ya da ürün vermesi için gereken BDG sayısını bulup bulamayacağınıza bakın.

## Sıcaklık sensörü verilerini kullanarak BDG hesaplama

Bitkiler sabit tarihlerde büyümez. Örneğin, bir tohum ekip bitkinin tam 100 gün sonra meyve vereceğini bilemezsiniz. Bunun yerine çiftçi olarak bir bitkinin büyümesinin ne kadar süreceğine dair kabaca bir fikir edinebilir, ardından ürünlerin ne zaman hazır olduğunu görmek için her gün kontrol edebilirsiniz.

Bu durum büyük bir çiftlikte iş gücü üzerinde büyük bir etki yaratır ve çiftçinin beklenmedik biçimde erkenden hazır olan ürünleri kaçırma riskini doğurur. Çiftçi, sıcaklıkları ölçerek bitkinin aldığı BDG'yi hesaplayabilir ve böylece yalnızca olgunlaşma zamanının yaklaştığı dönemlerde kontrol yapabilir.

Bir çiftçi, IoT cihazı kullanarak sıcaklık verilerini toplayıp bitkiler olgunlaşmaya yaklaştığında otomatik olarak bildirim alabilir. Bunun için tipik bir mimaride IoT cihazları sıcaklığı ölçer ve ardından MQTT gibi bir yöntem kullanarak bu telemetri verilerini İnternet üzerinden yayımlar. Sunucu kodu bu verileri dinler ve bir veritabanı gibi bir yere kaydeder. Böylece veriler daha sonra analiz edilebilir; örneğin her gün BDG'yi hesaplayan, o ana kadar her ürün için biriken BDG'yi toplayan ve bitki olgunlaşmaya yaklaştığında uyarı veren bir gece işi çalıştırılabilir.

![Telemetri verileri bir sunucuya gönderilir ve ardından bir veritabanına kaydedilir](../../../../../translated_images/tr/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Sunucu kodu, ek bilgiler ekleyerek verileri zenginleştirebilir. Örneğin IoT cihazı, hangi cihaz olduğunu belirtmek için bir tanımlayıcı yayımlayabilir; sunucu kodu da bunu kullanarak cihazın konumunu ve hangi ürünleri izlediğini bulabilir. Ayrıca bazı IoT cihazlarında doğru zamanı izlemek için gerekli donanım bulunmadığından veya İnternet üzerinden geçerli zamanı okumak için ek kod gerektiğinden, mevcut saat gibi temel veriler de eklenebilir.

✅ Sizce farklı tarlaların sıcaklıkları neden farklı olabilir?

### Görev - sıcaklık bilgilerini yayımlama

IoT cihazınızı kullanarak MQTT üzerinden sıcaklık verilerini yayımlamak ve daha sonra analiz edebilmek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-temp-publish.md)

### Görev - sıcaklık bilgilerini yakalama ve depolama

IoT cihazı telemetri yayımlamaya başladığında sunucu kodu bu verilere abone olacak ve verileri depolayacak şekilde yazılabilir. Sunucu kodu, verileri bir veritabanına kaydetmek yerine Virgülle Ayrılmış Değerler (CSV) dosyasına kaydedecek. CSV dosyaları verileri metin olarak satırlar hâlinde depolar; her değer virgülle ayrılır ve her kayıt yeni bir satırda yer alır. Verileri dosya olarak kaydetmek için kullanışlı, insanlar tarafından okunabilir ve yaygın biçimde desteklenen bir yöntemdir.

CSV dosyasında iki sütun bulunacak: *date* ve *temperature*. date *date* sütunu, sunucunun mesajı aldığı geçerli tarih ve saat olarak ayarlanır; *temperature* ise telemetri mesajından gelir.

1. Telemetriye abone olacak sunucu kodunu oluşturmak için 4. dersteki adımları tekrarlayın. Komut yayımlamak için kod eklemeniz gerekmez.

    Bunun için izlenecek adımlar şunlardır:

    * Bir Python Sanal Ortamı yapılandırıp etkinleştirme

    * paho-mqtt pip paketini yükleme

    * Telemetri konusuna yayımlanan MQTT mesajlarını dinleyecek kodu yazma

      > ⚠️ Gerekirse telemetri almak üzere bir Python uygulaması oluşturma konusunda [4. dersteki talimatlara başvurabilirsiniz](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Bu proje için klasöre bir ad verin `temperature-sensor-server`.

1. öğesinin `client_name` bu projeyi yansıttığından emin olun:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Mevcut içe aktarma ifadelerinin altına, dosyanın en üstüne aşağıdaki içe aktarma ifadelerini ekleyin:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Bu ifadeler; dosyaları okumak için bir kitaplık, CSV dosyalarıyla etkileşim kurmak için bir kitaplık ve tarihler ile saatlerle çalışmaya yardımcı olacak bir kitaplık içe aktarır.

1. Aşağıdaki kodu `handle_telemetry` işlevinden önce ekleyin:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Bu kod, yazılacak dosyanın adı ve CSV dosyasının sütun başlıklarının adları için bazı sabitler tanımlar. CSV dosyasının ilk satırında geleneksel olarak virgülle ayrılmış sütun başlıkları bulunur.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Aşağıdaki kodu `handle_telemetry` işlevinin sonuna ekleyin:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Bu kod CSV dosyasını açar ve sonuna yeni bir satır ekler. Satırda, okunabilir biçimde biçimlendirilmiş geçerli tarih ve saat ile IoT cihazından alınan sıcaklık bulunur. Veriler [ISO 8601 biçiminde](https://wikipedia.org/wiki/ISO_8601) saat dilimiyle, ancak mikrosaniyeler olmadan saklanır.

1. IoT cihazınızın veri gönderdiğinden emin olarak bu kodu öncekiyle aynı şekilde çalıştırın. Adı `temperature.csv` olan bir CSV dosyası aynı klasörde oluşturulur. Dosyayı açarsanız tarih/saatlerini ve sıcaklık ölçümlerini görürsünüz:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Verileri yakalamak için bu kodu bir süre çalıştırın. GDD hesaplamaları için yeterli veri toplamak amacıyla bunu ideal olarak tam bir gün boyunca çalıştırmalısınız.

    > 💁 Sanal IoT Cihazı kullanıyorsanız, her sıcaklık değeri istendiğinde aynı sıcaklığı almamak için rastgele seçeneğini işaretleyin ve bir aralık belirleyin.
    ![Rastgele seçeneğini işaretleyin ve bir aralık belirleyin](../../../../../translated_images/tr/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Bunu tam bir gün boyunca çalıştırmak istiyorsanız, güç ayarlarını değiştirerek veya şu tür bir şey çalıştırarak sunucu kodunuzun çalıştığı bilgisayarın uyku moduna geçmeyeceğinden emin olmanız gerekir: [bu, sistemi etkin tutan Python betiği](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Bu kodu [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) klasöründe bulabilirsiniz.

### Görev - saklanan verileri kullanarak GDD'yi hesaplama

Sunucu sıcaklık verilerini kaydettikten sonra bir bitkinin GDD değeri hesaplanabilir.

Bunu elle yapmak için izlenecek adımlar:

1. Bitki için taban sıcaklığı bulun. Örneğin, çilekler için taban sıcaklık 10°C'dir.

1. dosyasından `temperature.csv`, günün en yüksek ve en düşük sıcaklıklarını bulun

1. GDD'yi hesaplamak için daha önce verilen GDD hesaplamasını kullanın

Örneğin, günün en yüksek sıcaklığı 25°C ve en düşük sıcaklığı 12°C ise:

![GDD = 25 ile 12'yi toplayıp ikiye bölün; ardından sonuçtan 10 çıkarın. Sonuç 8,5 olur](../../../../../translated_images/tr/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Dolayısıyla çilekler **8.5** GDD almıştır. Çileklerin meyve vermesi için yaklaşık 250 GDD gerekir; yani daha epey zaman var.

---

## 🚀 Meydan okuma

Bitkilerin büyümesi için ısıdan fazlası gerekir. Başka nelere ihtiyaç vardır?

Bunları ölçebilecek sensörler olup olmadığını araştırın. Bu değerleri kontrol etmek için kullanılabilecek aktüatörler neler olabilir? Bitki büyümesini en iyi duruma getirmek için bir veya daha fazla IoT cihazını nasıl bir araya getirirdiniz?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Gözden geçirme ve bireysel çalışma

* Dijital tarım hakkında daha fazla bilgi için [Dijital Tarım Wikipedia sayfasını](https://wikipedia.org/wiki/Digital_agriculture)okuyun. Ayrıca hassas tarım hakkında daha fazla bilgi için [Hassas Tarım Wikipedia sayfasını](https://wikipedia.org/wiki/Precision_agriculture).
* Büyüme derece-günlerinin tam hesabı burada verilen basitleştirilmiş hesaptan daha karmaşıktır. Daha karmaşık denklem ve taban sıcaklığının altındaki sıcaklıklarla nasıl başa çıkılacağı hakkında daha fazla bilgi için [Büyüme Derece-Günü Wikipedia sayfasını](https://wikipedia.org/wiki/Growing_degree-day).
* Çiftçilikte hâlâ aynı yöntemleri kullansak bile gelecekte gıda kıtlığı yaşanabilir. Bu [YouTube'daki Geleceğin Yüksek Teknolojili Çiftlikleri videosunda](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Ödev

[Jupyter Notebook kullanarak GDD verilerini görselleştirme](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
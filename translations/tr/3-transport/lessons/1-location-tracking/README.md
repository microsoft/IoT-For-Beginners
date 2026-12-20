# Konum takibi

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Giriş

Çiftçiden tüketiciye gıda ulaştırmanın temel süreci; ürün kasalarını kamyonlara, gemilere, uçaklara veya diğer ticari taşıma araçlarına yüklemeyi ve yiyecekleri doğrudan müşteriye ya da işlenmek üzere merkezi bir dağıtım merkezine veya depoya teslim etmeyi içerir. Çiftlikten tüketiciye kadar olan uçtan uca sürecin tamamı, *tedarik zinciri*. adı verilen sürecin bir parçasıdır. Arizona State Üniversitesi W. P. Carey İşletme Okulu'nun aşağıdaki videosunda tedarik zinciri kavramı ve nasıl yönetildiği daha ayrıntılı olarak ele alınıyor.

[![Tedarik Zinciri Yönetimi nedir? Arizona State Üniversitesi W. P. Carey İşletme Okulu'ndan bir video](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

IoT cihazları eklemek tedarik zincirinizi önemli ölçüde iyileştirebilir; ürünlerin nerede olduğunu yönetmenizi, taşıma ve ürün elleçleme işlemlerini daha iyi planlamanızı ve sorunlara daha hızlı yanıt vermenizi sağlar.

Kamyonlar gibi bir araç filosunu yönetirken her aracın belirli bir anda nerede olduğunu bilmek faydalıdır. Araçlara konumlarını IoT sistemlerine gönderen GPS sensörleri takılabilir; böylece sahipleri araçlarının konumunu belirleyebilir, izledikleri rotayı görebilir ve varış noktalarına ne zaman ulaşacaklarını öğrenebilir. Çoğu araç WiFi kapsama alanının dışında çalıştığından bu tür verileri göndermek için hücresel ağları kullanır. Bazen GPS sensörü, elektronik seyir defterleri gibi daha karmaşık IoT cihazlarının içine yerleştirilir. Bu cihazlar, sürücülerin çalışma saatleriyle ilgili yerel yasalara uymasını sağlamak için bir kamyonun ne kadar süredir yolda olduğunu takip eder.

Bu derste, bir aracın konumunu Küresel Konumlandırma Sistemi (GPS) sensörünü kullanarak takip etmeyi öğreneceksiniz.

Bu derste ele alacaklarımız:

* [Bağlantılı araçlar](#connected-vehicles)
* [Coğrafi koordinatlar](#geospatial-coordinates)
* [Küresel Konumlandırma Sistemleri (GPS)](#global-positioning-systems-gps)
* [GPS sensör verilerini okuma](#read-gps-sensor-data)
* [NMEA GPS verileri](#nmea-gps-data)
* [GPS sensör verilerinin kodunu çözme](#decode-gps-sensor-data)

## Bağlantılı araçlar

IoT, *bağlantılı araç*. filoları oluşturarak malların taşınma biçimini dönüştürüyor. Bu araçlar, konumları ve diğer sensör verileriyle ilgili bilgileri merkezi BT sistemlerine iletir. Bağlantılı araçlardan oluşan bir filonun birçok faydası vardır:

* Konum takibi - bir aracın herhangi bir anda nerede olduğunu belirleyebilir ve şunları yapabilirsiniz:

  * Bir araç varış noktasına yaklaşırken boşaltma ekibini hazırlamak için uyarı almak
  * Çalınan araçları bulmak
  * Araçları yolculuk sırasında yeniden yönlendirmek için konum ve rota verilerini trafik sorunlarıyla birleştirmek
  * Vergi kurallarına uymak. Bazı ülkeler, araçlardan kamuya açık yollarda katettikleri mesafeye göre ücret alır; (örneğin [Yeni Zelanda'nın RUC sistemi](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)). Bu nedenle bir aracın kamuya açık yollarda mı yoksa özel yollarda mı olduğunu bilmek, ödenecek vergiyi hesaplamayı kolaylaştırır.
  * Arıza durumunda bakım ekiplerinin nereye gönderileceğini bilmek

* Sürücü telemetrisi - sürücülerin hız sınırlarına uyduğundan, uygun hızlarda viraj aldığından, erken ve etkili fren yaptığından ve güvenli araç kullandığından emin olabilmek. Bağlantılı araçlarda olayları kaydetmek için kameralar da bulunabilir. Bu veriler sigortayla ilişkilendirilebilir ve iyi sürücülere daha düşük ücretler sunulabilir.

* Sürücü çalışma saatlerine uyum - sürücülerin motoru açıp kapattıkları saatlere göre yasal olarak izin verilen süre boyunca araç kullandıklarından emin olmak.

Bu faydalar birleştirilebilir; örneğin, sürücü izin verilen sürüş süresi içinde varış noktasına ulaşamayacaksa sürücü çalışma saatlerine uyumu konum takibiyle birleştirerek sürücüyü yeniden yönlendirebilirsiniz. Bunlar, sıcaklık kontrollü kamyonlardaki sıcaklık verileri gibi araca özgü diğer telemetri verileriyle de birleştirilebilir; böylece mevcut rota malların uygun sıcaklıkta tutulmasını engelleyecekse araçların rotası değiştirilebilir.

> 🎓 Lojistik, malların bir yerden başka bir yere taşınması sürecidir; örneğin bir çiftlikten bir veya daha fazla depoya uğrayarak bir süpermarkete taşınması. Bir çiftçi, kamyona yüklenen domates kasalarını hazırlar. Kasalar merkezi bir depoya teslim edilir ve farklı türde ürünlerden oluşan bir karışım içerebilecek ikinci bir kamyona yüklenerek bir süpermarkete götürülür.

Araç takibinin temel bileşeni GPS'tir; bu sensörler Dünya'nın herhangi bir yerindeki konumlarını belirleyebilir. Bu derste, önce Dünya üzerindeki bir konumun nasıl tanımlanacağını öğrenerek bir GPS sensörünü nasıl kullanacağınızı öğreneceksiniz.

## Coğrafi koordinatlar

Coğrafi koordinatlar, Dünya yüzeyindeki noktaları tanımlamak için kullanılır; tıpkı koordinatların bilgisayar ekranında bir piksele veya kanaviçe işlemede bir ilmeğe konum vermek için kullanılması gibi. Tek bir nokta bir çift koordinatla belirtilir. Örneğin, ABD'nin Washington eyaletindeki Redmond'da bulunan Microsoft Kampüsü 47.6423109, -122.1390293 konumundadır.

### Enlem ve boylam

Dünya bir küredir; yani üç boyutlu bir dairedir. Bu nedenle noktalar, daire geometrisinde olduğu gibi, Dünya'nın 360 dereceye bölünmesiyle tanımlanır. Enlem kuzeyden güneye olan derece sayısını, boylam ise doğudan batıya olan derece sayısını ölçer.

> 💁 Dairelerin neden 360 dereceye bölündüğünün asıl nedenini kimse gerçekten bilmiyor. Wikipedia'daki [derece (açı) sayfasında](https://wikipedia.org/wiki/Degree_(angle)) olası nedenlerden bazıları ele alınıyor.

![Kuzey Kutbu'nda 90°, Kuzey Kutbu ile ekvatorun tam ortasında 45°, ekvatorda 0°, ekvator ile Güney Kutbu'nun tam ortasında -45° ve Güney Kutbu'nda -90° olan enlem çizgileri](../../../../../translated_images/tr/latitude-lines.11d8d91dfb2014a5.webp)

Enlem, Dünya'nın çevresini dolaşan ve ekvatora paralel uzanan çizgilerle ölçülür; bu çizgiler Kuzey ve Güney Yarımküreleri 90'ar dereceye böler. Ekvator 0°, Kuzey Kutbu 90° yani 90° Kuzey, Güney Kutbu ise -90° yani 90° Güney konumundadır.

Boylam, doğu ve batı yönündeki derece sayısıyla ölçülür. Boylamın 0° başlangıç noktası *Başlangıç Meridyeni*, olarak adlandırılır ve 1884'te Kuzey Kutbu'ndan Güney Kutbu'na uzanan, [İngiltere'nin Greenwich kentindeki Kraliyet Gözlemevi'nden geçen](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![bir çizgi olarak tanımlanmıştır.](../../../../../translated_images/tr/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Bir meridyen, Kuzey Kutbu'ndan Güney Kutbu'na uzanan ve bir yarım daire oluşturan hayalî düz bir çizgidir.

Bir noktanın boylamını ölçmek için, Başlangıç Meridyeni'nden o noktadan geçen bir meridyene kadar ekvator boyunca olan derece sayısı ölçülür. Boylam -180° yani 180° Batı'dan başlar, Başlangıç Meridyeni'nde 0°'den geçer ve 180° yani 180° Doğu'ya kadar uzanır. 180° ve -180° aynı noktayı, yani karşı meridyeni veya 180. meridyeni ifade eder. Bu meridyen, Dünya'nın Başlangıç Meridyeni'nin karşı tarafında yer alır.

> 💁 Karşı meridyen, yaklaşık olarak aynı konumda bulunan ancak düz bir çizgi olmayan ve jeopolitik sınırlara uyacak şekilde değişiklik gösteren Uluslararası Tarih Çizgisi ile karıştırılmamalıdır.

✅ Biraz araştırma yapın: Bulunduğunuz yerin enlem ve boylamını bulmaya çalışın.

### Derece, dakika ve saniye ile ondalık derece

Geleneksel olarak enlem ve boylam ölçümleri, zamanı ve mesafeyi ilk ölçüp kaydeden Eski Babillilerin kullandığı altmışlık sayı sistemiyle, yani 60 tabanında yapılırdı. Farkında bile olmadan muhtemelen her gün altmışlık sistemi kullanıyorsunuz: saatleri 60 dakikaya, dakikaları da 60 saniyeye bölüyorsunuz.

Boylam ve enlem derece, dakika ve saniye cinsinden ölçülür; bir dakika/derecenin 1'i eder, bir saniye ise/dakikanın 1'ine eşittir.

Örneğin, ekvatorda:

* 1° enlem **111,3 kilometredir**
* 1 enlem dakikası 111,3/60 = **1,855 kilometredir**
* 1 enlem saniyesi 1,855/60 = **0,031 kilometredir**

Dakika için tek tırnak, saniye için çift tırnak işareti kullanılır. Örneğin 2 derece, 17 dakika ve 43 saniye 2°17'43" şeklinde yazılır. Saniyenin kesirli bölümleri ondalık olarak gösterilir; örneğin yarım saniye 0°0'0.5" şeklinde yazılır.

Bilgisayarlar 60 tabanında çalışmadığından, çoğu bilgisayar sisteminde GPS verileri kullanılırken bu koordinatlar ondalık derece olarak verilir. Örneğin 2°17'43", 2.295277 şeklindedir. Derece simgesi genellikle kullanılmaz.

Bir noktanın koordinatları her zaman `latitude, longitude`şeklinde verilir; örneğin daha önceki Microsoft Kampüsü konumu olan 47.6423109,-122.117198 için:

* Enlemi 47.6423109'dur (Ekvatorun 47.6423109 derece kuzeyindedir)
* Boylamı -122.1390293'tür (Başlangıç Meridyeni'nin 122.1390293 derece batısındadır).

![47.6423109,-122.117198 konumundaki Microsoft Kampüsü](../../../../../translated_images/tr/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Küresel Konumlandırma Sistemleri (GPS)

GPS sistemleri, konumunuzu belirlemek için Dünya'nın yörüngesinde dönen birden fazla uyduyu kullanır. Muhtemelen farkında bile olmadan GPS sistemlerini kullandınız: telefonunuzdaki Apple Maps veya Google Maps gibi bir harita uygulamasında konumunuzu bulmak, Uber veya Lyft gibi bir yolculuk çağırma uygulamasında aracınızın nerede olduğunu görmek ya da uydu navigasyonunu kullanmak için (uydu navigasyonunu) aracınızda kullanmak gibi.

> 🎓 'Uydu navigasyonu'ndaki uydular GPS uydularıdır!

GPS sistemleri, her uydunun o anki konumunu ve hassas bir zaman damgasını içeren bir sinyal gönderen birden fazla uydu kullanarak çalışır. Bu sinyaller radyo dalgalarıyla gönderilir ve GPS sensöründeki bir anten tarafından algılanır. GPS sensörü bu sinyalleri algılar ve geçerli zamanı kullanarak sinyalin uydudan sensöre ulaşmasının ne kadar sürdüğünü ölçer. Radyo dalgalarının hızı sabit olduğundan GPS sensörü, gönderilen zaman damgasını kullanarak sensörün uydudan ne kadar uzakta olduğunu hesaplayabilir. GPS sensörü, en az 3 uydudan alınan verileri ve bu uyduların gönderdiği konumları birleştirerek Dünya üzerindeki konumunu belirleyebilir.

> 💁 GPS sensörlerinin radyo dalgalarını algılamak için antenlere ihtiyacı vardır. Araçlara yerleşik GPS ile birlikte takılan antenler, genellikle ön cama veya tavana yerleştirilerek iyi sinyal alacak şekilde konumlandırılır. Akıllı telefon veya IoT cihazı gibi ayrı bir GPS sistemi kullanıyorsanız, GPS sistemine ya da telefona yerleşik antenin gökyüzünü net bir şekilde görebildiğinden emin olmanız gerekir; örneğin cihazı ön cama monte edebilirsiniz.

![Sensörün birden fazla uyduya olan uzaklığı bilindiğinde konumu hesaplanabilir](../../../../../translated_images/tr/gps-satellites.04acf1148fe25fbf.webp)

GPS uyduları sensörün üzerinde sabit bir noktada değil, Dünya'nın çevresinde döner. Bu nedenle konum verileri enlem ve boylamın yanı sıra deniz seviyesinden yüksekliği de içerir.

GPS'in doğruluğu daha önce ABD ordusu tarafından yaklaşık 5 metreyle sınırlandırılmıştı. Bu kısıtlama 2000 yılında kaldırılarak 30 santimetre doğruluğa olanak sağlandı. Ancak sinyal paraziti nedeniyle bu doğruluğa her zaman ulaşmak mümkün değildir.

✅ Akıllı telefonunuz varsa harita uygulamasını açıp konumunuzun ne kadar doğru olduğunu görün. Daha doğru bir konum elde etmek için telefonunuzun birden fazla uyduyu algılaması kısa bir süre alabilir.

> 💁 Uydularda son derece hassas atom saatleri bulunur ancak bu saatler, (günde 0,0000038 saniye) sapma gösterir. Bunun nedeni, Einstein'ın özel ve genel görelilik kuramlarında öngördüğü üzere hız arttıkça zamanın yavaşlamasıdır; uydular Dünya'nın dönüşünden daha hızlı hareket eder. Bu sapma, özel ve genel görelilik kuramlarının öngörülerini kanıtlamak için kullanılmıştır ve GPS sistemlerinin tasarımında hesaba katılmalıdır. GPS uydusunda zaman gerçekten daha yavaş akar.

GPS sistemleri ABD, Rusya, Japonya, Hindistan, AB ve Çin dahil olmak üzere çeşitli ülkeler ve siyasi birlikler tarafından geliştirilip kullanıma sunulmuştur. Modern GPS sensörleri daha hızlı ve doğru konum belirlemek için bu sistemlerin çoğuna bağlanabilir.

> 🎓 Her bir sistemdeki uydu gruplarına takımyıldız adı verilir.

## GPS sensör verilerini okuma

Çoğu GPS sensörü GPS verilerini UART üzerinden gönderir.

> ⚠️ UART konusu [2. proje, 2. ders](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart)'te ele alınmıştı. Gerekirse o derse tekrar bakın.

IoT cihazınızda GPS verisi almak için bir GPS sensörü kullanabilirsiniz.

### Görev - GPS sensörü bağlama ve GPS verilerini okuma

IoT cihazınızı kullanarak GPS verilerini okumak için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-gps-sensor.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-gps-sensor.md)

## NMEA GPS verileri

Kodunuzu çalıştırdığınızda çıktıda anlamsız gibi görünen veriler görmüş olabilirsiniz. Bunlar aslında standart GPS verileridir ve her birinin bir anlamı vardır.

GPS sensörleri, NMEA 0183 standardını kullanan NMEA mesajlarıyla veri çıktısı verir. NMEA, şu ifadenin kısaltmasıdır: [Ulusal Deniz Elektroniği Birliği](https://www.nmea.org), deniz elektroniği cihazları arasındaki iletişim standartlarını belirleyen ABD merkezli bir ticaret kuruluşudur.

> 💁 Bu standart tescillidir ve en az ABD$2.000 dolara satılır; ancak standart hakkında kamuya açık yeterli bilgi bulunduğundan standardın büyük bölümü tersine mühendislikle çözümlenmiş ve açık kaynaklı ya da diğer ticari olmayan kodlarda kullanılabilir hâle gelmiştir.

Bu mesajlar metin tabanlıdır. Her mesaj bir *cümleden* oluşur ve bu cümle `$` karakteriyle başlar; ardından mesajın kaynağını belirten 2 karakter gelir (ör. ABD GPS sistemi için GP, Rus GPS sistemi GLONASS için GN)ve mesaj türünü belirten 3 karakter. Mesajın geri kalanı virgülle ayrılmış alanlardan oluşur ve yeni satır karakteriyle biter.

Alınabilecek mesaj türlerinden bazıları şunlardır:

| Tür | Açıklama |
| ---- | ----------- |
| GGA | GPS konum sabitleme verileri; GPS sensörünün enlem, boylam ve rakım bilgileri ile bu konumu hesaplamak için görüş alanındaki uydu sayısını içerir. |
| ZDA | Yerel saat dilimi de dâhil olmak üzere geçerli tarih ve saat |
| GSV | Görüş alanındaki uyduların ayrıntıları — GPS sensörünün sinyal algılayabildiği uydular olarak tanımlanır |

> 💁 GPS verileri zaman damgaları içerir; bu nedenle gerektiğinde IoT cihazınız, bir NTP sunucusuna veya dahili gerçek zamanlı saate güvenmek yerine GPS sensöründen saat bilgisini alabilir.

GGA mesajı, geçerli konumu şu biçimi kullanarak içerir: `(dd)dmm.mmmm` , ayrıca yönü belirtmek için tek bir karakter kullanılır. Biçimdeki `d` dereceyi, `m` ise dakikayı ifade eder; saniyeler, dakikanın ondalık kısmı olarak gösterilir. Örneğin 2°17'43", 217.716666667 olur; yani 2 derece, 17.716666667 dakika.

Yön karakteri enlem için kuzeyi veya güneyi belirtmek üzere `N` ya da `S` olabilir; boylam içinse doğuyu veya batıyı belirtmek üzere `E` ya da `W` olabilir. Örneğin, 2°17'43" enleminin yön karakteri `N`, -2°17'43" enleminin yön karakteri ise `S`.

Örneğin, NMEA cümlesi `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Enlem kısmı `4738.538654,N`şeklindedir ve ondalık derece cinsinden 47.6423109 değerine dönüştürülür. `4738.538654` 47.6423109'dur ve yön `N` (kuzey)olduğundan pozitif bir enlemdir.

* Boylam kısmı `12208.341758,W`şeklindedir ve ondalık derece cinsinden -122.1390293 değerine dönüştürülür. `12208.341758` 122.1390293°'dir ve yön `W` (batı)olduğundan negatif bir boylamdır.

## GPS sensörü verilerini çözümleme

Ham NMEA verilerini kullanmak yerine, bunları daha kullanışlı bir biçime dönüştürmek daha iyidir. Ham NMEA mesajlarından yararlı verileri çıkarmanıza yardımcı olacak birden fazla açık kaynaklı kitaplık kullanabilirsiniz.

### Görev - GPS sensörü verilerini çözümleme

IoT cihazınızı kullanarak GPS sensörü verilerini çözümlemek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-gps-decode.md)

---

## 🚀 Meydan okuma

Kendi NMEA çözücünüzü yazın! NMEA cümlelerini çözümlemek için üçüncü taraf kitaplıklara güvenmek yerine, NMEA cümlelerinden enlem ve boylamı çıkarmak üzere kendi çözücünüzü yazabilir misiniz?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Gözden geçirme ve bireysel çalışma

* Şu kaynakta Coğrafi Koordinatlar hakkında daha fazla bilgi edinin: [Wikipedia'daki coğrafi koordinat sistemi sayfası](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Dünya dışındaki gök cisimlerinin başlangıç meridyenleri hakkında şu kaynakta bilgi edinin: [Wikipedia'daki Başlangıç Meridyeni sayfası](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* AB, Japonya, Rusya, Hindistan ve ABD gibi çeşitli dünya hükûmetleri ve siyasi birliklerinin kullandığı farklı GPS sistemlerini araştırın.

## Ödev

[Diğer GPS verilerini araştırın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
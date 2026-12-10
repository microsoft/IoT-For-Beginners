# Toprak nemini tespit et

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-6.3e493b60eee85adc.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu ders, şu serinin bir parçası olarak işlendi: [Yeni Başlayanlar İçin IoT Projesi 2 - Dijital Tarım serisi](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) Microsoft Reactor'dan [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Toprak nemi sensörleri ve dijital tarım](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Giriş

Bir önceki derste ortamla ilgili bir özelliği ölçmeyi ve bunu bitki büyümesini tahmin etmek için kullanmayı ele aldık. Sıcaklık kontrol edilebilir, ancak bunu yapmak pahalıdır ve kontrollü ortamlar gerektirir. Bitkiler için kontrol edilmesi en kolay ortam özelliği sudur; büyük ölçekli sulama sistemlerinden bahçelerini sulama kabıyla sulayan küçük çocuklara kadar her gün kontrol edilen bir şeydir.

![Bahçeyi sulayan bir çocuk](../../../../../translated_images/tr/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Bu derste toprak nemini ölçmeyi öğreneceksiniz; bir sonraki derste ise otomatik bir sulama sistemini nasıl kontrol edeceğinizi öğreneceksiniz. Bu derste üçüncü bir sensör tanıtılıyor. Daha önce ışık sensörü ve sıcaklık sensörü kullandınız; bu derste ayrıca sensörlerin ve aktüatörlerin IoT cihazlarıyla nasıl iletişim kurduğunu öğrenecek ve toprak nemi sensörünün verileri bir IoT cihazına nasıl gönderebileceğini daha iyi anlayacaksınız.

Bu derste şunları ele alacağız:

* [Toprak nemi](#soil-moisture)
* [Sensörlerin IoT cihazlarıyla iletişim kurma şekli](#how-sensors-communicate-with-iot-devices)
* [Topraktaki nem seviyesini ölçme](#measure-the-moisture-levels-in-soil)
* [Sensör kalibrasyonu](#sensor-calibration)

## Toprak nemi

Bitkilerin büyümek için suya ihtiyacı vardır. Suyu bitkinin her yerinden alırlar; suyun büyük kısmı kök sistemi tarafından emilir. Bitki suyu üç amaçla kullanır:

* [Fotosentez](https://wikipedia.org/wiki/Photosynthesis) - Bitkiler, karbonhidrat ve oksijen üretmek için su, karbondioksit ve ışığı kullanarak kimyasal bir tepkime gerçekleştirir.
* [Terleme](https://wikipedia.org/wiki/Transpiration) - Bitkiler, yapraklardaki gözenekler aracılığıyla havadaki karbondioksitin bitkiye geçmesini sağlamak için su kullanır. Bu süreç aynı zamanda besinleri bitkinin her yerine taşır ve tıpkı insanların terlemesi gibi bitkiyi serinletir.
* Yapı - bitkilerin yapılarını korumak için de suya ihtiyacı vardır; bitkiler %90 oranında sudan oluşur (insanlarda bu oran yalnızca %60'tır); bu su hücreleri sert tutar. Bir bitki yeterince su alamazsa solar ve sonunda ölür.

![Su bitki kökleri tarafından emilir, ardından bitkinin her yerine taşınarak fotosentezde ve bitkinin yapısının korunmasında kullanılır](../../../../../translated_images/tr/transpiration.b735aa34e4372e65.webp)

✅ Araştırın: Terleme yoluyla ne kadar su kaybedilir?

Kök sistemi, bitkinin yetiştiği toprağın neminden su sağlar. Toprakta çok az su varsa bitki büyümek için yeterince su ememez; çok fazla su varsa kökler işlevlerini sürdürmek için gereken oksijeni yeterince alamaz. Bu durum köklerin ölmesine ve bitkinin hayatta kalmak için yeterli besini alamamasına yol açar.

Bir çiftçinin bitkilerin en iyi şekilde büyümesini sağlaması için toprağın ne çok ıslak ne de çok kuru olması gerekir. IoT cihazları, toprak nemini ölçerek bu konuda yardımcı olabilir ve çiftçinin yalnızca gerektiğinde sulama yapmasını sağlayabilir.

### Toprak nemini ölçme yöntemleri

Toprak nemini ölçmek için kullanabileceğiniz çeşitli sensör türleri vardır:

* Dirençli - Dirençli bir sensörün toprağa giren 2 probu vardır. Bir proba elektrik akımı gönderilir, diğer prob da bu akımı alır. Sensör daha sonra toprağın direncini ölçer; yani ikinci probdaki akımın ne kadar azaldığını ölçer. Su elektriği iyi iletir, dolayısıyla toprağın su içeriği arttıkça direnç azalır.

    ![Dirençli bir toprak nemi sensörü](../../../../../translated_images/tr/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Birbirinden birkaç santimetre uzakta duran iki metal parçası (örneğin çivi) kullanarak ve aralarındaki direnci bir multimetreyle ölçerek dirençli bir toprak nemi sensörü yapabilirsiniz.

* Kapasitif - Kapasitif nem sensörü, pozitif ve negatif bir elektrik plakası arasında depolanabilen elektrik yükü miktarını ya da [kapasitansı](https://wikipedia.org/wiki/Capacitance)ölçer. Toprağın kapasitansı nem seviyesi değiştikçe değişir ve bu değişim, bir IoT cihazının ölçebileceği gerilime dönüştürülebilir. Toprak ne kadar ıslaksa çıkan gerilim o kadar düşük olur.

    ![Kapasitif bir toprak nemi sensörü](../../../../../translated_images/tr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Bunların ikisi de toprak nemini belirtmek için gerilim döndüren analog sensörlerdir. Peki bu gerilim kodunuza nasıl ulaşır? Bu sensörlerle ilgili daha ileri gitmeden önce, sensörlerin ve aktüatörlerin IoT cihazlarıyla nasıl iletişim kurduğuna bakalım.

## Sensörlerin IoT cihazlarıyla iletişim kurma şekli

Şimdiye kadar bu derslerde çeşitli sensörler ve aktüatörler öğrendiniz; fiziksel donanım laboratuvarlarını yaptıysanız bunlar IoT geliştirme kitinizle iletişim kuruyordu. Peki bu iletişim nasıl çalışıyor? Toprak nemi sensöründen alınan bir direnç ölçümü, kodunuzda kullanabileceğiniz bir sayıya nasıl dönüşüyor?

Çoğu sensör ve aktüatörle iletişim kurmak için bazı donanımlara ve bir iletişim protokolüne ihtiyaç duyarsınız; yani verilerin gönderilip alınması için iyi tanımlanmış bir yönteme. Örneğin kapasitif bir toprak nemi sensörünü ele alalım:

* Bu sensör IoT cihazına nasıl bağlanır?
* Gerilim ölçüyorsa bu bir analog sinyaldir; değerin dijital bir karşılığını oluşturmak için bir ADC'ye ihtiyaç duyulur. Bu değer, 0'ları ve 1'leri göndermek üzere değişen gerilimler biçiminde iletilir; peki her bit ne kadar süreyle gönderilir?
* Sensör dijital bir değer döndürüyorsa bu, yine her bitin ne kadar süreyle gönderildiği sorusunu beraberinde getiren bir 0 ve 1 akışı olur.
* Gerilim 0,1 saniye boyunca yüksek kalıyorsa bu tek bir 1 biti mi, arka arkaya iki 1 biti mi, yoksa 10 bit midir?
* Sayı hangi noktada başlar? `00001101` 25 mi, yoksa ilk 5 bit önceki değerin sonu mu?

Donanım, verilerin gönderildiği fiziksel bağlantıyı sağlar; farklı iletişim protokolleri ise verilerin doğru şekilde gönderilmesini veya alınmasını ve böylece yorumlanabilmesini sağlar.

### Genel Amaçlı Giriş/Çıkış (GPIO) pinleri

GPIO, donanımı IoT cihazınıza bağlamak için kullanabileceğiniz bir pin grubudur ve Raspberry Pi ya da Wio Terminal gibi IoT geliştirme kitlerinde genellikle bulunur. Bu bölümde ele alınan çeşitli iletişim protokollerini GPIO pinleri üzerinden kullanabilirsiniz. Bazı GPIO pinleri, genellikle 3.3 V veya 5 V gerilim sağlar; bazı pinler toprak hattıdır ve diğerleri programlanarak gerilim gönderecek şekilde (çıkış)veya gerilim alacak şekilde (giriş).

> 💁 Bir elektrik devresinde, kullandığınız devre elemanları üzerinden gerilimin toprağa bağlanması gerekir. Gerilimi bir pilin pozitif (+ve) ucu, toprağı ise negatif (-ve) ucu gibi düşünebilirsiniz.

Yalnızca açık veya kapalı değerleriyle ilgilendiğiniz bazı dijital sensör ve aktüatörlerde GPIO pinlerini doğrudan kullanabilirsiniz. Açık duruma yüksek, kapalı duruma düşük denir. Örnek olarak şunlar verilebilir:

* Buton. Bir butonu 5 V piniyle giriş olarak ayarlanmış bir pin arasına bağlayabilirsiniz. Butona bastığınızda 5 V pini ile giriş pini arasında buton üzerinden bir devre tamamlanır. Kodunuzdan giriş pinindeki gerilimi okuyabilirsiniz; gerilim yüksekse (5 V) butona basılmıştır, düşükse (0 V) butona basılmamıştır. Gerçek gerilimin kendisinin okunmadığını, bunun yerine gerilimin bir eşik değerin üstünde olup olmadığına bağlı olarak 1 veya 0 dijital sinyalinin alındığını unutmayın.

    ![Bir butona 5 volt gönderilir. Basılmadığında 0 volt, yani 0; basıldığında 5 volt, yani 1 döndürür](../../../../../translated_images/tr/button-with-digital.3749edea8eb885af.webp)

* LED. Bir LED'i bir çıkış piniyle bir toprak pini arasına bağlayabilirsiniz (bir direnç kullanarak; aksi takdirde LED'i yakarsınız). Kodunuzdan çıkış pinini yüksek olarak ayarlayabilirsiniz; bu durumda 3.3 V gönderilir ve 3.3 V pininden LED üzerinden toprak pinine bir devre oluşur. Böylece LED yanar.

    ![Bir LED'e 0 sinyali gönderilir (3.3 V)ve bu LED'i yakar. LED'e 0 gönderilirse (0 V)LED yanmaz.](../../../../../translated_images/tr/led-digital-control.13b9be14077ea49f.webp)

Daha gelişmiş sensörlerde GPIO pinlerini kullanarak dijital sensör ve aktüatörlerle doğrudan dijital veri gönderip alabilir ya da ADC ve DAC içeren denetleyici kartları üzerinden analog sensör ve aktüatörlerle iletişim kurabilirsiniz.

> 💁 Bu laboratuvarlar için Raspberry Pi kullanıyorsanız Grove Base Hat, analog sensör sinyallerini GPIO üzerinden gönderilebilecek dijital sinyallere dönüştüren donanıma sahiptir.

✅ GPIO pinleri olan bir IoT cihazınız varsa bu pinleri bulun ve hangi pinlerin gerilim, toprak veya programlanabilir pin olduğunu gösteren bir şema bulun.

### Analog pinler

Arduino cihazları gibi bazı cihazlarda analog pinler bulunur. Bunlar GPIO pinlerine benzer, ancak yalnızca dijital sinyalleri desteklemek yerine gerilim aralıklarını sayısal değerlere dönüştüren bir ADC'ye sahiptir. ADC'nin çözünürlüğü genellikle 10 bittir; bu da gerilimleri 0-1.023 aralığındaki değerlere dönüştürdüğü anlamına gelir.

Örneğin, 3.3 V'luk bir kartta sensör 3.3 V döndürürse döndürülen değer 1.023 olur. Döndürülen gerilim 1,65 V ise değer 511 olur.

![Toprak nemi sensörüne 3.3 V gönderilir ve sensör 1,65 V döndürür; okuma değeri 511'dir](../../../../../translated_images/tr/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Gece lambası - 3. derse dönersek, ışık sensörü 0-1.023 aralığında bir değer döndürmüştü. Wio Terminal kullanıyorsanız sensör bir analog pine bağlanmıştı. Raspberry Pi kullanıyorsanız sensör, GPIO pinleri üzerinden iletişim kurmak için entegre ADC'si bulunan temel karttaki bir analog pine bağlanmıştı. Sanal cihaz, analog pini taklit etmek için 0-1.023 aralığında bir değer gönderecek şekilde ayarlanmıştı.

Toprak nemi sensörleri gerilime dayanır; bu nedenle analog pinleri kullanır ve 0-1.023 aralığında değerler verir.

### Entegre Devreler Arası  (I<sup>2</sup>C)

I<sup>2</sup>C, şu şekilde telaffuz edilir: *I-kare-C*, çok denetleyicili, çok çevre birimli bir protokoldür; bağlı her cihaz, I üzerinden iletişim kuran bir denetleyici veya çevre birimi olarak görev yapabilir<sup>2</sup>C veri yolu (veri aktaran bir iletişim sisteminin adı). Veriler adreslenmiş paketler halinde gönderilir ve her paket, iletişim kurmak üzere hedeflenen bağlı cihazın adresini içerir.

> 💁 Bu model eskiden ana/bağımlı olarak adlandırılıyordu; ancak bu terminoloji kölelikle ilişkilendirildiği için kullanımdan kaldırılıyor. [Açık Kaynak Donanım Derneği, denetleyici/çevre birimi](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/)terimlerini benimsemiştir; ancak eski terminolojiye hâlâ rastlayabilirsiniz.

Cihazların, I'ye bağlanırken kullandıkları bir adresi vardır<sup>2</sup>C veri yolu; bu adres genellikle cihaza sabit olarak kodlanmıştır. Örneğin, Seeed'in her Grove sensörü türü aynı adrese sahiptir; dolayısıyla tüm ışık sensörlerinin adresi aynıdır ve tüm butonların adresi de ışık sensörlerinin adresinden farklı, aynı bir adrestir. Bazı cihazların adresi, jumper ayarları değiştirilerek veya pinler lehimlenerek değiştirilebilir.

I<sup>2</sup>C veri yolu, 2 ana kablodan ve 2 güç kablosundan oluşur:

| Kablo | Adı | Açıklama |
| ---- | --------- | ----------- |
| SDA | Seri Veri | Bu kablo, cihazlar arasında veri göndermek için kullanılır. |
| SCL | Seri Saat | Bu kablo, denetleyicinin belirlediği hızda bir saat sinyali gönderir. |
| VCC | Ortak kollektör gerilimi | Cihazlara güç sağlar. Bu kablo SDA ve SCL kablolarına bağlanır; bir çekme direnci üzerinden cihazlara güç verir ve denetleyici olmadığında sinyali kapatır. |
| GND | Toprak | Elektrik devresi için ortak bir toprak bağlantısı sağlar. |

![SDA ve SCL kablolarına bağlı 3 cihazın ortak bir toprak kablosunu paylaştığı I2C veri yolu](../../../../../translated_images/tr/i2c.83da845dde02256b.webp)

Veri göndermek için bir cihaz, veri göndermeye hazır olduğunu belirtmek üzere bir başlatma koşulu oluşturur. Ardından denetleyici olur. Denetleyici daha sonra iletişim kurmak istediği cihazın adresini ve veri okumak mı yazmak mı istediğini gönderir. Veri iletildikten sonra denetleyici, işlemin bittiğini belirtmek için bir durdurma koşulu gönderir. Bunun ardından başka bir cihaz denetleyici olabilir ve veri gönderip alabilir.

I<sup>2</sup>C'nin hız sınırları vardır ve sabit hızlarda çalışan 3 farklı modu bulunur. En hızlısı, en yüksek 3,4 Mbps hıza sahip Yüksek Hız modudur (saniyede megabit); ancak bu hızı destekleyen cihaz sayısı çok azdır. Örneğin Raspberry Pi, 400 Kbps hızlı moduyla sınırlıdır (saniyede kilobit). Standart mod 100 Kbps hızında çalışır.

> 💁 IoT donanımınız olarak Grove Base hat'e sahip bir Raspberry Pi kullanıyorsanız, kart üzerinde I<sup>2</sup>C sensörleriyle iletişim kurmak için kullanabileceğiniz birkaç I<sup>2</sup>C soketi görebilirsiniz. Analog Grove sensörleri de analog değerleri dijital veri olarak göndermek için ADC ile I<sup>2</sup>C kullanır. Bu nedenle kullandığınız ışık sensörü, Raspberry Pi yalnızca dijital pinleri desteklediğinden, analog bir pini taklit etti ve değer I<sup>2</sup>C üzerinden gönderildi.

### Evrensel asenkron alıcı-verici (UART)

UART, iki cihazın iletişim kurmasını sağlayan fiziksel devreler içerir. Her cihazda 2 iletişim pini vardır: iletim (Tx) ve alım (Rx). İlk cihazın Tx pini ikinci cihazın Rx pinine, ikinci cihazın Tx pini ise ilk cihazın Rx pinine bağlanır. Bu, verilerin her iki yönde de gönderilmesini sağlar.

* 1. cihaz, Tx pininden veri gönderir ve bu veri 2. cihazın Rx pininden alınır
* 1. cihaz, 2. cihaz tarafından Tx pininden gönderilen veriyi Rx pininden alır

![Bir yongadaki Tx pininin diğerindeki Rx pinine ve tersi şekilde bağlandığı UART](../../../../../translated_images/tr/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Veriler her seferinde bir bit gönderilir ve bu *seri* iletişim olarak bilinir. Çoğu işletim sistemi ve mikrodenetleyicide *seri bağlantı noktaları*, yani kodunuzun kullanabileceği seri verileri gönderip alabilen bağlantılar bulunur.

UART cihazlarının, verilerin saniyede kaç bit hızla gönderilip alınacağını belirten bir [baud hızı](https://wikipedia.org/wiki/Symbol_rate) (sembol hızı olarak da bilinir) vardır. Yaygın baud hızlarından biri 9.600'dür; bu, her saniye 9.600 bit (0 ve 1) veri gönderildiği anlamına gelir.

UART başlangıç ve bitiş bitleri kullanır; yani bir bayt (8 bit) veri göndermek üzere olduğunu belirtmek için bir başlangıç biti, ardından 8 biti gönderdikten sonra da bir bitiş biti gönderir.

UART hızı donanıma bağlıdır, ancak en hızlı uygulamalar bile 6.5 Mbps'yi (saniyede megabit veya saniyede gönderilen milyonlarca 0 ya da 1 biti) aşmaz.

UART'ı GPIO pinleri üzerinden kullanabilirsiniz: Bir pini Tx, diğerini Rx olarak ayarlayıp ardından bunları başka bir cihaza bağlayabilirsiniz.

> 💁 IoT donanımınız olarak Grove Base hat'e sahip bir Raspberry Pi kullanıyorsanız, kart üzerinde UART protokolünü kullanan sensörlerle iletişim kurmak için kullanabileceğiniz bir UART soketi görebilirsiniz.

### Seri Çevresel Arayüz (SPI)

SPI, kısa mesafelerde iletişim kurmak için tasarlanmıştır; örneğin bir mikrodenetleyicinin flaş bellek gibi bir depolama cihazıyla iletişim kurması için. Tek bir denetleyicinin (genellikle IoT cihazının işlemcisi) birden çok çevre birimiyle etkileşime girdiği denetleyici/çevre birimi modeline dayanır. Denetleyici, bir çevre birimi seçerek ve veri gönderip isteyerek her şeyi kontrol eder.

> 💁 I<sup>2</sup>C'de olduğu gibi, denetleyici ve çevre birimi terimleri yakın zamanda değiştirildi; bu nedenle eski terimlerin hâlâ kullanıldığını görebilirsiniz.

SPI denetleyicileri, her çevre birimi için 1 ek kabloyla birlikte 3 kablo kullanır. Çevre birimleri 4 kablo kullanır. Bu kablolar şunlardır:

| Kablo | Ad | Açıklama |
| ---- | --------- | ----------- |
| COPI | Denetleyici Çıkışı, Çevre Birimi Girişi | Bu kablo, verileri denetleyiciden çevre birimine göndermek için kullanılır. |
| CIPO | Denetleyici Girişi, Çevre Birimi Çıkışı | Bu kablo, verileri çevre biriminden denetleyiciye göndermek için kullanılır. |
| SCLK | Seri Saat | Bu kablo, denetleyici tarafından ayarlanan hızda bir saat sinyali gönderir. |
| CS   | Yonga Seçimi | Denetleyicide, her çevre birimi için bir tane olmak üzere birden fazla kablo bulunur ve her kablo ilgili çevre biriminin CS kablosuna bağlanır. |

![Bir denetleyici ve iki çevre birimiyle SPI](../../../../../translated_images/tr/spi.297431d6f98b386b.webp)

CS kablosu, COPI ve CIPO kabloları üzerinden iletişim kurarak her seferinde bir çevre birimini etkinleştirmek için kullanılır. Denetleyicinin çevre birimini değiştirmesi gerektiğinde, o anda etkin olan çevre birimine bağlı CS kablosunu devre dışı bırakır ve ardından iletişim kurmak istediği bir sonraki çevre birimine bağlı kabloyu etkinleştirir.

SPI *tam çift yönlüdür*; yani denetleyici, COPI ve CIPO kablolarını kullanarak aynı çevre biriminden aynı anda veri gönderip alabilir. SPI, cihazları eşzamanlı tutmak için SCLK kablosunda bir saat sinyali kullanır; bu nedenle doğrudan UART üzerinden veri göndermenin aksine başlangıç ve bitiş bitlerine ihtiyaç duymaz.

SPI için tanımlanmış hız sınırları yoktur; uygulamalar genellikle saniyede birden fazla megabayt veri aktarabilir.

IoT geliştirici kitleri genellikle GPIO pinlerinin bazıları üzerinden SPI'ı destekler. Örneğin, Raspberry Pi'de SPI için GPIO pinleri 19, 21, 23, 24 ve 26'yı kullanabilirsiniz.

### Kablosuz

Bazı sensörler Bluetooth (özellikle Bluetooth Düşük Enerji veya BLE), LoRaWAN (**Lo**ng **Ra**nge düşük güçlü ağ protokolü) ya da WiFi gibi standart kablosuz protokoller üzerinden iletişim kurabilir. Bunlar, fiziksel olarak bir IoT cihazına bağlı olmayan uzak sensörlerin kullanılmasını sağlar.

Buna örnek olarak ticari toprak nemi sensörleri verilebilir. Bunlar bir tarladaki toprak nemini ölçer ve ardından verileri bir hub cihazına LoRaWan üzerinden gönderir. Hub cihazı verileri işler veya İnternet üzerinden gönderir. Bu sayede sensör, verileri yöneten IoT cihazından uzakta olabilir; böylece güç tüketimi ve büyük WiFi ağlarına ya da uzun kablolara duyulan ihtiyaç azalır.

BLE, bilekte kullanılan fitness takip cihazları gibi gelişmiş sensörlerde popülerdir. Bunlar birden fazla sensörü bir araya getirir ve sensör verilerini telefonunuz gibi bir IoT cihazına BLE üzerinden gönderir.

✅ Üzerinizde, evinizde ya da okulunuzda Bluetooth sensörleri var mı? Bunlar sıcaklık sensörleri, doluluk sensörleri, cihaz takip cihazları ve fitness cihazları olabilir.

Ticari cihazların bağlanması için kullanılan popüler yöntemlerden biri Zigbee'dir. Zigbee, cihazlar arasında örgü ağlar kurmak için WiFi kullanır. Her cihaz, mümkün olduğunca çok yakındaki cihaza bağlanarak örümcek ağı gibi çok sayıda bağlantı oluşturur. Bir cihaz İnternet'e mesaj göndermek istediğinde, mesajı en yakındaki cihazlara gönderebilir; bu cihazlar da mesajı yakındaki diğer cihazlara iletir ve mesaj bir koordinatöre ulaşana kadar bu şekilde devam eder. Ardından mesaj İnternet'e gönderilebilir.

> 🐝 Zigbee adı, bal arılarının kovana döndükten sonra yaptıkları sallanma dansını ifade eder.

## Topraktaki nem seviyelerini ölçme

Bir toprak nemi sensörü, IoT cihazı ve bir ev bitkisi ya da yakındaki bir toprak parçası kullanarak toprağın nem seviyesini ölçebilirsiniz.

### Görev - toprak nemini ölçme

IoT cihazınızı kullanarak toprak nemini ölçmek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-soil-moisture.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-soil-moisture.md)

## Sensör kalibrasyonu

Sensörler, direnç veya kapasitans gibi elektriksel özelliklerin ölçümüne dayanır.

> 🎓 Ohm (Ω) cinsinden ölçülen direnç, bir şeyin içinden geçen elektrik akımına ne kadar karşı koyduğunu gösterir. Bir malzemeye gerilim uygulandığında, içinden geçen akım miktarı malzemenin direncine bağlıdır. [Wikipedia'daki elektrik direnci sayfasında](https://wikipedia.org/wiki/Electrical_resistance_and_conductance) daha fazla bilgi edinebilirsiniz.

> 🎓 Farad (F) cinsinden ölçülen kapasitans, bir bileşenin veya devrenin elektrik enerjisi toplama ve depolama yeteneğidir. [Wikipedia'daki kapasitans sayfasında](https://wikipedia.org/wiki/Capacitance) kapasitans hakkında daha fazla bilgi edinebilirsiniz.

Bu ölçümler her zaman kullanışlı değildir; 22.5KΩ ölçüm veren bir sıcaklık sensörü düşünün! Bunun yerine, ölçülen değerin kalibre edilerek kullanışlı bir birime dönüştürülmesi gerekir. Yani, ölçülen değerler ölçülen nicelikle eşleştirilerek yeni ölçümlerin doğru birime dönüştürülmesi sağlanır.

Bazı sensörler önceden kalibre edilmiş olarak gelir. Örneğin, önceki derste kullandığınız sıcaklık sensörü, sıcaklık ölçümünü °C cinsinden verebilmesi için zaten kalibre edilmişti. Fabrikada üretilen ilk sensör, bilinen bir sıcaklık aralığına maruz bırakılır ve direnci ölçülür. Bu değer daha sonra Ω (direnç birimi) cinsinden ölçülen değeri °C'ye dönüştürebilecek bir hesaplama oluşturmak için kullanılır.

> 💁 Sıcaklıktan direnci hesaplama formülüne [Steinhart–Hart denklemi](https://wikipedia.org/wiki/Steinhart–Hart_equation) denir.

### Toprak nemi sensörünü kalibre etme

Toprak nemi, gravimetrik veya hacimsel su içeriği kullanılarak ölçülür.

* Gravimetrik ölçüm, ölçülen birim toprak ağırlığındaki suyun ağırlığıdır; kuru toprağın kilogramı başına suyun kilogramı sayısı olarak ifade edilir
* Hacimsel ölçüm, ölçülen birim toprak hacmindeki suyun hacmidir; kuru toprağın metreküpü başına suyun metreküpü sayısı olarak ifade edilir

> 🇺🇸 Amerikalılar için, birimlerin tutarlılığı nedeniyle bu değerler kilogram yerine pound veya metreküp yerine fit küp kullanılarak ölçülebilir.

Toprak nemi sensörleri elektrik direncini veya kapasitansı ölçer. Bu değerler yalnızca toprak nemine göre değil, toprak türüne göre de değişir; çünkü topraktaki bileşenler toprağın elektriksel özelliklerini değiştirebilir. İdeal olarak sensörler kalibre edilmelidir; yani sensörden ölçümler alınmalı ve daha bilimsel bir yöntemle elde edilen ölçümlerle karşılaştırılmalıdır. Örneğin bir laboratuvar, belirli bir tarladan yılda birkaç kez alınan örnekleri kullanarak gravimetrik toprak nemini hesaplayabilir. Bu değerler sensörü kalibre etmek için kullanılarak sensör okuması gravimetrik toprak nemiyle eşleştirilebilir.

![Gerilim ile toprak nemi içeriğini gösteren bir grafik](../../../../../translated_images/tr/soil-moisture-to-voltage.df86d80cda158700.webp)

Yukarıdaki grafik, bir sensörün nasıl kalibre edileceğini gösterir. Bir toprak örneğinin gerilimi kaydedilir; ardından nemli ağırlık kuru ağırlıkla karşılaştırılarak bu örnek bir laboratuvarda ölçülür (önce ıslakken tartılır, sonra fırında kurutulur ve kuruyken tekrar tartılır). Birkaç ölçüm alındıktan sonra bunlar bir grafiğe aktarılabilir ve noktalara bir çizgi uydurulabilir. Bu çizgi, bir IoT cihazının aldığı toprak nemi sensörü okumalarını gerçek toprak nemi ölçümlerine dönüştürmek için kullanılabilir.

💁 Dirençli toprak nemi sensörlerinde, toprak nemi arttıkça gerilim de artar. Kapasitif toprak nemi sensörlerinde ise toprak nemi arttıkça gerilim azalır. Bu nedenle bu sensörlerin grafikleri yukarı değil aşağı eğimli olur.

![Grafikten enterpolasyonla elde edilmiş bir toprak nemi değeri](../../../../../translated_images/tr/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Yukarıdaki grafik, bir toprak nemi sensöründen alınan gerilim ölçümünü gösterir. Bu değer grafikteki çizgiye kadar takip edilerek gerçek toprak nemi hesaplanabilir.

Bu yaklaşım, çiftçinin bir tarla için yalnızca birkaç laboratuvar ölçümü alması gerektiği ve daha sonra toprak nemini ölçmek için IoT cihazlarını kullanabileceği anlamına gelir; böylece ölçüm alma süreci önemli ölçüde hızlanır.

---

## 🚀 Meydan Okuma

Dirençli ve kapasitif toprak nemi sensörlerinin çeşitli farkları vardır. Bu farklar nelerdir ve çiftçinin kullanması için hangi tür (varsa) daha uygundur? Bu yanıt, gelişmekte olan ve gelişmiş ülkeler arasında değişir mi?

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Gözden Geçirme ve Bireysel Çalışma

Sensörler ve aktüatörler tarafından kullanılan donanım ve protokoller hakkında bilgi edinin:

* [GPIO Wikipedia sayfası](https://wikipedia.org/wiki/General-purpose_input/output)
* [UART Wikipedia sayfası](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [SPI Wikipedia sayfası](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [I<sup>2</sup>C Wikipedia sayfası](https://wikipedia.org/wiki/I²C)
* [Zigbee Wikipedia sayfası](https://wikipedia.org/wiki/Zigbee)

## Ödev

[Sensörünüzü kalibre edin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
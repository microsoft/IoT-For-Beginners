# IoT'ye daha yakından bakış

![Bu dersin görsel notlarla özeti](../../../../../translated_images/tr/lesson-2.324b0580d620c25e.webp)

> Görsel notlar: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

Bu ders, [Hello IoT serisinin](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) bir parçası olarak [Microsoft Reactor'da](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)verildi. Ders, 1 saatlik bir ders ve dersin bazı bölümlerini daha ayrıntılı inceleyip soruları yanıtlayan 1 saatlik bir soru-cevap oturumu olmak üzere 2 video halinde sunuldu.

[![Ders 2: IoT'ye daha yakından bakış](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Ders 2: IoT'ye daha yakından bakış - Soru-cevap oturumu](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Videoları izlemek için yukarıdaki görsellere tıklayın

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Giriş

Bu derste, önceki derste ele alınan bazı kavramlara daha yakından bakacağız.

Bu derste şunları ele alacağız:

* [Bir IoT uygulamasının bileşenleri](#components-of-an-iot-application)
* [Mikrodenetleyicilere daha yakından bakış](#deeper-dive-into-microcontrollers)
* [Tek kartlı bilgisayarlara daha yakından bakış](#deeper-dive-into-single-board-computers)

## Bir IoT uygulamasının bileşenleri

Bir IoT uygulamasının iki bileşeni *İnternet* ve *nesnedir*. Bu iki bileşene biraz daha ayrıntılı bakalım.

### Nesne

![Raspberry Pi 4](../../../../../translated_images/tr/raspberry-pi-4.fd4590d308c3d456.webp)

IoT uygulamasındaki **Nesne** bölümü, fiziksel dünyayla etkileşim kurabilen bir cihazı ifade eder. Bu cihazlar genellikle düşük hızlarda çalışan ve az güç tüketen, küçük ve ucuz bilgisayarlardır; örneğin RAM'i kilobaytlarla ifade edilen basit mikrodenetleyiciler (bir bilgisayardaki gigabaytlarla karşılaştırıldığında) yalnızca birkaç yüz megahertz hızında çalışırlar (bir bilgisayardaki gigahertzlerle karşılaştırıldığında), ancak bazen o kadar az güç tüketirler ki pillerle haftalarca, aylarca, hatta yıllarca çalışabilirler.

Bu cihazlar, çevrelerinden veri toplamak için sensörler kullanarak veya fiziksel değişiklikler yapmak için çıkışları ya da aktüatörleri kontrol ederek fiziksel dünyayla etkileşime girer. Bunun tipik bir örneği akıllı termostattır: sıcaklık sensörü, kadran veya dokunmatik ekran gibi istenen sıcaklığı ayarlamaya yarayan bir araç ve algılanan sıcaklık istenen aralığın dışındayken çalıştırılabilen bir ısıtma ya da soğutma sistemine bağlantı içeren bir cihaz. Sıcaklık sensörü odanın çok soğuk olduğunu algılar ve bir aktüatör ısıtmayı açar.

![IoT cihazına giriş olarak sıcaklığı ve kadranı, çıkış olarak da ısıtıcının kontrolünü gösteren bir şema](../../../../../translated_images/tr/basic-thermostat.a923217fd1f37e5a.webp)

IoT cihazı olarak işlev görebilecek çok çeşitli nesneler vardır: yalnızca tek bir şeyi algılayan özel donanımlardan genel amaçlı cihazlara, hatta akıllı telefonunuza kadar! Akıllı telefon, etrafındaki dünyayı algılamak için sensörlerden, dünyayla etkileşim kurmak içinse aktüatörlerden yararlanabilir. Örneğin, konumunuzu belirlemek için bir GPS sensörü, gideceğiniz yere yönelik yol tarifi vermek için de bir hoparlör kullanabilir.

✅ Çevrenizde bir sensörden veri okuyup bu verileri karar vermek için kullanan başka sistemler düşünün. Fırındaki termostat buna bir örnektir. Başka örnekler bulabilir misiniz?

### İnternet

IoT uygulamasının **İnternet** tarafı, IoT cihazının veri gönderip almak için bağlanabileceği uygulamalardan ve IoT cihazından gelen verileri işleyerek cihazın aktüatörlerine gönderilecek komutların belirlenmesine yardımcı olabilecek diğer uygulamalardan oluşur.

Yaygın kurulumlardan biri, IoT cihazının bir tür bulut hizmetine bağlanmasıdır. Bu bulut hizmeti güvenlik gibi konuları ele alır, IoT cihazından gelen iletileri alır ve cihaza geri iletiler gönderir. Ardından bu bulut hizmeti; sensör verilerini işleyebilen veya depolayabilen ya da karar vermek için sensör verilerini diğer sistemlerden gelen verilerle birlikte kullanabilen başka uygulamalara bağlanır.

Cihazlar her zaman doğrudan kendileri WiFi veya kablolu bağlantılar aracılığıyla İnternet'e bağlanmaz. Bazı cihazlar, birbirleriyle Bluetooth gibi teknolojiler üzerinden iletişim kurmak için ağ örgüsü kullanır ve İnternet bağlantısı olan bir merkez cihaz üzerinden bağlanır.

Akıllı termostat örneğinde termostat, evin WiFi ağı üzerinden bulutta çalışan bir bulut hizmetine bağlanır. Sıcaklık verilerini bu bulut hizmetine gönderir; buradan da veriler bir tür veritabanına yazılır ve ev sahibi telefon uygulamasını kullanarak mevcut ve geçmiş sıcaklıkları kontrol edebilir. Buluttaki başka bir hizmet, ev sahibinin istediği sıcaklığı bilir ve bulut hizmeti üzerinden IoT cihazına iletiler göndererek ısıtma sistemine açılmasını veya kapanmasını söyler.

![IoT cihazına giriş olarak sıcaklığı ve kadranı, IoT cihazı ile bulut arasında çift yönlü iletişimi, bulut ile telefon arasında çift yönlü iletişimi ve IoT cihazından çıkış olarak ısıtıcının kontrolünü gösteren bir şema](../../../../../translated_images/tr/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Daha da akıllı bir sürüm, sıcaklığı akıllıca ayarlamak için karar verirken buluttaki yapay zekâyı; kullanımda olan odaları algılayan doluluk sensörleri gibi diğer IoT cihazlarına bağlı sensörlerden gelen verilerle, hava durumu ve hatta takviminiz gibi verilerle birlikte kullanabilir. Örneğin, takviminizde tatilde olduğunuzu görürse ısıtmayı kapatabilir veya hangi odaları kullandığınıza bağlı olarak odaları ayrı ayrı kontrol edebilir; zaman içinde verilerden öğrenerek giderek daha isabetli kararlar verebilir.

![IoT cihazına giriş olarak birden fazla sıcaklık sensörünü ve kadranı, IoT cihazı ile bulut arasında çift yönlü iletişimi, bulut ile telefon, takvim ve hava durumu hizmeti arasında çift yönlü iletişimi ve IoT cihazından çıkış olarak ısıtıcının kontrolünü gösteren bir şema](../../../../../translated_images/tr/smarter-thermostat.a75855f15d2d9e63.webp)

✅ İnternete bağlı bir termostatı daha akıllı hâle getirmeye başka hangi veriler yardımcı olabilir?

### Uçta IoT

IoT'deki I, İnternet anlamına gelse de bu cihazların İnternet'e bağlanması gerekmez. Bazı durumlarda cihazlar, yerel ağınızda çalışan ve İnternet üzerinden bağlantı kurmadan veri işlemenizi sağlayan 'uç' cihazlara, yani ağ geçidi cihazlarına bağlanabilir. Çok fazla veriniz veya yavaş bir İnternet bağlantınız olduğunda bu yöntem daha hızlı olabilir; bir gemide veya insani kriz sırasında afet bölgesinde olduğu gibi İnternet bağlantısının mümkün olmadığı yerlerde çevrimdışı çalışmanıza ve verileri gizli tutmanıza olanak tanır. Bazı cihazlar, bulut araçları kullanılarak oluşturulmuş işlem kodlarını içerir ve karar vermek için İnternet bağlantısı kullanmadan verileri toplamak ve bunlara yanıt vermek üzere bu kodları yerel olarak çalıştırır.

Bunun bir örneği, Apple HomePod, Amazon Alexa veya Google Home gibi akıllı ev cihazlarıdır. Bu cihazlar, bulutta eğitilmiş yapay zekâ modellerini kullanır ancak bunları cihaz üzerinde yerel olarak çalıştırarak sesinizi dinler. Belirli bir sözcük veya ifade söylendiğinde 'uyanırlar' ve ancak o zaman konuşmanızı işlenmek üzere İnternet üzerinden gönderirler. Konuşmanızda bir duraklama algıladıklarında olduğu gibi uygun bir noktada konuşmayı göndermeyi durdururlar. Cihazı uyandırma sözcüğüyle etkinleştirmeden önce söyledikleriniz ve cihaz dinlemeyi bıraktıktan sonra söyledikleriniz İnternet üzerinden cihaz sağlayıcısına gönderilmez ve bu nedenle gizli kalır.

✅ Verilerin bulut yerine uçta işlenmesinin daha iyi olacağı, gizliliğin önemli olduğu başka durumlar düşünün. İpucu: Üzerinde kamera veya başka görüntüleme cihazları bulunan IoT cihazlarını düşünün.

### IoT Güvenliği

İnternet bağlantısı söz konusu olduğunda güvenlik önemli bir konudur. Eski bir şakaya göre IoT'deki S, Güvenlik anlamına gelir; oysa IoT'de 'S' yoktur ve bu da güvenli olmadığını ima eder.

IoT cihazları bir bulut hizmetine bağlanır ve bu nedenle ancak o bulut hizmeti kadar güvenlidir. Bulut hizmetiniz herhangi bir cihazın bağlanmasına izin veriyorsa kötü amaçlı veriler gönderilebilir veya virüs saldırıları gerçekleşebilir. IoT cihazları diğer cihazlarla etkileşime girip onları kontrol ettiğinden bunun gerçek dünyada çok ciddi sonuçları olabilir. Örneğin, [Stuxnet solucanı](https://wikipedia.org/wiki/Stuxnet) santrifüjlerdeki vanaları manipüle ederek onlara zarar verdi. Bilgisayar korsanları ayrıca [bebek monitörlerine erişmek için zayıf güvenlikten yararlandı](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) ve diğer ev gözetim cihazlarına da erişti.

> 💁 Bazen IoT cihazları ve uç cihazlar, verileri gizli ve güvende tutmak için İnternet'ten tamamen yalıtılmış bir ağda çalışır. Bu yönteme [fiziksel ağ izolasyonu](https://wikipedia.org/wiki/Air_gap_(networking)).

## Mikrodenetleyicilere daha yakından bakış

Önceki derste mikrodenetleyicileri tanıtmıştık. Şimdi onları daha yakından inceleyelim.

### CPU

CPU, mikrodenetleyicinin 'beynidir'. Kodunuzu çalıştıran, bağlı cihazlara veri gönderebilen ve onlardan veri alabilen işlemcidir. CPU'lar bir veya daha fazla çekirdek içerebilir; bunlar, kodunuzu çalıştırmak için birlikte çalışabilen bir veya daha fazla CPU'dur.

CPU'lar, saniyede milyonlarca veya milyarlarca kez ilerleyen bir saat sinyaline dayanır. Her sinyal vuruşu veya döngü, CPU'nun gerçekleştirebileceği eylemleri eşzamanlar. Her vuruşta CPU, harici bir cihazdan veri alma veya matematiksel bir hesaplama yapma gibi bir program talimatını yürütebilir. Bu düzenli döngü, bir sonraki talimat işlenmeden önce tüm eylemlerin tamamlanmasını sağlar.

Saat döngüsü ne kadar hızlıysa her saniye o kadar çok talimat işlenebilir ve dolayısıyla CPU da o kadar hızlı çalışır. CPU hızları [Hertz (Hz)](https://wikipedia.org/wiki/Hertz)cinsinden ölçülür. Bu standart birimde 1 Hz, saniyede bir döngü veya saat vuruşu anlamına gelir.

> 🎓 CPU hızları genellikle MHz veya GHz cinsinden belirtilir. 1MHz, 1 milyon Hz; 1GHz ise 1 milyar Hz'dir.

> 💁 CPU'lar programları [getir-kodunu çöz-yürüt döngüsünü](https://wikipedia.org/wiki/Instruction_cycle)kullanarak çalıştırır. CPU her saat vuruşunda sonraki talimatı bellekten alır, kodunu çözer ve ardından örneğin bir aritmetik mantık birimi kullanarak yürütür (ALU) iki sayıyı toplamak için. Bazı talimatların yürütülmesi birden fazla vuruş sürer; bu nedenle sonraki döngü, talimat tamamlandıktan sonraki vuruşta başlar.

![Getir-kodunu çöz-yürüt döngülerini gösteren; RAM'de saklanan programdan bir talimatın alınmasını, ardından CPU'da kodunun çözülüp yürütülmesini gösteren şema](../../../../../translated_images/tr/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrodenetleyicilerin saat hızları masaüstü veya dizüstü bilgisayarlardan, hatta çoğu akıllı telefondan çok daha düşüktür. Örneğin Wio Terminal, saniyede 120MHz veya 120.000.000 döngüde çalışan bir CPU'ya sahiptir.

✅ Ortalama bir PC veya Mac'te, birden fazla gigahertz hızında çalışan ve saniyede milyarlarca kez saat vuruşu gerçekleştiren birden fazla çekirdekli CPU bulunur. Bilgisayarınızın saat hızını araştırın ve Wio Terminal'den kaç kat daha hızlı olduğunu karşılaştırın.

Her saat döngüsü güç tüketir ve ısı üretir. Vuruşlar hızlandıkça daha fazla güç tüketilir ve daha fazla ısı üretilir. PC'lerde ısıyı uzaklaştırmak için soğutucular ve fanlar bulunur; bunlar olmadan bilgisayarlar saniyeler içinde aşırı ısınır ve kapanır. Mikrodenetleyiciler genellikle bunlara sahip değildir; çünkü çok daha az ısınarak ve dolayısıyla çok daha düşük hızlarda çalışırlar. PC'ler şebeke elektriğiyle veya büyük pillerle birkaç saat çalışırken mikrodenetleyiciler küçük pillerle günlerce, aylarca, hatta yıllarca çalışabilir. Mikrodenetleyicilerde farklı hızlarda çalışan çekirdekler de bulunabilir; CPU üzerindeki yük azaldığında güç tüketimini düşürmek için daha yavaş ve az güç tüketen çekirdeklere geçilebilir.

> 💁 Bazı PC ve Mac'lerde de pil tasarrufu için hızlı ve yüksek güç tüketen çekirdeklerle daha yavaş ve az güç tüketen çekirdeklerin birlikte kullanıldığı benzer bir yapı benimseniyor. Örneğin, en yeni Apple dizüstü bilgisayarlardaki M1 yongası, çalıştırılan göreve bağlı olarak pil ömrünü veya hızı optimize etmek için 4 performans çekirdeği ile 4 verimlilik çekirdeği arasında geçiş yapabilir.

✅ Biraz araştırma yapın: CPU'lar hakkında şu kaynaktan bilgi edinin: [Wikipedia'daki CPU makalesi](https://wikipedia.org/wiki/Central_processing_unit)

#### Görev

Wio Terminal'i inceleyin.

Bu derslerde Wio Terminal kullanıyorsanız CPU'sunu bulmaya çalışın. Ürünün *Donanıma Genel Bakış* bölümünde yer alan [Wio Terminal ürün sayfasındaki](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) iç parçaların fotoğrafını inceleyin ve arka taraftaki şeffaf pencereden CPU'yu bulmaya çalışın.

### Bellek

Mikrodenetleyicilerde genellikle iki tür bellek bulunur: program belleği ve rastgele erişimli bellek (RAM).

Program belleği kalıcıdır; yani cihaza güç verilmediğinde de belleğe yazılanlar korunur. Program kodunuz bu bellekte saklanır.

RAM, programın çalışması için kullanılan bellektir; programınızın ayırdığı değişkenleri ve çevre birimlerinden toplanan verileri içerir. RAM geçicidir; güç kesildiğinde içeriği kaybolur ve programınız fiilen sıfırlanır.

> 🎓 Program belleği kodunuzu saklar ve güç kesildiğinde de korunur.

> 🎓 RAM, programınızı çalıştırmak için kullanılır ve güç kesildiğinde sıfırlanır.

CPU'da olduğu gibi, bir mikrodenetleyicideki bellek de bir PC veya Mac'tekinden kat kat küçüktür. Tipik bir PC'de 8 Gigabayt (GB) RAM ya da 8.000.000.000 bayt bulunabilir; her bayt tek bir harfi veya 0-255 arasında bir sayıyı depolayacak kadar yer kaplar. Bir mikrodenetleyicide ise yalnızca Kilobayt (KB) RAM bulunur; bir kilobayt 1.000 bayttır. Yukarıda bahsedilen Wio terminalinde 192KB RAM, yani 192.000 bayt bulunur; bu, ortalama bir PC'dekinden 40.000 kattan daha azdır!

Aşağıdaki diyagram, 192KB ile 8GB arasındaki göreli boyut farkını gösteriyor; ortadaki küçük nokta 192KB'yi temsil ediyor.

![192KB ile 8GB'nin karşılaştırması; 8GB 40.000 kattan daha büyüktür](../../../../../translated_images/tr/ram-comparison.6beb73541b42ac6f.webp)

Program depolama alanı da bir PC'dekinden küçüktür. Tipik bir PC'de program depolama için 500GB'lık bir sabit disk bulunabilirken, bir mikrodenetleyicide yalnızca kilobaytlar veya belki birkaç megabayt (MB) depolama alanı bulunabilir (1MB, 1.000KB ya da 1.000.000 bayttır). Wio terminalinde 4MB program depolama alanı bulunur.

✅ Biraz araştırma yapın: Bunu okumak için kullandığınız bilgisayarda ne kadar RAM ve depolama alanı var? Bu, bir mikrodenetleyiciyle karşılaştırıldığında nasıl?

### Giriş/Çıkış

Mikrodenetleyiciler, sensörlerden veri okumak ve aktüatörlere kontrol sinyalleri göndermek için giriş (G/Ç) bağlantılarına ihtiyaç duyar. Bunlar genellikle genel amaçlı birkaç giriş/çıkış (GPIO) pini içerir. Bu pinler yazılımda giriş (yani sinyal alacak)veya çıkış (yani sinyal gönderecek).

🧠⬅️ Giriş pinleri, sensörlerden değer okumak için kullanılır

🧠➡️ Çıkış pinleri, aktüatörlere talimat gönderir

✅ Bu konu hakkında daha fazlasını sonraki bir derste öğreneceksiniz.

#### Görev

Wio Terminal'i inceleyin.

Bu derslerde Wio Terminal kullanıyorsanız GPIO pinlerini bulun. Hangi pinin ne olduğunu öğrenmek için *Pin Dizilimi şeması* bölümünü [Wio Terminal ürün sayfasında](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) bulun. Wio Terminal, arkasına takabileceğiniz pin numaralarını gösteren bir etiketle birlikte gelir; henüz yapmadıysanız şimdi etiketi takın.

### Fiziksel boyut

Mikrodenetleyiciler genellikle küçüktür; en küçüğü olan [Freescale Kinetis KL03 MCU, bir golf topunun çukuruna sığacak kadar küçüktür](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Bir PC'deki yalnızca CPU bile 40mm x 40mm boyutlarında olabilir; buna, CPU'nun aşırı ısınmadan birkaç saniyeden uzun süre çalışabilmesini sağlayan soğutucular ve fanlar dahil değildir. Bu parçalar, bütün bir mikrodenetleyiciden çok daha büyüktür. Mikrodenetleyici, kasa, ekran ve çeşitli bağlantı noktaları ile bileşenleri içeren Wio terminali geliştirme kiti, çıplak bir Intel i9 CPU'dan pek büyük değildir ve soğutucu ile fan takılmış CPU'dan çok daha küçüktür!

| Cihaz                          | Boyut                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6mm x 2mm x 1mm     |
| Wio terminali                    | 72mm x 57mm x 12mm    |
| Intel i9 CPU, soğutucu ve fan | 136mm x 145mm x 103mm |

### Çatılar ve işletim sistemleri

Düşük hızları ve bellek kapasiteleri nedeniyle mikrodenetleyiciler, masaüstü bilgisayarlardaki anlamıyla bir işletim sistemi (OS) çalıştırmaz. Bilgisayarınızı çalıştıran işletim sistemi (Windows, Linux veya macOS) mikrodenetleyiciler için tamamen gereksiz olan görevleri yürütmek için çok fazla bellek ve işlem gücü gerektirir. Mikrodenetleyicilerin genellikle bir veya birkaç çok belirli görevi yerine getirmek üzere programlandığını unutmayın. Bu, kullanıcı arayüzünü desteklemesi, müzik veya film oynatması, belge ya da kod yazma araçları sunması, oyun çalıştırması veya internette gezinmesi gereken PC ya da Mac gibi genel amaçlı bilgisayarlardan farklıdır.

Bir mikrodenetleyiciyi işletim sistemi olmadan programlamak için, kodunuzu mikrodenetleyicinin çalıştırabileceği şekilde derlemenizi ve çevre birimleriyle iletişim kurabilen API'leri kullanmanızı sağlayan bazı araçlara ihtiyacınız vardır. Her mikrodenetleyici farklı olduğundan üreticiler genellikle standart çatıları destekler; böylece bu çatıyı destekleyen herhangi bir mikrodenetleyicide kodunuzu oluşturup çalıştırmak için standart bir 'tarifi' izleyebilirsiniz.

Mikrodenetleyicileri, çoğunlukla gerçek zamanlı işletim sistemi (RTOS)olarak adlandırılan bir işletim sistemi kullanarak da programlayabilirsiniz; çünkü bunlar çevre birimlerine gerçek zamanlı olarak veri gönderip almayı yönetmek üzere tasarlanmıştır. Bu işletim sistemleri çok hafiftir ve şu özellikleri sağlar:

* Kodunuzun aynı anda birden fazla kod bloğu çalıştırmasına olanak tanıyan çoklu iş parçacığı; bu, birden fazla çekirdekte veya tek çekirdekte sırayla yürütülebilir
* İnternet üzerinden güvenli iletişim kurmayı sağlayan ağ iletişimi
* Grafik kullanıcı arayüzü (GUI) kullanıcı arayüzleri oluşturmaya yönelik bileşenler (UI) ekranı olan cihazlarda.

✅ Farklı RTOS'ler hakkında bilgi edinin: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino logosu](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) özellikle öğrenciler, hobi sahipleri ve üreticiler arasında muhtemelen en popüler mikrodenetleyici çatısıdır. Arduino, yazılım ve donanımı bir araya getiren açık kaynaklı bir elektronik platformudur. Arduino uyumlu kartları Arduino'nun kendisinden veya başka üreticilerden satın alabilir, ardından Arduino çatısını kullanarak kod yazabilirsiniz.

Arduino kartları C veya C++ ile kodlanır. C/C++ sayesinde kodunuz çok küçük boyutlarda derlenebilir ve hızlı çalışabilir; mikrodenetleyici gibi kaynakları kısıtlı bir cihazda bu gereklidir. Arduino uygulamasının temel bileşenine taslak denir; bu, iki işlevi olan C/C++ kodudur: `setup` ve `loop`. Kart başladığında Arduino çatı kodu önce `setup` işlevini bir kez, ardından `loop` işlevini tekrar tekrar çalıştırır; güç kapatılana kadar sürekli çalışmaya devam eder.

Kurulum kodunuzu `setup` işlevinde yazarsınız; örneğin WiFi ve bulut hizmetlerine bağlanabilir veya giriş ve çıkış için pinleri başlatabilirsiniz. Döngü kodunuzda ise sensörden değer okuma ve bu değeri buluta gönderme gibi işlemler yer alır. Genellikle her döngüye bir gecikme eklersiniz. Örneğin sensör verilerinin yalnızca 10 saniyede bir gönderilmesini istiyorsanız döngünün sonuna 10 saniyelik bir gecikme eklersiniz; böylece mikrodenetleyici güç tasarrufu için uykuya geçer ve 10 saniye sonra gerektiğinde döngüyü yeniden çalıştırır.

![Önce setup'ı çalıştıran, ardından loop'u tekrar tekrar çalıştıran bir Arduino taslağı](../../../../../translated_images/tr/arduino-sketch.79590cb837ff7a7c.webp)

✅ Bu program mimarisi *olay döngüsü* veya *ileti döngüsü*. olarak bilinir. Birçok uygulama bunu perde arkasında kullanır ve Windows, macOS veya Linux gibi işletim sistemlerinde çalışan masaüstü uygulamalarının çoğunda standarttır. `loop` kullanıcı arayüzü bileşenlerinden (örneğin düğmelerden) veya klavye gibi cihazlardan gelen iletileri dinler ve bunlara yanıt verir. Bu konuda daha fazlasını şu [olay döngüsü makalesinde](https://wikipedia.org/wiki/Event_loop).

okuyabilirsiniz. Arduino, mikrodenetleyicilerle ve G/Ç pinleriyle etkileşim kurmak için standart kütüphaneler sunar; bu kütüphanelerin farklı mikrodenetleyicilerde çalışabilmesi için perde arkasında farklı uygulamaları vardır. Örneğin, [`delay` işlevi](https://www.arduino.cc/reference/en/language/functions/time/delay/) programı belirli bir süre duraklatır; [`digitalRead` işlevi](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) verilen pindeki değeri okur; bu değer `HIGH` veya `LOW` olabilir ve kodun hangi kartta çalıştırıldığından bağımsızdır. Bu standart kütüphaneler sayesinde, bir kart için yazılan Arduino kodu başka herhangi bir Arduino kartı için yeniden derlenip çalıştırılabilir; bunun için pinlerin aynı olması ve kartların aynı özellikleri desteklemesi gerekir.

Arduino projelerinize sensör ve aktüatör kullanma veya bulut IoT hizmetlerine bağlanma gibi ek özellikler eklemenizi sağlayan geniş bir üçüncü taraf Arduino kütüphaneleri ekosistemi vardır.

##### Görev

Wio Terminal'i inceleyin.

Bu derslerde Wio Terminal kullanıyorsanız son derste yazdığınız kodu yeniden okuyun. `setup` ve `loop` işlevlerini bulun. loop işlevinin tekrar tekrar çağrıldığını görmek için seri çıkışı izleyin. `setup` işlevine seri porta yazdırma kodu eklemeyi deneyin ve bu kodun her yeniden başlatmada yalnızca bir kez çağrıldığını gözlemleyin. Cihazı her yeniden başlatıldığında bu işlevin çağrıldığını görmek için yan taraftaki güç anahtarını kullanarak cihazınızı yeniden başlatmayı deneyin.

## Tek kartlı bilgisayarlara daha yakından bakış

Önceki derste tek kartlı bilgisayarları tanıtmıştık. Şimdi onları daha ayrıntılı inceleyelim.

### Raspberry Pi

![Raspberry Pi logosu](../../../../../translated_images/tr/raspberry-pi-logo.4efaa16605cee054.webp)

Birleşik Krallık'ta 2009 yılında özellikle okul düzeyinde bilgisayar bilimi eğitimini teşvik etmek amacıyla kurulan bir yardım kuruluşu olan [Raspberry Pi Vakfı](https://www.raspberrypi.org) bu misyonunun bir parçası olarak Raspberry Pi adlı tek kartlı bir bilgisayar geliştirdi. Raspberry Pi'ler şu anda üç çeşitte sunuluyor: tam boyutlu bir sürüm, daha küçük Pi Zero ve son IoT cihazınıza yerleştirilebilen bir bilgisayar modülü.

![Bir Raspberry Pi 4](../../../../../translated_images/tr/raspberry-pi-4.fd4590d308c3d456.webp)

Tam boyutlu Raspberry Pi'nin en yeni sürümü Raspberry Pi 4B'dir. Bu modelde dört çekirdekli (4 çekirdekli) 1,5GHz hızında çalışan bir CPU, 2, 4 veya 8GB RAM, gigabit Ethernet, WiFi, 4k ekranları destekleyen 2 HDMI bağlantı noktası, ses ve kompozit video çıkış bağlantı noktası ile USB bağlantı noktaları bulunur (2 USB 2.0, 2 USB 3.0), 40 GPIO pini, Raspberry Pi kamera modülü için bir kamera bağlantı noktası ve bir SD kart yuvası. Tüm bunlar 88mm x 58mm x 19,5mm boyutlarında ve 3A USB-C güç kaynağıyla çalışan bir kartta bulunur. Fiyatları ABD$dolarından başlar; bu, bir PC veya Mac'ten çok daha ucuzdur.

> 💁 Ayrıca klavyeye Pi4 yerleştirilmiş, hepsi bir arada bir Pi400 bilgisayar da vardır.

![Bir Raspberry Pi Zero](../../../../../translated_images/tr/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero çok daha küçüktür ve daha az güç tüketir. Tek çekirdekli 1GHz CPU, 512MB RAM ve WiFi (Zero W modelinde)bulunur; ayrıca tek bir HDMI bağlantı noktası, bir micro-USB bağlantı noktası, 40 GPIO pini, Raspberry Pi kamera modülü için bir kamera bağlantı noktası ve bir SD kart yuvası vardır. Boyutları 65mm x 30mm x 5mm'dir ve çok az güç tüketir. Zero'nun fiyatı ABD$dolarıdır; WiFi özellikli W sürümünün fiyatı ise ABD$10.

> 🎓 Bu iki modeldeki CPU'lar, Intel/ve çoğu PC ile Mac'te bulunan AMD x86 veya x64 işlemcilerin aksine ARM işlemcileridir. Bunlar bazı mikrodenetleyicilerdeki CPU'lara; ayrıca neredeyse tüm cep telefonlarında, Microsoft Surface X'te ve Apple Silicon tabanlı yeni Apple Mac'lerde bulunan CPU'lara benzer.

Raspberry Pi'nin tüm çeşitlerinde Raspberry Pi OS adı verilen Debian Linux sürümü çalışır. Bu işletim sistemi, masaüstü içermeyen ve ekran gerektirmeyen 'başsız' projeler için ideal olan lite sürümün yanı sıra web tarayıcısı, ofis uygulamaları, kodlama araçları ve oyunlar içeren tam masaüstü ortamlı bir sürüm olarak sunulur. İşletim sistemi Debian Linux'un bir sürümü olduğundan, Debian'da çalışan ve Pi'nin içindeki ARM işlemci için oluşturulmuş tüm uygulamaları veya araçları yükleyebilirsiniz.

#### Görev

Raspberry Pi'yi inceleyin.

Bu derslerde Raspberry Pi kullanıyorsanız karttaki farklı donanım bileşenleri hakkında bilgi edinin.

* Kullanılan işlemcilerle ilgili ayrıntıları [Raspberry Pi donanım belgeleri sayfasında](https://www.raspberrypi.org/documentation/hardware/raspberrypi/)bulabilirsiniz. Kullandığınız Pi'de kullanılan işlemci hakkında bilgi edinin.
* GPIO pinlerini bulun. Bunlar hakkında daha fazlasını [Raspberry Pi GPIO belgelerinde](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md)okuyun. Pi'nizdeki farklı pinleri belirlemek için [GPIO Pin Kullanım kılavuzunu](https://www.raspberrypi.org/documentation/usage/gpio/README.md) kullanın.

### Tek kartlı bilgisayarları programlama

Tek kartlı bilgisayarlar, tam bir işletim sistemi çalıştıran eksiksiz bilgisayarlardır. Bu, Arduino gibi çatılarda karta yönelik desteğe dayanan mikrodenetleyicilerin aksine, bunları kodlamak için çok çeşitli programlama dilleri, çatılar ve araçlar kullanabileceğiniz anlamına gelir. Çoğu programlama dilinde, sensör ve aktüatörlerden veri gönderip almak için GPIO pinlerine erişebilen kütüphaneler bulunur.

✅ Hangi programlama dillerine aşinasınız? Bunlar Linux'ta destekleniyor mu?

Raspberry Pi'de IoT uygulamaları geliştirmek için en yaygın kullanılan programlama dili Python'dır. Pi için tasarlanmış çok geniş bir donanım ekosistemi vardır ve bu donanımların neredeyse hepsinde, bunları Python kütüphaneleri olarak kullanmak için gereken ilgili kod bulunur. Bu ekosistemlerin bazıları 'şapka' adı verilen bileşenleri temel alır; Pi'nin üzerine şapka gibi oturdukları ve 40 GPIO pinine geniş bir soketle bağlandıkları için bu adla anılırlar. Bu şapkalar ekranlar, sensörler, uzaktan kumandalı arabalar veya standart kablolarla sensör bağlamanızı sağlayan adaptörler gibi ek özellikler sunar

### Profesyonel IoT kurulumlarında tek kartlı bilgisayarların kullanımı

Örneğin, bir [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) Raspberry Pi 4'ün tüm gücünü kompakt ve daha ucuz bir formda sunan, bağlantı noktalarının çoğunu içermeyen ve özel donanımlara takılmak üzere tasarlanmış bir modüldür.

---

## 🚀 Meydan Okuma

Bir önceki dersteki meydan okuma, evinizde, okulunuzda veya iş yerinizde bulunan mümkün olduğunca çok IoT cihazını listelemekti. Bu listedeki her cihazın mikrodenetleyiciler, tek kartlı bilgisayarlar ya da ikisinin bir karışımı etrafında kurulduğunu düşünüyor musunuz?

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Gözden Geçirme ve Bireysel Çalışma

* Arduino platformu hakkında daha fazla bilgi edinmek için [Arduino başlangıç kılavuzunu](https://www.arduino.cc/en/Guide/Introduction) okuyun.
* Raspberry Pi'ler hakkında daha fazla bilgi edinmek için [Raspberry Pi 4'e giriş yazısını](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) okuyun.
* Şu yazıda yer alan bazı kavramlar ve kısaltmalar hakkında daha fazla bilgi edinin: [Electrical Engineering Journal'daki “CPU'lar, MPU'lar, MCU'lar ve GPU'lar da neyin nesi?” yazısı](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Bu kılavuzları, [donanım kılavuzu](../../../hardware.md) içindeki bağlantıları izleyerek görebileceğiniz maliyetlerle birlikte kullanarak hangi donanım platformunu kullanacağınıza ya da sanal bir cihaz kullanmayı tercih edip etmeyeceğinize karar verin.

## Ödev

[Mikrodenetleyiciler ile tek kartlı bilgisayarları karşılaştırın ve aralarındaki farkları açıklayın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
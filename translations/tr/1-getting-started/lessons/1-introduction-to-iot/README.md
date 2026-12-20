# Nesnelerin İnterneti'ne Giriş

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-1.2606670fa61ee904.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu ders, [Hello IoT serisinin](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) bir parçası olarak [Microsoft Reactor'da](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)verildi. Ders, 1 saatlik bir ders videosu ve dersin bazı bölümlerini daha derinlemesine ele alıp soruları yanıtlayan 1 saatlik bir ofis saati videosu olmak üzere 2 video olarak sunuldu.

[![Ders 1: Nesnelerin İnterneti'ne Giriş](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Ders 1: Nesnelerin İnterneti'ne Giriş - Ofis saati](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Videoları izlemek için yukarıdaki görsellere tıklayın

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Giriş

Bu ders, Nesnelerin İnterneti ile ilgili bazı giriş konularını ele alacak ve donanımınızı kurmaya başlamanıza yardımcı olacak.

Bu derste şunları ele alacağız:

* ['Nesnelerin İnterneti' nedir?](#what-is-the-internet-of-things)
* [IoT cihazları](#iot-devices)
* [Cihazınızı kurma](#set-up-your-device)
* [IoT uygulamaları](#applications-of-iot)
* [Çevrenizde bulunabilecek IoT cihazı örnekleri](#examples-of-iot-devices-you-may-have-around-you)

## 'Nesnelerin İnterneti' nedir?

'Nesnelerin İnterneti' terimi, [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) tarafından 1999'da, sensörler aracılığıyla İnternet'i fiziksel dünyaya bağlama anlamında ortaya atıldı. O zamandan beri bu terim; sensörlerden veri toplayarak ya da aktüatörler aracılığıyla gerçek dünyada etkileşim sağlayarak çevresindeki fiziksel dünyayla etkileşime giren herhangi bir cihazı tanımlamak için kullanılıyor (anahtar açmak veya LED yakmak gibi işler yapan cihazlar)genellikle başka cihazlara veya İnternet'e bağlıdır.

> **Sensörler** hız, sıcaklık veya konum ölçmek gibi yollarla dünyadan bilgi toplar.
>
> **Aktüatörler** elektrik sinyallerini; bir anahtarı tetiklemek, ışıkları yakmak, ses çıkarmak veya örneğin bir priz açmak üzere başka donanımlara kontrol sinyalleri göndermek gibi gerçek dünya etkileşimlerine dönüştürür.

IoT, bir teknoloji alanı olarak cihazlardan çok daha fazlasını kapsar: sensör verilerini işleyebilen veya IoT cihazlarına bağlı aktüatörlere istek gönderebilen bulut tabanlı hizmetleri de içerir. Ayrıca İnternet bağlantısı olmayan veya buna ihtiyaç duymayan, genellikle uç cihazlar olarak adlandırılan cihazları da kapsar. Bunlar, genellikle bulutta eğitilmiş yapay zekâ modellerini kullanarak sensör verilerini kendileri işleyip bunlara yanıt verebilen cihazlardır.

IoT, hızla büyüyen bir teknoloji alanıdır. 2020'nin sonuna kadar 30 milyar IoT cihazının kullanıma sunulup İnternet'e bağlanmış olduğu tahmin ediliyor. Geleceğe baktığımızda, 2025'e kadar IoT cihazlarının yaklaşık 80 zettabayt, yani 80 trilyon gigabayt veri toplayacağı tahmin ediliyor. Bu, çok büyük miktarda veri!

![2015'te 5 milyarın altından 2025'te 30 milyarın üzerine yükselen, zaman içindeki aktif IoT cihazlarını gösteren grafik](../../../../../images/connected-iot-devices.svg)

✅ Biraz araştırma yapın: IoT cihazlarının ürettiği verilerin ne kadarı gerçekten kullanılıyor, ne kadarı boşa gidiyor? Bu kadar çok veri neden göz ardı ediliyor?

Bu veriler, IoT'nin başarısının anahtarıdır. Başarılı bir IoT geliştiricisi olmak için hangi verileri toplamanız gerektiğini, bunları nasıl toplayacağınızı, bu verilere dayanarak nasıl karar vereceğinizi ve gerekirse bu kararları fiziksel dünyayla etkileşim kurmak için nasıl kullanacağınızı anlamanız gerekir.

## IoT cihazları

IoT'deki **T** harfi, **Nesneler** kelimesinin baş harfidir; bunlar, sensörlerden veri toplayarak veya aktüatörler aracılığıyla gerçek dünyada etkileşim sağlayarak çevresindeki fiziksel dünyayla etkileşime giren cihazlardır.

Tüketici fitness takip cihazları veya endüstriyel makine denetleyicileri gibi üretim ya da ticari amaçlı cihazlar genellikle özel olarak üretilir. Belirli bir görevin ihtiyaçlarını karşılamak üzere tasarlanmış özel devre kartları, hatta özel işlemciler kullanırlar. Bu görev, cihazın bileğe sığacak kadar küçük olmasını veya yüksek sıcaklık, yüksek basınç ya da yüksek titreşim bulunan bir fabrika ortamında çalışabilecek kadar dayanıklı olmasını gerektirebilir.

IoT'yi öğrenen veya bir cihaz prototipi oluşturan bir geliştirici olarak bir geliştirici kitiyle başlamanız gerekir. Bunlar, geliştiricilerin kullanması için tasarlanmış genel amaçlı IoT cihazlarıdır. Genellikle üretim cihazlarında bulunmayan, sensörleri veya aktüatörleri bağlamak için bir dizi harici pin, hata ayıklamayı destekleyen donanım ya da büyük ölçekli üretimde gereksiz maliyet yaratacak ek kaynaklar gibi özelliklere sahiptirler.

Bu geliştirici kitleri genellikle iki kategoriye ayrılır: mikrodenetleyiciler ve tek kartlı bilgisayarlar. Bunları burada tanıtacağız ve bir sonraki derste daha ayrıntılı inceleyeceğiz.

> 💁 Telefonunuz da yerleşik sensörleri ve aktüatörleriyle genel amaçlı bir IoT cihazı sayılabilir. Farklı uygulamalar, sensörleri ve aktüatörleri çeşitli bulut hizmetleriyle farklı şekillerde kullanır. Telefon uygulamasını IoT cihazı olarak kullanan bazı IoT eğitimleri bile bulabilirsiniz.

### Mikrodenetleyiciler

Bir mikrodenetleyici (MCU olarak da bilinir; bu kısaltma microcontroller unit (mikrodenetleyici birimi) anlamına gelir) şunlardan oluşan küçük bir bilgisayardır:

🧠 Bir veya daha fazla merkezi işlem birimi (CPU) - programınızı çalıştıran mikrodenetleyicinin 'beyni'

💾 Bellek (RAM ve program belleği) - programınızın, verilerinizin ve değişkenlerinizin saklandığı yer

🔌 Programlanabilir giriş/çıkış (I/O) bağlantıları - harici çevre birimleriyle iletişim kurmak için (bağlı cihazlar) sensörler ve aktüatörler gibi

Mikrodenetleyiciler genellikle düşük maliyetli bilgi işlem cihazlarıdır. Özel donanımlarda kullanılanların ortalama fiyatı yaklaşık ABD$0,50'ye kadar düşerken, bazı cihazlar 0,03 ABD doları kadar ucuzdur. Geliştirici kitlerinin fiyatı 4 ABD doları kadar düşük olabilir; daha fazla özellik ekledikçe maliyet artar. Sensörleri, aktüatörleri, WiFi'yi ve ekranı bulunan$Wio Terminal$mikrodenetleyici geliştirici kitinin fiyatı yaklaşık [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), şu şirketin bir mikrodenetleyici geliştirici kiti: [Seeed studios](https://www.seeedstudio.com) ; sensörleri, aktüatörleri, WiFi'si ve ekranı olan bu kitin fiyatı yaklaşık$30.

![Bir Wio Terminal](../../../../../translated_images/tr/wio-terminal.b8299ee16587db9a.webp)

> 💁 İnternette mikrodenetleyicileri ararken, **MCU** terimini ararken dikkatli olun; çünkü bu arama mikrodenetleyiciler yerine Marvel Sinematik Evreni hakkında birçok sonuç getirir.

Mikrodenetleyiciler, PC veya Mac gibi genel amaçlı bilgisayarlar olmak yerine, çok sınırlı sayıdaki belirli görevleri yerine getirecek şekilde programlanmak üzere tasarlanmıştır. Çok özel durumlar dışında, bir monitör, klavye ve fare bağlayıp bunları genel amaçlı görevlerde kullanamazsınız.

Mikrodenetleyici geliştirici kitlerinde genellikle ek sensörler ve aktüatörler kart üzerinde bulunur. Çoğu kartta programlayabileceğiniz bir veya daha fazla LED'in yanı sıra farklı üreticilerin ekosistemlerini kullanarak daha fazla sensör veya aktüatör eklemek için standart soketler ya da yerleşik sensörler gibi başka cihazlar da bulunur (genellikle sıcaklık sensörleri gibi en yaygın olanlar). Bazı mikrodenetleyicilerde Bluetooth veya WiFi gibi kablosuz bağlantı özellikleri yerleşik olarak bulunur ya da bu bağlantı özelliklerini eklemek için kart üzerinde ek mikrodenetleyiciler bulunur.

> 💁 Mikrodenetleyiciler genellikle C/C++ ile programlanır.

### Tek kartlı bilgisayarlar

Tek kartlı bilgisayar, eksiksiz bir bilgisayarın tüm bileşenlerini tek bir küçük kartta barındıran küçük bir bilgi işlem cihazıdır. Teknik özellikleri masaüstü veya dizüstü PC ya da Mac'e yakın olan bu cihazlar tam bir işletim sistemi çalıştırır; ancak küçüktür, daha az güç tüketir ve çok daha ucuzdur.

![Bir Raspberry Pi 4](../../../../../translated_images/tr/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi, en popüler tek kartlı bilgisayarlardan biridir.

Mikrodenetleyiciler gibi, tek kartlı bilgisayarlarda da CPU, bellek ve giriş/çıkış pinleri bulunur; ancak monitör bağlamanızı sağlayan grafik yongası, ses çıkışları ve klavye, fare gibi standart USB aygıtlarını, web kameralarını veya harici depolama birimlerini bağlamak için USB bağlantı noktaları gibi ek özellikleri vardır. Programlar, karta yerleşik bir bellek yongası yerine işletim sistemiyle birlikte SD kartlarda veya sabit disklerde saklanır.

> 🎓 Tek kartlı bilgisayarı, sensörler ve aktüatörlerle etkileşim kurmak için GPIO (genel amaçlı giriş/çıkış) pinleri eklenmiş, şu anda üzerinde okuma yaptığınız PC veya Mac'in daha küçük ve ucuz bir sürümü olarak düşünebilirsiniz.

Tek kartlı bilgisayarlar tüm özelliklere sahip bilgisayarlardır; dolayısıyla herhangi bir programlama diliyle programlanabilirler. IoT cihazları genellikle Python ile programlanır.

### Derslerin geri kalanı için donanım seçenekleri

Sonraki tüm derslerde, fiziksel dünyayla etkileşim kurmak ve bulutla iletişim kurmak için bir IoT cihazı kullanacağınız ödevler bulunur. Her derste 3 cihaz seçeneği vardır: Arduino (Seeed Studios Wio Terminal kullanarak)veya tek kartlı bilgisayar; bu, fiziksel bir cihaz (Raspberry Pi 4) ya da PC veya Mac'inizde çalışan sanal bir tek kartlı bilgisayar olabilir.

Tüm ödevleri tamamlamak için gereken donanımla ilgili bilgileri [donanım kılavuzunda](../../../hardware.md).

> bulabilirsiniz. Ödevleri tamamlamak için herhangi bir IoT donanımı satın almanız gerekmez; her şeyi sanal bir tek kartlı bilgisayar kullanarak yapabilirsiniz.

Hangi donanımı seçeceğiniz size kalmış; bu, evinizde veya okulunuzda nelerin bulunduğuna ve hangi programlama dilini bildiğinize ya da öğrenmeyi planladığınıza bağlıdır. Her iki donanım seçeneği de aynı sensör ekosistemini kullanır. Bu nedenle bir seçeneğe başladıktan sonra kitin büyük bölümünü değiştirmeden diğerine geçebilirsiniz. Sanal tek kartlı bilgisayar, Raspberry Pi üzerinde öğrenmeye eşdeğerdir; ileride bir cihaz ve sensör edinirseniz kodun büyük bölümü Pi'ye aktarılabilir.

### Arduino geliştirici kiti

Mikrodenetleyici geliştirmeyi öğrenmek istiyorsanız ödevleri bir Arduino cihazıyla tamamlayabilirsiniz. C/C++ programlama konusunda temel bilgiye ihtiyacınız olacak; çünkü derslerde yalnızca Arduino çerçevesi, kullanılan sensörler ve aktüatörler ile bulutla etkileşim kuran kütüphanelerle ilgili kodlar öğretilecektir.

Ödevlerde [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) ve [mikrodenetleyici geliştirme için PlatformIO eklentisi](https://platformio.org)kullanılacak. Bu araca zaten aşinaysanız Arduino IDE'yi de kullanabilirsiniz; ancak bunun için yönergeler sağlanmayacaktır.

### Tek kartlı bilgisayar geliştirici kiti

Tek kartlı bilgisayarları kullanarak IoT geliştirmeyi öğrenmek istiyorsanız ödevleri bir Raspberry Pi veya PC ya da Mac'inizde çalışan sanal bir cihazla tamamlayabilirsiniz.

Python programlama konusunda temel bilgiye ihtiyacınız olacak; çünkü derslerde yalnızca kullanılan sensörler ve aktüatörler ile bulutla etkileşim kuran kütüphanelerle ilgili kodlar öğretilecektir.

> 💁 Python'da kod yazmayı öğrenmek istiyorsanız aşağıdaki iki video serisine göz atın:
>
> * [Yeni başlayanlar için Python](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Yeni başlayanlar için daha fazla Python](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Ödevlerde [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

kullanılacak. Raspberry Pi kullanıyorsanız Pi'nizi Raspberry Pi OS'nin tam masaüstü sürümüyle çalıştırabilir ve tüm kodlamayı doğrudan Pi üzerinde [Raspberry Pi OS sürümü için VS Code'u](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn)kullanarak yapabilir ya da Pi'nizi başsız bir cihaz olarak çalıştırıp PC veya Mac'inizden VS Code ve [Remote SSH eklentisiyle](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) Pi'nize bağlanabilir, kodu doğrudan Pi üzerinde yazıyormuş gibi düzenleyebilir, hata ayıklayabilir ve çalıştırabilirsiniz.

Sanal cihaz seçeneğini kullanırsanız doğrudan bilgisayarınızda kod yazarsınız. Sensörlere ve aktüatörlere erişmek yerine, bu donanımı benzetmek için bir araç kullanırsınız. Bu araç, tanımlayabileceğiniz sensör değerleri sağlar ve aktüatörlerin sonuçlarını ekranda gösterir.

## Cihazınızı kurma

IoT cihazınızı programlamaya başlamadan önce küçük bir kurulum işlemi yapmanız gerekir. Kullanacağınız cihaza göre aşağıdaki ilgili yönergeleri izleyin.

> 💁 Henüz bir cihazınız yoksa, [donanım kılavuzuna](../../../hardware.md) başvurarak hangi cihazı kullanacağınıza ve hangi ek donanımı satın almanız gerektiğine karar verebilirsiniz. Donanım satın almanız gerekmez; tüm projeler sanal donanımda çalıştırılabilir.

Bu yönergelerde, kullanacağınız donanımın veya araçların üreticilerinin üçüncü taraf web sitelerine bağlantılar da yer alır. Böylece çeşitli araçlar ve donanımlar için her zaman en güncel yönergeleri kullandığınızdan emin olabilirsiniz.

Cihazınızı kurmak ve bir 'Hello World' projesini tamamlamak için ilgili kılavuzu izleyin. Bu, başlangıç bölümündeki 4 ders boyunca bir IoT gece lambası oluşturmanın ilk adımı olacak.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device.md)

✅ Hem Arduino hem de tek kartlı bilgisayarlar için VS Code kullanacaksınız. Daha önce kullanmadıysanız, [VS Code sitesinde](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## daha fazla bilgi edinebilirsiniz.

IoT, birkaç geniş kategoride çok çeşitli kullanım alanlarını kapsar:

* Tüketici IoT'si
* Ticari IoT
* Endüstriyel IoT
* Altyapı IoT'si

✅ Biraz araştırma yapın: Aşağıda açıklanan alanların her biri için metinde verilmeyen somut bir örnek bulun.

### Tüketici IoT'si

Tüketici IoT'si, tüketicilerin satın alıp evlerinde kullanacağı IoT cihazlarını ifade eder. Bu cihazlardan bazıları akıllı hoparlörler, akıllı ısıtma sistemleri ve robot süpürgeler gibi son derece kullanışlıdır. Sesle kontrol edilen musluklar gibi bazılarıysa ne kadar kullanışlı oldukları konusunda şüphe uyandırır; çünkü akan suyun sesi yüzünden sesli komutları duyamadıkları için musluğu kapatamazsınız.

Tüketici IoT cihazları, insanların çevrelerinde daha fazlasını başarmasını sağlıyor; özellikle de engelli 1 milyar kişinin. Robot süpürgeler, kendi başına temizlik yapamayan hareket kısıtlılığı olan kişilerin zeminlerini temiz tutabilir; sesle kontrol edilen fırınlar, görme veya motor kontrolü kısıtlı kişilerin yalnızca seslerini kullanarak fırınlarını ısıtmasına olanak tanır; sağlık monitörleri ise hastaların kronik rahatsızlıklarını daha düzenli ve ayrıntılı güncellemelerle kendilerinin takip etmesini sağlayabilir. Bu cihazlar o kadar yaygınlaşıyor ki küçük çocuklar bile onları günlük yaşamlarının bir parçası olarak kullanıyor. Örneğin, COVID salgını sırasında uzaktan eğitim gören öğrenciler okul çalışmalarını takip etmek için akıllı ev cihazlarında zamanlayıcılar kuruyor veya yaklaşan ders toplantılarını hatırlatması için alarmlar ayarlıyordu.

✅ Üzerinizde veya evinizde hangi tüketici IoT cihazları var?

### Ticari IoT

Ticari IoT, IoT'nin iş yerlerinde kullanımını kapsar. Bir ofis ortamında, aydınlatma ve ısıtmayı yönetmek üzere doluluk sensörleri ve hareket dedektörleri bulunabilir; bunlar ışıkların ve ısıtmanın yalnızca gerektiğinde çalışmasını sağlayarak maliyetleri ve karbon emisyonlarını azaltır. Bir fabrikada IoT cihazları, çalışanların baret takmaması veya gürültünün tehlikeli düzeylere ulaşması gibi güvenlik tehlikelerini izleyebilir. Perakende sektöründe IoT cihazları soğuk hava depolarının sıcaklığını ölçerek bir buzdolabı ya da dondurucu gerekli sıcaklık aralığının dışına çıktığında mağaza sahibini uyarabilir veya raflardaki ürünleri izleyerek çalışanları tükenen ürünleri yenilemeleri için yönlendirebilir. Ulaşım sektörü; araçların konumlarını izlemek, yol kullanım ücretleri için karayolunda yapılan kilometreleri takip etmek, sürücülerin çalışma ve mola kurallarına uyumunu denetlemek ya da bir araç yükleme veya boşaltma hazırlığı için depoya yaklaştığında personeli bilgilendirmek amacıyla IoT'ye giderek daha fazla güveniyor.

✅ Okulunuzda veya iş yerinizde hangi ticari IoT cihazları var?

### Endüstriyel IoT (IIoT)

Endüstriyel IoT veya IIoT, makineleri geniş ölçekte kontrol etmek ve yönetmek için IoT cihazlarının kullanılmasıdır. Bu kullanım alanı, fabrikalardan dijital tarıma kadar pek çok farklı uygulamayı kapsar.

Fabrikalar IoT cihazlarını pek çok farklı şekilde kullanır. Makineler; sıcaklık, titreşim ve dönme hızı gibi değerleri izlemek için birden fazla sensörle takip edilebilir. Makinenin belirli toleransların dışına çıkması durumunda, örneğin fazla ısınıp kapanması için bu veriler izlenebilir. Bu veriler ayrıca kestirimci bakım yapmak amacıyla zaman içinde toplanıp analiz edilebilir. Bu yöntemde yapay zekâ modelleri, arızadan önceki verileri inceler ve bunları kullanarak arızalar meydana gelmeden önce tahmin eder.

Dijital tarım, büyüyen nüfusu besleyebilmek için önemlidir; özellikle de 500 milyon hanede yaşayan ve geçimini [geçimlik tarımdan](https://wikipedia.org/wiki/Subsistence_agriculture). Dijital tarım, birkaç dolarlık basit sensörlerden devasa ticari sistemlere kadar uzanabilir. Bir çiftçi, sıcaklıkları izleyerek ve bir ürünün hasada ne zaman hazır olacağını tahmin etmek için [büyüme derece-günlerini](https://wikipedia.org/wiki/Growing_degree-day) kullanarak işe başlayabilir. Toprak nemini izlemeyi otomatik sulama sistemlerine bağlayarak bitkilerine gerektiği kadar su verebilir, ancak ürünlerin kurumasını önlerken su israf etmemek için daha fazlasını vermeyebilir. Çiftçiler daha da ileri giderek geniş tarım arazilerinde ürün gelişimini, hastalıkları ve toprak kalitesini izlemek için dronlardan, uydu verilerinden ve yapay zekâdan yararlanıyor.

✅ Çiftçilere başka hangi IoT cihazları yardımcı olabilir?

### Altyapı IoT'si

Altyapı IoT'si, insanların her gün kullandığı yerel ve küresel altyapıyı izlemek ve kontrol etmek anlamına gelir.

[Akıllı Şehirler](https://wikipedia.org/wiki/Smart_city) IoT cihazlarını kullanarak şehir hakkında veri toplayan ve şehrin işleyişini iyileştirmek için bu verilerden yararlanan kentsel alanlardır. Bu şehirler genellikle yerel yönetimler, akademi ve yerel işletmelerin iş birliğiyle yönetilir; ulaşımdan park etmeye ve kirliliğe kadar pek çok şey izlenir ve yönetilir. Örneğin Danimarka'nın Kopenhag kentinde hava kirliliği yerel halk için önemlidir; bu nedenle ölçülür ve veriler, bisiklet ve koşu için en temiz güzergâhlar hakkında bilgi sağlamak amacıyla kullanılır.

[Akıllı elektrik şebekeleri](https://wikipedia.org/wiki/Smart_grid) tek tek evler düzeyinde kullanım verileri toplayarak elektrik talebinin daha iyi analiz edilmesini sağlar. Bu veriler, yeni elektrik santrallerinin nereye kurulacağı gibi ülke düzeyindeki kararlara yön verebilir. Kullanıcılara ne kadar elektriği ne zaman kullandıkları hakkında bilgi ve maliyetleri düşürmeye yönelik, örneğin elektrikli araçları gece şarj etmek gibi öneriler sunarak kişisel düzeyde de yardımcı olabilir.

✅ Yaşadığınız yerde herhangi bir şeyi ölçmek için IoT cihazları ekleyebilseydiniz, neyi ölçerdiniz?

## Çevrenizde bulunabilecek IoT cihazı örnekleri

Çevrenizde ne kadar çok IoT cihazı olduğuna şaşırabilirsiniz. Bunu evimden yazıyorum ve internete bağlı, uygulamayla veya sesle kontrol gibi akıllı özelliklere sahip ya da telefonuma veri gönderebilen şu cihazlarım var:

* Birden fazla akıllı hoparlör
* Buzdolabı, bulaşık makinesi, fırın ve mikrodalga fırın
* Güneş panelleri için elektrik izleme cihazı
* Akıllı prizler
* Görüntülü kapı zili ve güvenlik kameraları
* Birden fazla akıllı oda sensörüne sahip akıllı termostat
* Garaj kapısı açıcısı
* Ev eğlence sistemleri ve sesle kontrol edilen televizyonlar
* Işıklar
* Fitness ve sağlık takip cihazları

Bu tür cihazların tümünde sensörler bulunur ve//veya aktüatörler bulunur ve internete bağlanırlar. Garaj kapımın açık olup olmadığını telefonumdan görebilir ve akıllı hoparlörümden kapatmasını isteyebilirim. Hatta gece hâlâ açıksa otomatik olarak kapanması için zamanlayıcı da ayarlayabilirim. Kapı zilim çaldığında, dünyanın neresinde olursam olayım telefonumdan kapıya kimin geldiğini görebilir ve kapı ziline yerleştirilmiş hoparlör ve mikrofon aracılığıyla onunla konuşabilirim. Sağlığımı iyileştirmek için verilerdeki örüntüleri inceleyerek kan şekerimi, kalp atış hızımı ve uyku düzenimi takip edebilirim. Işıklarımı bulut üzerinden kontrol edebilir, internet bağlantım kesildiğinde ise karanlıkta oturabilirim.

---

## 🚀 Meydan okuma

Evinizde, okulunuzda veya iş yerinizde bulunan olabildiğince çok IoT cihazını listeleyin; düşündüğünüzden daha fazlası olabilir!

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Gözden geçirme ve bireysel çalışma

Tüketici IoT projelerinin yararları ve başarısızlıkları hakkında okuyun. Gizlilik sorunları, donanım problemleri veya bağlantı eksikliğinden kaynaklanan sorunlar gibi işlerin ters gittiği durumlara ilişkin makaleleri haber sitelerinde arayın.

Bazı örnekler:

* Twitter hesabına göz atın: **[Internet of Sh*t](https://twitter.com/internetofshit)** *(küfür uyarısı)* tüketici IoT'sindeki başarısızlıklara dair bazı iyi örnekler için.
* [c|net - Apple Watch'ım hayatımı kurtardı: 5 kişi hikâyelerini paylaşıyor](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - ADT teknisyeni, yıllarca müşterilerin kamera görüntülerini izlediğini itiraf etti](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(tetikleyici içerik uyarısı - rıza dışı röntgencilik)*

## Ödev

[Bir IoT projesini inceleyin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
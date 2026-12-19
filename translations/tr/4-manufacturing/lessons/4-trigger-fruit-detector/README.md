# Bir sensörden meyve kalitesi algılamasını tetikleme

![Bu dersin eskiz notlarıyla hazırlanmış özeti](../../../../../translated_images/tr/lesson-18.92c32ed1d354caa5.webp)

> Eskiz notu: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Giriş

Bir IoT uygulaması yalnızca veri yakalayıp buluta gönderen tek bir cihazdan ibaret değildir; çoğu zaman fiziksel dünyadan sensörlerle veri yakalayan, bu veriler temelinde kararlar veren ve aktüatörler ya da görselleştirmeler aracılığıyla fiziksel dünyayla yeniden etkileşim kuran birden fazla cihaz birlikte çalışır.

Bu derste karmaşık IoT uygulamalarını tasarlama, verileri analiz edip depolamak için birden fazla sensör ve bulut hizmeti kullanma ve bir aktüatör aracılığıyla yanıt gösterme hakkında daha fazla bilgi edineceksiniz. IoT uygulamasını tetiklemek için yakınlık sensörlerinin kullanımını ve bu prototipin mimarisinin nasıl olacağını da öğrenerek bir meyve kalite kontrol sistemi prototipinin mimarisini oluşturmayı öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Karmaşık IoT uygulamalarının mimarisini oluşturma](#architect-complex-iot-applications)
* [Meyve kalite kontrol sistemi tasarlama](#design-a-fruit-quality-control-system)
* [Bir sensörle meyve kalite kontrolünü tetikleme](#trigger-fruit-quality-checking-from-a-sensor)
* [Meyve kalite algılayıcısında kullanılan veriler](#data-used-for-a-fruit-quality-detector)
* [Birden fazla IoT cihazını taklit etmek için geliştirici cihazlarını kullanma](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Üretime geçiş](#moving-to-production)

> 🗑 Bu, bu projedeki son ders olduğundan dersi ve ödevi tamamladıktan sonra bulut hizmetlerinizi temizlemeyi unutmayın. Ödevi tamamlamak için bu hizmetlere ihtiyacınız olacak; bu nedenle önce ödevi tamamladığınızdan emin olun.
>
> Gerekirse bunun nasıl yapılacağına ilişkin talimatlar için [projenizi temizleme kılavuzuna](../../../clean-up.md) başvurun.

## Karmaşık IoT uygulamalarının mimarisini oluşturma

IoT uygulamaları birçok bileşenden oluşur. Bunlar arasında çeşitli cihazlar ve çeşitli internet hizmetleri yer alır.

IoT uygulamaları, *nesnelerin* ((cihazların)) veri göndererek *içgörüler*. Bu *içgörüler* şunları oluşturur: *eylemler* bir işletmeyi veya süreci iyileştirmek için. Örneğin bir motor ((nesne)) sıcaklık verileri gönderir. Bu veriler, motorun beklendiği gibi çalışıp çalışmadığını değerlendirmek için kullanılır ((içgörü)). Bu içgörü, motorun bakım takvimine proaktif olarak öncelik vermek için kullanılır ((eylem).).

* Farklı nesneler farklı veri parçaları toplar.
* IoT hizmetleri, bazen bu verileri ek kaynaklardan alınan verilerle zenginleştirerek verilerden içgörüler elde eder.
* Bu içgörüler; cihazlardaki aktüatörleri kontrol etmek veya verileri görselleştirmek de dâhil olmak üzere eylemleri yönlendirir.

### Referans IoT mimarisi

![Referans IoT mimarisi](../../../../../translated_images/tr/iot-reference-architecture.2278b98b55c6d4e8.webp)

Yukarıdaki diyagramda örnek bir IoT mimarisi gösterilmektedir.

> 🎓 Bir *referans mimarisi* yeni sistemler tasarlarken başvurabileceğiniz örnek bir mimaridir. Bu durumda, yeni bir IoT sistemi oluşturuyorsanız uygun yerlerde kendi cihaz ve hizmetlerinizi kullanarak referans mimarisini izleyebilirsiniz.

* **Nesneler** sensörlerden veri toplayan, bu verileri yorumlamak için görüntü verilerini yorumlayan görüntü sınıflandırıcıları gibi uç hizmetlerle etkileşime girebilen cihazlardır. Cihazlardan gelen veriler bir IoT hizmetine gönderilir.
* **İçgörüler** sunucusuz uygulamalardan veya depolanan veriler üzerinde yürütülen analizlerden elde edilir.
* **Eylemler** cihazlara gönderilen komutlar ya da insanların karar vermesini sağlayan veri görselleştirmeleri olabilir.

![Referans IoT mimarisi](../../../../../translated_images/tr/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Yukarıdaki diyagramda bu derslerde şimdiye kadar ele alınan bazı bileşen ve hizmetler ile bunların referans IoT mimarisinde nasıl birbirine bağlandığı gösterilmektedir.

* **Nesneler** - sensörlerden veri yakalamak için cihaz kodu yazdınız ve hem bulutta hem de uç cihazda çalışan Custom Vision'ı kullanarak görüntüleri analiz ettiniz. Bu veriler IoT Hub'a gönderildi.
* **İçgörüler** - IoT Hub'a gönderilen iletilere yanıt vermek için Azure Functions'ı kullandınız ve daha sonra analiz edilmek üzere verileri Azure Storage'da depoladınız.
* **Eylemler** - bulutta alınan kararlara ve cihazlara gönderilen komutlara bağlı olarak aktüatörleri kontrol ettiniz ve Azure Maps'i kullanarak verileri görselleştirdiniz.


✅ Akıllı ev aletleri gibi kullandığınız diğer IoT cihazlarını düşünün. Bu cihazda ve yazılımında hangi nesneler, içgörüler ve eylemler yer alıyor?

Bu örüntü, ihtiyacınıza göre daha fazla cihaz ve hizmet eklenerek büyük veya küçük ölçekte uygulanabilir.

### Veriler ve güvenlik

Sisteminizin mimarisini tanımlarken verileri ve güvenliği sürekli göz önünde bulundurmanız gerekir.

* Cihazınız hangi verileri gönderiyor ve alıyor?
* Bu veriler nasıl güvenli hâle getirilmeli ve korunmalı?
* Cihaza ve bulut hizmetine erişim nasıl denetlenmeli?

✅ Sahip olduğunuz IoT cihazlarının veri güvenliğini düşünün. Bu verilerin ne kadarı kişiseldir ve hem aktarım sırasında hem de depolanırken gizli tutulmalıdır? Hangi veriler depolanmamalıdır?

## Meyve kalite kontrol sistemi tasarlama

Şimdi nesneler, içgörüler ve eylemler fikrini ele alıp daha büyük, uçtan uca bir uygulama tasarlamak için meyve kalite algılayıcımıza uygulayalım.

Bir işleme tesisinde kullanılacak bir meyve kalite algılayıcısı geliştirme görevinin size verildiğini düşünün. Meyveler bir konveyör bant sistemi üzerinde ilerliyor; çalışanlar şu anda meyveleri elle kontrol etmek ve olgunlaşmamış olanları gelir gelmez ayırmak için zaman harcıyor. Maliyetleri azaltmak isteyen tesis sahibi otomatik bir sistem istiyor.

✅ IoT'nin yükselişiyle birlikte öne çıkan eğilimlerden biri (ve genel olarak teknolojideki eğilimlerden biri) manuel işlerin makinelerle değiştirilmesidir. Araştırma yapın: IoT nedeniyle kaç işin ortadan kalkacağı tahmin ediliyor? IoT cihazları geliştirilirken kaç yeni iş yaratılacak?

Meyveler konveyör banda geldiğinde algılanacak, ardından fotoğraflanıp uçta çalışan bir yapay zekâ modeliyle kontrol edilecek bir sistem kurmanız gerekiyor. Sonuçlar depolanmak üzere buluta gönderilecek ve meyve olgunlaşmamışsa olgunlaşmamış meyvenin ayrılabilmesi için bildirim verilecek.

|   |   |
| - | - |
| **Nesneler** | Konveyör banda gelen meyveleri algılayan dedektör<br>Meyveleri fotoğraflayıp sınıflandıran kamera<br>Sınıflandırıcıyı çalıştıran uç cihaz<br>Olgunlaşmamış meyve olduğunu bildiren cihaz |
| **İçgörüler** | Meyvenin olgunluğunun kontrol edilip edilmeyeceğine karar verme<br>Olgunluk sınıflandırmasının sonuçlarını depolama<br>Olgunlaşmamış meyve için uyarı verilmesi gerekip gerekmediğini belirleme |
| **Eylemler** | Meyveyi fotoğraflaması ve görüntü sınıflandırıcısıyla kontrol etmesi için bir cihaza komut gönderme<br>Meyvenin olgunlaşmamış olduğunu bildirmesi için bir cihaza komut gönderme |

### Uygulamanızın prototipini oluşturma

![Meyve kalitesi kontrolü için referans IoT mimarisi](../../../../../translated_images/tr/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Yukarıdaki diyagramda bu prototip uygulama için örnek bir mimari gösterilmektedir.

* Yakınlık sensörü bulunan bir IoT cihazı, meyvenin gelişini algılar. Meyvenin algılandığını bildirmek için buluta ileti gönderir.
* Buluttaki sunucusuz bir uygulama, fotoğraf çekmesi ve görüntüyü sınıflandırması için başka bir cihaza komut gönderir.
* Kameralı bir IoT cihazı fotoğraf çeker ve bunu uçta çalışan bir görüntü sınıflandırıcısına gönderir. Sonuçlar daha sonra buluta gönderilir.
* Buluttaki sunucusuz bir uygulama, meyvelerin yüzde kaçının olgunlaşmamış olduğunu daha sonra analiz etmek üzere bu bilgileri depolar. Meyve olgunlaşmamışsa fabrikadaki çalışanları bir LED aracılığıyla uyarması için başka bir IoT cihazına komut gönderir.

> 💁 Bu IoT uygulamasının tamamı tek bir cihazda uygulanabilir; görüntü sınıflandırmasını başlatmaya ve LED'i kontrol etmeye yönelik tüm mantık bu cihaza yerleştirilebilir. Cihazı yapılandırmak ve yalnızca algılanan olgunlaşmamış meyvelerin sayısını izlemek için IoT Hub kullanılabilir. Bu derste, büyük ölçekli IoT uygulamalarına ilişkin kavramları göstermek amacıyla uygulama genişletilmiştir.

Prototip için bunların tümünü tek bir cihazda uygulayacaksınız. Mikrodenetleyici kullanıyorsanız görüntü sınıflandırıcısını çalıştırmak için ayrı bir uç cihaz kullanacaksınız. Bunu oluşturmak için gerekenlerin çoğunu zaten öğrendiniz.

## Bir sensörle meyve kalite kontrolünü tetikleme

IoT cihazının, meyvenin sınıflandırılmaya hazır olduğunu belirten bir tetikleyiciye ihtiyacı vardır. Bunun bir yolu, bir sensöre olan mesafeyi ölçerek meyvenin konveyör bant üzerinde doğru konuma geldiğini belirlemektir.

![Yakınlık sensörleri muz gibi nesnelere lazer ışınları gönderir ve ışının geri yansımasının ne kadar sürdüğünü ölçer](../../../../../translated_images/tr/proximity-sensor.f5cd752c77fb62fe.webp)

Yakınlık sensörleri, sensör ile bir nesne arasındaki mesafeyi ölçmek için kullanılabilir. Genellikle lazer ışını veya kızılötesi ışık gibi bir elektromanyetik ışınım demeti gönderir ve ardından bir nesneden yansıyan ışınımı algılarlar. Lazer ışınının gönderilmesiyle sinyalin geri yansıması arasında geçen süre, sensöre olan mesafeyi hesaplamak için kullanılabilir.

> 💁 Yakınlık sensörlerini farkında bile olmadan kullanmış olabilirsiniz. Çoğu akıllı telefon, kulak memenizle yanlışlıkla aramayı sonlandırmanızı önlemek için telefonu kulağınıza tuttuğunuzda ekranı kapatır. Bu işlem, arama sırasında ekrana yakın bir nesneyi algılayan ve telefon belirli bir mesafeye uzaklaşana kadar dokunmatik özellikleri devre dışı bırakan bir yakınlık sensörüyle yapılır.

### Görev - mesafe sensörüyle meyve kalite algılamasını tetikleme

IoT cihazınızı kullanarak bir nesneyi algılamak üzere yakınlık sensörünü kullanmak için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-proximity.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-proximity.md)

## Meyve kalite algılayıcısında kullanılan veriler

Prototip meyve algılayıcısında birbiriyle iletişim kuran birden fazla bileşen bulunur.

![Birbiriyle iletişim kuran bileşenler](../../../../../translated_images/tr/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Bir meyve parçasına olan mesafeyi ölçen ve bu bilgiyi IoT Hub'a gönderen yakınlık sensörü
* IoT Hub'dan kamera cihazına gelen, kamerayı kontrol etmeye yönelik komut
* Görüntü sınıflandırmasının sonuçları IoT Hub'a gönderilir
* Meyvenin olgunlaşmamış olduğunu bildirmek için LED'i kontrol etmeye yönelik komut IoT Hub'dan LED'li cihaza gönderilir

Uygulamayı oluşturmaya başlamadan önce bu iletilerin yapısını belirlemek iyi bir fikirdir.

> 💁 Neredeyse her deneyimli geliştirici, kariyerinin bir noktasında gönderilen veriler ile beklenen veriler arasındaki farklılıklardan kaynaklanan hataları bulmak için saatlerini, günlerini, hatta haftalarını harcamıştır.

Örneğin, sıcaklık bilgisi gönderiyorsanız JSON'u nasıl tanımlarsınız? `temperature`adında bir alan kullanabilir ya da yaygın kısaltmayı kullanabilirsiniz `temp`.

```json
{
    "temperature": 20.7
}
```

şununla karşılaştırıldığında:

```json
{
    "temp": 20.7
}
```

Birimleri de göz önünde bulundurmanız gerekir: sıcaklık °C mi, °F mi? Bir tüketici cihazıyla sıcaklığı ölçüyorsanız ve cihazın görüntüleme birimlerini değiştirirseniz buluta gönderilen birimlerin tutarlı kaldığından emin olmanız gerekir.

✅ Araştırma yapın: Birimlerle ilgili sorunlar $125 milyon dolarlık Mars Climate Orbiter'ın düşmesine nasıl neden oldu?

Meyve kalite algılayıcısı için gönderilen verileri düşünün. Her iletiyi nasıl tanımlarsınız? Verileri nerede analiz eder ve hangi verilerin gönderileceğine nerede karar verirsiniz?

Örneğin, yakınlık sensörünü kullanarak görüntü sınıflandırmasını tetiklemek. IoT cihazı mesafeyi ölçüyor; peki karar nerede veriliyor? Meyvenin yeterince yakın olduğuna cihaz mı karar verip sınıflandırmayı tetiklemesi için IoT Hub'a ileti gönderiyor? Yoksa yakınlık ölçümlerini gönderip kararı IoT Hub'ın vermesini mi sağlıyor?

Bu tür soruların yanıtı şudur: duruma bağlıdır. Her kullanım senaryosu farklıdır; bu nedenle bir IoT geliştiricisi olarak oluşturduğunuz sistemi, sistemin nasıl kullanıldığını ve hangi verilerin algılandığını anlamanız gerekir.

* Karar IoT Hub tarafından veriliyorsa birden fazla mesafe ölçümü göndermeniz gerekir.
* Çok fazla ileti gönderirseniz IoT Hub'ın maliyeti ve IoT cihazlarınızın ihtiyaç duyduğu bant genişliği artar (özellikle milyonlarca cihazın bulunduğu bir fabrikada). Ayrıca cihazınızın çalışmasını yavaşlatabilir.
* Kararı cihazda veriyorsanız makineye ince ayar yapmak üzere cihazı yapılandırmanın bir yolunu sağlamanız gerekir.

## Birden fazla IoT cihazını taklit etmek için geliştirici cihazlarını kullanma

Prototipinizi oluşturmak için IoT geliştirme kitinizin birden fazla cihaz gibi davranması, telemetri göndermesi ve komutlara yanıt vermesi gerekir.

### Raspberry Pi veya sanal IoT donanımında birden fazla IoT cihazını taklit etme

Raspberry Pi gibi tek kartlı bir bilgisayar kullanırken aynı anda birden fazla uygulama çalıştırabilirsiniz. Bu, her 'IoT cihazı' için bir uygulama oluşturarak birden fazla IoT cihazını taklit edebileceğiniz anlamına gelir. Örneğin, her cihazı ayrı bir Python dosyası olarak uygulayıp farklı terminal oturumlarında çalıştırabilirsiniz.

> 💁 Aynı anda çalışan birden fazla uygulama tarafından erişildiğinde bazı donanımların çalışmayabileceğini unutmayın.

### Mikrodenetleyicide birden fazla cihazı taklit etme

Mikrodenetleyicilerde birden fazla cihazı taklit etmek daha karmaşıktır. Tek kartlı bilgisayarların aksine, aynı anda birden fazla uygulama çalıştıramazsınız; ayrı IoT cihazlarının tüm mantığını tek bir uygulamaya eklemeniz gerekir.

Bu süreci kolaylaştırmaya yönelik bazı öneriler:

* IoT cihazı başına bir veya daha fazla sınıf oluşturun; örneğin şu adları taşıyan `DistanceSensor`, `ClassifierCamera`, `LEDController`. Her birinin kendine ait `setup` ve `loop` yöntemleri, ana `setup` ve `loop` işlevleri tarafından çağrılır.
* Komutları tek bir yerde işleyin ve gerektiğinde ilgili cihaz sınıfına yönlendirin.
* Ana `loop` işlevinde her farklı cihazın zamanlamasını hesaba katmanız gerekir. Örneğin, her 10 saniyede bir işlem yapması gereken bir cihaz sınıfınız ve her 1 saniyede bir işlem yapması gereken başka bir sınıfınız varsa, ana `loop` işlevinde 1 saniyelik bir gecikme kullanın. Her `loop` çağrısı, her saniye işlem yapması gereken cihazın ilgili kodunu tetikler. Her döngüyü saymak için bir sayaç kullanın ve sayaç 10'a ulaştığında diğer cihazı işleyin (ardından sayacı sıfırlayın).

## Üretime geçiş

Prototip, nihai bir üretim sisteminin temelini oluşturacaktır. Üretime geçerken ortaya çıkacak bazı farklılıklar şunlardır:

* Dayanıklı bileşenler: Fabrika ortamındaki gürültüye, ısıya, titreşime ve baskıya dayanacak şekilde tasarlanmış donanım kullanılması.
* Dahili iletişim kullanımı: Bileşenlerin bazıları buluta uğramadan doğrudan iletişim kurar ve yalnızca depolanmak üzere buluta veri gönderir. Bunun nasıl yapılacağı fabrika kurulumuna bağlıdır; doğrudan iletişim kullanılabilir veya bir ağ geçidi cihazı aracılığıyla IoT hizmetinin bir bölümü uçta çalıştırılabilir.
* Yapılandırma seçenekleri: Her fabrika ve kullanım durumu farklıdır; bu nedenle donanımın yapılandırılabilir olması gerekir. Örneğin yakınlık sensörünün farklı meyveleri farklı mesafelerde algılaması gerekebilir. Sınıflandırmayı tetikleyecek mesafeyi sabit kodlamak yerine, örneğin bir cihaz ikizi kullanarak bunu bulut üzerinden yapılandırılabilir hale getirmek istersiniz.
* Otomatik meyve ayıklama: Olgunlaşmamış meyveyi bildirmek için LED kullanmak yerine, otomatik cihazlar bu meyveyi ayıklar.

✅ Araştırma yapın: Üretim cihazları geliştirici kitlerinden başka hangi açılardan farklı olur?

---

## 🚀 Meydan okuma

Bu derste bir IoT sisteminin mimarisini oluştururken bilmeniz gereken bazı kavramları öğrendiniz. Önceki projeleri düşünün. Bunlar yukarıda gösterilen referans mimariye nasıl uyarlanabilir?

Şimdiye kadarki projelerden birini seçin ve projelerde ele alınanların ötesinde birden fazla özelliği bir araya getiren daha karmaşık bir çözüm tasarlayın. Mimariyi çizin ve ihtiyaç duyacağınız tüm cihazları ve hizmetleri düşünün.

Örneğin, GPS'i soğutmalı bir kamyondaki sıcaklık, motorun çalışma ve durma süreleri ve sürücünün kimliği gibi unsurları izleyen sensörlerle birleştiren bir araç takip cihazı. Hangi cihazlar ve hizmetler gerekir, hangi veriler iletilir ve güvenlik ile gizlilik açısından nelere dikkat edilmelidir?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Gözden geçirme ve bireysel çalışma

* IoT mimarisi hakkında daha fazla bilgi için [Microsoft Docs'taki Azure IoT referans mimarisi belgelerini okuyun](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Cihaz ikizleri hakkında daha fazla bilgi için [Microsoft Docs'taki IoT Hub'da cihaz ikizlerini anlama ve kullanma belgelerini okuyun](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Endüstriyel otomasyonda kullanılan bir makineden makineye iletişim protokolü olan OPC-UA hakkında bilgi edinmek için [Wikipedia'daki OPC-UA sayfasını okuyun](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Ödev

[Bir meyve kalite algılayıcısı oluşturun](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
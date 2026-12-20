# Sensörler ve aktüatörlerle fiziksel dünyayla etkileşim kurun

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote'u hazırlayan: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu ders, [Hello IoT serisinin](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) bir parçası olarak [Microsoft Reactor'da](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)verildi. Ders, 1 saatlik bir ders videosu ve dersin bazı bölümlerini daha ayrıntılı ele alıp soruları yanıtlayan 1 saatlik bir ofis saati videosu olmak üzere 2 video şeklinde işlendi.

[![Ders 3: Sensörler ve Aktüatörlerle Fiziksel Dünyayla Etkileşim Kurma](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Ders 3: Sensörler ve Aktüatörlerle Fiziksel Dünyayla Etkileşim Kurma - Ofis saatleri](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Videoları izlemek için yukarıdaki görsellere tıklayın

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Giriş

Bu derste IoT cihazınız için önemli iki kavramı ele alacağız: sensörler ve aktüatörler. Her ikisini de uygulamalı olarak deneyimleyecek; IoT projenize bir ışık sensörü, ardından ışık düzeylerine göre kontrol edilen bir LED ekleyerek bir gece lambası oluşturacaksınız.

Bu derste şunları ele alacağız:

* [Sensörler nedir?](#what-are-sensors)
* [Sensör kullanma](#use-a-sensor)
* [Sensör türleri](#sensor-types)
* [Aktüatörler nedir?](#what-are-actuators)
* [Aktüatör kullanma](#use-an-actuator)
* [Aktüatör türleri](#actuator-types)

## Sensörler nedir?

Sensörler, fiziksel dünyayı algılayan donanım aygıtlarıdır; yani çevrelerindeki bir veya daha fazla özelliği ölçer ve bu bilgiyi bir IoT cihazına gönderirler. Ölçülebilecek çok sayıda şey bulunduğundan sensörler oldukça geniş bir aygıt yelpazesini kapsar; hava sıcaklığı gibi doğal özelliklerden hareket gibi fiziksel etkileşimlere kadar pek çok şeyi ölçebilirler.

Yaygın sensörlerden bazıları şunlardır:

* Sıcaklık sensörleri - Havanın sıcaklığını veya içine daldırıldıkları maddenin sıcaklığını algılarlar. Hobi amaçlı kullanıcılar ve geliştiriciler için bunlar genellikle hava basıncı ve nemi ölçen bir sensörle birleştirilir.
* Düğmeler - Basıldıklarını algılarlar.
* Işık sensörleri - Işık düzeylerini algılarlar; belirli renkleri, UV ışığını, IR ışığını veya genel görünür ışığı algılayabilirler.
* Kameralar - Fotoğraf çekerek veya video akışı sağlayarak dünyanın görsel bir temsilini algılarlar.
* İvmeölçerler - Birden çok yöndeki hareketi algılarlar.
* Mikrofonlar - Genel ses düzeyini veya belirli yönlerden gelen sesleri algılarlar.

✅ Biraz araştırma yapın. Telefonunuzda hangi sensörler var?

Tüm sensörlerin ortak bir özelliği vardır: Algıladıkları şeyi, bir IoT cihazı tarafından yorumlanabilecek elektrik sinyaline dönüştürürler. Bu elektrik sinyalinin nasıl yorumlanacağı sensöre ve IoT cihazıyla iletişim kurmak için kullanılan iletişim protokolüne bağlıdır.

## Sensör kullanma

IoT cihazınıza bir sensör eklemek için aşağıdaki ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-sensor.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-sensor.md)

## Sensör türleri

Sensörler analog veya dijitaldir.

### Analog sensörler

En temel sensörlerden bazıları analog sensörlerdir. Bu sensörler IoT cihazından bir gerilim alır, sensör bileşenleri bu gerilimi değiştirir ve sensörün değerini belirlemek için sensörden dönen gerilim ölçülür.

> 🎓 Gerilim, elektriği bir noktadan başka bir noktaya, örneğin pilin pozitif kutbundan negatif kutbuna taşımak için gereken itme miktarının ölçüsüdür. Örneğin, standart bir AA pil 1,5 V'tur (V, voltun simgesidir) ve elektriği pozitif kutbundan negatif kutbuna 1,5 V'luk bir kuvvetle itebilir. Farklı elektrikli donanımların çalışması için farklı gerilimler gerekir. Örneğin, bir LED 2-3 V aralığında yanabilirken 100 W'lık akkor ampulün 240 V'a ihtiyacı vardır. Gerilim hakkında daha fazlasını şu sayfada okuyabilirsiniz: [Wikipedia'daki Gerilim sayfası](https://wikipedia.org/wiki/Voltage).

Buna örnek olarak potansiyometre verilebilir. Bu, iki konum arasında döndürebileceğiniz bir düğmedir ve sensör dönüş miktarını ölçer.

![Orta noktaya ayarlanmış bir potansiyometreye 5 volt gönderildiğinde 3,8 volt geri döner](../../../../../translated_images/tr/potentiometer.35a348b9ce22f6ec.webp)

IoT cihazı, potansiyometreye örneğin (5 V)geriliminde bir elektrik sinyali gönderir. Potansiyometre ayarlandıkça diğer ucundan çıkan gerilim değişir. Potansiyometrenin, amplifikatördeki ses düğmesi gibi 0'dan [11](https://wikipedia.org/wiki/Up_to_eleven)değerine kadar giden bir kadranla işaretlendiğini düşünün. Potansiyometre tamamen kapalı konumdayken (0) 0 V (0 volt) çıkar. Tamamen açık konumdayken ise (11)5 V (5 volt) çıkar.

> 🎓 Bu, konunun basitleştirilmiş bir açıklamasıdır. Potansiyometreler ve değişken dirençler hakkında daha fazlasını şu sayfada okuyabilirsiniz: [Wikipedia'daki potansiyometre sayfası](https://wikipedia.org/wiki/Potentiometer).

Sensörden çıkan gerilim daha sonra IoT cihazı tarafından okunur ve cihaz buna tepki verebilir. Sensöre bağlı olarak bu gerilim rastgele bir değer olabilir veya standart bir birime karşılık gelebilir. Örneğin, bir [termistöre](https://wikipedia.org/wiki/Thermistor) dayalı analog sıcaklık sensörünün direnci sıcaklığa göre değişir. Çıkış gerilimi, koddaki hesaplamalarla Kelvin cinsinden bir sıcaklığa ve buna bağlı olarak °C veya °F değerine dönüştürülebilir.

✅ Sensör gönderilenden daha yüksek bir gerilim döndürürse ne olacağını düşünüyorsunuz? (örneğin harici bir güç kaynağından gelen)? ⛔️ BUNU DENEMEYİN.

#### Analogdan dijitale dönüştürme

IoT cihazları dijitaldir; analog değerlerle çalışamaz, yalnızca 0 ve 1'lerle çalışırlar. Bu nedenle analog sensör değerlerinin işlenebilmesi için dijital sinyale dönüştürülmesi gerekir. Birçok IoT cihazında analog girişleri değerlerinin dijital karşılıklarına dönüştürmek için analog-dijital dönüştürücüler (ADC'ler) bulunur. Sensörler, bir bağlantı kartı aracılığıyla da ADC'lerle çalışabilir. Örneğin Seeed Grove ekosisteminde Raspberry Pi kullanırken analog sensörler, Pi'nin GPIO pinlerine bağlanan bir HAT üzerindeki belirli bağlantı noktalarına takılır. Bu HAT'te gerilimi, Pi'nin GPIO pinlerinden gönderilebilecek bir dijital sinyale dönüştüren bir ADC bulunur.

3,3 V kullanan ve 1 V değer döndüren bir IoT cihazına bağlı analog ışık sensörünüz olduğunu düşünün. Bu 1 V, dijital dünyada bir anlam ifade etmediğinden dönüştürülmesi gerekir. Gerilim, cihaza ve sensöre bağlı bir ölçek kullanılarak sayısal bir değere dönüştürülür. Örneğin Seeed Grove ışık sensörü 0 ile 1.023 arasında değerler verir. 3,3 V ile çalışan bu sensör için 1 V çıkışı 300 değerine karşılık gelir. Bir IoT cihazı 300 değerini analog olarak işleyemeyeceğinden bu değer, Grove HAT tarafından `0000000100101100`300'ün ikili gösterimine dönüştürülür. Ardından bu değer IoT cihazı tarafından işlenir.

✅ İkili sayı sistemini bilmiyorsanız sayıların 0 ve 1'lerle nasıl gösterildiğini öğrenmek için biraz araştırma yapın. Başlangıç için [BBC Bitesize'ın ikili sayı sistemine giriş dersi](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) harika bir kaynaktır.

Kodlama açısından tüm bunlar genellikle sensörlerle birlikte gelen kitaplıklar tarafından halledilir; dolayısıyla bu dönüşümü kendiniz yapmanız gerekmez. Grove ışık sensörü için Python kitaplığını kullanıp `light` özelliğini kullanabilir veya Arduino kitaplığını kullanıp `analogRead` 300 değerini elde etmek için çağırabilirsiniz.

### Dijital sensörler

Analog sensörler gibi dijital sensörler de elektrik gerilimindeki değişiklikleri kullanarak çevrelerindeki dünyayı algılar. Farkları, yalnızca iki durumu ölçerek veya yerleşik bir ADC kullanarak dijital sinyal üretmeleridir. Bağlantı kartında veya IoT cihazının kendisinde ADC kullanma gereksinimini ortadan kaldırmak için dijital sensörler giderek daha yaygın hâle geliyor.

En basit dijital sensör, bir düğme veya anahtardır. Bu sensörün açık ve kapalı olmak üzere iki durumu vardır.

![Bir düğmeye 5 volt gönderilir. Düğmeye basılmadığında 0 volt, basıldığında ise 5 volt döner](../../../../../translated_images/tr/button.eadb560b77ac45e5.webp)

IoT cihazlarındaki GPIO pinleri gibi pinler bu sinyali doğrudan 0 veya 1 olarak ölçebilir. Gönderilen gerilim, dönen gerilimle aynıysa okunan değer 1; değilse 0 olur. Sinyali dönüştürmeye gerek yoktur; yalnızca 1 veya 0 olabilir.

> 💁 Gerilimler hiçbir zaman tam olarak kesin değildir; özellikle sensördeki bileşenlerin bir miktar direnci olacağından genellikle bir tolerans bulunur. Örneğin, Raspberry Pi'deki GPIO pinleri 3,3 V ile çalışır ve 1,8 V'un üzerindeki dönüş sinyalini 1, 1,8 V'un altındakini ise 0 olarak okur.

* Düğmeye 3,3 V girer. Düğme kapalı olduğundan 0 V çıkar ve değer 0 olur
* Düğmeye 3,3 V girer. Düğme açık olduğundan 3,3 V çıkar ve değer 1 olur

Daha gelişmiş dijital sensörler analog değerleri okur, ardından kart üzerindeki ADC'leri kullanarak bunları dijital sinyallere dönüştürür. Örneğin dijital bir sıcaklık sensörü de analog sensörle aynı şekilde bir termokupl kullanır ve termokuplun mevcut sıcaklıktaki direncinden kaynaklanan gerilim değişimini ölçer. Analog bir değer döndürüp bunu dijital sinyale dönüştürme işini cihaza veya bağlantı kartına bırakmak yerine sensörün içine yerleştirilmiş bir ADC değeri dönüştürür ve IoT cihazına bir dizi 0 ve 1 olarak gönderir. Bu 0 ve 1'ler, düğmenin dijital sinyaliyle aynı şekilde gönderilir; 1 tam gerilimi, 0 ise 0 V'u temsil eder.

![IoT cihazına göndermeden önce analog okumayı 0'ın 0 voltu, 1'in 5 voltu temsil ettiği ikili verilere dönüştüren dijital sıcaklık sensörü](../../../../../translated_images/tr/temperature-as-digital.85004491b977bae1.webp)

Dijital veri göndermek, sensörlerin daha karmaşık hâle gelip daha ayrıntılı, hatta güvenli sensörlerde şifrelenmiş veri göndermesini sağlar. Buna örnek olarak kamera verilebilir. Kamera, bir görüntüyü yakalayan ve genellikle JPEG gibi sıkıştırılmış bir biçimde, bu görüntüyü içeren dijital veri olarak IoT cihazına gönderen bir sensördür. Görüntüleri yakalayıp her kareyi eksiksiz biçimde veya sıkıştırılmış video akışı olarak göndererek video akışı da sağlayabilir.

## Aktüatörler nedir?

Aktüatörler sensörlerin tersidir; IoT cihazınızdan gelen elektrik sinyalini ışık veya ses yayma ya da motoru hareket ettirme gibi fiziksel dünyayla bir etkileşime dönüştürürler.

Yaygın aktüatörlerden bazıları şunlardır:

* LED - Açıldığında ışık yayar
* Hoparlör - Kendisine gönderilen sinyale göre ses üretir; basit bir sesli uyarı aygıtından müzik çalabilen bir hoparlöre kadar farklı türleri vardır
* Adım motoru - Bir sinyali, örneğin bir kadranı 90° döndürmek gibi, belirli miktarda dönmeye dönüştürür
* Röle - Elektrik sinyaliyle açılıp kapatılabilen anahtarlardır. IoT cihazından gelen düşük gerilimin daha yüksek gerilimleri açmasını sağlarlar.
* Ekranlar - Daha karmaşık aktüatörlerdir ve bilgileri çok bölümlü bir ekranda gösterirler. Basit LED ekranlardan yüksek çözünürlüklü video monitörlerine kadar farklı türleri vardır.

✅ Biraz araştırma yapın. Telefonunuzda hangi aktüatörler var?

## Aktüatör kullanma

Sensörün kontrol ettiği bir aktüatörü IoT cihazınıza ekleyip bir IoT gece lambası oluşturmak için aşağıdaki ilgili kılavuzu izleyin. Işık sensöründen ışık düzeylerini alacak ve algılanan ışık düzeyi çok düşük olduğunda ışık yayması için LED biçiminde bir aktüatör kullanacaksınız.

![Işık düzeylerinin okunduğunu ve kontrol edildiğini, ardından LED'in çalıştırıldığını gösteren ödev akış şeması](../../../../../translated_images/tr/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-actuator.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-actuator.md)

## Aktüatör türleri

Sensörler gibi aktüatörler de analog veya dijitaldir.

### Analog aktüatörler

Analog aktüatörler analog bir sinyali alıp bir tür etkileşime dönüştürür; etkileşim, uygulanan gerilime göre değişir.

Buna örnek olarak evinizde bulunabilecek, parlaklığı ayarlanabilen bir ışık verilebilir. Işığa uygulanan gerilim miktarı, ne kadar parlak olacağını belirler.

![Düşük gerilimde kısılmış ve daha yüksek gerilimde daha parlak yanan bir ışık](../../../../../translated_images/tr/dimmable-light.9ceffeb195dec1a8.webp)

Sensörlerde olduğu gibi, gerçek IoT cihazı analog değil dijital sinyallerle çalışır. Bu, analog sinyal göndermek için IoT cihazının bir dijital-analog dönüştürücüye ihtiyaç duyduğu anlamına gelir (DAC), bu dönüştürücü doğrudan IoT cihazında ya da bir bağlantı kartında bulunabilir. Bu, IoT cihazındaki 0'ları ve 1'leri aktüatörün kullanabileceği analog bir gerilime dönüştürür.

✅ IoT cihazı, aktüatörün kaldırabileceğinden daha yüksek bir gerilim gönderirse ne olacağını düşünüyorsunuz?
⛔️ Bunu denemeyin.

#### Darbe Genişlik Modülasyonu

IoT cihazından gelen dijital sinyalleri analog sinyale dönüştürmek için bir başka seçenek de darbe genişlik modülasyonudur. Bu yöntemde, analog sinyalmiş gibi davranan çok sayıda kısa dijital darbe gönderilir.

Örneğin, bir motorun hızını kontrol etmek için PWM kullanabilirsiniz.

5V'luk bir güç kaynağıyla bir motoru kontrol ettiğinizi düşünün. Motorunuza kısa bir darbe göndererek gerilimi yükseğe (5V) saniyenin iki yüzde biri boyunca (0.02s)ayarlarsınız. Bu süre içinde motorunuz bir turun onda biri kadar, yani 36° dönebilir. Ardından sinyal saniyenin iki yüzde biri boyunca duraklar (0.02s), düşük sinyal gönderilir (0V). Açık kalma ve ardından kapanma döngülerinin her biri 0.04s sürer. Döngü daha sonra tekrarlanır.

![Dakikada 150 devir hızla dönen bir motorda darbe genişlik modülasyonu](../../../../../translated_images/tr/pwm-motor-150rpm.83347ac04ca38482.webp)

Bu, bir saniyede motoru döndüren 0.02s uzunluğunda 25 adet 5V darbe gönderdiğiniz anlamına gelir; her darbenin ardından motoru döndürmeyen 0V'luk 0.02s'lik bir duraklama gelir. Her darbe motoru bir turun onda biri kadar döndürür; yani motor saniyede 2.5 tur tamamlar. Motoru saniyede 2.5 tur, yani dakikada 150 [devir](https://wikipedia.org/wiki/Revolutions_per_minute) (dönme hızının standart olmayan bir ölçü birimi).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Bir PWM sinyali zamanın yarısında açık, yarısında kapalı olduğunda buna [%50 görev döngüsü](https://wikipedia.org/wiki/Duty_cycle)denir. Görev döngüleri, sinyalin açık kaldığı sürenin kapalı kaldığı süreye göre yüzdesi olarak ölçülür.

![Dakikada 75 devir hızla dönen bir motorda darbe genişlik modülasyonu](../../../../../translated_images/tr/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Darbelerin uzunluğunu değiştirerek motor hızını değiştirebilirsiniz. Örneğin, aynı motorla 0.04s'lik döngü süresini koruyup açık darbe süresini 0.01s'ye indirebilir, kapalı darbe süresini de 0.03s'ye çıkarabilirsiniz. Saniyedeki darbe sayısı yine aynı olur (25), ancak her açık darbe yarı uzunluğundadır. Yarısı uzunluğundaki bir darbe motoru turun yalnızca yirmide biri kadar döndürür ve saniyede 25 darbeyle motor saniyede 1.25 tur, yani 75rpm hızla döner. Dijital sinyalin darbe hızını değiştirerek analog bir motorun hızını yarıya indirmiş olursunuz.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Özellikle düşük hızlarda motorun dönüşünü nasıl düzgün tutarsınız? Uzun duraklamalarla az sayıda uzun darbe mi, yoksa çok kısa duraklamalarla çok sayıda kısa darbe mi kullanırdınız?

> 💁 Bazı sensörler de analog sinyalleri dijital sinyallere dönüştürmek için PWM kullanır.

> 🎓 Darbe genişlik modülasyonu hakkında daha fazla bilgiyi [Wikipedia'daki darbe genişlik modülasyonu sayfasında](https://wikipedia.org/wiki/Pulse-width_modulation).

### Dijital aktüatörler

Dijital sensörler gibi dijital aktüatörlerin de ya yüksek veya düşük gerilimle kontrol edilen iki durumu vardır ya da içlerinde bir DAC bulunur; böylece dijital bir sinyali analoga dönüştürebilirler.

Basit bir dijital aktüatör LED'dir. Bir cihaz 1 değerinde dijital sinyal gönderdiğinde, LED'i yakan yüksek bir gerilim gönderilir. 0 değerinde dijital sinyal gönderildiğinde gerilim 0V'a düşer ve LED söner.

![LED 0 voltta kapalı, 5V'ta açıktır](../../../../../translated_images/tr/led.ec6d94f66676a174.webp)

✅ Aklınıza başka hangi basit, iki durumlu aktüatörler geliyor? Örneğin, bir kapının sürgüsünü kilitleme/ve kilidini açma gibi işlemleri gerçekleştirmek için etkinleştirilebilen bir elektromıknatıs olan solenoid.

Ekranlar gibi daha gelişmiş dijital aktüatörlere, dijital verilerin belirli biçimlerde gönderilmesi gerekir. Bunları kontrol etmek için doğru verileri göndermeyi kolaylaştıran kütüphanelerle birlikte gelirler.

---

## 🚀 Meydan okuma

Son iki dersteki meydan okuma, evinizde, okulunuzda veya iş yerinizde bulunan olabildiğince çok IoT cihazını listelemek ve bunların mikrodenetleyiciler, tek kartlı bilgisayarlar ya da ikisinin birleşimi üzerine kurulup kurulmadığına karar vermekti.

Listelediğiniz her cihaz hangi sensörlere ve aktüatörlere bağlı? Bu cihazlara bağlı her sensörün ve aktüatörün amacı nedir?

## Ders sonrası testi

[Ders sonrası testi](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Gözden geçirme ve bireysel çalışma

* Elektrik ve devreler hakkında [ThingLearn'de](http://thinglearn.jenlooper.com/curriculum/).
* Farklı sıcaklık sensörü türleri hakkında [Seeed Studios Sıcaklık Sensörleri kılavuzunda](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* LED'ler hakkında [Wikipedia LED sayfasında](https://wikipedia.org/wiki/Light-emitting_diode)

## Ödev

[Sensörler ve aktüatörler hakkında araştırma yapın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Otomatik bitki sulama

![Bu dersin çizimli bir özeti](../../../../../translated_images/tr/lesson-7.30b5f577d3cb8e03.webp)

> Çizimli not: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu ders, [Yeni Başlayanlar için IoT Proje 2 - Dijital Tarım serisinin](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) bir parçası olarak [Microsoft Reactor tarafından işlendi](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![IoT destekli otomatik bitki sulama](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Giriş

Önceki derste toprak nemini izlemeyi öğrendiniz. Bu derste, toprak nemine tepki veren otomatik bir sulama sisteminin temel bileşenlerini oluşturmayı öğreneceksiniz. Ayrıca zamanlamayı da öğreneceksiniz: sensörlerin değişikliklere tepki vermesi ve aktüatörlerin sensörler tarafından ölçülen özellikleri değiştirmesi zaman alabilir.

Bu derste şunları ele alacağız:

* [Düşük güçlü bir IoT cihazından yüksek güçlü cihazları kontrol etme](#control-high-power-devices-from-a-low-power-iot-device)
* [Bir röleyi kontrol etme](#control-a-relay)
* [Bitkinizi MQTT üzerinden kontrol etme](#control-a-relay)
* [Sensör ve aktüatör zamanlaması](#sensor-and-actuator-timing)
* [Bitki kontrol sunucunuza zamanlama ekleme](#add-timing-to-your-plant-control-server)

## Düşük güçlü bir IoT cihazından yüksek güçlü cihazları kontrol etme

IoT cihazları düşük voltaj kullanır. Bu, sensörler ve LED'ler gibi düşük güçlü aktüatörler için yeterli olsa da sulamada kullanılan su pompası gibi daha büyük donanımları kontrol etmek için çok düşüktür. Ev bitkileri için kullanabileceğiniz küçük pompalar bile bir IoT geliştirme kiti için fazla akım çeker ve kartı yakar.

> 🎓 Amper (A)cinsinden ölçülen akım, bir devreden geçen elektrik miktarıdır. Voltaj itme kuvvetini sağlarken akım, itilen miktarı belirtir. Akım hakkında daha fazla bilgiyi şu sayfada okuyabilirsiniz: [Wikipedia'daki elektrik akımı sayfası](https://wikipedia.org/wiki/Electric_current).

Bunun çözümü, harici bir güç kaynağına bağlı bir pompa kullanmak ve bir ışığı açmaya benzer şekilde pompayı açmak için bir aktüatörden yararlanmaktır. Parmağınızın bir anahtarı çevirmesi çok az miktarda güç (vücudunuzdaki enerji biçiminde) gerektirir ve bu, ışığı 110v/240v gerilimde çalışan şebeke elektriğine bağlar.

![Bir ışık anahtarı lambaya giden elektriği açar](../../../../../translated_images/tr/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Şebeke elektriği](https://wikipedia.org/wiki/Mains_electricity) dünyanın birçok yerinde ulusal altyapı aracılığıyla evlere ve işletmelere sağlanan elektriği ifade eder.

✅ IoT cihazları genellikle 1 amperden (1A) düşük akımla 3.3V veya 5V sağlayabilir. Bunu, çoğunlukla 230V olan şebeke elektriğiyle karşılaştırın (Kuzey Amerika'da 120V ve Japonya'da 100V): şebeke elektriği 30A çeken cihazlara güç sağlayabilir.

Mevcut anahtarlara takılabilen ve onları açan bir parmağı taklit eden mekanik cihazlar da dahil olmak üzere bunu yapabilen çeşitli aktüatörler vardır. En yaygın olanı röledir.

### Röleler

Röle, elektrik sinyalini bir anahtarı açan mekanik harekete dönüştüren elektromekanik bir anahtardır. Bir rölenin merkezinde elektromıknatıs bulunur.

> 🎓 [Elektromıknatıslar](https://wikipedia.org/wiki/Electromagnet) bir tel bobinden elektrik geçirilerek oluşturulan mıknatıslardır. Elektrik açıldığında bobin mıknatıslanır. Elektrik kapatıldığında bobin mıknatıslığını kaybeder.

![Elektromıknatıs açıkken bir manyetik alan oluşturarak çıkış devresinin anahtarını açar](../../../../../translated_images/tr/relay-on.4db16a0fd6b66926.webp)

Bir rölede kontrol devresi elektromıknatısa güç sağlar. Elektromıknatıs açıkken bir kolu çeker; bu kol bir anahtarı hareket ettirerek bir çift kontağı kapatır ve çıkış devresini tamamlar.

![Elektromıknatıs kapalıyken manyetik alan oluşturmaz ve çıkış devresinin anahtarını kapatır](../../../../../translated_images/tr/relay-off.c34a178a2960fecd.webp)

Kontrol devresi kapalıyken elektromıknatıs kapanır, kolu serbest bırakır ve kontakları açarak çıkış devresini kapatır. Röleler dijital aktüatörlerdir: röleye gönderilen yüksek sinyal röleyi açar, düşük sinyal ise kapatır.

Çıkış devresi, sulama sistemi gibi ek donanımlara güç sağlamak için kullanılabilir. IoT cihazı röleyi açarak sulama sistemine güç sağlayan çıkış devresini tamamlayabilir ve bitkiler sulanır. Ardından IoT cihazı röleyi kapatarak sulama sisteminin gücünü kesebilir ve suyu kapatabilir.

![Bir rölenin açılarak bitkiye su gönderen bir pompayı çalıştırması](../../../../../images/strawberry-pump.gif)

Yukarıdaki videoda bir röle açılıyor. Rölenin üzerindeki bir LED, rölenin açık olduğunu göstermek için yanıyor (bazı röle kartlarında rölenin açık veya kapalı olduğunu gösteren LED'ler bulunur)ve pompaya güç gönderilerek pompa çalıştırılıyor ve bir bitkiye su pompalanıyor.

> 💁 Röleler, tek bir çıkış devresini açıp kapatmak yerine iki çıkış devresi arasında geçiş yapmak için de kullanılabilir. Kol hareket ettikçe anahtarı bir çıkış devresini tamamlayacak konumdan farklı bir çıkış devresini tamamlayacak konuma taşır; bu devreler genellikle ortak bir güç veya toprak bağlantısını paylaşır.

✅ Biraz araştırma yapın: Kontrol devresine güç verildiğinde rölenin açılıp açılmaması veya birden fazla çıkış devresi bulunması gibi farklılıklara sahip çeşitli röle türleri vardır. Bu farklı türleri araştırın.

Kol hareket ettiğinde elektromıknatısla temas ederken çıkardığı belirgin tıklama sesini genellikle duyabilirsiniz.

> 💁 Bir röle, bağlantı kurulduğunda rölenin gücü kesilecek şekilde bağlanabilir. Bu durumda röle kapanır, ardından röleye tekrar güç gönderilir ve röle yeniden açılır; bu döngü böyle devam eder. Bu, rölenin inanılmaz hızlı tıklayarak bir vızıltı çıkarmasına neden olur. Elektrikli kapı zillerinde kullanılan ilk zillerden bazıları bu şekilde çalışıyordu.

### Röle gücü

Elektromıknatısın etkinleşip kolu çekmesi için fazla güce ihtiyacı yoktur; bir IoT geliştirme kitinin 3.3V veya 5V çıkışıyla kontrol edilebilir. Çıkış devresi ise röleye bağlı olarak şebeke voltajı ve hatta endüstriyel kullanım için daha yüksek güç seviyeleri de dahil olmak üzere çok daha fazla güç taşıyabilir. Böylece bir IoT geliştirme kiti, tek bir bitkiye yönelik küçük bir pompadan büyük bir ticari çiftliğin tamamına yönelik devasa bir endüstriyel sisteme kadar çeşitli sulama sistemlerini kontrol edebilir.

![Kontrol devresi, çıkış devresi ve rölesi etiketlenmiş bir Grove rölesi](../../../../../translated_images/tr/grove-relay-labelled.293e068f5c3c2a19.webp)

Yukarıdaki görselde bir Grove rölesi gösterilmektedir. Kontrol devresi bir IoT cihazına bağlanır ve 3.3V veya 5V kullanarak röleyi açar veya kapatır. Çıkış devresinin iki terminali vardır; bunlardan biri güç, diğeri toprak için kullanılabilir. Çıkış devresi 10A'de 250V'a kadar dayanabilir; bu, şebeke elektriğiyle çalışan birçok cihaz için yeterlidir. Daha yüksek güç seviyelerine dayanabilen röleler de bulabilirsiniz.

![Bir röle üzerinden bağlanmış pompa](../../../../../translated_images/tr/pump-wired-to-relay.66c5cfc0d8918990.webp)

Yukarıdaki görselde bir pompaya röle üzerinden güç sağlanıyor. Kırmızı bir kablo, USB güç kaynağının +5V terminalini rölenin çıkış devresinin bir terminaline, başka bir kırmızı kablo ise çıkış devresinin diğer terminalini pompaya bağlıyor. Siyah bir kablo da pompayı USB güç kaynağındaki toprağa bağlıyor. Röle açıldığında devreyi tamamlıyor ve pompaya 5V göndererek pompayı çalıştırıyor.

## Bir röleyi kontrol etme

Bir röleyi IoT geliştirme kitinizden kontrol edebilirsiniz.

### Görev - bir röleyi kontrol edin

IoT cihazınızı kullanarak bir röleyi kontrol etmek için ilgili kılavuzu takip edin:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-relay.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-relay.md)

## Bitkinizi MQTT üzerinden kontrol etme

Şimdiye kadar röleniz, tek bir toprak nemi ölçümüne göre doğrudan IoT cihazı tarafından kontrol ediliyordu. Ticari bir sulama sisteminde kontrol mantığı merkezileştirilir; böylece birden fazla sensörden alınan verilerle sulama kararları verilebilir ve tüm yapılandırma tek bir yerden değiştirilebilir. Bunu simüle etmek için röleyi MQTT üzerinden kontrol edebilirsiniz.

### Görev - röleyi MQTT üzerinden kontrol edin

1. İlgili MQTT kitaplıklarını/pip paketlerini ve kodu `soil-moisture-sensor` projenize MQTT'ye bağlanmak için ekleyin. İstemci kimliğini `soilmoisturesensor_client` olarak, önüne kendi kimliğinizi ekleyerek adlandırın.

    > ⚠️ Gerekirse şu kaynağa başvurabilirsiniz: [proje 1, ders 4'teki MQTT'ye bağlanma talimatları](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Toprak nemi ayarlarını içeren telemetriyi göndermek için ilgili cihaz kodunu ekleyin. Telemetri mesajındaki özelliği şöyle adlandırın: `soil_moisture`.

    > ⚠️ Gerekirse şu kaynağa başvurabilirsiniz: [proje 1, ders 4'teki MQTT'ye telemetri gönderme talimatları](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Telemetriye abone olmak ve röleyi kontrol etmek için bir komut göndermek üzere şu adlı klasörde yerel sunucu kodu oluşturun: `soil-moisture-sensor-server`. Komut mesajındaki özelliği şöyle adlandırın: `relay_on`; istemci kimliğini ise şu şekilde ayarlayın: `soilmoisturesensor_server` ve önüne kendi kimliğinizi ekleyin. Bu dersin ilerleyen bölümlerinde koda eklemeler yapacağınız için proje 1, ders 4'te yazdığınız sunucu koduyla aynı yapıyı koruyun.

    > ⚠️ Gerekirse şu kaynaklara başvurabilirsiniz: [MQTT'ye telemetri gönderme talimatları](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) ve [MQTT üzerinden komut gönderme talimatları](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) proje 1, ders 4'te yer almaktadır.

1. Mesajdaki şu özelliği kullanarak alınan komutlarla röleyi kontrol etmek için ilgili cihaz kodunu ekleyin: `relay_on` . Şu özellik için true gönderin: `relay_on` şu değer `soil_moisture` 450'den büyükse; aksi takdirde, daha önce IoT cihazı için eklediğiniz mantıkta olduğu gibi false gönderin.

    > ⚠️ Gerekirse şu kaynağa başvurabilirsiniz: [proje 1, ders 4'teki MQTT'den gelen komutlara yanıt verme talimatları](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) klasörü.

Kodun cihazınızda ve yerel sunucunuzda çalıştığından emin olun ve sanal sensörün gönderdiği değerleri değiştirerek veya su ekleyip sensörü topraktan çıkararak toprağın nem seviyesini değiştirin ve sistemi test edin.

## Sensör ve aktüatör zamanlaması

Üçüncü derste, ışık sensörü düşük ışık seviyesi algılar algılamaz yanan bir LED'den oluşan bir gece lambası yaptınız. Işık sensörü ışık seviyesindeki değişikliği anında algıladı ve cihaz, yalnızca şu işlevdeki gecikme süresiyle sınırlı olarak hızlıca yanıt verebildi: `loop` işlevi veya `while True:` döngüsü. Bir IoT geliştiricisi olarak her zaman bu kadar hızlı bir geri bildirim döngüsüne güvenemezsiniz.

### Toprak nemi için zamanlama

Önceki toprak nemi dersini fiziksel bir sensör kullanarak yaptıysanız bitkinizi suladıktan sonra toprak nemi ölçümünün düşmesinin birkaç saniye sürdüğünü fark etmişsinizdir. Bunun nedeni sensörün yavaş olması değil, suyun toprağa işlemesinin zaman almasıdır.

> 💁 Sensöre çok yakın bir yeri suladıysanız ölçümün hızla düşüp sonra tekrar yükseldiğini görmüş olabilirsiniz. Bunun nedeni, sensörün yakınındaki suyun toprağın geri kalanına yayılarak sensörün bulunduğu yerdeki toprak nemini azaltmasıdır.

![658 olan bir toprak nemi ölçümü sulama sırasında değişmez; ancak sulamadan sonra su toprağa işlediğinde 320'ye düşer](../../../../../translated_images/tr/soil-moisture-travel.a0e31af222cf1438.webp)

Yukarıdaki diyagramda toprak nemi ölçümü 658'i gösteriyor. Bitki sulanıyor ancak su henüz sensöre ulaşmadığından bu ölçüm hemen değişmiyor. Sulama, su sensöre ulaşmadan ve değer yeni nem seviyesini yansıtacak şekilde düşmeden önce bile tamamlanabilir.

Toprak nemi seviyelerine göre bir röle aracılığıyla sulama sistemini kontrol eden bir kod yazıyor olsaydınız bu gecikmeyi hesaba katmanız ve IoT cihazınıza daha akıllı bir zamanlama eklemeniz gerekirdi.

✅ Bunu nasıl yapabileceğinizi düşünmek için biraz zaman ayırın.

### Sensör ve aktüatör zamanlamasını kontrol etme

Bir çiftlik için sulama sistemi kurmakla görevlendirildiğinizi hayal edin. Toprak türüne göre, yetiştirilen bitkiler için ideal toprak nemi seviyesinin 400-450 arasında bir analog voltaj ölçümüne karşılık geldiği belirlenmiştir.

Cihazı gece lambasıyla aynı şekilde programlayabilirsiniz: sensör 450'nin üzerinde bir değer okuduğu sürece pompayı çalıştırmak için röleyi açın. Sorun, suyun pompadan çıkıp topraktan geçerek sensöre ulaşmasının zaman almasıdır. Sensör 450 seviyesini algıladığında suyu durduracaktır, ancak pompalanan su toprağa işlemeye devam ettikçe su seviyesi düşmeye devam edecektir. Sonuçta su israfı ve köklerin zarar görme riski ortaya çıkar.

✅ Unutmayın: Çok fazla su, bitkiler için çok az su kadar zararlı olabilir ve değerli bir kaynağın israfına yol açar.

Daha iyi çözüm, aktüatörün devreye girmesiyle sensörün okuduğu özelliğin değişmesi arasında bir gecikme olduğunu anlamaktır. Bu, sensörün değeri yeniden ölçmeden önce bir süre beklemesi gerektiği gibi, bir sonraki sensör ölçümü yapılmadan önce aktüatörün de bir süre kapalı kalması gerektiği anlamına gelir.

Röle her seferinde ne kadar süre açık kalmalı? Tedbirli davranıp röleyi kısa süreliğine açmak, suyun toprağa sızmasını beklemek ve ardından nem seviyelerini yeniden kontrol etmek daha iyidir. Sonuçta, daha fazla su eklemek için röleyi her zaman yeniden açabilirsiniz; ancak topraktaki suyu geri alamazsınız.

> 💁 Bu tür zamanlama denetimi, geliştirdiğiniz IoT cihazına, ölçtüğünüz özelliğe ve kullandığınız sensörlere ve aktüatörlere özgüdür.

![Bir pompa aracılığıyla suya bağlı çilek bitkisi; pompa bir röleye bağlı. Hem röle hem de bitkinin içindeki toprak nemi sensörü Raspberry Pi'ye bağlı](../../../../../translated_images/tr/strawberry-with-pump.b410fc72ac6aabad.webp)

Örneğin, toprak nemi sensörü ve röleyle kontrol edilen bir pompa kullandığım bir çilek bitkim var. Su eklediğimde toprak nemi ölçümünün dengelenmesinin yaklaşık 20 saniye sürdüğünü gözlemledim. Bu, nem seviyelerini kontrol etmeden önce röleyi kapatıp 20 saniye beklemem gerektiği anlamına geliyor. Fazla su yerine az su olmasını tercih ederim; pompayı her zaman yeniden çalıştırabilirim ama bitkiden suyu geri alamam.

![1. adım: Ölçüm yap. 2. adım: Su ekle. 3. adım: Suyun toprağa sızmasını bekle. 4. adım: Yeniden ölçüm yap](../../../../../translated_images/tr/soil-moisture-delay.865f3fae206db01d.webp)

Bu, en iyi sürecin aşağı yukarı şöyle bir sulama döngüsü olacağı anlamına gelir:

* Pompayı 5 saniyeliğine açın
* 20 saniye bekleyin
* Toprak nemini kontrol edin
* Seviye hâlâ ihtiyacım olandan yüksekse yukarıdaki adımları tekrarlayın

Özellikle nem seviyeleri gereken düzeyin yalnızca biraz üzerindeyse, 5 saniye pompa için fazla uzun olabilir. Kullanılacak zamanlamayı belirlemenin en iyi yolu denemek, ardından sensör verilerini elde ettikçe sabit bir geri bildirim döngüsüyle ayarlama yapmaktır. Bu, sabit 5 saniye yerine, toprak nemi gereken düzeyin her 100 birim üzerine çıktığında pompayı 1 saniyeliğine çalıştırmak gibi daha ayrıntılı bir zamanlamaya da yol açabilir.

✅ Biraz araştırma yapın: Başka zamanlama konuları var mı? Toprak nemi çok düşük olduğunda bitki herhangi bir zamanda sulanabilir mi, yoksa bitkileri sulamak için uygun ve uygun olmayan belirli günün saatleri var mı?

> 💁 Dış mekânda yetiştiricilik için otomatik sulama sistemlerini kontrol ederken hava tahminleri de dikkate alınabilir. Yağmur bekleniyorsa sulama, yağmur bitene kadar ertelenebilir. O sırada toprak yeterince nemli olabilir ve sulamaya gerek kalmayabilir; böylece yağmurdan hemen önce sulama yapıp suyu boşa harcamaktan çok daha verimli olur.

## Bitki kontrol sunucunuza zamanlama ekleyin

Sulama döngüsünün zamanlamasını kontrol etmek ve toprak nemi seviyelerinin değişmesini beklemek için sunucu kodu değiştirilebilir. Röle zamanlamasını kontrol eden sunucu mantığı şöyledir:

1. Telemetri mesajı alındı
1. Toprak nemi seviyesini kontrol et
1. Uygunsa hiçbir şey yapma. Ölçüm çok yüksekse (yani toprak nemi çok düşükse) şunları yap:
    1. Röleyi açmak için bir komut gönder
    1. 5 saniye bekle
    1. Röleyi kapatmak için bir komut gönder
    1. Toprak nemi seviyelerinin dengelenmesi için 20 saniye bekle

Telemetri mesajının alınmasından toprak nemi seviyelerini yeniden işlemeye hazır olmaya kadar geçen sulama döngüsü yaklaşık 25 saniye sürer. Toprak nemi seviyelerini her 10 saniyede bir gönderiyoruz; dolayısıyla sunucu toprak nemi seviyelerinin dengelenmesini beklerken bir mesaj alınabiliyor ve bu da başka bir sulama döngüsünü başlatabiliyor.

Bunu aşmak için iki seçeneğiniz var:

* IoT cihazı kodunu, telemetriyi yalnızca dakikada bir gönderecek şekilde değiştirin; böylece sonraki mesaj gönderilmeden önce sulama döngüsü tamamlanır
* Sulama döngüsü sırasında telemetri aboneliğinden çıkın

İlk seçenek büyük çiftlikler için her zaman iyi bir çözüm değildir. Örneğin çiftçi, daha hedefli sulamaya yön vermek amacıyla çiftliğin farklı alanlarındaki su akışını anlamak için sulama sırasında toprak nemi seviyelerini daha sonra analiz etmek üzere kaydetmek isteyebilir. İkinci seçenek daha iyidir: Kod, kullanamadığı telemetriyi yok sayar; ancak telemetri, ona abone olabilecek diğer hizmetler için hâlâ kullanılabilir durumdadır.

> 💁 IoT verileri yalnızca tek bir cihazdan tek bir hizmete gönderilmez; bunun yerine birçok cihaz bir aracıya veri gönderebilir ve birçok hizmet aracının verilerini dinleyebilir. Örneğin bir hizmet, toprak nemi verilerini dinleyip daha sonra analiz etmek üzere bir veritabanında saklayabilir. Başka bir hizmet de sulama sistemini kontrol etmek için aynı telemetriyi dinleyebilir.

### Görev - bitki kontrol sunucunuza zamanlama ekleyin

Sunucu kodunuzu, röleyi 5 saniye çalıştırıp ardından 20 saniye bekleyecek şekilde güncelleyin.

1. Şunu açın: `soil-moisture-sensor-server` VS Code'da henüz açık değilse klasörünü açın. Sanal ortamın etkin olduğundan emin olun.

1. Şunu açın: `app.py` dosyasını

1. Aşağıdaki kodu `app.py` dosyasına, mevcut içe aktarma ifadelerinin altına ekleyin:

    ```python
    import threading
    ```

    Bu ifade, `threading` Python kitaplıklarından içe aktarır; threading beklerken Python'ın başka kodları yürütmesini sağlar.

1. Sunucu kodunun aldığı telemetri mesajlarını işleyen `handle_telemetry` işlevinden önce aşağıdaki kodu ekleyin:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Bu, rölenin ne kadar süre çalıştırılacağını tanımlar (`water_time`); ayrıca sonrasında toprak nemini kontrol etmek için ne kadar bekleneceğini de tanımlar (`wait_time`).

1. Bu kodun altına aşağıdakini ekleyin:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Bu kod, adı `send_relay_command` olan ve röleyi kontrol etmek için MQTT üzerinden bir komut gönderen bir işlev tanımlar. Telemetri bir sözlük olarak oluşturulur ve ardından JSON dizgesine dönüştürülür. Şuraya aktarılan değer `state` rölenin açık mı kapalı mı olması gerektiğini belirler.

1. işlevinden sonra aşağıdaki kodu ekleyin: `send_relay_code` işlevinden sonra aşağıdaki kodu ekleyin:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Bu kod, gereken zamanlamaya göre röleyi kontrol eden bir işlev tanımlar. Önce telemetri aboneliğinden çıkar; böylece sulama devam ederken toprak nemi mesajları işlenmez. Ardından röleyi açmak için bir komut gönderir. Sonra `water_time` saniye bekleyip röleyi kapatmak için bir komut gönderir. Son olarak toprak nemi seviyelerinin dengelenmesi için `wait_time` saniye bekler. Ardından telemetriye yeniden abone olur.

1. işlevini aşağıdakiyle değiştirin: `handle_telemetry` işlevini aşağıdakiyle değiştirin:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Bu kod toprak nemi seviyesini kontrol eder. Değer 450'den büyükse toprağın sulanması gerekir; bu nedenle `control_relay` işlevini çağırır. Bu işlev arka planda, ayrı bir iş parçacığında çalıştırılır.

1. IoT cihazınızın çalıştığından emin olun, ardından bu kodu çalıştırın. Toprak nemi seviyelerini değiştirip röleye ne olduğunu gözlemleyin: röle 5 saniye açılmalı, ardından en az 20 saniye kapalı kalmalı ve yalnızca toprak nemi seviyeleri yetersiz olduğunda yeniden açılmalıdır.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Bunu benzetilmiş bir sulama sisteminde test etmenin iyi bir yolu kuru toprak kullanıp röle açıkken elle su dökmek ve röle kapandığında su dökmeyi bırakmaktır.

> 💁 Bu kodu [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) klasöründe bulabilirsiniz.

> 💁 Gerçek bir sulama sistemi kurmak için pompa kullanmak isterseniz, [6V su pompasını](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) bir [USB terminalli güç kaynağıyla](https://www.adafruit.com/product/3628)kullanabilirsiniz. Pompadan gelen veya pompaya giden gücün röle üzerinden bağlandığından emin olun.

---

## 🚀 Meydan okuma

Aktüatörün etkilerinin sensöre ulaşmasının zaman aldığı benzer bir soruna sahip başka IoT veya elektrikli cihazlar düşünebiliyor musunuz? Muhtemelen evinizde ya da okulunuzda birkaç tane vardır.

* Bu cihazlar hangi özellikleri ölçüyor?
* Bir aktüatör kullanıldıktan sonra özelliğin değişmesi ne kadar sürüyor?
* Özelliğin gereken değeri aşacak şekilde değişmesi sorun olur mu?
* Gerekirse gereken değere nasıl geri getirilebilir?

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Gözden geçirme ve bireysel çalışma

* Telefon santrallerindeki tarihsel kullanımları da dâhil olmak üzere röleler hakkında daha fazla bilgi için [Wikipedia'daki röle sayfasını](https://wikipedia.org/wiki/Relay).

## Ödev

[Daha verimli bir sulama döngüsü oluşturun](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Cihazınızı internete bağlayın

![Bu dersin çizimli özeti](../../../../../translated_images/tr/lesson-4.7344e074ea68fa54.webp)

> Çizimli notun sahibi: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürüm için görsele tıklayın.

Bu ders, [Hello IoT serisinin](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) bir parçası olarak [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)tarafından verildi. Ders, bir saatlik ders ve konuların daha derinlemesine ele alındığı ve soruların yanıtlandığı bir saatlik soru-cevap oturumu olmak üzere iki video halinde sunuldu.

[![Ders 4: Cihazınızı internete bağlayın](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Ders 4: Cihazınızı internete bağlayın - Soru-cevap oturumu](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Videoları izlemek için yukarıdaki görsellere tıklayın

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Giriş

IoT'deki **I** harfi **Internet** anlamına gelir. Bu, cihaza bağlı sensörlerden ölçüm toplamaktan eyleyicileri kontrol etmek için mesaj göndermeye kadar IoT cihazlarının birçok özelliğini mümkün kılan bulut bağlantısı ve hizmetlerini ifade eder. IoT cihazları genellikle standart bir iletişim protokolü kullanarak tek bir bulut IoT hizmetine bağlanır. Bu hizmet de verileriniz hakkında akıllı kararlar veren yapay zekâ hizmetlerinden kontrol veya raporlama için kullanılan web uygulamalarına kadar IoT uygulamanızın geri kalanına bağlanır.

> 🎓 Sensörlerden toplanıp buluta gönderilen verilere telemetri denir.

IoT cihazları buluttan mesaj alabilir. Bu mesajlar genellikle cihazın kendi içinde (yeniden başlatma veya ürün yazılımını güncelleme gibi)ya da bir eyleyici kullanarak (ışık açma gibi).

Bu derste IoT cihazlarının buluta bağlanmak için kullanabileceği bazı iletişim protokolleri ve gönderip alabilecekleri veri türleri tanıtılmaktadır. Gece lambanıza internet üzerinden kontrol özelliği ekleyip LED kontrol mantığını yerel olarak çalışan 'sunucu' koduna taşıyarak her ikisini de uygulamalı olarak öğreneceksiniz.

Bu derste şunları ele alacağız:

* [İletişim protokolleri](#communication-protocols)
* [Mesaj Kuyruklama Telemetri Taşıma (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Komutlar](#commands)

## İletişim protokolleri

IoT cihazlarının internetle iletişim kurmak için kullandığı birçok yaygın iletişim protokolü vardır. En yaygın olanları yayımla/abone ol mesajlaşma modeline dayanır ve bir tür aracı kullanır. IoT cihazları aracıya bağlanır, telemetri yayımlar ve komutlara abone olur. Bulut hizmetleri de aracıya bağlanır, tüm telemetri mesajlarına abone olur ve belirli cihazlara veya cihaz gruplarına komutlar yayımlar.

![IoT cihazları bir aracıya bağlanır, telemetri yayımlar ve komutlara abone olur. Bulut hizmetleri aracıya bağlanır, tüm telemetriye abone olur ve belirli cihazlara komutlar gönderir.](../../../../../translated_images/tr/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT, IoT cihazları için en yaygın iletişim protokolüdür ve bu derste ele alınmaktadır. Diğer protokoller arasında AMQP ve HTTP/HTTPS bulunur.

## Mesaj Kuyruklama Telemetri Taşıma (MQTT)

[MQTT](http://mqtt.org) cihazlar arasında mesaj gönderebilen, hafif ve açık standartlı bir mesajlaşma protokolüdür. 1999 yılında petrol boru hatlarını izlemek için tasarlanmış ve 15 yıl sonra IBM tarafından açık standart olarak kullanıma sunulmuştur.

MQTT'de tek bir aracı ve birden fazla istemci bulunur. Tüm istemciler aracıya bağlanır ve aracı, mesajları ilgili istemcilere yönlendirir. Mesajlar doğrudan tek bir istemciye gönderilmek yerine adlandırılmış konular kullanılarak yönlendirilir. Bir istemci bir konuya yayın yapabilir ve o konuya abone olan tüm istemciler mesajı alır.

![Şu konuda telemetri yayımlayan IoT cihazı: /telemetri ve bu konuya abone olan bulut hizmeti](../../../../../translated_images/tr/mqtt.cbf7f21d9adc3e17.webp)

✅ Biraz araştırma yapın. Çok sayıda IoT cihazınız varsa MQTT aracınızın tüm mesajları işleyebilmesini nasıl sağlayabilirsiniz?

### IoT cihazınızı MQTT'ye bağlayın

Gece lambanıza internet üzerinden kontrol özelliği eklemenin ilk adımı, onu bir MQTT aracısına bağlamaktır.

#### Görev

Cihazınızı bir MQTT aracısına bağlayın.

Dersin bu bölümünde, uzaktan kontrol edilebilmesi için IoT gece lambanızı internete bağlayacaksınız. Dersin ilerleyen bölümlerinde IoT cihazınız, ışık seviyesini içeren bir telemetri mesajını MQTT üzerinden herkese açık bir MQTT aracısına gönderecek ve yazacağınız sunucu kodu bu mesajı alacaktır. Bu kod, ışık seviyesini kontrol edecek ve LED'i açmasını veya kapatmasını söyleyen bir komut mesajını cihaza geri gönderecektir.

Böyle bir düzeneğin gerçek dünyadaki kullanımına örnek olarak, stadyum gibi çok sayıda ışığın bulunduğu bir yerde ışıkları açmaya karar vermeden önce birden fazla ışık sensöründen veri toplamak verilebilir. Böylece yalnızca bir sensörün üzeri bulutlar veya bir kuş tarafından gölgelendiğinde, diğer sensörler yeterli ışık algılıyorsa ışıkların açılması önlenebilir.

✅ Komut göndermeden önce birden fazla sensörden gelen verilerin değerlendirilmesini gerektiren başka hangi durumlar olabilir?

Bu ödev kapsamında bir MQTT aracısı kurmanın zorluklarıyla uğraşmak yerine, açık kaynaklı bir MQTT aracısı olan [Eclipse Mosquitto](https://www.mosquitto.org)çalıştıran herkese açık bir test sunucusu kullanabilirsiniz. Bu test aracısına herkes şu adresten erişebilir: [test.mosquitto.org](https://test.mosquitto.org). Hesap oluşturmayı gerektirmediğinden MQTT istemcilerini ve sunucularını test etmek için harika bir araçtır.

> 💁 Bu test aracısı herkese açıktır ve güvenli değildir. Yayımladıklarınızı herkes dinleyebilir; bu nedenle gizli tutulması gereken verilerle kullanılmamalıdır.

![Işık seviyelerinin okunup kontrol edildiğini ve LED'in kontrol edildiğini gösteren ödev akış şeması](../../../../../translated_images/tr/assignment-1-internet-flow.3256feab5f052fd2.webp)

Cihazınızı MQTT aracısına bağlamak için aşağıdaki ilgili adımı izleyin:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-mqtt.md)

### MQTT'ye daha yakından bakış

Konular hiyerarşik bir yapıya sahip olabilir ve istemciler joker karakterler kullanarak hiyerarşinin farklı seviyelerine abone olabilir. Örneğin, sıcaklık telemetri mesajlarını şu konuya gönderebilirsiniz: `/telemetry/temperature` , nem mesajlarını şu konuya gönderebilirsiniz: `/telemetry/humidity` . Ardından bulut uygulamanızda şu konuya abone olabilirsiniz: `/telemetry/*` . Böylece hem sıcaklık hem de nem telemetri mesajlarını alırsınız.

Mesajlar bir hizmet kalitesiyle gönderilebilir (QoS). Bu, mesajın alınmasına ilişkin güvence düzeyini belirler.

* En fazla bir kez - mesaj yalnızca bir kez gönderilir ve istemci ile aracı, teslimatı doğrulamak için ek bir işlem yapmaz (gönder ve unut).
* En az bir kez - gönderici, alındı onayı gelene kadar mesajı birden fazla kez yeniden gönderir (onaylı teslimat).
* Tam olarak bir kez - gönderici ve alıcı, mesajın yalnızca bir kopyasının alındığından emin olmak için iki aşamalı bir el sıkışma gerçekleştirir (güvenceli teslimat).

✅ Hangi durumlarda gönder ve unut mesajı yerine güvenceli teslimat mesajı gerekebilir?

Adında Mesaj Kuyruklama bulunsa da (MQTT'deki ilk harfler), aslında mesaj kuyruklarını desteklemez. Bu, bir istemcinin bağlantısı kesilip yeniden bağlandığında, QoS sürecini kullanarak işlemeye başlamış olduğu mesajlar dışında, bağlantının kesik olduğu sırada gönderilen mesajları alamayacağı anlamına gelir. Mesajlarda bir saklama bayrağı ayarlanabilir. Bu bayrak ayarlanırsa MQTT aracısı, bir konuda bu bayrakla gönderilen son mesajı saklar ve daha sonra konuya abone olan tüm istemcilere gönderir. Böylece istemciler her zaman en güncel mesajı alır.

MQTT ayrıca mesajlar arasındaki uzun aralıklarda bağlantının hâlâ etkin olup olmadığını kontrol eden bir bağlantıyı canlı tutma işlevini de destekler.

> 🦟 [Eclipse Foundation tarafından geliştirilen Mosquitto](https://mosquitto.org) MQTT ile denemeler yapmak için kendinizin çalıştırabileceği ücretsiz bir MQTT aracısının yanı sıra kodunuzu test etmek için kullanabileceğiniz, şu adreste barındırılan herkese açık bir MQTT aracısı da sunar: [test.mosquitto.org](https://test.mosquitto.org).

MQTT bağlantıları herkese açık olabilir veya kullanıcı adları ve parolalar ya da sertifikalar kullanılarak şifrelenip güvence altına alınabilir.

> 💁 MQTT, TCP/IP üzerinden iletişim kurar. Bu, HTTP ile aynı temel ağ protokolüdür ancak farklı bir bağlantı noktası kullanır. MQTT'yi tarayıcıda çalışan web uygulamalarıyla iletişim kurmak veya güvenlik duvarlarının ya da diğer ağ kurallarının standart MQTT bağlantılarını engellediği durumlarda websockets üzerinden de kullanabilirsiniz.

## Telemetri

Telemetri sözcüğü, uzaktan ölçmek anlamına gelen Yunanca köklerden türetilmiştir. Telemetri, sensörlerden veri toplama ve bunları buluta gönderme işlemidir.

> 💁 En eski telemetri cihazlarından biri 1874'te Fransa'da icat edilmiş ve Mont Blanc'dan Paris'e gerçek zamanlı hava durumu ve kar derinliği bilgileri göndermiştir. O dönemde kablosuz teknolojiler mevcut olmadığından fiziksel kablolar kullanılmıştır.

Ders 1'deki akıllı termostat örneğine geri dönelim.

![Birden fazla oda sensörü kullanan, internete bağlı bir termostat](../../../../../translated_images/tr/telemetry.21e5d8b97649d2eb.webp)

Termostatta telemetri toplamak için sıcaklık sensörleri bulunur. Büyük olasılıkla yerleşik bir sıcaklık sensörüne sahiptir ve şu gibi kablosuz bir protokol üzerinden birden fazla harici sıcaklık sensörüne bağlanabilir: [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Göndereceği telemetri verilerine bir örnek şöyle olabilir:

| Ad | Değer | Açıklama |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Termostatın yerleşik sıcaklık sensörü tarafından ölçülen sıcaklık |
| `livingroom_temperature` | 19°C | Bulunduğu odayı belirtmek için şu adla adlandırılmış uzak bir sıcaklık sensörünün ölçtüğü sıcaklık: `livingroom` . |
| `bedroom_temperature` | 21°C | Bulunduğu odayı belirtmek için şu adla adlandırılmış uzak bir sıcaklık sensörünün ölçtüğü sıcaklık: `bedroom` . |

Bulut hizmeti daha sonra bu telemetri verilerini kullanarak ısıtmayı kontrol etmek için hangi komutları göndereceğine karar verebilir.

### IoT cihazınızdan telemetri gönderin

Gece lambanıza internet üzerinden kontrol özelliği eklemenin sonraki adımı, ışık seviyesi telemetrisini bir telemetri konusu üzerinden MQTT aracısına göndermektir.

#### Görev - IoT cihazınızdan telemetri gönderin

Işık seviyesi telemetrisini MQTT aracısına gönderin.

Veriler, JavaScript Object Notation'ın kısaltması olan JSON olarak kodlanıp gönderilir. JSON, verileri anahtar/değer çiftleri kullanarak metin biçiminde kodlamaya yönelik bir standarttır.

✅ JSON ile daha önce karşılaşmadıysanız hakkında daha fazla bilgiyi şu kaynakta bulabilirsiniz: [JSON.org belgeleri](https://www.json.org/).

Cihazınızdan MQTT aracısına telemetri göndermek için aşağıdaki ilgili adımı izleyin:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-telemetry.md)

### MQTT aracısından telemetri alın

Diğer tarafta dinleyen bir şey yoksa telemetri göndermenin bir anlamı yoktur. Verileri işlemek için ışık seviyesi telemetrisini dinleyen bir şey gerekir. Bu 'sunucu' kodu, daha büyük bir IoT uygulamasının parçası olarak bir bulut hizmetine dağıtacağınız türden bir koddur; ancak burada bu kodu bilgisayarınızda yerel olarak çalıştıracaksınız (veya doğrudan Pi üzerinde kod yazıyorsanız Pi'nizde çalıştıracaksınız). Sunucu kodu, MQTT üzerinden ışık seviyelerini içeren telemetri mesajlarını dinleyen bir Python uygulamasından oluşur. Dersin ilerleyen bölümlerinde bu uygulamanın, LED'i açma veya kapatma talimatlarını içeren bir komut mesajıyla yanıt vermesini sağlayacaksınız.

✅ Biraz araştırma yapın: Hiçbir dinleyici yoksa MQTT mesajlarına ne olur?

#### Python ve VS Code'u yükleyin

Python ve VS Code bilgisayarınızda yüklü değilse sunucuyu kodlamak için ikisini de yüklemeniz gerekir. Sanal bir IoT cihazı kullanıyorsanız veya Raspberry Pi üzerinde çalışıyorsanız bunların zaten yüklü ve yapılandırılmış olması gerektiğinden bu adımı atlayabilirsiniz.

##### Görev - Python ve VS Code'u yükleyin

Python ve VS Code'u yükleyin.

1. Python'ı yükleyin. Python'ın en son sürümünü yükleme talimatları için şu kaynağa bakın: [Python indirme sayfası](https://www.python.org/downloads/) .

1. Visual Studio Code'u yükleyin (VS Code). Bu, sanal cihazınızın kodunu Python ile yazmak için kullanacağınız düzenleyicidir. VS Code'u yükleme talimatları için şu kaynağa bakın: [VS Code belgeleri](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Tercih ettiğiniz bir araç varsa bu derslerde herhangi bir Python IDE'sini veya düzenleyicisini kullanabilirsiniz, ancak derslerdeki talimatlar VS Code kullanımını temel alacaktır.

1. VS Code Pylance uzantısını yükleyin. Bu uzantı, VS Code için Python dil desteği sağlar. Uzantıyı VS Code'a yükleme talimatları için şu kaynağa bakın: [Pylance uzantısı belgeleri](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Bir Python sanal ortamı yapılandırın

Python'ın güçlü özelliklerinden biri, [pip paketlerini](https://pypi.org) yükleme olanağıdır. Bunlar, başkaları tarafından yazılmış ve internette yayımlanmış kod paketleridir. Bir pip paketini tek bir komutla bilgisayarınıza yükleyip kodunuzda kullanabilirsiniz. MQTT üzerinden iletişim kurmak için bir paketi pip ile yükleyeceksiniz.

Varsayılan olarak bir paketi yüklediğinizde bilgisayarınızın her yerinde kullanılabilir olur ve bu, paket sürümleriyle ilgili sorunlara yol açabilir. Örneğin bir uygulama, başka bir uygulama için yeni bir sürüm yüklediğinizde bozulan bir paket sürümüne bağlı olabilir. Bu sorunu aşmak için bir [Python sanal ortamı](https://docs.python.org/3/library/venv.html), yani özel bir klasörde bulunan bir Python kopyası kullanabilirsiniz. pip paketlerini yüklediğinizde bunlar yalnızca bu klasöre yüklenir.

##### Görev - Python sanal ortamı yapılandırma

Bir Python sanal ortamı yapılandırın ve MQTT pip paketlerini yükleyin.

1. Terminalinizden veya komut satırından, seçtiğiniz bir konumda yeni bir dizin oluşturup bu dizine geçmek için aşağıdaki komutu çalıştırın:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Şimdi `.venv` klasöründe bir sanal ortam oluşturmak için aşağıdakini çalıştırın

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Python 3'e ek olarak Python 2 de yüklüyse sanal ortamı oluşturmak için özellikle `python3` komutunu çağırmanız gerekir; böylece en son sürümün (kullanıldığından emin olursunuz). Python 2 yüklüyse `python` komutunu çağırmak Python 3 yerine Python 2'yi kullanır

1. Sanal ortamı etkinleştirin:

    * Windows'ta:
        * Komut İstemi'ni veya Windows Terminal üzerinden Komut İstemi'ni kullanıyorsanız şu komutu çalıştırın:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell kullanıyorsanız şu komutu çalıştırın:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS veya Linux'ta şu komutu çalıştırın:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Bu komutları, sanal ortamı oluşturma komutunu çalıştırdığınız konumdan çalıştırmalısınız. Hiçbir zaman `.venv` klasörünün içine geçmeniz gerekmez. Etkinleştirme komutunu, paket yükleme veya kod çalıştırma komutlarını her zaman sanal ortamı oluşturduğunuz klasörden çalıştırmalısınız.

1. Sanal ortam etkinleştirildikten sonra varsayılan `python` komutu, sanal ortamı oluşturmak için kullanılan Python sürümünü çalıştırır. Sürümü öğrenmek için aşağıdakini çalıştırın:

    ```sh
    python --version
    ```

    Çıktı aşağıdakine benzer olacaktır:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Şu anda desteklenen bir Python sürümü kullanın. Paho-MQTT 2, Python 3.7 veya daha yenisini gerektirir. Python sürümünüz çok eskiyse desteklenen bir sürüm yükleyip bu sanal ortamı yeniden oluşturun.

1. Popüler bir MQTT kitaplığı olan [Paho-MQTT](https://pypi.org/project/paho-mqtt/)için pip paketini yüklemek üzere aşağıdaki komutları çalıştırın.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Bu pip paketi yalnızca sanal ortama yüklenir ve bu ortamın dışında kullanılamaz.

#### Sunucu kodunu yazma

Artık sunucu kodu Python'da yazılabilir.

##### Görev - sunucu kodunu yazma

Sunucu kodunu yazın.

1. Python dosyasını oluşturmak için terminalinizden veya komut satırından sanal ortamın içinde aşağıdaki komutu çalıştırın; dosyanın adı `app.py`:

    * Windows'ta şu komutu çalıştırın:

        ```cmd
        type nul > app.py
        ```

    * macOS veya Linux'ta şu komutu çalıştırın:

        ```cmd
        touch app.py
        ```

1. Geçerli klasörü VS Code'da açın:

    ```sh
    code .
    ```

1. VS Code başlatıldığında Python sanal ortamını etkinleştirir. Bu durum alt durum çubuğunda gösterilir:

    ![Seçili sanal ortamı gösteren VS Code](../../../../../translated_images/tr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code başlatıldığında VS Code Terminal zaten çalışıyorsa sanal ortam bu terminalde etkinleştirilmez. Yapılacak en kolay şey, **Etkin terminal örneğini kapat** düğmesini kullanarak terminali kapatmaktır:

    ![VS Code'daki Etkin terminal örneğini kapat düğmesi](../../../../../translated_images/tr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Şunu seçerek yeni bir VS Code Terminal başlatın: *Terminal -> Yeni Terminal veya `` CTRL+` ``tuşlarına basın. Yeni terminal sanal ortamı yükler ve etkinleştirme çağrısı terminalde görünür. Sanal ortamın adı (`.venv`) istem satırında da görünür:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. VS Code gezgininde `app.py` dosyasını açın ve aşağıdaki kodu ekleyin:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    6. satırdaki `<ID>` değerini, cihaz kodunuzu oluştururken kullandığınız benzersiz kimlikle değiştirin.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Python uygulamanızı çalıştırmak için VS Code terminalinden aşağıdaki komutu çalıştırın:

    ```sh
    python app.py
    ```

    Uygulama, IoT cihazından gelen mesajları dinlemeye başlayacaktır.

1. Cihazınızın çalıştığından ve telemetri mesajları gönderdiğinden emin olun. Fiziksel veya sanal cihazınızın algıladığı ışık düzeylerini değiştirin. Alınan mesajlar terminale yazdırılır.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Mesajların gönderilebilmesi için nightlight sanal ortamındaki app.py dosyasının çalışıyor olması gerekir; böylece nightlight-server sanal ortamındaki app.py dosyası bu mesajları alabilir.

> 💁 Bu kodu [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) klasöründe bulabilirsiniz.

### Telemetri ne sıklıkta gönderilmeli?

Telemetriyle ilgili önemli konulardan biri, verilerin ne sıklıkta ölçülüp gönderileceğidir. Yanıt şudur: Duruma bağlıdır. Sık ölçüm yaparsanız ölçümlerdeki değişikliklere daha hızlı yanıt verebilirsiniz; ancak daha fazla güç ve bant genişliği kullanır, daha fazla veri üretir ve bu verileri işlemek için daha fazla bulut kaynağına ihtiyaç duyarsınız. Yeterince sık ölçüm yapmanız gerekir ama aşırıya kaçmamalısınız.

Bir termostat için birkaç dakikada bir ölçüm yapmak muhtemelen fazlasıyla yeterlidir; çünkü sıcaklıklar o kadar sık değişmez. Günde yalnızca bir kez ölçüm yaparsanız, güneşli bir günün ortasında evinizi gece sıcaklıklarına göre ısıtabilirsiniz. Öte yandan her saniye ölçüm yaparsanız, kullanıcıların İnternet hızını ve bant genişliğini tüketen binlerce gereksiz, yinelenen sıcaklık ölçümü elde edersiniz (bu, sınırlı bant genişliği tarifesi kullanan kişiler için sorun yaratabilir), pille çalışan uzaktan algılayıcılar gibi cihazlarda sorun oluşturabilecek kadar fazla güç kullanır ve verileri işleyip depolayan sağlayıcının bulut bilişim kaynaklarının maliyetini artırır.

Bir fabrikadaki arızası büyük hasara ve milyonlarca dolarlık gelir kaybına yol açabilecek bir makinenin verilerini izliyorsanız saniyede birden çok kez ölçüm yapmak gerekebilir. Bir makinenin bozulmadan önce durdurulup onarılması gerektiğini gösteren telemetriyi kaçırmaktansa bant genişliğini boşa harcamak daha iyidir.

> 💁 Bu durumda, İnternet'e olan bağımlılığı azaltmak için telemetriyi önce işleyecek bir uç cihaz kullanmayı düşünebilirsiniz.

### Bağlantı kaybı

İnternet bağlantıları güvenilir olmayabilir ve kesintiler sık görülür. Bu koşullarda bir IoT cihazı ne yapmalıdır? Verileri kaybetmeli mi, yoksa bağlantı yeniden kurulana kadar saklamalı mı? Yine, yanıt duruma bağlıdır.

Bir termostat, yeni bir sıcaklık ölçümü alır almaz eski verileri muhtemelen kaybedebilir. Sıcaklık şimdi 19°C ise 20 dakika önce 20,5°C olması ısıtma sistemi için önemli değildir; ısıtmanın açık mı kapalı mı olması gerektiğini belirleyen, o anki sıcaklıktır.

Makinelerde, özellikle eğilimleri saptamak için kullanılıyorsa, verileri saklamak isteyebilirsiniz. Verileri belirli bir zaman aralığı boyunca inceleyerek veri akışlarındaki anormallikleri saptayabilen makine öğrenimi modelleri vardır ((örneğin son bir saatlik veriler)) ve anormal verileri belirleyebilir. Bu, genellikle kestirimci bakım için kullanılır; böylece bir şeyin yakında bozulabileceğine dair belirtileri arayabilir ve bu gerçekleşmeden önce onu onarabilir veya değiştirebilirsiniz. Bir makinenin anormallik tespiti için işlenebilmesi amacıyla o makineye ait her telemetri verisinin gönderilmesini isteyebilirsiniz. Böylece IoT cihazı yeniden bağlandığında İnternet kesintisi sırasında üretilen tüm telemetriyi gönderir.

IoT cihazı tasarımcıları, IoT cihazının İnternet kesintisi sırasında veya bulunduğu yerden kaynaklanan sinyal kaybı durumunda kullanılmaya devam edip edemeyeceğini de göz önünde bulundurmalıdır. Akıllı bir termostat, kesinti nedeniyle buluta telemetri gönderemese bile ısıtmayı kontrol etmek için sınırlı ölçüde karar verebilmelidir.

[![Birisi hücresel bağlantı olmayan yer altında yükseltme yapmaya çalıştığı için bu Ferrari kullanılamaz hâle geldi](../../../../../translated_images/tr/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

MQTT'nin bağlantı kaybını yönetebilmesi için, gerekliyse mesajların iletilmesini sağlamak sunucu ve cihaz kodunun sorumluluğunda olmalıdır. Örneğin, gönderilen tüm mesajlara yanıt konusu üzerinden ek mesajlarla cevap verilmesini zorunlu kılabilir ve yanıt gelmeyen mesajları daha sonra yeniden göndermek üzere elle kuyruğa alabilirsiniz.

## Komutlar

Komutlar, buluttan bir cihaza gönderilen ve ona bir işlem yapmasını söyleyen mesajlardır. Çoğunlukla bu, bir aktüatör aracılığıyla bir tür çıktı sağlamayı içerir; ancak cihazın yeniden başlatılması veya ek telemetri toplayıp komuta yanıt olarak geri göndermesi gibi, doğrudan cihaza yönelik bir talimat da olabilir.

![Isıtmayı açma komutu alan, İnternet'e bağlı bir termostat](../../../../../translated_images/tr/commands.d6c06bbbb3a02cce.webp)

Bir termostat, buluttan ısıtmayı açma komutu alabilir. Bulut hizmeti, tüm algılayıcılardan gelen telemetri verilerine dayanarak ısıtmanın açılması gerektiğine karar verirse ilgili komutu gönderir.

### MQTT aracısına komut gönderme

İnternet üzerinden kontrol edilen gece lambamız için sıradaki adım, sunucu kodunun algıladığı ışık düzeylerine göre ışığı kontrol etmek üzere IoT cihazına bir komut göndermesidir.

1. Sunucu kodunu VS Code'da açın

1. Komutların hangi konuya gönderileceğini tanımlamak için `client_telemetry_topic` bildiriminden sonra aşağıdaki satırı ekleyin:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Aşağıdaki kodu `handle_telemetry` işlevinin sonuna ekleyin:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Bu kod, değeri `led_on` 300'den küçük olup olmamasına bağlı olarak true veya false ayarlı bir JSON mesajını komut konusuna gönderir. Işık 300'den azsa cihazın LED'i açmasını bildirmek için true gönderilir.

1. Kodu önceki gibi çalıştırın

1. Fiziksel veya sanal cihazınızın algıladığı ışık düzeylerini değiştirin. Alınan mesajlar ve gönderilen komutlar terminale yazdırılır:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri ve komutlar, her biri tek bir konu üzerinden gönderilir. Bu, birden fazla cihazın telemetrisinin aynı telemetri konusunda, birden fazla cihaza yönelik komutlarınsa aynı komutlar konusunda görüneceği anlamına gelir. Belirli bir cihaza komut göndermek istiyorsanız, örneğin `/commands/device1`, `/commands/device2`gibi benzersiz bir cihaz kimliğiyle adlandırılmış birden çok konu kullanabilirsiniz. Böylece bir cihaz yalnızca kendisine yönelik mesajları dinleyebilir.

> 💁 Bu kodu [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) klasöründe bulabilirsiniz.

### IoT cihazında komutları işleme

Artık sunucudan komutlar gönderildiğine göre, bunları işleyip LED'i kontrol etmesi için IoT cihazına kod ekleyebilirsiniz.

MQTT aracısından gelen komutları dinlemek için aşağıdaki ilgili adımı izleyin:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-commands.md)

Bu kodu yazıp çalıştırdıktan sonra ışık düzeylerini değiştirmeyi deneyin. Sunucunun ve cihazın çıktısını izleyin, ışık düzeylerini değiştirirken LED'i gözlemleyin.

### Bağlantı kaybı

Bir bulut hizmetinin çevrimdışı olan bir IoT cihazına komut göndermesi gerekiyorsa ne yapmalıdır? Yine, yanıt duruma bağlıdır.

En son komut öncekini geçersiz kılıyorsa önceki komutlar muhtemelen yok sayılabilir. Bulut hizmeti ısıtmayı açma komutu gönderip ardından kapatma komutu gönderirse açma komutu yok sayılabilir ve yeniden gönderilmeyebilir.

Komutların sırayla işlenmesi gerekiyorsa (örneğin bir robot kolunu yukarı hareket ettirip ardından tutucuyu kapatmak gibi), bağlantı yeniden kurulduğunda bu komutlar sırayla gönderilmelidir.

✅ Gerekirse komutların MQTT üzerinden her zaman sırayla gönderilip işlenmesini cihaz veya sunucu kodu nasıl sağlayabilir?

---

## 🚀 Meydan okuma

Önceki üç dersteki meydan okuma, evinizde, okulunuzda veya iş yerinizde bulunan olabildiğince çok IoT cihazını listelemek; bunların mikrodenetleyiciler, tek kartlı bilgisayarlar veya ikisinin karışımı üzerine kurulup kurulmadığına karar vermek ve hangi algılayıcıları ve aktüatörleri kullandıklarını düşünmekti.

Bu cihazlar için hangi mesajları gönderip alabileceklerini düşünün. Hangi telemetriyi gönderiyorlar? Hangi mesajları veya komutları alabilirler? Sizce güvenliler mi?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Gözden geçirme ve bireysel çalışma

MQTT hakkında daha fazla bilgiyi [MQTT Wikipedia sayfasında okuyun](https://wikipedia.org/wiki/MQTT).

Kendiniz bir MQTT aracısını [Mosquitto](https://www.mosquitto.org) kullanarak çalıştırmayı deneyin ve IoT cihazınızdan ve sunucu kodunuzdan ona bağlanın.

> 💁 İpucu - Mosquitto varsayılan olarak anonim bağlantılara izin vermez (yani kullanıcı adı ve parola kullanmadan bağlanmaya), ayrıca çalıştığı bilgisayarın dışından gelen bağlantılara da izin vermez.
> Bunu, aşağıdaki içeriğe sahip bir [`mosquitto.conf` yapılandırma dosyası](https://www.mosquitto.org/man/mosquitto-conf-5.html) ile düzeltebilirsiniz:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Ödev

[MQTT'yi diğer iletişim protokolleriyle karşılaştırın ve aralarındaki farkları açıklayın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
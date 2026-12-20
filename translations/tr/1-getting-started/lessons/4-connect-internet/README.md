# Cihazınızı İnternet'e bağlayın

![Bu dersin görsel notlarla genel özeti](../../../../../translated_images/tr/lesson-4.7344e074ea68fa54.webp)

> Görsel notları hazırlayan: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürüm için görsele tıklayın.

Bu ders, [Hello IoT serisinin](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) bir parçası olarak [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)tarafından verilmiştir. Ders iki videodan oluşuyordu: 1 saatlik bir ders ve dersin bazı bölümlerini daha derinlemesine inceleyip soruları yanıtlayan 1 saatlik bir soru-cevap oturumu.

[![Ders 4: Cihazınızı İnternet'e bağlayın](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Ders 4: Cihazınızı İnternet'e bağlayın - Soru-cevap oturumu](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Videoları izlemek için yukarıdaki görsellere tıklayın

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Giriş

IoT'deki **I** harfi **Internet** anlamına gelir; yani cihaza bağlı sensörlerden ölçüm toplamaktan eyleyicileri kontrol etmek için mesaj göndermeye kadar IoT cihazlarının birçok özelliğini sağlayan bulut bağlantısı ve hizmetleridir. IoT cihazları genellikle standart bir iletişim protokolü kullanarak tek bir bulut IoT hizmetine bağlanır. Bu hizmet de verilerinizle ilgili akıllı kararlar alan yapay zekâ hizmetlerinden kontrol veya raporlama amaçlı web uygulamalarına kadar IoT uygulamanızın geri kalanına bağlanır.

> 🎓 Sensörlerden toplanıp buluta gönderilen verilere telemetri denir.

IoT cihazları buluttan mesaj alabilir. Bu mesajlar genellikle komutlar içerir; yani bir işlemi cihaz içinde gerçekleştirmeye yönelik talimatlar (yeniden başlatma veya aygıt yazılımını güncelleme gibi)ya da bir eyleyici kullanmaya yönelik talimatlar (bir ışığı açma gibi).

Bu ders, IoT cihazlarının buluta bağlanmak için kullanabileceği bazı iletişim protokollerini ve gönderip alabilecekleri veri türlerini tanıtır. Ayrıca gece lambanıza internet üzerinden kontrol özelliği ekleyerek ve LED kontrol mantığını yerel olarak çalışan 'sunucu' koduna taşıyarak her ikisini de uygulamalı olarak deneyimleyeceksiniz.

Bu derste şu konuları ele alacağız:

* [İletişim protokolleri](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Komutlar](#commands)

## İletişim protokolleri

IoT cihazlarının İnternet ile iletişim kurmak için kullandığı çeşitli yaygın iletişim protokolleri vardır. En yaygın olanlar, bir tür aracı üzerinden yayınla/abone ol mesajlaşmasına dayanır. IoT cihazları aracıya bağlanır, telemetri yayınlar ve komutlara abone olur. Bulut hizmetleri de aracıya bağlanır, tüm telemetri mesajlarına abone olur ve belirli cihazlara veya cihaz gruplarına komutlar yayınlar.

![IoT cihazları bir aracıya bağlanır, telemetri yayınlar ve komutlara abone olur. Bulut hizmetleri aracıya bağlanır, tüm telemetriye abone olur ve belirli cihazlara komut gönderir.](../../../../../translated_images/tr/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT, IoT cihazları için en yaygın iletişim protokolüdür ve bu derste ele alınmaktadır. Diğer protokoller arasında AMQP ve HTTP/HTTPS bulunur.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) cihazlar arasında mesaj gönderebilen, hafif ve açık standartlı bir mesajlaşma protokolüdür. 1999 yılında petrol boru hatlarını izlemek için tasarlanmış ve 15 yıl sonra IBM tarafından açık standart olarak yayımlanmıştır.

MQTT'de tek bir aracı ve birden fazla istemci bulunur. Tüm istemciler aracıya bağlanır ve aracı mesajları ilgili istemcilere yönlendirir. Mesajlar doğrudan tek bir istemciye gönderilmek yerine adlandırılmış konular kullanılarak yönlendirilir. Bir istemci bir konuda yayın yapabilir ve o konuya abone olan tüm istemciler mesajı alır.

![Şu konuda telemetri yayınlayan IoT cihazı: /telemetri; ve bu konuya abone olan bulut hizmeti](../../../../../translated_images/tr/mqtt.cbf7f21d9adc3e17.webp)

✅ Biraz araştırma yapın. Çok sayıda IoT cihazınız varsa MQTT aracınızın tüm mesajları işleyebilmesini nasıl sağlayabilirsiniz?

### IoT cihazınızı MQTT'ye bağlayın

Gece lambanıza İnternet üzerinden kontrol özelliği eklemenin ilk adımı, onu bir MQTT aracısına bağlamaktır.

#### Görev

Cihazınızı bir MQTT aracısına bağlayın.

Dersin bu bölümünde, uzaktan kontrol edilebilmesi için IoT gece lambanızı internete bağlayacaksınız. Dersin ilerleyen bölümlerinde IoT cihazınız, ışık seviyesini içeren bir telemetri mesajını MQTT üzerinden herkese açık bir MQTT aracısına gönderecek ve bu mesaj yazacağınız sunucu kodu tarafından alınacaktır. Bu kod ışık seviyesini kontrol edecek ve cihaza LED'i açmasını veya kapatmasını söyleyen bir komut mesajı gönderecektir.

Böyle bir kurulumun gerçek dünyadaki kullanım örneği, stadyum gibi çok sayıda ışık bulunan bir yerde ışıkları açmaya karar vermeden önce birden fazla ışık sensöründen veri toplamak olabilir. Bu, sensörlerden yalnızca birinin üzeri bulutlar veya bir kuş tarafından kapatıldığında, diğer sensörler yeterli ışık algılıyorsa ışıkların açılmasını önleyebilir.

✅ Komut göndermeden önce birden fazla sensörden gelen verilerin değerlendirilmesini gerektiren başka hangi durumlar olabilir?

Bu görev kapsamında bir MQTT aracısı kurmanın karmaşıklığıyla uğraşmak yerine, şu yazılımı çalıştıran herkese açık bir test sunucusu kullanabilirsiniz: [Eclipse Mosquitto](https://www.mosquitto.org). Açık kaynaklı bir MQTT aracısıdır. Bu test aracısına herkese açık olarak şu adresten ulaşılabilir: [test.mosquitto.org](https://test.mosquitto.org). Hesap oluşturmayı gerektirmemesi, onu MQTT istemcilerini ve sunucularını test etmek için harika bir araç haline getirir.

> 💁 Bu test aracısı herkese açıktır ve güvenli değildir. Herhangi biri yayınladıklarınızı dinliyor olabilir; bu nedenle gizli tutulması gereken verilerle kullanılmamalıdır.

![Işık seviyelerinin okunup kontrol edilmesini ve LED'in kontrol edilmesini gösteren görev akış şeması](../../../../../translated_images/tr/assignment-1-internet-flow.3256feab5f052fd2.webp)

Cihazınızı MQTT aracısına bağlamak için aşağıdaki ilgili adımı izleyin:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-mqtt.md)

### MQTT'ye daha derin bir bakış

Konular bir hiyerarşiye sahip olabilir ve istemciler joker karakterler kullanarak hiyerarşinin farklı seviyelerine abone olabilir. Örneğin, sıcaklık telemetri mesajlarını şu konuya: `/telemetry/temperature` ve nem mesajlarını şu konuya: `/telemetry/humidity` gönderebilir, ardından bulut uygulamanızda şu konuya: `/telemetry/*` abone olarak hem sıcaklık hem de nem telemetri mesajlarını alabilirsiniz.

Mesajlar, bir hizmet kalitesi (QoS)ile gönderilebilir; bu, mesajın alınmasına ilişkin güvenceyi belirler.

* En fazla bir kez - mesaj yalnızca bir kez gönderilir ve istemci ile aracı teslimatı doğrulamak için ek bir adım atmaz (gönder ve unut).
* En az bir kez - gönderici, doğrulama alana kadar mesajı birden fazla kez yeniden gönderir (doğrulanmış teslimat).
* Tam olarak bir kez - gönderici ve alıcı, mesajın yalnızca bir kopyasının alınmasını sağlamak için iki aşamalı bir el sıkışma gerçekleştirir (güvenceli teslimat).

✅ Hangi durumlarda gönder ve unut mesajı yerine güvenceli teslimat mesajı gerekebilir?

Adında Message Queueing bulunsa da (MQTT'deki baş harfler), aslında mesaj kuyruklarını desteklemez. Bu, bir istemcinin bağlantısı kesilip yeniden bağlandığında, QoS sürecini kullanarak işlemeye başlamış olduğu mesajlar dışında, bağlantının kesik olduğu sırada gönderilen mesajları almayacağı anlamına gelir. Mesajlara bir saklama bayrağı atanabilir. Bu bayrak ayarlandığında MQTT aracısı, bir konuda bu bayrakla gönderilen son mesajı saklar ve daha sonra konuya abone olan tüm istemcilere gönderir. Böylece istemciler her zaman en son mesajı alır.

MQTT ayrıca mesajlar arasındaki uzun aralıklarda bağlantının hâlâ etkin olup olmadığını kontrol eden bir bağlantıyı canlı tutma işlevini destekler.

> 🦟 [Eclipse Foundation'ın Mosquitto yazılımı](https://mosquitto.org) MQTT ile denemeler yapmak için kendinizin çalıştırabileceği ücretsiz bir MQTT aracısının yanı sıra kodunuzu test etmek için kullanabileceğiniz, şu adreste barındırılan herkese açık bir MQTT aracısı sunar: [test.mosquitto.org](https://test.mosquitto.org).

MQTT bağlantıları herkese açık olabilir veya şifrelenerek kullanıcı adları ve parolalar ya da sertifikalarla güvence altına alınabilir.

> 💁 MQTT, TCP/IP üzerinden, HTTP ile aynı temel ağ protokolünü kullanarak ama farklı bir bağlantı noktasından iletişim kurar. Ayrıca tarayıcıda çalışan web uygulamalarıyla iletişim kurmak veya güvenlik duvarlarının ya da diğer ağ kurallarının standart MQTT bağlantılarını engellediği durumlarda MQTT'yi WebSocket üzerinden kullanabilirsiniz.

## Telemetri

Telemetri sözcüğü, uzaktan ölçmek anlamına gelen Yunanca köklerden türemiştir. Telemetri, sensörlerden veri toplama ve bunları buluta gönderme işlemidir.

> 💁 İlk telemetri cihazlarından biri 1874'te Fransa'da icat edilmiş ve Mont Blanc'dan Paris'e gerçek zamanlı hava durumu ve kar derinliği bilgilerini göndermiştir. O dönemde kablosuz teknolojiler bulunmadığından fiziksel kablolar kullanılmıştır.

Ders 1'deki akıllı termostat örneğine tekrar bakalım.

![Birden fazla oda sensörü kullanan, İnternet'e bağlı bir termostat](../../../../../translated_images/tr/telemetry.21e5d8b97649d2eb.webp)

Termostatın telemetri toplamak için sıcaklık sensörleri vardır. Büyük olasılıkla yerleşik bir sıcaklık sensörü bulunur ve şu gibi bir kablosuz protokol üzerinden birden fazla harici sıcaklık sensörüne bağlanabilir: [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Gönderebileceği telemetri verilerine bir örnek şöyle olabilir:

| Ad | Değer | Açıklama |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Termostatın yerleşik sıcaklık sensörü tarafından ölçülen sıcaklık |
| `livingroom_temperature` | 19°C | Şu adla adlandırılmış uzak sıcaklık sensörünün ölçtüğü sıcaklık: `livingroom` Bu ad, sensörün bulunduğu odayı belirtir |
| `bedroom_temperature` | 21°C | Şu adla adlandırılmış uzak sıcaklık sensörünün ölçtüğü sıcaklık: `bedroom` Bu ad, sensörün bulunduğu odayı belirtir |

Bulut hizmeti daha sonra bu telemetri verilerini kullanarak ısıtmayı kontrol etmek için hangi komutları göndereceğine karar verebilir.

### IoT cihazınızdan telemetri gönderin

Gece lambanıza İnternet üzerinden kontrol özelliği eklemenin sonraki adımı, ışık seviyesi telemetrisini bir telemetri konusu üzerinden MQTT aracısına göndermektir.

#### Görev - IoT cihazınızdan telemetri gönderin

Işık seviyesi telemetrisini MQTT aracısına gönderin.

Veriler JSON olarak kodlanıp gönderilir. JSON, JavaScript Object Notation ifadesinin kısaltmasıdır ve verileri metin içinde anahtar/değer çiftleri kullanarak kodlamaya yönelik bir standarttır.

✅ JSON ile daha önce karşılaşmadıysanız hakkında daha fazla bilgiyi şu kaynaktan edinebilirsiniz: [JSON.org belgeleri](https://www.json.org/).

Cihazınızdan MQTT aracısına telemetri göndermek için aşağıdaki ilgili adımı izleyin:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-telemetry.md)

### MQTT aracısından telemetri alın

Diğer uçta dinleyen bir şey yoksa telemetri göndermenin anlamı yoktur. Işık seviyesi telemetrisini dinleyip verileri işleyecek bir şeye ihtiyaç vardır. Bu 'sunucu' kodu, daha büyük bir IoT uygulamasının parçası olarak bir bulut hizmetine dağıtacağınız türden bir koddur; ancak burada bu kodu bilgisayarınızda yerel olarak çalıştıracaksınız (veya doğrudan Pi üzerinde kod yazıyorsanız Pi'nizde). Sunucu kodu, ışık seviyelerini içeren telemetri mesajlarını MQTT üzerinden dinleyen bir Python uygulamasından oluşur. Dersin ilerleyen bölümlerinde, LED'i açma veya kapatma talimatlarını içeren bir komut mesajıyla yanıt vermesini sağlayacaksınız.

✅ Biraz araştırma yapın: Dinleyici olmadığında MQTT mesajlarına ne olur?

#### Python ve VS Code'u yükleyin

Python ve VS Code bilgisayarınızda yüklü değilse sunucuyu kodlamak için her ikisini de yüklemeniz gerekir. Sanal bir IoT cihazı kullanıyorsanız veya Raspberry Pi üzerinde çalışıyorsanız bunların zaten yüklü ve yapılandırılmış olması gerektiğinden bu adımı atlayabilirsiniz.

##### Görev - Python ve VS Code'u yükleyin

Python ve VS Code'u yükleyin.

1. Python'u yükleyin. Python'un en son sürümünü yükleme talimatları için şu kaynağa bakın: [Python indirme sayfası](https://www.python.org/downloads/) .

1. Visual Studio Code'u yükleyin (VS Code). Bu, sanal cihaz kodunuzu Python ile yazmak için kullanacağınız düzenleyicidir. Şu kaynağa bakın: [VS Code belgeleri](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) . Burada VS Code'u yükleme talimatlarını bulabilirsiniz.

    > 💁 Tercih ettiğiniz bir araç varsa bu dersler için herhangi bir Python IDE'sini veya düzenleyicisini kullanabilirsiniz, ancak derslerdeki talimatlar VS Code kullanımına dayanacaktır.

1. VS Code Pylance uzantısını yükleyin. Bu, VS Code için Python dil desteği sağlayan bir uzantıdır. Şu kaynağa bakın: [Pylance uzantısı belgeleri](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) . Burada bu uzantıyı VS Code'a yükleme talimatlarını bulabilirsiniz.

#### Bir Python sanal ortamı yapılandırın

Python'un güçlü özelliklerinden biri, şu paketleri yükleyebilme yeteneğidir: [pip paketleri](https://pypi.org) . Bunlar, başkaları tarafından yazılmış ve İnternet'te yayımlanmış kod paketleridir. Tek bir komutla bilgisayarınıza bir pip paketi yükleyebilir ve ardından bu paketi kodunuzda kullanabilirsiniz. MQTT üzerinden iletişim kurmak için bir paket yüklerken pip kullanacaksınız.

Varsayılan olarak bir paketi yüklediğinizde bilgisayarınızın her yerinde kullanılabilir olur ve bu, paket sürümleriyle ilgili sorunlara yol açabilir; örneğin bir uygulama, başka bir uygulama için yeni bir sürüm yüklediğinizde bozulan bir paket sürümüne bağlı olabilir. Bu sorunu aşmak için [Python sanal ortamı](https://docs.python.org/3/library/venv.html)kullanabilirsiniz. Bu, özel bir klasörde bulunan bir Python kopyasıdır ve pip paketlerini yüklediğinizde yalnızca o klasöre yüklenirler.

##### Görev - Python sanal ortamı yapılandırma

Bir Python sanal ortamı yapılandırın ve MQTT pip paketlerini yükleyin.

1. Terminalinizden veya komut satırınızdan, istediğiniz bir konumda yeni bir dizin oluşturup bu dizine geçmek için aşağıdakini çalıştırın:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Şimdi sanal ortamı `.venv` klasöründe oluşturmak için aşağıdakini çalıştırın

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Sanal ortamı oluşturmak için `python3` komutunu açıkça çağırmanız gerekir; böylece Python 3'e ek olarak Python 2 yüklüyse bile doğru sürümü kullanırsınız (en son sürüm). Python2 yüklüyse `python` komutu Python 3 yerine Python 2'yi kullanır

1. Sanal ortamı etkinleştirin:

    * Windows'ta:
        * Komut İstemi'ni veya Windows Terminal üzerinden Komut İstemi'ni kullanıyorsanız şunu çalıştırın:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell kullanıyorsanız şunu çalıştırın:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS veya Linux'ta şunu çalıştırın:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Bu komutlar, sanal ortamı oluşturma komutunu çalıştırdığınız konumdan çalıştırılmalıdır. Hiçbir zaman `.venv` klasörüne geçmeniz gerekmez; etkinleştirme komutunu, paket yükleme komutlarını ve kod çalıştırma komutlarını her zaman sanal ortamı oluşturduğunuz klasördeyken çalıştırmalısınız.

1. Sanal ortam etkinleştirildiğinde, varsayılan `python` komutu, sanal ortamı oluşturmak için kullanılan Python sürümünü çalıştırır. Sürümü öğrenmek için aşağıdakini çalıştırın:

    ```sh
    python --version
    ```

    Çıktı aşağıdakine benzer olacaktır:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Şu anda desteklenen bir Python sürümü kullanın. Paho-MQTT 2, Python 3.7 veya daha yenisini gerektirir. Python sürümünüz çok eskiyse desteklenen bir sürüm yükleyin ve bu sanal ortamı yeniden oluşturun.

1. Popüler bir MQTT kitaplığı olan [Paho-MQTT](https://pypi.org/project/paho-mqtt/)için pip paketini yüklemek üzere aşağıdaki komutları çalıştırın.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Bu pip paketi yalnızca sanal ortama yüklenir ve bu ortamın dışında kullanılamaz.

#### Sunucu kodunu yazma

Artık sunucu kodu Python'da yazılabilir.

##### Görev - sunucu kodunu yazma

Sunucu kodunu yazın.

1. Python dosyasını oluşturmak için terminalinizden veya komut satırınızdan sanal ortam içinde aşağıdakini çalıştırın; dosyanın adı `app.py`:

    * Windows'ta şunu çalıştırın:

        ```cmd
        type nul > app.py
        ```

    * macOS veya Linux'ta şunu çalıştırın:

        ```cmd
        touch app.py
        ```

1. VS Code'da geçerli klasörü açın:

    ```sh
    code .
    ```

1. VS Code başlatıldığında Python sanal ortamını etkinleştirir. Bu durum alt durum çubuğunda gösterilir:

    ![Seçili sanal ortamı gösteren VS Code](../../../../../translated_images/tr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code başlatıldığında VS Code Terminal zaten çalışıyorsa sanal ortam etkinleştirilmemiş olacaktır. En kolay yöntem, terminali şu düğmeyi kullanarak kapatmaktır: **Etkin terminal örneğini kapat** düğmesi:

    ![VS Code'da Etkin terminal örneğini kapat düğmesi](../../../../../translated_images/tr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Şunu seçerek yeni bir VS Code Terminal başlatın: *Terminal -> Yeni Terminal veya `` CTRL+` ``tuşlarına basın. Yeni terminal sanal ortamı yükler ve etkinleştirme çağrısı terminalde görünür. Sanal ortamın adı (`.venv`) istem satırında da görünür:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. VS Code gezgininden `app.py` dosyasını açın ve aşağıdaki kodu ekleyin:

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

    Satır 6'da `<ID>` yerine cihaz kodunuzu oluştururken kullandığınız benzersiz kimliği yazın.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Python uygulamanızı çalıştırmak için VS Code terminalinden aşağıdakini çalıştırın:

    ```sh
    python app.py
    ```

    Uygulama, IoT cihazından gelen iletileri dinlemeye başlayacaktır.

1. Cihazınızın çalıştığından ve telemetri iletileri gönderdiğinden emin olun. Fiziksel veya sanal cihazınızın algıladığı ışık düzeylerini değiştirin. Alınan iletiler terminale yazdırılacaktır.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    İletilerin alınabilmesi için nightlight sanal ortamındaki app.py dosyasının çalışıyor olması gerekir; iletileri nightlight-server sanal ortamındaki app.py dosyası alacaktır.

> 💁 Bu kodu [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) klasöründe bulabilirsiniz.

### Telemetri ne sıklıkta gönderilmelidir?

Telemetriyle ilgili önemli konulardan biri, verilerin ne sıklıkta ölçülüp gönderileceğidir. Bunun yanıtı duruma bağlıdır. Sık ölçüm yaparsanız ölçümlerdeki değişikliklere daha hızlı yanıt verebilirsiniz, ancak daha fazla güç ve bant genişliği kullanır, daha fazla veri üretir ve bu verileri işlemek için daha fazla bulut kaynağına ihtiyaç duyarsınız. Yeterince sık ölçüm yapmanız gerekir, ancak gereğinden fazla sık değil.

Bir termostat için sıcaklıklar o kadar sık değişmediğinden, birkaç dakikada bir ölçüm yapmak muhtemelen fazlasıyla yeterlidir. Günde yalnızca bir kez ölçüm yaparsanız, güneşli bir günün ortasında evinizi gece sıcaklıklarına göre ısıtabilirsiniz. Her saniye ölçüm yaparsanız ise kullanıcıların İnternet hızını ve bant genişliğini tüketen binlerce gereksiz yinelenmiş sıcaklık ölçümü elde edersiniz (sınırlı bant genişliği paketleri olan kişiler için sorun oluşturur), uzaktan algılayıcılar gibi pille çalışan cihazlarda sorun olabilecek şekilde daha fazla güç kullanır ve verileri işleyip depolayan sağlayıcının bulut bilişim kaynaklarının maliyetini artırır.

Bir fabrikada arızalandığında büyük hasara ve milyonlarca dolarlık gelir kaybına yol açabilecek bir makineyi izliyorsanız saniyede birkaç kez ölçüm yapmak gerekli olabilir. Bir makinenin bozulmadan önce durdurulup onarılması gerektiğini gösteren telemetriyi kaçırmaktansa bant genişliğini boşa harcamak daha iyidir.

> 💁 Bu durumda, İnternet'e bağımlılığı azaltmak için telemetriyi önce işleyen bir uç cihaz kullanmayı düşünebilirsiniz.

### Bağlantı kaybı

İnternet bağlantıları güvenilir olmayabilir ve kesintiler sık görülür. Bu koşullarda bir IoT cihazı ne yapmalıdır: verileri kaybetmeli mi, yoksa bağlantı yeniden kurulana kadar saklamalı mı? Yine, yanıt duruma bağlıdır.

Bir termostat için yeni bir sıcaklık ölçümü alındığında önceki veriler muhtemelen kaybolabilir. Sıcaklık şu anda 19°C ise 20 dakika önce 20,5°C olması ısıtma sistemi için önemli değildir; ısıtmanın açık mı kapalı mı olması gerektiğini şu anki sıcaklık belirler.

Makineler için, özellikle veriler eğilimleri belirlemek amacıyla kullanılıyorsa, verileri saklamak isteyebilirsiniz. Belirli bir zaman aralığındaki verileri inceleyerek veri akışlarındaki anormallikleri saptayabilen makine öğrenimi modelleri vardır (örneğin son bir saat) ve anormal verileri tespit edebilir. Bu, genellikle kestirimci bakım için kullanılır; bir şeyin yakında bozulabileceğine ilişkin belirtiler aranır, böylece bu gerçekleşmeden önce onarabilir veya değiştirebilirsiniz. Anormallik tespiti için işlenebilmesi amacıyla bir makineden gelen her telemetri verisinin gönderilmesini isteyebilirsiniz; böylece IoT cihazı yeniden bağlanabildiğinde İnternet kesintisi sırasında oluşturulan tüm telemetriyi gönderir.

IoT cihazı tasarımcıları, konum nedeniyle oluşan İnternet kesintisi veya sinyal kaybı sırasında IoT cihazının kullanılabilir olup olmayacağını da göz önünde bulundurmalıdır. Akıllı bir termostat, kesinti nedeniyle buluta telemetri gönderemiyorsa ısıtmayı kontrol etmek için sınırlı bazı kararları kendisi verebilmelidir.

[![Bu Ferrari, cep telefonu sinyalinin olmadığı yeraltında biri aracı yükseltmeye çalıştığı için kullanılamaz hâle geldi](../../../../../translated_images/tr/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

MQTT'nin bağlantı kaybını yönetebilmesi için cihaz ve sunucu kodunun, gerekiyorsa ileti teslimatını güvence altına alması gerekir. Örneğin, gönderilen tüm iletilerin bir yanıt konusu üzerinden ek iletilerle yanıtlanmasını zorunlu tutabilir ve yanıt alınmazsa iletileri daha sonra yeniden oynatılmak üzere elle sıraya alabilirsiniz.

## Komutlar

Komutlar, buluttan cihaza gönderilen ve cihazdan bir şey yapmasını isteyen iletilerdir. Çoğu zaman bu, bir aktüatör aracılığıyla bir tür çıktı sağlamayı içerir; ancak yeniden başlatma veya ek telemetri toplayıp bunu komuta yanıt olarak döndürme gibi, cihazın kendisine yönelik bir talimat da olabilir.

![Isıtmayı açma komutu alan, İnternet'e bağlı bir termostat](../../../../../translated_images/tr/commands.d6c06bbbb3a02cce.webp)

Bir termostat, buluttan ısıtmayı açma komutu alabilir. Bulut hizmeti, tüm algılayıcılardan gelen telemetri verilerine dayanarak ısıtmanın açık olması gerektiğine karar verdiyse ilgili komutu gönderir.

### MQTT aracısına komut gönderme

İnternet üzerinden kontrol edilen gece lambamız için sıradaki adım, sunucu kodunun algıladığı ışık düzeylerine göre lambayı kontrol etmek üzere IoT cihazına bir komut göndermesidir.

1. Sunucu kodunu VS Code'da açın

1. Aşağıdaki satırı `client_telemetry_topic` bildiriminden sonra ekleyerek komutların gönderileceği konuyu tanımlayın:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Aşağıdaki kodu `handle_telemetry` işlevinin sonuna ekleyin:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Bu, `led_on` değerini ışığın 300'den düşük olup olmamasına bağlı olarak true veya false olarak ayarlayan bir JSON iletisini komut konusuna gönderir. Işık 300'den düşükse cihazın LED'i yakmasını bildirmek için true gönderilir.

1. Kodu önceki gibi çalıştırın

1. Fiziksel veya sanal cihazınızın algıladığı ışık düzeylerini değiştirin. Alınan iletiler ve gönderilen komutlar terminale yazılacaktır:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri ve komutlar ayrı ayrı tek bir konu üzerinden gönderilir. Bu, birden fazla cihazdan gelen telemetrinin aynı telemetri konusunda, birden fazla cihaza gönderilen komutların da aynı komutlar konusunda görüneceği anlamına gelir. Belirli bir cihaza komut göndermek isterseniz, benzersiz bir cihaz kimliğiyle adlandırılmış birden fazla konu kullanabilirsiniz; örneğin `/commands/device1`, `/commands/device2`. Böylece bir cihaz yalnızca kendisine gönderilen iletileri dinleyebilir.

> 💁 Bu kodu [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) klasöründe bulabilirsiniz.

### IoT cihazında komutları işleme

Artık sunucudan komutlar gönderildiğine göre, bunları işlemek ve LED'i kontrol etmek için IoT cihazına kod ekleyebilirsiniz.

MQTT aracısından gelen komutları dinlemek için aşağıdaki ilgili adımı izleyin:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-commands.md)

Bu kod yazılıp çalıştırıldıktan sonra ışık düzeylerini değiştirmeyi deneyin. Sunucudan ve cihazdan gelen çıktıyı izleyin ve ışık düzeylerini değiştirirken LED'i gözlemleyin.

### Bağlantı kaybı

Bir bulut hizmetinin çevrimdışı olan bir IoT cihazına komut göndermesi gerekiyorsa ne yapmalıdır? Yine, yanıt duruma bağlıdır.

En yeni komut önceki bir komutu geçersiz kılıyorsa, önceki komutlar muhtemelen göz ardı edilebilir. Bulut hizmeti ısıtmayı açma komutu gönderip ardından kapatma komutu gönderirse açma komutu göz ardı edilebilir ve yeniden gönderilmesi gerekmez.

Komutların sırayla işlenmesi gerekiyorsa, örneğin bir robot kolunu yukarı hareket ettirip ardından kavrayıcıyı kapatma komutlarında olduğu gibi, bağlantı yeniden kurulduğunda komutlar sırayla gönderilmelidir.

✅ Gerekirse cihaz veya sunucu kodu, komutların MQTT üzerinden her zaman sırayla gönderilmesini ve işlenmesini nasıl sağlayabilir?

---

## 🚀 Meydan okuma

Son üç derste verilen meydan okuma, evinizde, okulunuzda veya iş yerinizde bulunan olabildiğince çok IoT cihazını listelemek; bunların mikrodenetleyiciler, tek kartlı bilgisayarlar ya da ikisinin bir karışımı üzerine kurulup kurulmadığına karar vermek ve hangi algılayıcıları ve aktüatörleri kullandıklarını düşünmekti.

Bu cihazlar için hangi iletileri gönderip alabileceklerini düşünün. Hangi telemetriyi gönderiyorlar? Hangi iletileri veya komutları alabilirler? Sizce güvenliler mi?

## Ders sonrası testi

[Ders sonrası testi](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Gözden geçirme ve bireysel çalışma

MQTT hakkında daha fazlasını [MQTT Wikipedia sayfasında okuyun.](https://wikipedia.org/wiki/MQTT).

Kendiniz bir MQTT broker'ı çalıştırmayı deneyin, bunu [Mosquitto](https://www.mosquitto.org) kullanarak ve IoT cihazınızdan ve sunucu kodunuzdan ona bağlanın.

> 💁 İpucu - Mosquitto varsayılan olarak anonim bağlantılara izin vermez (yani kullanıcı adı ve parola olmadan bağlanmaya), ayrıca çalıştığı bilgisayarın dışından gelen bağlantılara da izin vermez.
> Bunu bir [`mosquitto.conf` yapılandırma dosyası](https://www.mosquitto.org/man/mosquitto-conf-5.html) ile, aşağıdakileri ekleyerek düzeltebilirsiniz:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Ödev

[MQTT'yi diğer iletişim protokolleriyle karşılaştırın ve aralarındaki farkları belirtin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
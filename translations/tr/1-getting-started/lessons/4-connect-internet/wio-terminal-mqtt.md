# Gece lambanızı İnternet üzerinden kontrol edin - Wio Terminal

IoT cihazının iletişim kuracak şekilde kodlanması gerekir: *test.mosquitto.org* ışık sensörünün ölçtüğü değerleri MQTT kullanarak telemetri olarak göndermek ve LED'i kontrol etmek için komutlar almak üzere.

Dersin bu bölümünde Wio Terminal'inizi bir MQTT aracısına bağlayacaksınız.

## WiFi ve MQTT Arduino kütüphanelerini yükleyin

MQTT aracısıyla iletişim kurmak için Wio Terminal'deki WiFi yongasını kullanacak ve MQTT ile iletişim kuracak bazı Arduino kütüphanelerini yüklemeniz gerekir. Arduino cihazları için geliştirme yaparken, açık kaynak kodu içeren ve çok çeşitli işlevler sunan birçok kütüphaneden yararlanabilirsiniz. Seeed, Wio Terminal'in WiFi üzerinden iletişim kurmasını sağlayan kütüphaneler yayımlar. Diğer geliştiriciler de MQTT aracılarıyla iletişim kurmak için kütüphaneler yayımlamıştır; siz de cihazınızda bu kütüphaneleri kullanacaksınız.

Bu kütüphaneler, PlatformIO'ya otomatik olarak aktarılabilen ve cihazınız için derlenebilen kaynak kodu olarak sağlanır. Böylece, kütüphane için gereken özel donanıma sahip olduğu varsayımıyla, Arduino çerçevesini destekleyen tüm cihazlarda Arduino kütüphaneleri çalışır. Seeed WiFi kütüphaneleri gibi bazı kütüphaneler belirli donanımlara özeldir.

Kütüphaneler genel olarak yüklenip gerektiğinde derlenebilir ya da belirli bir projeye yüklenebilir. Bu görevde kütüphaneler projeye yüklenecektir.

✅ Kütüphane yönetimi, kütüphaneleri bulma ve yükleme hakkında daha fazla bilgiyi şu belgelerde bulabilirsiniz: [PlatformIO kütüphane belgeleri](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Görev - WiFi ve MQTT Arduino kütüphanelerini yükleyin

Arduino kütüphanelerini yükleyin.

1. VS Code'da gece lambası projesini açın.

1. Aşağıdakini dosyanın sonuna ekleyin `platformio.ini` dosyasına:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Bu, Seeed WiFi kütüphanelerini içe aktarır. Şu `@ <number>` sözdizimi, kütüphanenin belirli bir sürüm numarasını belirtir.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Aşağıdakini şuraya ekleyin: `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Bu, [PubSubClient](https://github.com/knolleary/pubsubclient), bir Arduino MQTT istemcisini içe aktarır

## WiFi'ye bağlanın

Artık Wio Terminal WiFi'ye bağlanabilir.

### Görev - WiFi'ye bağlanın

Wio Terminal'i WiFi'ye bağlayın.

1. Şu klasörde yeni bir dosya oluşturun: `src` adlı `config.h`. Bunu, `src` klasörünü ya da `main.cpp` içindeki dosyayı seçip **Yeni dosya** düğmesine tıklayarak yapabilirsiniz. Bu düğme yalnızca imleciniz gezginin üzerindeyken görünür.

    ![Yeni dosya düğmesi](../../../../../translated_images/tr/vscode-new-file-button.182702340fe6723c.webp)

1. WiFi kimlik bilgileriniz için sabitleri tanımlamak üzere bu dosyaya aşağıdaki kodu ekleyin:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Şunu değiştirin: `<SSID>` WiFi ağınızın SSID'siyle. Şunu değiştirin: `<PASSWORD>` WiFi parolanızla.

1. Şu dosyayı açın: `main.cpp` dosyasını

1. Aşağıdaki `#include` yönergeleri dosyanın en üstüne ekleyin:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Bu, daha önce eklediğiniz kütüphanelerin yanı sıra yapılandırma başlık dosyası için de başlık dosyalarını içerir. PlatformIO'ya kütüphanelerdeki kodu dahil etmesini bildirmek için bu başlık dosyaları gereklidir. Bu başlık dosyalarını açıkça eklemezseniz bazı kodlar derlemeye dahil edilmez ve derleyici hataları alırsınız.

1. Aşağıdaki kodu şu işlevin üstüne ekleyin: `setup` işlevinin:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Bu kod, cihaz WiFi'ye bağlanana kadar döngüye girer ve yapılandırma başlık dosyasındaki SSID ile parolayı kullanarak bağlanmayı dener.

1. Bu işlevi şu işlevin sonuna, `setup` işlevinin, pinler yapılandırıldıktan sonra en altına çağıran bir satır ekleyin.

    ```cpp
    connectWiFi();
    ```

1. WiFi bağlantısının çalıştığını kontrol etmek için bu kodu cihazınıza yükleyin. Seri Monitör'de aşağıdakini görmeniz gerekir.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT'ye bağlanın

Wio Terminal WiFi'ye bağlandıktan sonra MQTT aracısına bağlanabilir.

### Görev - MQTT'ye bağlanın

MQTT aracısına bağlanın.

1. MQTT aracısının bağlantı ayrıntılarını tanımlamak için aşağıdaki kodu dosyanın sonuna ekleyin: `config.h` dosyasının sonuna ekleyerek MQTT aracısının bağlantı ayrıntılarını tanımlayın:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Şunu değiştirin: `<ID>` bu cihaz istemcisinin adı olarak ve daha sonra cihazın yayımladığı ve abone olduğu konular için kullanılacak benzersiz bir kimlikle. *test.mosquitto.org* aracısı herkese açıktır ve bu görevi yapan diğer öğrenciler de dahil olmak üzere birçok kişi tarafından kullanılır. Benzersiz bir MQTT istemci adı ve konu adları kullanmak, kodunuzun başkalarının kodlarıyla çakışmamasını sağlar. Bu görevin ilerleyen bölümlerinde sunucu kodunu oluştururken de bu kimliğe ihtiyacınız olacak.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Şu dosyayı açın: `main.cpp` dosyasını açın ve aşağıdaki kodu şu işlevin altına `connectWiFi` işlevinin ve şu işlevin üstüne ekleyin: `setup` işlevinin:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Bu kod, Wio Terminal WiFi kütüphanelerini kullanarak bir WiFi istemcisi oluşturur ve bunu bir MQTT istemcisi oluşturmak için kullanır.

1. Bu kodun altına aşağıdakini ekleyin:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Bu işlev, MQTT aracısına olan bağlantıyı sınar ve bağlantı yoksa yeniden bağlanır. Bağlantı yokken sürekli döngüye girer ve yapılandırma başlık dosyasında tanımlanan benzersiz istemci adını kullanarak bağlanmayı dener.

    If the connection fails, it retries after 5 seconds.

1. Aşağıdaki kodu şu işlevin altına ekleyin: `reconnectMQTTClient` işlevinin:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Bu kod, istemci için MQTT aracısını ayarlar ve mesaj alındığında çağrılacak geri çağırma işlevini de tanımlar. Ardından aracıya bağlanmayı dener.

1. Şu işlevi çağırın: `createMQTTClient` işlevini şu işlevin içinde `setup` WiFi bağlandıktan sonra.

1. Şu işlevin tamamını `loop` aşağıdakilerle değiştirin:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Bu kod önce MQTT aracısına yeniden bağlanır. Bu bağlantılar kolayca kesilebilir; bu nedenle bağlantıyı düzenli olarak kontrol edip gerekirse yeniden kurmakta fayda vardır. Ardından MQTT istemcisindeki `loop` yöntemini çağırarak abone olunan konuya gelen mesajları işler. Bu uygulama tek iş parçacıklıdır; dolayısıyla mesajlar arka plan iş parçacığında alınamaz. Bu nedenle ana iş parçacığında, ağ bağlantısında bekleyen mesajları işlemek için zaman ayrılmalıdır.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Kodu Wio Terminal'inize yükleyin ve cihazın WiFi'ye ve MQTT'ye bağlandığını görmek için Seri Monitör'ü kullanın.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> Bu kodu şu klasörde bulabilirsiniz: [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) klasöründe.

😀 Cihazınızı bir MQTT aracısına başarıyla bağladınız.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
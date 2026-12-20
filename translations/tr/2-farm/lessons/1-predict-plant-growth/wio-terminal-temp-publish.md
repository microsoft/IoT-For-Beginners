# Sıcaklığı yayımlama - Wio Terminal

Bu ders bölümünde, Wio Terminal tarafından algılanan sıcaklık değerlerini MQTT üzerinden yayımlayacaksınız; böylece bu değerler daha sonra GDD hesaplamak için kullanılabilir.

## Sıcaklığı yayımlama

Sıcaklık okunduktan sonra, değerleri okuyup GDD hesaplamasında kullanılmak üzere saklayacak bir sunucu koduna MQTT üzerinden yayımlanabilir. Mikrodenetleyiciler kutudan çıktığı hâliyle zamanı İnternet'ten okumaz ve gerçek zamanlı saatle takip etmez; gerekli donanıma sahip olduğu varsayımıyla, cihazın bunu yapacak şekilde programlanması gerekir.

Bu derste işleri basitleştirmek için sensör verileriyle birlikte zaman gönderilmeyecek; bunun yerine sunucu kodu, mesajları aldığında zamanı sonradan ekleyebilir.

### Görev

Cihazı sıcaklık verilerini yayımlayacak şekilde programlayın.

1. Şunu açın: `temperature-sensor` Wio Terminal projesini

1. MQTT'ye bağlanmak ve telemetri göndermek için 4. derste uyguladığınız adımları tekrarlayın. Aynı herkese açık Mosquitto aracısını kullanacaksınız.

    Bunun için izlenecek adımlar:

    - Seeed WiFi ve MQTT kütüphanelerini `.ini` dosyasına ekleyin
    - WiFi'ye bağlanmak için yapılandırma dosyasını ve kodu ekleyin
    - MQTT aracısına bağlanmak için kodu ekleyin
    - Telemetri yayımlamak için kodu ekleyin

    > ⚠️ Gerekirse [MQTT'ye bağlanma talimatlarına](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) ve [telemetri gönderme talimatlarına](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) başvurmak için 4. derse bakın.

1. ... öğesinin `CLIENT_NAME` ... başlık dosyasındaki `config.h` bu projeye uygun olduğundan emin olun:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Telemetri için, bir ışık değeri göndermek yerine, DHT sensöründen okunan sıcaklık değerini JSON belgesindeki ... adlı bir özellikte gönderin: `temperature` ... işlevini `loop` ... dosyasında değiştirerek `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Sıcaklık değerinin çok sık okunması gerekmez; kısa sürede fazla değişmeyeceğinden, `delay` ... içindeki `loop` işlevdeki ... değerini 10 dakika olarak ayarlayın:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` işlevi zamanı milisaniye cinsinden alır; bu nedenle değerin okunmasını kolaylaştırmak için bir hesaplamanın sonucu iletilir. Bir saniyede 1.000 ms, bir dakikada 60 sn olduğundan, 10 × (bir dakikadaki 60 sn) × (bir saniyedeki 1.000 ms) 10 dakikalık bir gecikme sağlar.

1. Bunu Wio Terminal'inize yükleyin ve MQTT aracısına gönderilen sıcaklığı görmek için seri monitörü kullanın.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Bu kodu şu [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) klasöründe bulabilirsiniz.

😀 Sıcaklığı cihazınızdan telemetri olarak başarıyla yayımladınız.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
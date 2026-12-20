# Gece lambanızı İnternet üzerinden kontrol edin - Wio Terminal

Bu ders bölümünde, Wio Terminal'inizden MQTT aracısına ışık seviyelerini içeren telemetri göndereceksiniz.

## JSON Arduino kitaplıklarını yükleyin

MQTT üzerinden ileti göndermenin yaygın bir yolu JSON kullanmaktır. JSON belgelerini okumayı ve yazmayı kolaylaştıran bir Arduino JSON kitaplığı vardır.

### Görev

Arduino JSON kitaplığını yükleyin.

1. VS Code'da gece lambası projesini açın.

1. Aşağıdakini, `lib_deps` listesine ek bir satır olarak `platformio.ini` dosyasına ekleyin:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Bu, [ArduinoJson](https://arduinojson.org)adlı bir Arduino JSON kitaplığını içe aktarır.

## Telemetriyi yayımlayın

Sonraki adım, telemetri içeren bir JSON belgesi oluşturup bunu MQTT aracısına göndermektir.

### Görev - telemetriyi yayımlayın

Telemetriyi MQTT aracısına yayımlayın.

1. Aşağıdaki kodu `config.h` dosyasının en altına ekleyerek MQTT aracısı için telemetri konu adını tanımlayın:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Bu `CLIENT_TELEMETRY_TOPIC` cihazın ışık seviyelerini yayımlayacağı konudur.

1. Dosyayı açın: `main.cpp` dosyasını açın

1. Aşağıdaki `#include` yönergesini dosyanın en üstüne ekleyin:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Aşağıdaki kodu `loop` işlevinin içine, hemen öncesine ekleyin: `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Bu kod, ışık seviyesini okur ve bu seviyeyi içeren bir JSON belgesini ArduinoJson kullanarak oluşturur. Ardından bu belge bir dizgeye serileştirilir ve MQTT istemcisi tarafından telemetri MQTT konusunda yayımlanır.

1. Kodu Wio Terminal'inize yükleyin ve MQTT aracısına gönderilen ışık seviyelerini görmek için Seri Monitör'ü kullanın.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) klasöründe.

😀 Cihazınızdan telemetriyi başarıyla gönderdiniz.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
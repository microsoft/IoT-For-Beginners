# Sıcaklığı yayımlama - Sanal IoT Donanımı ve Raspberry Pi

Dersin bu bölümünde, Raspberry Pi veya Sanal IoT Aygıtı tarafından algılanan sıcaklık değerlerini MQTT üzerinden yayımlayacaksınız. Böylece bu değerler daha sonra GDD hesaplamak için kullanılabilir.

## Sıcaklığı yayımlama

Sıcaklık okunduktan sonra, değerleri okuyacak ve GDD hesaplamasında kullanılmak üzere saklayacak bir miktar “sunucu” koduna MQTT üzerinden yayımlanabilir.

### Görev - sıcaklığı yayımlama

Aygıtı, sıcaklık verilerini yayımlayacak şekilde programlayın.

1. Açın `temperature-sensor` projesini, henüz açık değilse

1. MQTT’ye bağlanmak ve telemetri göndermek için 4. derste yaptığınız adımları tekrarlayın. Aynı genel kullanıma açık Mosquitto aracısını kullanacaksınız.

    Bunun için gereken adımlar şunlardır:

    - MQTT pip paketini ekleyin
    - MQTT aracısına bağlanacak kodu ekleyin
    - Telemetri yayımlayacak kodu ekleyin

    > ⚠️ Gerekirse 4. dersteki [MQTT’ye bağlanma talimatlarına](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) ve [telemetri gönderme talimatlarına](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) bakın.

1. Şundan emin olun: `client_name` bu projenin adını yansıtsın:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Telemetri için, ışık değeri göndermek yerine DHT sensöründen okunan sıcaklık değerini JSON belgesinde şu adlı bir özellikte gönderin `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Sıcaklık değerinin çok sık okunması gerekmez; kısa sürede fazla değişmez, bu nedenle `time.sleep` değerini 10 dakikaya ayarlayın:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` işlev zamanı saniye cinsinden alır. Bu nedenle değerin okunmasını kolaylaştırmak için bir hesaplamanın sonucu olarak aktarılır. Bir dakika 60 saniyedir; dolayısıyla 10 × (bir dakikadaki 60 saniye) 10 dakikalık bir gecikme sağlar.

1. Kodu, ödevin önceki bölümündeki kodu çalıştırdığınız şekilde çalıştırın. Sanal bir IoT aygıtı kullanıyorsanız CounterFit uygulamasının çalıştığından ve nem ile sıcaklık sensörlerinin doğru pinlere oluşturulduğundan emin olun.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Bu kodu şurada bulabilirsiniz: [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) klasöründe veya [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) klasöründe.

😀 Aygıtınızdan sıcaklığı telemetri olarak başarıyla yayımladınız.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# İnternet Üzerinden Gece Lambanızı Kontrol Edin - Sanal IoT Donanımı ve Raspberry Pi

Dersin bu bölümünde, Raspberry Pi'nizden veya sanal IoT cihazınızdan ışık seviyelerini içeren telemetriyi bir MQTT aracısına göndereceksiniz.

## Telemetri yayımlama

Sonraki adım, telemetri içeren bir JSON belgesi oluşturup bunu MQTT aracısına göndermektir.

### Görev

MQTT aracısına telemetri yayımlayın.

1. VS Code'da gece lambası projesini açın.

1. Sanal IoT cihazı kullanıyorsanız, terminalde sanal ortamın çalıştığından emin olun. Raspberry Pi kullanıyorsanız sanal ortam kullanmayacaksınız.

1. Aşağıdaki içe aktarmayı `app.py` dosyasının en üstüne ekleyin:

    ```python
    import json
    ```

    Bu `json` kitaplığı, telemetriyi JSON belgesi olarak kodlamak için kullanılır.

1. Aşağıdakini `client_name` bildiriminden sonra ekleyin:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Bu `client_telemetry_topic` cihazın ışık seviyelerini yayımlayacağı MQTT konusudur.

1. Dosyanın sonundaki `while True:` döngüsünün içeriğini aşağıdakilerle değiştirin:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Bu kod, ışık seviyesini bir JSON belgesine dönüştürür ve MQTT aracısına yayımlar. Ardından, mesajların gönderilme sıklığını azaltmak için bekler.

1. Kodu, ödevin önceki bölümündeki kodu çalıştırdığınız şekilde çalıştırın. Sanal IoT cihazı kullanıyorsanız CounterFit uygulamasının çalıştığından ve ışık sensörünün ve LED'in doğru pinlerde oluşturulduğundan emin olun.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Bu kodu [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) klasöründe veya [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) klasöründe bulabilirsiniz.

😀 Cihazınızdan başarıyla telemetri gönderdiniz.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
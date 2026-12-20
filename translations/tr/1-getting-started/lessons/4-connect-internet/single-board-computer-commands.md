# Gece lambanızı İnternet üzerinden kontrol edin - Sanal IoT Donanımı ve Raspberry Pi

Bu ders bölümünde, MQTT aracısından Raspberry Pi'nize veya sanal IoT cihazınıza gönderilen komutlara abone olacaksınız.

## Komutlara abone olma

Sonraki adım, MQTT aracısından gönderilen komutlara abone olmak ve bunlara yanıt vermektir.

### Görev

Komutlara abone olun.

1. VS Code'da gece lambası projesini açın.

1. Sanal IoT cihazı kullanıyorsanız terminalde sanal ortamın çalıştığından emin olun. Raspberry Pi kullanıyorsanız sanal ortam kullanmayacaksınız.

1. Aşağıdaki kodu şu tanımların hemen arkasına ekleyin: `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Bu `server_command_topic` cihazın LED komutlarını almak için abone olacağı MQTT konusudur.

1. Aşağıdaki kodu ana döngünün hemen üstüne, şu satırın arkasına ekleyin: `mqtt_client.loop_start()` satırı:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Bu kod, `handle_command`, bir iletiyi JSON belgesi olarak okuyan ve `led_on` özelliğinin değerini arayan bir işlev tanımlar. Değer `True` olarak ayarlanmışsa LED yakılır, aksi takdirde söndürülür.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Kodu, ödevin önceki bölümündeki kodu çalıştırdığınız şekilde çalıştırın. Sanal IoT cihazı kullanıyorsanız CounterFit uygulamasının çalıştığından ve ışık sensörüyle LED'in doğru pinlerde oluşturulduğundan emin olun.

1. Fiziksel veya sanal cihazınızın algıladığı ışık düzeylerini ayarlayın. Alınan iletiler ve gönderilen komutlar terminale yazılır. Işık düzeyine bağlı olarak LED de yakılıp söndürülür.

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) klasöründe veya şu [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) klasöründe.

😀 Cihazınızı, MQTT aracısından gelen komutlara yanıt verecek şekilde başarıyla programladınız.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
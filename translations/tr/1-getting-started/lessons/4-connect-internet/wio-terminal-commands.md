# Gece lambanızı İnternet üzerinden kontrol edin - Wio Terminal

Bu ders bölümünde, MQTT aracısından Wio Terminal'inize gönderilen komutlara abone olacaksınız.

## Komutlara abone olma

Sonraki adım, MQTT aracısından gönderilen komutlara abone olmak ve bunlara yanıt vermektir.

### Görev

Komutlara abone olun.

1. VS Code'da gece lambası projesini açın.

1. Aşağıdaki kodu `config.h` dosyasının en altına ekleyerek komutlar için konu adını tanımlayın:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Bu `SERVER_COMMAND_TOPIC` cihazın LED komutlarını almak için abone olacağı konu başlığıdır.

1. Aşağıdaki satırı `reconnectMQTTClient` fonksiyonunun sonuna ekleyerek MQTT istemcisi yeniden bağlandığında komut konusuna abone olun:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Aşağıdaki kodu `reconnectMQTTClient` fonksiyonunun altına ekleyin.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Bu işlev, istemci sunucudan bir ileti aldığında MQTT istemcisinin çağıracağı geri çağırım işlevi olacaktır.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Aşağıdaki kodu `createMQTTClient` fonksiyonuna ekleyin:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Bu kod, `clientCallback` öğesini MQTT aracısından bir ileti alındığında çağrılacak geri çağırım olarak ayarlar.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Kodu Wio Terminal'inize yükleyin ve MQTT aracısına gönderilen ışık düzeylerini görmek için Seri Monitör'ü kullanın.

1. Fiziksel veya sanal cihazınızın algıladığı ışık düzeylerini ayarlayın. Terminalde iletilerin alındığını ve komutların gönderildiğini göreceksiniz. Ayrıca ışık düzeyine bağlı olarak LED'in açılıp kapandığını da göreceksiniz.

> Bu kodu şu konumda bulabilirsiniz: [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) klasöründe.

😀 Cihazınızı MQTT aracısından gelen komutlara yanıt verecek şekilde başarıyla kodladınız.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
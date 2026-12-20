# Kontrolin ang ilaw-panggabi mo sa Internet - Wio Terminal

Sa bahaging ito ng aralin, magsu-subscribe ka sa mga command na ipinapadala mula sa isang MQTT broker papunta sa Wio Terminal mo.

## Mag-subscribe sa mga command

Ang susunod na hakbang ay mag-subscribe sa mga command na ipinapadala mula sa MQTT broker at tumugon sa mga ito.

### Gawain

Mag-subscribe sa mga command.

1. Buksan ang proyekto ng ilaw-panggabi sa VS Code.

1. Idagdag ang sumusunod na code sa dulo ng `config.h` file upang tukuyin ang pangalan ng topic para sa mga command:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Ang `SERVER_COMMAND_TOPIC` ang topic kung saan mag-su-subscribe ang device para makatanggap ng mga LED command.

1. Idagdag ang sumusunod na linya sa dulo ng `reconnectMQTTClient` function upang mag-subscribe sa topic ng command kapag muling kumonekta ang MQTT client:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Idagdag ang sumusunod na code sa ibaba ng `reconnectMQTTClient` function.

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

    Ang function na ito ang magiging callback na tatawagin ng MQTT client kapag nakatanggap ito ng mensahe mula sa server.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Idagdag ang sumusunod na code sa `createMQTTClient` function:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Itinatakda ng code na ito ang `clientCallback` bilang callback na tatawagin kapag may natanggap na mensahe mula sa MQTT broker.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. I-upload ang code sa Wio Terminal mo, at gamitin ang Serial Monitor para makita ang mga antas ng liwanag na ipinapadala sa MQTT broker.

1. Baguhin ang mga antas ng liwanag na natutukoy ng pisikal o virtual mong device. Makakakita ka ng mga mensaheng natatanggap at mga command na ipinapadala sa terminal. Makikita mo rin ang LED na bumubukas at namamatay depende sa antas ng liwanag.

> 💁 Makikita mo ang code na ito sa [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) na folder.

😀 Matagumpay mong na-program ang device mo para tumugon sa mga command mula sa isang MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Upravljajte nočno lučko prek interneta – Wio Terminal

V tem delu lekcije se boste naročili na ukaze, poslane iz posrednika MQTT v napravo Wio Terminal.

## Naročanje na ukaze

Naslednji korak je, da se naročite na ukaze, poslane iz posrednika MQTT, in se nanje odzovete.

### Naloga

Naročite se na ukaze.

1. Odprite projekt nočne lučke v VS Code.

1. Dodajte naslednjo kodo na konec `config.h` datoteke, da določite ime teme za ukaze:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Spremenljivka `SERVER_COMMAND_TOPIC` je tema, na katero se bo naprava naročila, da bo prejemala ukaze za LED-diode.

1. Dodajte naslednjo vrstico na konec `reconnectMQTTClient` funkcije, da se naročite na temo ukazov, ko se odjemalec MQTT znova poveže:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Dodajte naslednjo kodo pod `reconnectMQTTClient` funkcijo.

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

    Ta funkcija bo povratni klic, ki ga bo odjemalec MQTT poklical, ko prejme sporočilo s strežnika.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Dodajte naslednjo kodo v `createMQTTClient` funkcijo:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Ta koda nastavi `clientCallback` kot povratni klic, ki se pokliče, ko je prejeto sporočilo iz posrednika MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Naložite kodo v napravo Wio Terminal in z zaporednim monitorjem preverite ravni svetlobe, poslane posredniku MQTT.

1. Prilagodite ravni svetlobe, ki jih zazna vaša fizična ali navidezna naprava. V terminalu boste videli prejeta sporočila in poslane ukaze. Videli boste tudi, kako se LED prižiga in ugaša glede na raven svetlobe.

> 💁 To kodo najdete v [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) mapi.

😀 Uspešno ste sprogramirali napravo, da se odziva na ukaze posrednika MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
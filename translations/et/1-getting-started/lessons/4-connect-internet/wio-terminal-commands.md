# Juhi oma öölampi Interneti kaudu – Wio Terminal

Selles õppetunni osas tellid MQTT-vahendajalt Wio Terminalile saadetavaid käske.

## Käskude tellimine

Järgmine samm on tellida MQTT-vahendajalt saadetavad käsud ja neile reageerida.

### Ülesanne

Telli käske.

1. Ava VS Code’is öölambi projekt.

1. Lisa järgmine kood faili `config.h` lõppu, et määratleda käskude teema nimi:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Muutuja `SERVER_COMMAND_TOPIC` on teema, mille seade tellib LED-käskude saamiseks.

1. Lisa järgmine rida funktsiooni `reconnectMQTTClient` lõppu, et tellida MQTT-kliendi taasühendamisel käskude teema:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Lisa järgmine kood funktsiooni `reconnectMQTTClient` alla.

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

    See funktsioon on tagasihelistusfunktsioon, mille MQTT-klient kutsub välja, kui saab serverilt sõnumi.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Lisa järgmine kood funktsiooni `createMQTTClient` sisse:

    ```cpp
    client.setCallback(clientCallback);
    ```

    See kood seab muutuja `clientCallback` sõnumi saabumisel MQTT-vahendajalt väljakutsutavaks tagasihelistusfunktsiooniks.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Laadi kood oma Wio Terminalisse ja vaata jadapordi monitori abil MQTT-vahendajale saadetavaid valgustasemeid.

1. Muuda füüsilise või virtuaalse seadme tuvastatavaid valgustasemeid. Näed terminalis vastuvõetud sõnumeid ja saadetud käske. Samuti näed, kuidas LED vastavalt valgustasemele sisse ja välja lülitub.

> 💁 Selle koodi leiad [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) kaustast.

😀 Oled edukalt programmeerinud oma seadme MQTT-vahendaja käskudele reageerima.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
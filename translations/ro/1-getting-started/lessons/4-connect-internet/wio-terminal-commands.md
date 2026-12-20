# Controlează-ți lumina de veghe prin Internet - Wio Terminal

În această parte a lecției, te vei abona la comenzile trimise de un broker MQTT către Wio Terminal.

## Abonează-te la comenzi

Următorul pas este să te abonezi la comenzile trimise de brokerul MQTT și să le răspunzi.

### Sarcină

Abonează-te la comenzi.

1. Deschide proiectul nightlight în VS Code.

1. Adaugă următorul cod la sfârșitul fișierului `config.h` pentru a defini numele subiectului pentru comenzi:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Variabila `SERVER_COMMAND_TOPIC` este subiectul la care dispozitivul se va abona pentru a primi comenzi pentru LED.

1. Adaugă următoarea linie la sfârșitul funcției `reconnectMQTTClient` pentru a te abona la subiectul comenzilor atunci când clientul MQTT se reconectează:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Adaugă următorul cod sub funcția `reconnectMQTTClient` .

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

    Această funcție va fi funcția callback pe care clientul MQTT o va apela atunci când primește un mesaj de la server.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Adaugă următorul cod în funcția `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Acest cod configurează `clientCallback` ca funcție de callback, care va fi apelată când se primește un mesaj de la brokerul MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Încarcă codul pe Wio Terminal și folosește Serial Monitor pentru a vedea nivelurile de lumină trimise către brokerul MQTT.

1. Ajustează nivelurile de lumină detectate de dispozitivul fizic sau virtual. Vei vedea în terminal mesajele recepționate și comenzile trimise. Vei vedea, de asemenea, LED-ul aprinzându-se și stingându-se în funcție de nivelul de lumină.

> 💁 Poți găsi acest cod în [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) folder.

😀 Ai programat cu succes dispozitivul să răspundă la comenzile unui broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
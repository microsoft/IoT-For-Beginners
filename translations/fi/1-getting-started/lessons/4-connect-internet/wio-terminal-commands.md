# Ohjaa yövaloasi Internetin kautta – Wio Terminal

Tässä oppitunnin osassa tilaat MQTT-välittäjältä Wio Terminal -laitteellesi lähetettäviä komentoja.

## Tilaa komentoja

Seuraavaksi tilaat MQTT-välittäjältä lähetettäviä komentoja ja reagoit niihin.

### Tehtävä

Tilaa komentoja.

1. Avaa yövaloprojekti VS Codessa.

1. Lisää seuraava koodi tiedoston `config.h` loppuun määrittääksesi komentojen aiheen:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Vakio `SERVER_COMMAND_TOPIC` on aihe, johon laite tilaa vastaanottaakseen LED-komentoja.

1. Lisää seuraava rivi `reconnectMQTTClient` funktion loppuun tilataksesi komentoaiheen uudelleen, kun MQTT-asiakas muodostaa yhteyden uudelleen:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Lisää seuraava koodi `reconnectMQTTClient` funktion alapuolelle.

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

    Tämä funktio toimii takaisinkutsuna, jota MQTT-asiakas kutsuu vastaanottaessaan viestin palvelimelta.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Lisää seuraava koodi `createMQTTClient` funktioon:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Tämä koodi asettaa `clientCallback` kutsuttavaksi takaisinkutsuksi, kun viesti vastaanotetaan MQTT-välittäjältä.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Lataa koodi Wio Terminal -laitteeseesi ja tarkastele Serial Monitorissa MQTT-välittäjälle lähetettäviä valotasoja.

1. Muuta fyysisen tai virtuaalisen laitteesi havaitsemia valotasoja. Näet päätelaitteessa vastaanotettavia viestejä ja lähetettäviä komentoja. Näet myös LED-valon syttyvän ja sammuvan valotason mukaan.

> 💁 Tämä koodi löytyy [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) -kansiosta.

😀 Olet onnistuneesti ohjelmoinut laitteesi reagoimaan MQTT-välittäjältä tuleviin komentoihin.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
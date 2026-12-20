# Upravljajte noćnom svjetiljkom putem interneta – Wio Terminal

U ovom dijelu lekcije pretplatit ćete se na naredbe koje MQTT broker šalje vašem uređaju Wio Terminal.

## Pretplata na naredbe

Sljedeći je korak pretplatiti se na naredbe koje šalje MQTT broker i reagirati na njih.

### Zadatak

Pretplatite se na naredbe.

1. Otvorite projekt noćne svjetiljke u VS Codeu.

1. Dodajte sljedeći kôd na kraj datoteke `config.h` kako biste definirali naziv teme za naredbe:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Varijabla `SERVER_COMMAND_TOPIC` tema je na koju će se uređaj pretplatiti kako bi primao naredbe za LED.

1. Dodajte sljedeći redak na kraj funkcije `reconnectMQTTClient` kako biste se pretplatili na temu naredbi kada se MQTT klijent ponovno poveže:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Dodajte sljedeći kôd ispod funkcije `reconnectMQTTClient` .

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

    Ova će funkcija biti povratni poziv koji će MQTT klijent pozvati kada primi poruku od poslužitelja.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Dodajte sljedeći kôd u funkciju `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Ovaj kôd postavlja `clientCallback` kao funkciju povratnog poziva koja će se pozvati kada se primi poruka od MQTT brokera.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Prenesite kôd na svoj Wio Terminal i pomoću serijskog monitora pogledajte razine osvijetljenosti koje se šalju MQTT brokeru.

1. Prilagodite razine osvijetljenosti koje otkriva vaš fizički ili virtualni uređaj. U terminalu ćete vidjeti primljene poruke i poslane naredbe. Vidjet ćete i kako se LED uključuje i isključuje ovisno o razini osvijetljenosti.

> 💁 Ovaj kôd možete pronaći u [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) mapi.

😀 Uspješno ste programirali uređaj da reagira na naredbe MQTT brokera.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
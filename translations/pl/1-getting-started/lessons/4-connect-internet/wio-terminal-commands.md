# Steruj lampką nocną przez Internet — Wio Terminal

W tej części lekcji zasubskrybujesz polecenia wysyłane z brokera MQTT do urządzenia Wio Terminal.

## Subskrybowanie poleceń

Następnym krokiem jest zasubskrybowanie poleceń wysyłanych z brokera MQTT i reagowanie na nie.

### Zadanie

Zasubskrybuj polecenia.

1. Otwórz projekt lampki nocnej w VS Code.

1. Dodaj poniższy kod na końcu pliku `config.h` , aby zdefiniować nazwę tematu dla poleceń:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Zmienna `SERVER_COMMAND_TOPIC` to temat, który urządzenie zasubskrybuje, aby odbierać polecenia dotyczące diody LED.

1. Dodaj poniższy wiersz na końcu `reconnectMQTTClient` funkcji, aby zasubskrybować temat poleceń po ponownym połączeniu klienta MQTT:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Dodaj poniższy kod poniżej `reconnectMQTTClient` funkcji.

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

    Ta funkcja będzie wywołaniem zwrotnym, które klient MQTT wywoła po otrzymaniu wiadomości z serwera.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Dodaj poniższy kod do `createMQTTClient` funkcji:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Ten kod ustawia `clientCallback` jako funkcję wywołania zwrotnego uruchamianą po odebraniu wiadomości z brokera MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Prześlij kod na urządzenie Wio Terminal i użyj monitora portu szeregowego, aby zobaczyć poziomy natężenia światła wysyłane do brokera MQTT.

1. Zmień poziomy natężenia światła wykrywane przez urządzenie fizyczne lub wirtualne. Zobaczysz w terminalu odbierane wiadomości i wysyłane polecenia. Zobaczysz też, jak dioda LED włącza się i wyłącza w zależności od natężenia światła.

> 💁 Ten kod znajdziesz w folderze [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Udało Ci się zaprogramować urządzenie tak, aby reagowało na polecenia z brokera MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
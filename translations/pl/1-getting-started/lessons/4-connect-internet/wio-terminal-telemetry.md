# Sterowanie lampką nocną przez Internet — Wio Terminal

W tej części lekcji wyślesz dane telemetryczne dotyczące poziomu natężenia światła z urządzenia Wio Terminal do brokera MQTT.

## Instalowanie bibliotek JSON dla Arduino

Popularnym sposobem wysyłania wiadomości przez MQTT jest użycie JSON. Dostępna jest biblioteka JSON dla Arduino, która ułatwia odczytywanie i zapisywanie dokumentów JSON.

### Zadanie

Zainstaluj bibliotekę Arduino JSON.

1. Otwórz projekt lampki nocnej w VS Code.

1. Dodaj poniższy wiersz jako dodatkowy wpis do `lib_deps` listy w pliku `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Importuje to [ArduinoJson](https://arduinojson.org), bibliotekę JSON dla Arduino.

## Publikowanie danych telemetrycznych

Następnym krokiem jest utworzenie dokumentu JSON z danymi telemetrycznymi i wysłanie go do brokera MQTT.

### Zadanie — publikowanie danych telemetrycznych

Opublikuj dane telemetryczne w brokerze MQTT.

1. Dodaj poniższy kod na końcu `config.h` pliku, aby zdefiniować nazwę tematu telemetrycznego dla brokera MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Nazwa `CLIENT_TELEMETRY_TOPIC` to temat, na który urządzenie będzie publikować poziomy natężenia światła.

1. Otwórz `main.cpp` plik

1. Dodaj poniższą `#include` dyrektywę na początku pliku:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Dodaj poniższy kod wewnątrz `loop` funkcji, tuż przed `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Ten kod odczytuje poziom natężenia światła i tworzy za pomocą ArduinoJson dokument JSON zawierający tę wartość. Następnie dokument jest serializowany do ciągu znaków i publikowany w temacie telemetrycznym MQTT przez klienta MQTT.

1. Wgraj kod na urządzenie Wio Terminal i użyj monitora portu szeregowego, aby zobaczyć poziomy natężenia światła wysyłane do brokera MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Ten kod znajdziesz w folderze [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Udało Ci się wysłać dane telemetryczne z urządzenia.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Publikowanie temperatury — Wio Terminal

W tej części lekcji opublikujesz przez MQTT wartości temperatury wykrywane przez Wio Terminal, aby można je było później wykorzystać do obliczenia GDD.

## Publikowanie temperatury

Po odczytaniu temperatury można ją opublikować przez MQTT, przekazując ją do kodu „serwera”, który odczyta wartości i zapisze je, aby były gotowe do wykorzystania przy obliczaniu GDD. Mikrokontrolery nie odczytują czasu z Internetu ani nie śledzą go za pomocą zegara czasu rzeczywistego od razu po uruchomieniu. Urządzenie trzeba zaprogramować, aby to robiło, zakładając, że ma wymagany sprzęt.

Aby uprościć tę lekcję, czas nie będzie wysyłany wraz z danymi z czujnika. Kod serwera może dodać go później, gdy otrzyma wiadomości.

### Zadanie

Zaprogramuj urządzenie tak, aby publikowało dane dotyczące temperatury.

1. Otwórz `temperature-sensor` projekt Wio Terminal

1. Powtórz kroki wykonane w lekcji 4, aby połączyć się z MQTT i wysyłać dane telemetryczne. Będziesz korzystać z tego samego publicznego brokera Mosquitto.

    Kroki są następujące:

    - Dodaj biblioteki Seeed WiFi i MQTT do `.ini` pliku
    - Dodaj plik konfiguracyjny i kod do łączenia się z WiFi
    - Dodaj kod do łączenia się z brokerem MQTT
    - Dodaj kod do publikowania danych telemetrycznych

    > ⚠️ W razie potrzeby skorzystaj z [instrukcji łączenia się z MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) oraz z [instrukcji wysyłania danych telemetrycznych](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) z lekcji 4.

1. Upewnij się, że `CLIENT_NAME` w pliku `config.h` nagłówkowym odzwierciedla ten projekt:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. W przypadku danych telemetrycznych zamiast wysyłać wartość natężenia światła, wyślij wartość temperatury odczytaną z czujnika DHT we właściwości dokumentu JSON o nazwie `temperature` zmieniając funkcję `loop` w `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Wartości temperatury nie trzeba odczytywać zbyt często — w krótkim czasie niewiele się zmieni, dlatego ustaw `delay` w `loop` funkcji na 10 minut:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funkcja `delay` przyjmuje czas w milisekundach, więc aby wartość była łatwiejsza do odczytania, podano wynik obliczenia. 1000 ms w sekundzie, 60 s w minucie, więc 10 × (60 s w minucie) × (1000 ms w sekundzie) daje 10-minutowe opóźnienie.

1. Wgraj to do Wio Terminal i użyj monitora portu szeregowego, aby sprawdzić temperaturę wysyłaną do brokera MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Ten kod znajdziesz w [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) folderze.

😀 Udało Ci się opublikować temperaturę z urządzenia jako dane telemetryczne.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Steruj swoją lampką nocną przez Internet — Wio Terminal

Urządzenie IoT należy zaprogramować tak, aby komunikowało się z *test.mosquitto.org* za pomocą MQTT, wysyłało dane telemetryczne z odczytem czujnika światła i odbierało polecenia sterujące diodą LED.

W tej części lekcji połączysz Wio Terminal z brokerem MQTT.

## Zainstaluj biblioteki Arduino do obsługi WiFi i MQTT

Aby komunikować się z brokerem MQTT, musisz zainstalować biblioteki Arduino, które pozwolą korzystać z układu WiFi w Wio Terminalu i komunikować się za pomocą MQTT. Podczas tworzenia oprogramowania dla urządzeń Arduino możesz korzystać z wielu bibliotek zawierających kod open source i udostępniających szeroki zakres funkcji. Seeed publikuje biblioteki dla Wio Terminala, które umożliwiają mu komunikację przez WiFi. Inni programiści opublikowali biblioteki do komunikacji z brokerami MQTT — użyjesz ich w swoim urządzeniu.

Biblioteki te są dostarczane jako kod źródłowy, który można automatycznie zaimportować do PlatformIO i skompilować dla urządzenia. Dzięki temu biblioteki Arduino będą działać na każdym urządzeniu obsługującym platformę Arduino, o ile ma ono sprzęt wymagany przez daną bibliotekę. Niektóre biblioteki, takie jak biblioteki WiFi firmy Seeed, są przeznaczone do określonego sprzętu.

Biblioteki można instalować globalnie i kompilować w razie potrzeby albo instalować w konkretnym projekcie. W tym zadaniu biblioteki zostaną zainstalowane w projekcie.

✅ Więcej informacji o zarządzaniu bibliotekami oraz o tym, jak wyszukiwać i instalować biblioteki, znajdziesz w [dokumentacji bibliotek PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Zadanie — zainstaluj biblioteki Arduino do obsługi WiFi i MQTT

Zainstaluj biblioteki Arduino.

1. Otwórz projekt nightlight w VS Code.

1. Dodaj poniższy tekst na końcu pliku `platformio.ini` plik:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Importuje to biblioteki WiFi firmy Seeed. Zapis `@ <number>` odnosi się do konkretnego numeru wersji biblioteki.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Dodaj poniższy tekst do pliku `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Importuje to [PubSubClient](https://github.com/knolleary/pubsubclient), bibliotekę klienta MQTT dla Arduino

## Połącz się z WiFi

Teraz możesz połączyć Wio Terminal z WiFi.

### Zadanie — połącz się z WiFi

Połącz Wio Terminal z WiFi.

1. Utwórz nowy plik w folderze `src` o nazwie `config.h`. Możesz to zrobić, zaznaczając folder `src` lub znajdujący się w nim plik `main.cpp` i wybierając przycisk **Nowy plik** w Eksploratorze. Przycisk ten jest widoczny tylko wtedy, gdy kursor znajduje się nad Eksploratorem.

    ![Przycisk tworzenia nowego pliku](../../../../../translated_images/pl/vscode-new-file-button.182702340fe6723c.webp)

1. Dodaj do tego pliku poniższy kod, aby zdefiniować stałe zawierające dane logowania do sieci WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Zamień `<SSID>` na SSID swojej sieci WiFi. Zamień `<PASSWORD>` na hasło do sieci WiFi.

1. Otwórz plik `main.cpp` plik

1. Dodaj poniższe `#include` dyrektywy na początku pliku:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Dołącza to pliki nagłówkowe bibliotek dodanych wcześniej, a także plik nagłówkowy konfiguracji. Te pliki nagłówkowe są potrzebne, aby poinformować PlatformIO o konieczności dołączenia kodu z bibliotek. Bez jawnego dołączenia tych plików nagłówkowych część kodu nie zostanie skompilowana i pojawią się błędy kompilatora.

1. Dodaj poniższy kod przed funkcją `setup` funkcja:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Ten kod działa w pętli, dopóki urządzenie nie połączy się z WiFi, i próbuje nawiązać połączenie przy użyciu SSID oraz hasła z pliku nagłówkowego konfiguracji.

1. Dodaj wywołanie tej funkcji na końcu funkcji `setup` po skonfigurowaniu pinów.

    ```cpp
    connectWiFi();
    ```

1. Wgraj ten kod na urządzenie, aby sprawdzić, czy połączenie WiFi działa. Powinien pojawić się następujący komunikat w monitorze portu szeregowego.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Połącz się z MQTT

Po połączeniu Wio Terminala z WiFi można połączyć go z brokerem MQTT.

### Zadanie — połącz się z MQTT

Połącz się z brokerem MQTT.

1. Dodaj poniższy kod na końcu pliku `config.h` plik, aby zdefiniować dane połączenia z brokerem MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Zamień `<ID>` na unikatowy identyfikator, który będzie nazwą klienta tego urządzenia, a później także identyfikatorem tematów publikowanych i subskrybowanych przez urządzenie. Broker *test.mosquitto.org* jest publiczny i korzysta z niego wiele osób, w tym inni uczniowie wykonujący to zadanie. Unikatowa nazwa klienta MQTT i unikatowe nazwy tematów zapobiegają konfliktom kodu z kodem innych osób. Ten identyfikator będzie Ci także potrzebny podczas tworzenia kodu serwera w dalszej części zadania.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Otwórz plik `main.cpp` i dodaj poniższy kod pod funkcją `connectWiFi` i nad funkcją `setup` funkcja:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Ten kod tworzy klienta WiFi za pomocą bibliotek WiFi dla Wio Terminala, a następnie używa go do utworzenia klienta MQTT.

1. Poniżej tego kodu dodaj:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Ta funkcja sprawdza połączenie z brokerem MQTT i ponownie je nawiązuje, jeśli zostało przerwane. Dopóki połączenie nie zostanie nawiązane, funkcja działa w pętli i próbuje połączyć się przy użyciu unikatowej nazwy klienta zdefiniowanej w pliku nagłówkowym konfiguracji.

    If the connection fails, it retries after 5 seconds.

1. Dodaj poniższy kod pod funkcją `reconnectMQTTClient` funkcja:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Ten kod ustawia brokera MQTT dla klienta i konfiguruje funkcję zwrotną wywoływaną po odebraniu wiadomości. Następnie próbuje połączyć się z brokerem.

1. Wywołaj funkcję `createMQTTClient` w funkcji `setup` po nawiązaniu połączenia z WiFi.

1. Zastąp całą funkcję `loop` poniższym kodem:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Ten kod rozpoczyna od ponownego nawiązania połączenia z brokerem MQTT. Połączenia mogą być łatwo przerywane, dlatego warto regularnie sprawdzać ich stan i w razie potrzeby ponownie je nawiązywać. Następnie wywołuje `loop` metodę klienta MQTT, która przetwarza wiadomości przychodzące na subskrybowany temat. Ta aplikacja jest jednowątkowa, więc wiadomości nie mogą być odbierane w wątku działającym w tle. Dlatego w głównym wątku trzeba przeznaczyć czas na przetwarzanie wiadomości oczekujących w połączeniu sieciowym.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Wgraj kod na Wio Terminal i użyj Monitora portu szeregowego, aby obserwować, jak urządzenie łączy się z WiFi i MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Ten kod znajdziesz w folderze [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Udało Ci się połączyć urządzenie z brokerem MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
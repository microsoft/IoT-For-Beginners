# Połącz urządzenie IoT z chmurą — Wio Terminal

W tej części lekcji połączysz Wio Terminal z usługą IoT Hub, aby wysyłać telemetrię i odbierać polecenia.

## Połącz urządzenie z IoT Hub

Następnym krokiem jest połączenie urządzenia z IoT Hub.

### Zadanie — połącz się z IoT Hub

1. Otwórz `soil-moisture-sensor` projekt w VS Code

1. Otwórz `platformio.ini` plik. Usuń zależność od `knolleary/PubSubClient` biblioteki. Służyła ona do łączenia się z publicznym brokerem MQTT i nie jest potrzebna do połączenia z IoT Hub.

1. Dodaj następujące zależności od bibliotek:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Biblioteka `Seeed Arduino RTC` dostarcza kod umożliwiający obsługę zegara czasu rzeczywistego w urządzeniu Wio Terminal, używanego do śledzenia czasu. Pozostałe biblioteki umożliwiają urządzeniu IoT połączenie z IoT Hub.

1. Dodaj poniższy kod na końcu `platformio.ini` pliku:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Ustawia to flagę kompilatora wymaganą podczas kompilowania kodu Arduino IoT Hub.

1. Otwórz `config.h` plik nagłówkowy. Usuń wszystkie ustawienia MQTT i dodaj następującą stałą zawierającą parametry połączenia urządzenia:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Zastąp `<connection string>` parametrami połączenia urządzenia, które zostały wcześniej skopiowane.

1. Połączenie z IoT Hub używa tokenu zależnego od czasu. Oznacza to, że urządzenie IoT musi znać bieżący czas. W przeciwieństwie do systemów operacyjnych takich jak Windows, macOS czy Linux, mikrokontrolery nie synchronizują automatycznie bieżącego czasu przez Internet. Dlatego trzeba dodać kod pobierający bieżący czas z serwera [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Po pobraniu czasu można go zapisać w zegarze czasu rzeczywistego urządzenia Wio Terminal, aby można było później odczytać prawidłowy czas, o ile urządzenie nie utraci zasilania. Dodaj nowy plik o nazwie `ntp.h` z następującym kodem:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Szczegóły tego kodu wykraczają poza zakres tej lekcji. Definiuje on funkcję o nazwie `initTime` , która pobiera bieżący czas z serwera NTP i ustawia na jego podstawie zegar urządzenia Wio Terminal.

1. Otwórz `main.cpp` plik i usuń cały kod MQTT, w tym `PubSubClient.h` plik nagłówkowy, deklarację zmiennej `PubSubClient` , metody `reconnectMQTTClient` i `createMQTTClient` oraz wszelkie wywołania tych zmiennych i metod. Ten plik powinien zawierać wyłącznie kod łączący się z WiFi, pobierający wilgotność gleby i tworzący na jej podstawie dokument JSON.

1. Dodaj następujące `#include` dyrektywy na początku `main.cpp` pliku, aby dołączyć pliki nagłówkowe bibliotek IoT Hub oraz te potrzebne do ustawiania czasu:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Dodaj poniższe wywołanie na końcu funkcji `setup` , aby ustawić bieżący czas:

    ```cpp
    initTime();
    ```

1. Dodaj następującą deklarację zmiennej na początku pliku, tuż pod dyrektywami dołączającymi:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Deklaruje to obiekt `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, czyli uchwyt do połączenia z IoT Hub.

1. Poniżej dodaj następujący kod:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Definiuje on funkcję wywołania zwrotnego, która zostanie wywołana, gdy zmieni się stan połączenia z IoT Hub, na przykład podczas łączenia lub rozłączania. Informacja o stanie jest wysyłana do portu szeregowego.

1. Poniżej dodaj funkcję łączącą się z IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Ten kod inicjuje bibliotekę IoT Hub, a następnie tworzy połączenie, używając parametrów połączenia z pliku nagłówkowego `config.h` . Połączenie to jest oparte na MQTT. Jeśli połączenie się nie powiedzie, informacja o tym zostanie wysłana do portu szeregowego — jeśli zobaczysz taki komunikat w wynikach, sprawdź parametry połączenia. Na koniec konfigurowana jest funkcja wywołania zwrotnego informująca o stanie połączenia.

1. Wywołaj tę funkcję w funkcji `setup` poniżej wywołania `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Podobnie jak w przypadku klienta MQTT, ten kod działa w pojedynczym wątku, więc musi mieć czas na przetwarzanie wiadomości wysyłanych przez centrum i do niego. Dodaj poniższy kod na początku funkcji `loop` , aby to umożliwić:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Skompiluj i wgraj ten kod. W monitorze portu szeregowego zobaczysz nawiązywanie połączenia:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    W wynikach zobaczysz pobieranie czasu NTP, a następnie łączenie się klienta urządzenia. Nawiązanie połączenia może potrwać kilka sekund, więc podczas łączenia urządzenia możesz zobaczyć w wynikach wartość wilgotności gleby.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Wysyłanie telemetrii

Teraz, gdy urządzenie jest połączone, możesz wysyłać telemetrię do IoT Hub zamiast do brokera MQTT.

### Zadanie — wysyłanie telemetrii

1. Dodaj następującą funkcję powyżej funkcji `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Ten kod tworzy wiadomość IoT Hub z ciągu znaków przekazanego jako parametr, wysyła ją do centrum, a następnie usuwa obiekt wiadomości.

1. Wywołaj ten kod w funkcji `loop` , zaraz po wierszu wysyłającym telemetrię do portu szeregowego:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Obsługa poleceń

Urządzenie musi obsługiwać polecenie z kodu serwera, które steruje przekaźnikiem. Jest ono wysyłane jako żądanie metody bezpośredniej.

## Zadanie — obsługa żądania metody bezpośredniej

1. Dodaj następujący kod przed funkcją `connectIoTHub` :

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Ten kod definiuje metodę wywołania zwrotnego, którą biblioteka IoT Hub może wywołać po odebraniu żądania metody bezpośredniej. Żądana metoda jest przekazywana w parametrze `method_name` . Ta funkcja wypisuje wywołaną metodę w porcie szeregowym, a następnie włącza lub wyłącza przekaźnik, zależnie od nazwy metody.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Dodaj poniższy kod na końcu funkcji `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Żądania metod bezpośrednich wymagają odpowiedzi składającej się z dwóch części — odpowiedzi w postaci tekstu oraz kodu zwrotnego. Ten kod utworzy wynik w postaci następującego dokumentu JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Następnie jest on kopiowany do parametru `response` , a rozmiar tej odpowiedzi jest ustawiany w parametrze `response_size` . Ten kod zwraca następnie wartość `IOTHUB_CLIENT_OK` , aby wskazać, że metoda została poprawnie obsłużona.

1. Dodaj poniższy kod na końcu funkcji `connectIoTHub` , aby podłączyć funkcję wywołania zwrotnego:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funkcja `loop` wywoła funkcję `IoTHubDeviceClient_LL_DoWork` , aby przetworzyć zdarzenia wysyłane przez IoT Hub. Jest ona wywoływana tylko co 10 sekund ze względu na `delay`, co oznacza, że metody bezpośrednie są przetwarzane tylko co 10 sekund. Aby zwiększyć wydajność, 10-sekundowe opóźnienie można podzielić na wiele krótszych opóźnień, za każdym razem wywołując `IoTHubDeviceClient_LL_DoWork` . W tym celu dodaj poniższy kod przed funkcją `loop` :

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Ten kod będzie wielokrotnie wykonywał pętlę, wywołując `IoTHubDeviceClient_LL_DoWork` i za każdym razem czekając 100 ms. Powtórzy to tyle razy, ile będzie trzeba, aby uzyskać opóźnienie o długości podanej w parametrze  `delay_time` . Dzięki temu urządzenie czeka najwyżej 100 ms na przetworzenie żądań metod bezpośrednich.

1. W funkcji `loop` usuń wywołanie `IoTHubDeviceClient_LL_DoWork`, a wywołanie `delay(10000)` zastąp poniższym kodem, aby wywołać nową funkcję:

    ```cpp
    work_delay(10000);
    ```

> 💁 Ten kod znajdziesz w folderze [kodu/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Program czujnika wilgotności gleby jest połączony z IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
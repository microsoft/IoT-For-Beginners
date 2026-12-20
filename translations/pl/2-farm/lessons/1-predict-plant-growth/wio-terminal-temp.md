# Pomiar temperatury — Wio Terminal

W tej części lekcji dodasz czujnik temperatury do Wio Terminala i odczytasz z niego wartości temperatury.

## Sprzęt

Wio Terminal wymaga czujnika temperatury.

Używany czujnik to [czujnik wilgotności i temperatury DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), łączący 2 czujniki w jednej obudowie. Jest dość popularny; dostępnych komercyjnie jest wiele czujników łączących pomiar temperatury, wilgotności, a czasem także ciśnienia atmosferycznego. Elementem czujnika temperatury jest termistor o ujemnym współczynniku temperaturowym (NTC) — termistor, którego rezystancja maleje wraz ze wzrostem temperatury.

To czujnik cyfrowy, więc ma wbudowany przetwornik ADC, który tworzy sygnał cyfrowy zawierający dane o temperaturze i wilgotności, możliwe do odczytania przez mikrokontroler.

### Podłącz czujnik temperatury

Czujnik temperatury Grove można podłączyć do cyfrowego portu Wio Terminala.

#### Zadanie — podłącz czujnik temperatury

Podłącz czujnik temperatury.

![Czujnik temperatury Grove](../../../../../translated_images/pl/grove-dht11.07f8eafceee17004.webp)

1. Włóż jeden koniec przewodu Grove do gniazda czujnika wilgotności i temperatury. Można go włożyć tylko w jednym położeniu.

1. Gdy Wio Terminal nie jest podłączony do komputera ani innego źródła zasilania, podłącz drugi koniec przewodu Grove do prawego gniazda Grove w Wio Terminalu, patrząc na ekran. To gniazdo położone najdalej od przycisku zasilania.

![Czujnik temperatury Grove podłączony do prawego gniazda](../../../../../translated_images/pl/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programowanie czujnika temperatury

Możesz teraz zaprogramować Wio Terminal, aby korzystał z podłączonego czujnika temperatury.

### Zadanie — zaprogramuj czujnik temperatury

Zaprogramuj urządzenie.

1. Utwórz nowy projekt Wio Terminal w PlatformIO. Nazwij ten projekt `temperature-sensor`. Dodaj kod w `setup` funkcji, aby skonfigurować port szeregowy.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia projektu PlatformIO w projekcie 1, lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Dodaj zależność biblioteczną biblioteki czujnika wilgotności i temperatury Seeed Grove do pliku `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji dodawania bibliotek do projektu PlatformIO w projekcie 1, lekcji 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Dodaj następujące `#include` dyrektywy na początku pliku, pod istniejącymi `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Spowoduje to zaimportowanie plików potrzebnych do obsługi czujnika. Plik `DHT.h` nagłówkowy zawiera kod samego czujnika, a dodanie `SPI.h` pliku nagłówkowego zapewnia, że kod potrzebny do komunikacji z czujnikiem zostanie dołączony podczas kompilowania aplikacji.

1. Przed funkcją`setup` zadeklaruj czujnik DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Deklaruje to instancję klasy `DHT` obsługującej czujnik **D**igital **H**umidity and **T**emperature. Jest on podłączony do portu `D0`, prawego gniazda Grove w Wio Terminalu. Drugi parametr informuje kod, że używanym czujnikiem jest *DHT11* — biblioteka, której używasz, obsługuje inne warianty tego czujnika.

1. W funkcji `setup` dodaj kod konfigurujący połączenie szeregowe:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Na końcu funkcji `setup` po ostatnim `delay`dodaj wywołanie uruchamiające czujnik DHT:

    ```cpp
    dht.begin();
    ```

1. W funkcji `loop` dodaj kod wywołujący czujnik i wypisujący temperaturę na porcie szeregowym:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Ten kod deklaruje pustą tablicę zawierającą 2 wartości typu float i przekazuje ją do wywołania `readTempAndHumidity` na instancji `DHT` . Wywołanie to wypełnia tablicę 2 wartościami — wilgotność trafia do elementu o indeksie 0 (pamiętaj, że tablice w C++ są indeksowane od 0, więc element o indeksie 0 jest „pierwszym” elementem tablicy), a temperatura trafia do elementu o indeksie 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Skompiluj kod i wgraj go do Wio Terminala.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia projektu PlatformIO w projekcie 1, lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po wgraniu kodu możesz monitorować temperaturę za pomocą monitora portu szeregowego:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Ten kod znajdziesz w [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) folderze.

😀 Program czujnika temperatury działa prawidłowo!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
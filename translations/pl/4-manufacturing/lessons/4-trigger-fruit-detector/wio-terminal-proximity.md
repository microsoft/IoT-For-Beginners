# Wykrywanie zbliżenia — Wio Terminal

W tej części lekcji dodasz czujnik zbliżeniowy do Wio Terminal i odczytasz z niego odległość.

## Sprzęt

Wio Terminal wymaga czujnika zbliżeniowego.

Używany czujnik to [czujnik odległości Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Czujnik ten wykorzystuje laserowy moduł pomiaru odległości. Jego zakres wynosi od 10 mm do 2000 mm (1 cm–2 m), a wartości z tego zakresu są podawane z dużą dokładnością; odległości powyżej 1000 mm są raportowane jako 8109 mm.

Dalmierz laserowy znajduje się z tyłu czujnika, po stronie przeciwnej do gniazda Grove.

To czujnik I<sup>2</sup>C.

### Podłącz czujnik czasu przelotu

Czujnik czasu przelotu Grove można podłączyć do Wio Terminal.

#### Zadanie — podłącz czujnik czasu przelotu

Podłącz czujnik czasu przelotu.

![Czujnik czasu przelotu Grove](../../../../../translated_images/pl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Włóż jeden koniec kabla Grove do gniazda czujnika czasu przelotu. Można go włożyć tylko w jeden sposób.

1. Gdy Wio Terminal jest odłączony od komputera lub innego źródła zasilania, podłącz drugi koniec kabla Grove do lewego gniazda Grove w Wio Terminal, patrząc na ekran. To gniazdo znajduje się najbliżej przycisku zasilania. Jest to gniazdo obsługujące sygnały cyfrowe i I<sup>2</sup>C.

![Czujnik czasu przelotu Grove podłączony do lewego gniazda](../../../../../translated_images/pl/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Możesz teraz podłączyć Wio Terminal do komputera.

## Zaprogramuj czujnik czasu przelotu

Teraz można zaprogramować Wio Terminal tak, aby korzystał z podłączonego czujnika czasu przelotu.

### Zadanie — zaprogramuj czujnik czasu przelotu

1. Utwórz zupełnie nowy projekt Wio Terminal w PlatformIO. Nazwij ten projekt `distance-sensor`. Dodaj kod w funkcji `setup` aby skonfigurować port szeregowy.

1. Dodaj zależność biblioteki czujnika odległości Seeed Grove Time of Flight do pliku projektu `platformio.ini` pliku:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. W `main.cpp`, dodaj poniższy kod pod istniejącymi dyrektywami include, aby zadeklarować instancję klasy `Seeed_vl53l0x` służącej do obsługi czujnika czasu przelotu:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Dodaj poniższy kod na końcu funkcji `setup` aby zainicjować czujnik:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. W funkcji `loop` odczytaj wartość z czujnika:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Ten kod inicjuje strukturę danych, do której będą odczytywane dane, a następnie przekazuje ją do metody `PerformSingleRangingMeasurement` która wypełni ją pomiarem odległości.

1. Poniżej wypisz zmierzoną odległość, a następnie wstrzymaj działanie na 1 sekundę:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Skompiluj, wgraj i uruchom ten kod. Za pomocą monitora portu szeregowego zobaczysz pomiary odległości. Umieść przedmioty w pobliżu czujnika, a zobaczysz pomiar odległości:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Dalmierz znajduje się z tyłu czujnika, więc podczas pomiaru odległości pamiętaj, aby skierować właściwą stronę.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Ten kod znajdziesz w folderze [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Program czujnika zbliżeniowego działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
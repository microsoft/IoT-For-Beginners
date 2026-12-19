# Dekodowanie danych GPS — Wio Terminal

W tej części lekcji zdekodujesz komunikaty NMEA odczytane z czujnika GPS przez Wio Terminal i wyodrębnisz szerokość oraz długość geograficzną.

## Dekodowanie danych GPS

Po odczytaniu surowych danych NMEA z portu szeregowego można je zdekodować za pomocą biblioteki NMEA typu open source.

### Zadanie — dekodowanie danych GPS

Zaprogramuj urządzenie tak, aby dekodowało dane GPS.

1. Otwórz `gps-sensor` projekt aplikacji, jeśli nie jest jeszcze otwarty

1. Dodaj zależność biblioteki [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) do pliku projektu. Ta `platformio.ini` biblioteka zawiera kod do dekodowania danych NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. W pliku `main.cpp`, dodaj dyrektywę include dla biblioteki TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Poniżej deklaracji `Serial3`, zadeklaruj obiekt TinyGPSPlus do przetwarzania zdań NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Zmień zawartość funkcji `printGPSData` na następującą:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Ten kod odczytuje następny znak z portu szeregowego UART i przekazuje go do obiektu `gps` dekodującego komunikaty NMEA. Po każdym znaku sprawdza, czy dekoder odczytał prawidłowe zdanie, a następnie, czy odczytał prawidłową lokalizację. Jeśli lokalizacja jest prawidłowa, wysyła ją do monitora portu szeregowego wraz z liczbą satelitów, które przyczyniły się do uzyskania tej pozycji.

1. Zbuduj kod i wgraj go do Wio Terminal.

1. Po wgraniu możesz monitorować dane o lokalizacji GPS za pomocą monitora portu szeregowego.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Ten kod znajdziesz w folderze [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Program czujnika GPS z dekodowaniem danych działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
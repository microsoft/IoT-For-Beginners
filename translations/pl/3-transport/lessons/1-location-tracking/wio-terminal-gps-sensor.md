# Odczyt danych GPS — Wio Terminal

W tej części lekcji dodasz czujnik GPS do urządzenia Wio Terminal i odczytasz z niego wartości.

## Sprzęt

Wio Terminal wymaga czujnika GPS.

Używanym czujnikiem będzie [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ten czujnik może łączyć się z wieloma systemami GPS, aby szybko i dokładnie określać pozycję. Składa się z 2 części — podstawowego układu elektronicznego czujnika oraz zewnętrznej anteny połączonej cienkim przewodem, która odbiera fale radiowe z satelitów.

Jest to czujnik UART, więc wysyła dane GPS przez UART.

### Podłącz czujnik GPS

Czujnik GPS Grove można podłączyć do urządzenia Wio Terminal.

#### Zadanie — podłącz czujnik GPS

Podłącz czujnik GPS.

![Czujnik GPS Grove](../../../../../translated_images/pl/grove-gps-sensor.247943bf69b03f0d.webp)

1. Podłącz jeden koniec przewodu Grove do gniazda czujnika GPS. Można go włożyć tylko w jednym kierunku.

1. Gdy urządzenie Wio Terminal jest odłączone od komputera lub innego źródła zasilania, podłącz drugi koniec przewodu Grove do lewego gniazda Grove w urządzeniu Wio Terminal, patrząc na ekran. Jest to gniazdo położone najbliżej przycisku zasilania.

    ![Czujnik GPS Grove podłączony do lewego gniazda](../../../../../translated_images/pl/wio-gps-sensor.19fd52b81ce58095.webp)

1. Umieść czujnik GPS tak, aby dołączona do niego antena miała dostęp do nieba — najlepiej przy otwartym oknie lub na zewnątrz. Łatwiej uzyskać wyraźniejszy sygnał, gdy nic nie zasłania anteny.

1. Teraz możesz podłączyć urządzenie Wio Terminal do komputera.

1. Czujnik GPS ma 2 diody LED — niebieska miga podczas transmisji danych, a zielona miga co sekundę podczas odbierania danych z satelitów. Po włączeniu urządzenia Wio Terminal upewnij się, że niebieska dioda miga. Po kilku minutach zacznie migać zielona dioda — jeśli tak się nie stanie, może być konieczne przestawienie anteny.

## Programowanie czujnika GPS

Możesz teraz zaprogramować urządzenie Wio Terminal tak, aby korzystało z podłączonego czujnika GPS.

### Zadanie — zaprogramuj czujnik GPS

Zaprogramuj urządzenie.

1. Utwórz nowy projekt Wio Terminal w PlatformIO. Nazwij ten projekt `gps-sensor`. Dodaj kod w funkcji `setup` służącej do konfigurowania portu szeregowego.

1. Dodaj następującą dyrektywę include na początku pliku `main.cpp` . Dołącza ona plik nagłówkowy z funkcjami konfigurującymi lewy port Grove do pracy w trybie UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Poniżej dodaj następującą linię kodu, aby zadeklarować połączenie portu szeregowego z portem UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Musisz dodać kod przekierowujący niektóre wewnętrzne procedury obsługi sygnałów do tego portu szeregowego. Dodaj poniższy kod pod deklaracją `Serial3` :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. W funkcji `setup` poniżej, w miejscu, w którym konfigurowany jest port `Serial` , skonfiguruj szeregowy port UART za pomocą następującego kodu:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Poniżej tego kodu, w funkcji `setup` , dodaj następujący kod, aby połączyć pin Grove z portem szeregowym:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Dodaj następującą funkcję przed funkcją `loop` , aby wysyłać dane GPS do monitora portu szeregowego:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. W funkcji `loop` dodaj następujący kod, aby odczytywać dane z szeregowego portu UART i wyświetlać je w monitorze portu szeregowego:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Ten kod odczytuje dane z szeregowego portu UART. Funkcja `readStringUntil` odczytuje dane aż do znaku kończącego, w tym przypadku znaku nowej linii. Dzięki temu odczyta całe zdanie NMEA (Zdania NMEA są zakończone znakiem nowej linii). Gdy tylko można odczytać dane z szeregowego portu UART, są one odczytywane i wysyłane do monitora portu szeregowego za pomocą funkcji `printGPSData` . Gdy nie ma już więcej danych do odczytania, funkcja `loop` czeka 1 sekundę (1000 ms).

1. Zbuduj kod i wgraj go do urządzenia Wio Terminal.

1. Po wgraniu możesz monitorować dane GPS za pomocą monitora portu szeregowego.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Ten kod znajdziesz w folderze [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Program czujnika GPS działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
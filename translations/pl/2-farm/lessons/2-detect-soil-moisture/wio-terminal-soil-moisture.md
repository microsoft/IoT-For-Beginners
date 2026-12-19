# Pomiar wilgotności gleby — Wio Terminal

W tej części lekcji podłączysz do Wio Terminal pojemnościowy czujnik wilgotności gleby i odczytasz z niego wartości.

## Sprzęt

Do Wio Terminal potrzebny jest pojemnościowy czujnik wilgotności gleby.

Użyjesz czujnika [pojemnościowego czujnika wilgotności gleby](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), który mierzy wilgotność gleby, wykrywając jej pojemność elektryczną — właściwość zmieniającą się wraz ze zmianą wilgotności. Wraz ze wzrostem wilgotności gleby napięcie spada.

Jest to czujnik analogowy, więc podłącza się go do pinów analogowych Wio Terminal, wykorzystując wbudowany przetwornik ADC, który zamienia odczyt na wartość z zakresu od 0 do 1023.

### Podłącz czujnik wilgotności gleby

Czujnik wilgotności gleby Grove można podłączyć do konfigurowalnego portu analogowego/cyfrowego.

#### Zadanie — podłącz czujnik wilgotności gleby

Podłącz czujnik wilgotności gleby.

![Czujnik wilgotności gleby Grove](../../../../../translated_images/pl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Włóż jeden koniec przewodu Grove do gniazda czujnika wilgotności gleby. Można go włożyć tylko w jeden sposób.

1. Gdy Wio Terminal jest odłączony od komputera i innych źródeł zasilania, podłącz drugi koniec przewodu Grove do gniazda Grove po prawej stronie Wio Terminal, patrząc na ekran. To gniazdo znajduje się najdalej od przycisku zasilania.

![Czujnik wilgotności gleby Grove podłączony do prawego gniazda](../../../../../translated_images/pl/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Włóż czujnik wilgotności gleby do ziemi. Ma on oznaczenie „maksymalnego poziomu” — białą linię biegnącą w poprzek czujnika. Włóż czujnik do poziomu tej linii, ale nie przekraczaj jej.

![Czujnik wilgotności gleby Grove w ziemi](../../../../../translated_images/pl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Możesz teraz podłączyć Wio Terminal do komputera.

## Zaprogramuj czujnik wilgotności gleby

Możesz teraz zaprogramować Wio Terminal tak, aby korzystał z podłączonego czujnika wilgotności gleby.

### Zadanie — zaprogramuj czujnik wilgotności gleby

Zaprogramuj urządzenie.

1. Utwórz zupełnie nowy projekt Wio Terminal w PlatformIO. Nazwij ten projekt `soil-moisture-sensor`. Dodaj kod w `setup` funkcji, aby skonfigurować port szeregowy.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia projektu PlatformIO w projekcie 1, lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Ten czujnik nie ma biblioteki. Zamiast tego możesz odczytywać wartości z pinu analogowego za pomocą wbudowanej funkcji Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funkcji. Zacznij od skonfigurowania pinu analogowego jako wejścia, aby można było odczytywać z niego wartości. W tym celu dodaj poniższy kod do funkcji `setup` .

    ```cpp
    pinMode(A0, INPUT);
    ```

    Ustawia to `A0` pin, będący połączonym pinem analogowym/i cyfrowym, jako pin wejściowy, z którego można odczytywać napięcie.

1. Dodaj poniższy kod do funkcji `loop` aby odczytać napięcie z tego pinu:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Poniżej tego kodu dodaj następujący kod, aby wyświetlić wartość na porcie szeregowym:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Na koniec dodaj opóźnienie wynoszące 10 sekund:

    ```cpp
    delay(10000);
    ```

1. Zbuduj i wgraj kod do Wio Terminal.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia projektu PlatformIO w projekcie 1, lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po wgraniu kodu możesz monitorować wilgotność gleby za pomocą monitora portu szeregowego. Dolej wody do ziemi lub wyjmij z niej czujnik i sprawdź, jak zmienia się wartość.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    W przykładowym wyniku powyżej widać, że napięcie spada po dolaniu wody.

> 💁 Ten kod znajdziesz w folderze [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Program czujnika wilgotności gleby działa prawidłowo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
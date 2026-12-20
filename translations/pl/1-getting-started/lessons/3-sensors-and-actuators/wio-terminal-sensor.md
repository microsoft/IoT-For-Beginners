# Dodawanie czujnika — Wio Terminal

W tej części lekcji użyjesz czujnika światła w urządzeniu Wio Terminal.

## Sprzęt

Czujnikiem używanym w tej lekcji jest **czujnik światła** wykorzystujący [fotodiodę](https://wikipedia.org/wiki/Photodiode) do przekształcania światła w sygnał elektryczny. Jest to czujnik analogowy, który wysyła wartość całkowitą z zakresu od 0 do 1023, wskazującą względne natężenie światła, niemające odniesienia do żadnej standardowej jednostki miary, takiej jak [luks](https://wikipedia.org/wiki/Lux).

Czujnik światła jest wbudowany w urządzenie Wio Terminal i można go zobaczyć przez przezroczyste plastikowe okienko z tyłu urządzenia.

![Czujnik światła z tyłu urządzenia Wio Terminal](../../../../../translated_images/pl/wio-light-sensor.b1f529f3c95f5165.webp)

## Programowanie czujnika światła

Urządzenie można teraz zaprogramować tak, aby korzystało z wbudowanego czujnika światła.

### Zadanie

Zaprogramuj urządzenie.

1. Otwórz w VS Code projekt lampki nocnej utworzony w poprzedniej części tego zadania

1. Dodaj poniższy wiersz na końcu `setup` funkcji:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Ten wiersz konfiguruje piny używane do komunikacji ze sprzętem czujnika.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Usuń zawartość `loop` funkcji.

1. Dodaj poniższy kod do pustej teraz `loop` funkcji.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Ten kod odczytuje wartość analogową z `WIO_LIGHT` pinu. Odczytuje wartość z zakresu od 0 do 1023 z wbudowanego czujnika światła. Ta wartość jest następnie wysyłana do portu szeregowego, dzięki czemu możesz ją odczytać w monitorze portu szeregowego podczas działania tego kodu. `Serial.print` zapisuje tekst bez znaku nowej linii na końcu, dlatego każdy wiersz będzie zaczynać się od `Light value:` i kończyć rzeczywistą wartością natężenia światła.

1. Dodaj krótkie, jednosekundowe opóźnienie ((1000 ms)) na końcu `loop` ponieważ nie trzeba stale sprawdzać poziomu światła. Opóźnienie zmniejsza zużycie energii przez urządzenie.

    ```cpp
    delay(1000);
    ```

1. Podłącz ponownie Wio Terminal do komputera i wgraj nowy kod tak jak poprzednio.

1. Uruchom Monitor portu szeregowego. Wartości natężenia światła będą wyświetlane w terminalu. Zasłoń i odsłoń czujnik światła z tyłu urządzenia Wio Terminal, a wartości będą się zmieniać.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> Ten kod znajdziesz w folderze [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) folderze.

😀 Dodanie czujnika do programu lampki nocnej powiodło się!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
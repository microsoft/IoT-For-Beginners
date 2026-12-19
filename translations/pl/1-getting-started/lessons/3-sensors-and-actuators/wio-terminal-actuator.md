# Zbuduj lampkę nocną — Wio Terminal

W tej części lekcji dodasz diodę LED do urządzenia Wio Terminal i użyjesz jej do stworzenia lampki nocnej.

## Sprzęt

Lampka nocna potrzebuje teraz elementu wykonawczego.

Elementem wykonawczym jest **dioda LED**, czyli [dioda elektroluminescencyjna](https://wikipedia.org/wiki/Light-emitting_diode) emitująca światło, gdy przepływa przez nią prąd. Jest to cyfrowy element wykonawczy, który ma 2 stany: włączony i wyłączony. Wysłanie wartości 1 włącza diodę LED, a 0 ją wyłącza. Jest to zewnętrzny element wykonawczy Grove, który należy podłączyć do urządzenia Wio Terminal.

Logika lampki nocnej zapisana w pseudokodzie wygląda następująco:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Podłącz diodę LED

Dioda LED Grove jest dostępna jako moduł z różnymi diodami LED, dzięki czemu możesz wybrać kolor.

#### Zadanie — podłącz diodę LED

Podłącz diodę LED.

![Dioda LED Grove](../../../../../translated_images/pl/grove-led.6c853be93f473cf2.webp)

1. Wybierz ulubioną diodę LED i włóż jej nóżki do dwóch otworów w module LED.

    Diody LED to diody elektroluminescencyjne, a diody mogą przewodzić prąd tylko w jednym kierunku. Oznacza to, że diodę LED trzeba podłączyć odpowiednią stroną, w przeciwnym razie nie będzie działać.

    Jedna nóżka diody LED jest stykiem dodatnim, a druga ujemnym. Dioda LED nie jest idealnie okrągła i z jednej strony jest nieco bardziej płaska. Ta bardziej płaska strona to styk ujemny. Podłączając diodę LED do modułu, upewnij się, że nóżka po stronie zaokrąglonej jest podłączona do gniazda oznaczonego **+** po zewnętrznej stronie modułu, a bardziej płaska strona — do gniazda bliżej środka modułu.

1. Moduł LED ma pokrętło, które pozwala regulować jasność. Na początek ustaw ją na maksimum, obracając pokrętło do oporu w lewo za pomocą małego śrubokręta krzyżakowego.

1. Włóż jeden koniec przewodu Grove do gniazda w module LED. Można go włożyć tylko w jeden sposób.

1. Gdy urządzenie Wio Terminal jest odłączone od komputera lub innego źródła zasilania, podłącz drugi koniec przewodu Grove do prawego gniazda Grove w urządzeniu Wio Terminal, patrząc na ekran. To gniazdo znajduje się najdalej od przycisku zasilania.

    > 💁 Prawego gniazda Grove można używać z analogowymi lub cyfrowymi czujnikami i elementami wykonawczymi. Lewe gniazdo jest przeznaczone wyłącznie dla urządzeń I<sup>2</sup>C oraz wyłącznie cyfrowych czujników i elementów wykonawczych. I<sup>2</sup>C zostanie omówione na jednej z późniejszych lekcji.

![Dioda LED Grove podłączona do prawego gniazda](../../../../../translated_images/pl/wio-led.265a1897e72d7f21.webp)

## Zaprogramuj lampkę nocną

Teraz można zaprogramować lampkę nocną, korzystając z wbudowanego czujnika światła i diody LED Grove.

### Zadanie — zaprogramuj lampkę nocną

Zaprogramuj lampkę nocną.

1. Otwórz w VS Code projekt lampki nocnej utworzony w poprzedniej części tego zadania.

1. Dodaj poniższy wiersz na końcu funkcji `setup` :

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Ten wiersz konfiguruje pin używany do komunikacji z diodą LED przez port Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Dodaj poniższy kod bezpośrednio przed `delay` w funkcji loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Ten kod sprawdza `light` wartość. Jeśli jest mniejsza niż 300, wysyła `HIGH` wartość do `D0` pinu cyfrowego. To `HIGH` ma wartość 1, co włącza diodę LED. Jeśli poziom światła jest większy lub równy 300, do pinu wysyłana jest `LOW` wartość 0, co wyłącza diodę LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Podłącz ponownie urządzenie Wio Terminal do komputera i wgraj nowy kod tak jak wcześniej.

1. Połącz się z monitorem szeregowym. Wartości natężenia światła będą wyświetlane w terminalu.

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

1. Zasłoń i odsłoń czujnik światła. Zauważ, że dioda LED zaświeci się, gdy natężenie światła wynosi 300 lub mniej, i zgaśnie, gdy jest większe niż 300.

![Dioda LED podłączona do urządzenia Wio włącza się i wyłącza w zależności od natężenia światła](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Ten kod znajdziesz w folderze [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) folderze.

😀 Program lampki nocnej działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Zbuduj lampkę nocną — Raspberry Pi

W tej części lekcji dodasz diodę LED do Raspberry Pi i użyjesz jej do zbudowania lampki nocnej.

## Sprzęt

Lampka nocna potrzebuje teraz elementu wykonawczego.

Elementem wykonawczym jest **dioda LED**, czyli [dioda elektroluminescencyjna](https://wikipedia.org/wiki/Light-emitting_diode) emitująca światło, gdy przepływa przez nią prąd. Jest to cyfrowy element wykonawczy, który ma 2 stany: włączony i wyłączony. Wysłanie wartości 1 włącza diodę LED, a 0 ją wyłącza. Dioda LED jest zewnętrznym elementem wykonawczym Grove i należy ją podłączyć do nakładki Grove Base na Raspberry Pi.

Logika lampki nocnej zapisana w pseudokodzie wygląda następująco:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Podłącz diodę LED

Dioda LED Grove jest dostarczana jako moduł z zestawem diod LED, dzięki czemu możesz wybrać kolor.

#### Zadanie — podłącz diodę LED

Podłącz diodę LED.

![Dioda LED Grove](../../../../../translated_images/pl/grove-led.6c853be93f473cf2.webp)

1. Wybierz swoją ulubioną diodę LED i włóż jej nóżki do dwóch otworów w module LED.

    Diody LED są diodami elektroluminescencyjnymi, a diody to urządzenia elektroniczne, przez które prąd może przepływać tylko w jednym kierunku. Oznacza to, że diodę LED trzeba podłączyć właściwą stroną, w przeciwnym razie nie będzie działać.

    Jedna nóżka diody LED to pin dodatni, a druga to pin ujemny. Dioda LED nie jest idealnie okrągła i z jednej strony jest nieco spłaszczona. Spłaszczona strona odpowiada pinowi ujemnemu. Podłączając diodę LED do modułu, upewnij się, że pin po zaokrąglonej stronie jest podłączony do gniazda oznaczonego **+** na zewnętrznej stronie modułu, a spłaszczona strona do gniazda bliżej środka modułu.

1. Moduł LED ma pokrętło, które umożliwia regulację jasności. Na początek ustaw je na maksimum, obracając je do oporu w lewo za pomocą małego śrubokręta krzyżakowego.

1. Włóż jeden koniec przewodu Grove do gniazda w module LED. Można go włożyć tylko w jeden sposób.

1. Przy wyłączonym Raspberry Pi podłącz drugi koniec przewodu Grove do gniazda cyfrowego oznaczonego **D5** na nakładce Grove Base przymocowanej do Pi. To drugie gniazdo od lewej w rzędzie gniazd obok pinów GPIO.

![Dioda LED Grove podłączona do gniazda D5](../../../../../translated_images/pl/pi-led.97f1d474981dc35d.webp)

## Zaprogramuj lampkę nocną

Lampkę nocną można teraz zaprogramować, używając czujnika światła Grove i diody LED Grove.

### Zadanie — zaprogramuj lampkę nocną

Zaprogramuj lampkę nocną.

1. Włącz Pi i poczekaj, aż się uruchomi

1. Otwórz w VS Code projekt lampki nocnej utworzony w poprzedniej części tego zadania — uruchomiony bezpośrednio na Pi lub połączony za pomocą rozszerzenia Remote SSH.

1. Dodaj następujący kod do `app.py` pliku, aby zaimportować wymaganą bibliotekę. Dodaj go na górze, poniżej pozostałych `import` wierszy.

    ```python
    from grove.grove_led import GroveLed
    ```

    Instrukcja `from grove.grove_led import GroveLed` importuje `GroveLed` z bibliotek Grove Python. Ta biblioteka zawiera kod do obsługi diody LED Grove.

1. Dodaj następujący kod po deklaracji `light_sensor` aby utworzyć instancję klasy zarządzającej diodą LED:

    ```python
    led = GroveLed(5)
    ```

    Wiersz `led = GroveLed(5)` tworzy instancję klasy `GroveLed` podłączonej do pinu **D5** — cyfrowego pinu Grove, do którego podłączona jest dioda LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Dodaj sprawdzenie wewnątrz pętli `while` i przed instrukcją `time.sleep` aby sprawdzić poziom oświetlenia i włączyć lub wyłączyć diodę LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ten kod sprawdza wartość `light` . Jeśli jest mniejsza niż 300, wywołuje metodę `on` klasy `GroveLed` , która wysyła do diody LED wartość cyfrową 1, włączając ją. Jeśli wartość oświetlenia jest równa lub większa niż 300, wywołuje metodę `off` , wysyłając do diody LED wartość cyfrową 0 i wyłączając ją.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. W terminalu VS Code uruchom następujące polecenie, aby uruchomić aplikację Python:

    ```sh
    python3 app.py
    ```

    Wartości natężenia światła będą wyświetlane w konsoli.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Zasłoń i odsłoń czujnik światła. Zauważ, że dioda LED zaświeci się, gdy poziom oświetlenia wynosi 300 lub mniej, i zgaśnie, gdy poziom oświetlenia przekroczy 300.

    > 💁 Jeśli dioda LED się nie zaświeci, upewnij się, że jest podłączona właściwą stroną, a pokrętło ustawiono na maksimum.

![Dioda LED podłączona do Pi włącza się i wyłącza w zależności od zmian poziomu oświetlenia](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Ten kod znajdziesz w folderze [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Udało Ci się pomyślnie napisać program lampki nocnej!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
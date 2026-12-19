# Zbuduj lampkę nocną — wirtualny sprzęt IoT

W tej części lekcji dodasz diodę LED do wirtualnego urządzenia IoT i użyjesz jej do stworzenia lampki nocnej.

## Wirtualny sprzęt

Lampka nocna wymaga jednego elementu wykonawczego, utworzonego w aplikacji CounterFit.

Elementem wykonawczym jest **LED**. W fizycznym urządzeniu IoT byłaby to [dioda elektroluminescencyjna](https://wikipedia.org/wiki/Light-emitting_diode) która emituje światło, gdy przepływa przez nią prąd. Jest to cyfrowy element wykonawczy, który ma 2 stany: włączony i wyłączony. Wysłanie wartości 1 włącza diodę LED, a 0 ją wyłącza.

Logika lampki nocnej w pseudokodzie wygląda następująco:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Dodaj element wykonawczy do CounterFit

Aby użyć wirtualnej diody LED, musisz dodać ją do aplikacji CounterFit

#### Zadanie — dodaj element wykonawczy do CounterFit

Dodaj diodę LED do aplikacji CounterFit.

1. Upewnij się, że aplikacja internetowa CounterFit z poprzedniej części tego zadania jest uruchomiona. Jeśli nie, uruchom ją i ponownie dodaj czujnik światła.

1. Utwórz diodę LED:

    1. W polu *Utwórz element wykonawczy* w panelu *Element wykonawczy* rozwiń listę *Typ elementu wykonawczego* i wybierz *LED*.

    1. Ustaw *Pin* na *5*

    1. Wybierz **Dodaj** przycisk, aby utworzyć diodę LED na pinie 5

    ![Ustawienia diody LED](../../../../../translated_images/pl/counterfit-create-led.ba9db1c9b8c622a6.webp)

    Dioda LED zostanie utworzona i pojawi się na liście elementów wykonawczych.

    ![Utworzona dioda LED](../../../../../translated_images/pl/counterfit-led.c0ab02de6d256ad8.webp)

    Po utworzeniu diody LED możesz zmienić jej kolor za pomocą *selektora* . Wybierz przycisk **Ustaw** aby zmienić kolor po jego wybraniu.

### Zaprogramuj lampkę nocną

Teraz można zaprogramować lampkę nocną, korzystając z czujnika światła CounterFit i diody LED.

#### Zadanie — zaprogramuj lampkę nocną

Zaprogramuj lampkę nocną.

1. Otwórz w VS Code projekt lampki nocnej utworzony w poprzedniej części tego zadania. W razie potrzeby zamknij i ponownie otwórz terminal, aby mieć pewność, że działa w środowisku wirtualnym.

1. Otwórz `app.py` plik

1. Dodaj poniższy kod do `app.py` pliku, aby zaimportować wymaganą bibliotekę. Należy go dodać na górze, poniżej pozostałych `import` wierszy.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Instrukcja `from counterfit_shims_grove.grove_led import GroveLed` importuje `GroveLed` z bibliotek Python CounterFit Grove shim. Ta biblioteka zawiera kod umożliwiający obsługę diody LED utworzonej w aplikacji CounterFit.

1. Dodaj poniższy kod po deklaracji `light_sensor` aby utworzyć instancję klasy zarządzającej diodą LED:

    ```python
    led = GroveLed(5)
    ```

    Wiersz `led = GroveLed(5)` tworzy instancję klasy `GroveLed` łączącej się z pinem **5** — pinem CounterFit Grove, do którego podłączona jest dioda LED.

1. Dodaj sprawdzenie wewnątrz pętli `while` , przed instrukcją `time.sleep` , aby sprawdzać poziom oświetlenia i włączać lub wyłączać diodę LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ten kod sprawdza wartość `light` . Jeśli jest mniejsza niż 300, wywołuje metodę `on` klasy `GroveLed` , która wysyła do diody LED wartość cyfrową 1, włączając ją. Jeśli wartość oświetlenia jest większa lub równa 300, wywołuje metodę `off` , wysyłając do diody LED wartość cyfrową 0 i wyłączając ją.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Uruchom aplikację Python w terminalu VS Code za pomocą następucego polecenia:

    ```sh
    python3 app.py
    ```

    Wartości oświetlenia będą wyświetlane w konsoli.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Zmień ustawienie *Wartość* lub ustawienia *Losowo* , aby zmieniać poziom oświetlenia tak, by przekraczał wartość 300 lub był od niej niższy. Dioda LED będzie się włączać i wyłączać.

![Dioda LED w aplikacji CounterFit włączająca się i wyłączająca w miarę zmian poziomu oświetlenia](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Ten kod znajdziesz w folderze [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Program lampki nocnej działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Tworzenie lampki nocnej — wirtualny sprzęt IoT

W tej części lekcji dodasz czujnik światła do wirtualnego urządzenia IoT.

## Wirtualny sprzęt

Lampka nocna potrzebuje jednego czujnika, utworzonego w aplikacji CounterFit.

Czujnikiem jest **czujnik światła**. W fizycznym urządzeniu IoT byłaby to [fotodioda](https://wikipedia.org/wiki/Photodiode) przekształcająca światło w sygnał elektryczny. Czujniki światła są czujnikami analogowymi, które wysyłają wartość całkowitą określającą względne natężenie światła, niepowiązane z żadną standardową jednostką miary, taką jak [luks](https://wikipedia.org/wiki/Lux).

### Dodawanie czujników do CounterFit

Aby użyć wirtualnego czujnika światła, należy dodać go do aplikacji CounterFit

#### Zadanie — dodaj czujniki do CounterFit

Dodaj czujnik światła do aplikacji CounterFit.

1. Upewnij się, że aplikacja internetowa CounterFit działa od poprzedniej części tego zadania. Jeśli nie, uruchom ją.

1. Utwórz czujnik światła:

    1. W polu *Utwórz czujnik* w panelu *Czujniki* rozwiń listę w polu *Typ czujnika* i wybierz *Światło*.

    1. Pozostaw *Jednostki* ustawione na *NoUnits*

    1. Upewnij się, że *pin* jest ustawiony na *0*

    1. Wybierz przycisk **Dodaj** aby utworzyć czujnik światła na pinie 0

    ![Ustawienia czujnika światła](../../../../../translated_images/pl/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Czujnik światła zostanie utworzony i pojawi się na liście czujników.

    ![Utworzony czujnik światła](../../../../../translated_images/pl/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programowanie czujnika światła

Teraz można zaprogramować urządzenie tak, aby korzystało z wbudowanego czujnika światła.

### Zadanie — zaprogramuj czujnik światła

Zaprogramuj urządzenie.

1. Otwórz w VS Code projekt lampki nocnej utworzony w poprzedniej części tego zadania. W razie potrzeby zamknij i utwórz ponownie terminal, aby upewnić się, że działa w środowisku wirtualnym.

1. Otwórz `app.py` plik

1. Dodaj poniższy kod na początku `app.py` pliku wraz z pozostałymi `import` instrukcjami importu wymaganych bibliotek:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Instrukcja `import time` importuje moduł Pythona `time` który zostanie użyty w dalszej części tego zadania.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Dodaj poniższy kod na końcu pliku, aby utworzyć instancje klas zarządzających czujnikiem światła:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Wiersz `light_sensor = GroveLightSensor(0)` tworzy instancję klasy `GroveLightSensor` połączoną z pinem **0** — pinem CounterFit Grove, do którego podłączony jest czujnik światła.

1. Dodaj po powyższym kodzie nieskończoną pętlę, która będzie odczytywać wartość czujnika światła i wyświetlać ją w konsoli:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Odczyta to bieżący poziom światła za pomocą właściwości `light` klasy `GroveLightSensor` . Ta właściwość odczytuje wartość analogową z pinu. Następnie wartość ta jest wyświetlana w konsoli.

1. Dodaj krótką, jednosekundową pauzę na końcu pętli `while` ponieważ nie trzeba stale sprawdzać poziomu światła. Pauza zmniejsza zużycie energii przez urządzenie.

    ```python
    time.sleep(1)
    ```

1. W terminalu VS Code uruchom poniższe polecenie, aby uruchomić aplikację Python:

    ```sh
    python3 app.py
    ```

    Wartości światła będą wyświetlane w konsoli. Początkowo wartość ta będzie wynosić 0.

1. W aplikacji CounterFit zmień wartość czujnika światła odczytywaną przez aplikację. Możesz to zrobić na jeden z dwóch sposobów:

    * Wprowadź liczbę w polu *Wartość* czujnika światła, a następnie wybierz przycisk **Ustaw** . Wprowadzona liczba będzie wartością zwracaną przez czujnik.

    * Zaznacz pole wyboru *Losowo* i wprowadź wartości *Min* oraz *Max* , a następnie wybierz przycisk **Ustaw** Za każdym razem, gdy czujnik odczyta wartość, zwróci losową liczbę z zakresu od *Min* do *Max*.

    Ustawione wartości będą wyświetlane w konsoli. Zmień ustawienie *Wartość* lub *Losowo* , aby zmienić wartość.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Ten kod znajdziesz w folderze [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Program lampki nocnej działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
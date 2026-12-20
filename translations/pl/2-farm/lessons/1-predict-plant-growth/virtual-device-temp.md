# Pomiar temperatury — wirtualny sprzęt IoT

W tej części lekcji dodasz czujnik temperatury do swojego wirtualnego urządzenia IoT.

## Wirtualny sprzęt

Wirtualne urządzenie IoT będzie korzystać z symulowanego czujnika Grove Digital Humidity and Temperature. Dzięki temu laboratorium będzie przebiegać tak samo jak w przypadku Raspberry Pi z fizycznym czujnikiem Grove DHT11.

Czujnik łączy **czujnik temperatury** z **czujnikiem wilgotności**, ale w tym laboratorium interesuje Cię tylko komponent czujnika temperatury. W fizycznym urządzeniu IoT czujnikiem temperatury byłby [termistor](https://wikipedia.org/wiki/Thermistor) mierzący temperaturę przez wykrywanie zmiany oporu wraz ze zmianą temperatury. Czujniki temperatury są zazwyczaj czujnikami cyfrowymi, które wewnętrznie przekształcają zmierzony opór na temperaturę wyrażoną w stopniach Celsjusza (lub Kelvina albo Fahrenheita).

### Dodawanie czujników do CounterFit

Aby używać wirtualnego czujnika wilgotności i temperatury, musisz dodać oba czujniki do aplikacji CounterFit

#### Zadanie — dodaj czujniki do CounterFit

Dodaj czujniki wilgotności i temperatury do aplikacji CounterFit.

1. Utwórz na komputerze nową aplikację Python w folderze o nazwie `temperature-sensor` z jednym plikiem o nazwie `app.py` oraz środowiskiem wirtualnym Python, a następnie dodaj pakiety pip CounterFit.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia i konfigurowania projektu Python CounterFit z lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Zainstaluj dodatkowy pakiet Pip, aby zainstalować shim CounterFit dla czujnika DHT11. Pamiętaj, aby instalować go z terminala, w którym aktywowano środowisko wirtualne.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Upewnij się, że aplikacja internetowa CounterFit jest uruchomiona

1. Utwórz czujnik wilgotności:

    1. W polu *Utwórz czujnik* w panelu *Czujniki* rozwiń pole *Typ czujnika* i wybierz *Wilgotność*.

    1. Pozostaw *Jednostki* ustawione na *Procenty*

    1. Upewnij się, że *Pin* jest ustawiony na *5*

    1. Wybierz przycisk **Dodaj** aby utworzyć czujnik wilgotności na pinie 5

    ![Ustawienia czujnika wilgotności](../../../../../translated_images/pl/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Czujnik wilgotności zostanie utworzony i pojawi się na liście czujników.

    ![Utworzony czujnik wilgotności](../../../../../translated_images/pl/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Utwórz czujnik temperatury:

    1. W polu *Utwórz czujnik* w panelu *Czujniki* rozwiń pole *Typ czujnika* i wybierz *Temperatura*.

    1. Pozostaw *Jednostki* ustawione na *Celsjusz*

    1. Upewnij się, że *Pin* jest ustawiony na *6*

    1. Wybierz przycisk **Dodaj** aby utworzyć czujnik temperatury na pinie 6

    ![Ustawienia czujnika temperatury](../../../../../translated_images/pl/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Czujnik temperatury zostanie utworzony i pojawi się na liście czujników.

    ![Utworzony czujnik temperatury](../../../../../translated_images/pl/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programowanie aplikacji czujnika temperatury

Teraz można zaprogramować aplikację czujnika temperatury, korzystając z czujników CounterFit.

### Zadanie — zaprogramuj aplikację czujnika temperatury

Zaprogramuj aplikację czujnika temperatury.

1. Upewnij się, że aplikacja `temperature-sensor` jest otwarta w VS Code

1. Otwórz plik `app.py` plik

1. Dodaj poniższy kod na początku pliku `app.py` aby połączyć aplikację z CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodaj poniższy kod do pliku `app.py` aby zaimportować wymagane biblioteki:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Instrukcja `from seeed_dht import DHT` importuje `DHT` klasę czujnika, która umożliwia interakcję z wirtualnym czujnikiem temperatury Grove za pomocą shima z modułu `counterfit_shims_seeed_python_dht` .

1. Dodaj poniższy kod po powyższym, aby utworzyć instancję klasy obsługującej wirtualny czujnik wilgotności i temperatury:

    ```python
    sensor = DHT("11", 5)
    ```

    Ten kod deklaruje instancję klasy `DHT` obsługującej wirtualny czujnik **C**yfrowym **W**ilgotności i **T**emperatury. Pierwszy parametr informuje kod, że używany czujnik to wirtualny *czujnik DHT11* . Drugi parametr informuje kod, że czujnik jest podłączony do portu `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Dodaj po powyższym kodzie nieskończoną pętlę, która będzie odczytywać wartość czujnika temperatury i wyświetlać ją w konsoli:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Wywołanie `sensor.read()` zwraca krotkę zawierającą wilgotność i temperaturę. Potrzebujesz tylko wartości temperatury, więc wilgotność jest pomijana. Następnie wartość temperatury jest wyświetlana w konsoli.

1. Na końcu pliku `loop` dodaj krótkie, dziesięciosekundowe uśpienie, ponieważ nie trzeba stale sprawdzać poziomu temperatury. Uśpienie zmniejsza zużycie energii przez urządzenie.

    ```python
    time.sleep(10)
    ```

1. W terminalu VS Code, przy aktywnym środowisku wirtualnym, uruchom aplikację Python za pomocą poniższego polecenia:

    ```sh
    python app.py
    ```

1. W aplikacji CounterFit zmień wartość czujnika temperatury, którą odczyta aplikacja. Możesz to zrobić na jeden z dwóch sposobów:

    * Wpisz liczbę w polu *Wartość* czujnika temperatury, a następnie wybierz przycisk **Ustaw** . Wpisana liczba będzie wartością zwracaną przez czujnik.

    * Zaznacz pole wyboru *Losowo* i wpisz wartość *Min* oraz *Max* , a następnie wybierz przycisk **Ustaw** . Za każdym razem, gdy czujnik odczyta wartość, będzie to losowa liczba z zakresu od *Min* do *Max*.

    Ustawione wartości powinny pojawić się w konsoli. Zmień ustawienia *Wartość* lub *Losowo* , aby zobaczyć zmianę wartości.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Ten kod znajdziesz w folderze [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Program czujnika temperatury działa poprawnie!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
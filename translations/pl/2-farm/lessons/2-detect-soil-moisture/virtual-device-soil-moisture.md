# Pomiar wilgotności gleby — wirtualny sprzęt IoT

W tej części lekcji dodasz pojemnościowy czujnik wilgotności gleby do wirtualnego urządzenia IoT i odczytasz z niego wartości.

## Wirtualny sprzęt

Wirtualne urządzenie IoT będzie korzystać z symulowanego pojemnościowego czujnika wilgotności gleby Grove. Dzięki temu to laboratorium będzie przebiegać tak samo jak w przypadku użycia Raspberry Pi z fizycznym pojemnościowym czujnikiem wilgotności gleby Grove.

W fizycznym urządzeniu IoT czujnikiem wilgotności gleby byłby czujnik pojemnościowy, który mierzy wilgotność gleby, wykrywając jej pojemność — właściwość zmieniającą się wraz ze zmianą wilgotności gleby. Wraz ze wzrostem wilgotności gleby napięcie maleje.

To czujnik analogowy, więc do raportowania wartości z zakresu 1–1023 używa symulowanego 10-bitowego przetwornika ADC.

### Dodawanie czujnika wilgotności gleby do CounterFit

Aby używać wirtualnego czujnika wilgotności gleby, musisz dodać go do aplikacji CounterFit

#### Zadanie — dodawanie czujnika wilgotności gleby do CounterFit

Dodaj czujnik wilgotności gleby do aplikacji CounterFit.

1. Utwórz na komputerze nową aplikację Python w folderze o nazwie `soil-moisture-sensor` zawierającą jeden plik o nazwie `app.py` oraz środowisko wirtualne Python, a następnie dodaj pakiety pip CounterFit.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia i konfigurowania projektu Python CounterFit z lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Upewnij się, że aplikacja internetowa CounterFit jest uruchomiona

1. Utwórz czujnik wilgotności gleby:

    1. W polu *Utwórz czujnik* w panelu *Czujniki* rozwiń listę *Typ czujnika* i wybierz *Wilgotność gleby*.

    1. Pozostaw *Jednostki* ustawione na *Brak jednostek*

    1. Upewnij się, że *Pin* jest ustawiony na *0*

    1. Wybierz **Dodaj** aby utworzyć czujnik *Wilgotność gleby* na pinie 0

    ![Ustawienia czujnika wilgotności gleby](../../../../../translated_images/pl/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Czujnik wilgotności gleby zostanie utworzony i pojawi się na liście czujników.

    ![Utworzony czujnik wilgotności gleby](../../../../../translated_images/pl/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programowanie aplikacji czujnika wilgotności gleby

Aplikację czujnika wilgotności gleby można teraz zaprogramować przy użyciu czujników CounterFit.

### Zadanie — programowanie aplikacji czujnika wilgotności gleby

Zaprogramuj aplikację czujnika wilgotności gleby.

1. Upewnij się, że aplikacja `soil-moisture-sensor` jest otwarta w VS Code

1. Otwórz plik `app.py` plik

1. Dodaj poniższy kod na początku pliku `app.py` aby połączyć aplikację z CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodaj poniższy kod do pliku `app.py` aby zaimportować wymagane biblioteki:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Instrukcja `import time` importuje `time` moduł, który zostanie użyty w dalszej części tego zadania.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Dodaj poniższy kod, aby utworzyć instancję klasy `ADC` :

    ```python
    adc = ADC()
    ```

1. Dodaj nieskończoną pętlę, która odczytuje dane z tego przetwornika ADC na pinie 0 i zapisuje wynik w konsoli. Następnie pętla może odczekać 10 sekund przed kolejnym odczytem.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. W aplikacji CounterFit zmień wartość czujnika wilgotności gleby, którą odczyta aplikacja. Możesz to zrobić na jeden z dwóch sposobów:

    * Wpisz liczbę w polu *Wartość* czujnika wilgotności gleby, a następnie wybierz przycisk **Ustaw** . Wpisana liczba będzie wartością zwracaną przez czujnik.

    * Zaznacz pole wyboru *Losowo* i wpisz wartości *Min* i *Maks* a następnie wybierz przycisk **Ustaw** . Przy każdym odczycie czujnik zwróci losową liczbę z zakresu od *Min* do *Maks*.

1. Uruchom aplikację Python. Zobaczysz pomiary wilgotności gleby zapisywane w konsoli. Zmień ustawienie *Wartość* lub *Losowo* , aby zobaczyć zmianę wartości.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Ten kod znajdziesz w folderze [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Program czujnika wilgotności gleby działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
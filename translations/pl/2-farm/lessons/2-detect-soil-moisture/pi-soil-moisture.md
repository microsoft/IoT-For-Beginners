# Pomiar wilgotności gleby — Raspberry Pi

W tej części lekcji podłączysz do Raspberry Pi pojemnościowy czujnik wilgotności gleby i odczytasz z niego wartości.

## Sprzęt

Do Raspberry Pi potrzebny jest pojemnościowy czujnik wilgotności gleby.

Użyjesz czujnika [pojemnościowego czujnika wilgotności gleby](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), który mierzy wilgotność gleby, wykrywając jej pojemność elektryczną — właściwość zmieniającą się wraz ze zmianą wilgotności. Wraz ze wzrostem wilgotności gleby napięcie maleje.

To czujnik analogowy, więc korzysta z pinu analogowego oraz 10-bitowego przetwornika ADC na płytce Grove Base Hat podłączonej do Pi, który zamienia napięcie na sygnał cyfrowy z zakresu od 1 do 1023. Następnie jest on przesyłany przez I<sup>2</sup>C za pośrednictwem pinów GPIO w Pi.

### Podłącz czujnik wilgotności gleby

Czujnik wilgotności gleby Grove można podłączyć do Raspberry Pi.

#### Zadanie — podłącz czujnik wilgotności gleby

Podłącz czujnik wilgotności gleby.

![Czujnik wilgotności gleby Grove](../../../../../translated_images/pl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Włóż jeden koniec przewodu Grove do gniazda czujnika wilgotności gleby. Można go włożyć tylko w jeden sposób.

1. Gdy Raspberry Pi jest wyłączone, podłącz drugi koniec przewodu Grove do gniazda analogowego oznaczonego **A0** na płytce Grove Base Hat podłączonej do Pi. To gniazdo znajduje się w rzędzie obok pinów GPIO, jako drugie od prawej strony.

![Czujnik wilgotności gleby Grove podłączony do gniazda A0](../../../../../translated_images/pl/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Włóż czujnik wilgotności gleby do ziemi. Ma on „linię maksymalnego poziomu” — białą linię biegnącą w poprzek czujnika. Włóż czujnik do tej linii, ale nie przekraczaj jej.

![Czujnik wilgotności gleby Grove umieszczony w ziemi](../../../../../translated_images/pl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Zaprogramuj czujnik wilgotności gleby

Teraz można zaprogramować Raspberry Pi tak, aby korzystało z podłączonego czujnika wilgotności gleby.

### Zadanie — zaprogramuj czujnik wilgotności gleby

Zaprogramuj urządzenie.

1. Włącz Pi i poczekaj, aż się uruchomi

1. Uruchom VS Code bezpośrednio na Pi lub połącz się z nim za pomocą rozszerzenia Remote SSH.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji konfiguracji i uruchamiania VS Code w lekcji 1 projektu nightlight](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. W terminalu utwórz nowy folder w `pi` katalogu domowym użytkownika o nazwie `soil-moisture-sensor`. W tym folderze utwórz plik o nazwie `app.py`.

1. Otwórz ten folder w VS Code

1. Dodaj poniższy kod do pliku `app.py` aby zaimportować wymagane biblioteki:

    ```python
    import time
    from grove.adc import ADC
    ```

    Instrukcja `import time` importuje `time` moduł, który będzie używany w dalszej części tego zadania.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Dodaj poniższy kod, aby utworzyć instancję klasy `ADC` :

    ```python
    adc = ADC()
    ```

1. Dodaj nieskończoną pętlę, która odczytuje dane z tego przetwornika ADC na pinie A0 i zapisuje wynik w konsoli. Między odczytami pętla może odczekiwać 10 sekund.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Uruchom aplikację w Pythonie. Pomiary wilgotności gleby będą wyświetlane w konsoli. Dodaj wodę do ziemi albo wyjmij z niej czujnik i obserwuj, jak zmienia się wartość.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Na powyższym przykładowym wyniku widać, że napięcie spada w miarę dolewania wody.

> 💁 Ten kod znajdziesz w folderze [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Program obsługujący czujnik wilgotności gleby działa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
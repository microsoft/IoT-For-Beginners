# Zbuduj lampkę nocną — Raspberry Pi

W tej części lekcji dodasz czujnik światła do Raspberry Pi.

## Sprzęt

Czujnikiem używanym w tej lekcji jest **czujnik światła** który wykorzystuje [fotodiodę](https://wikipedia.org/wiki/Photodiode) do przekształcania światła w sygnał elektryczny. Jest to czujnik analogowy, który wysyła wartość całkowitą od 0 do 1000, wskazującą względne natężenie światła, które nie odpowiada żadnej standardowej jednostce miary, takiej jak [luks](https://wikipedia.org/wiki/Lux).

Czujnik światła to zewnętrzny czujnik Grove i należy go podłączyć do nakładki Grove Base na Raspberry Pi.

### Podłącz czujnik światła

Czujnik światła Grove używany do wykrywania poziomu oświetlenia należy podłączyć do Raspberry Pi.

#### Zadanie — podłącz czujnik światła

Podłącz czujnik światła

![Czujnik światła Grove](../../../../../translated_images/pl/grove-light-sensor.b8127b7c434e632d.webp)

1. Włóż jeden koniec przewodu Grove do gniazda w module czujnika światła. Można go włożyć tylko w jeden sposób.

1. Gdy Raspberry Pi jest wyłączone, podłącz drugi koniec przewodu Grove do gniazda analogowego oznaczonego **A0** na nakładce Grove Base podłączonej do Pi. To gniazdo jest drugie od prawej w rzędzie gniazd obok pinów GPIO.

![Czujnik światła Grove podłączony do gniazda A0](../../../../../translated_images/pl/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Zaprogramuj czujnik światła

Urządzenie można teraz zaprogramować za pomocą czujnika światła Grove.

### Zadanie — zaprogramuj czujnik światła

Zaprogramuj urządzenie.

1. Włącz Pi i poczekaj na jego uruchomienie

1. Otwórz w VS Code projekt lampki nocnej utworzony w poprzedniej części tego zadania, uruchamiając VS Code bezpośrednio na Pi lub łącząc się za pomocą rozszerzenia Remote SSH.

1. Otwórz `app.py` plik i usuń z niego cały kod

1. Dodaj następujący kod do `app.py` pliku, aby zaimportować wymagane biblioteki:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Instrukcja `import time` importuje `time` moduł, który zostanie użyty w dalszej części tego zadania.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Dodaj poniższy kod po powyższym, aby utworzyć instancję klasy zarządzającej czujnikiem światła:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Wiersz `light_sensor = GroveLightSensor(0)` tworzy instancję klasy `GroveLightSensor` podłączając ją do pinu **A0** — analogowego pinu Grove, do którego podłączony jest czujnik światła.

1. Dodaj po powyższym kodzie nieskończoną pętlę, która będzie odczytywać wartość z czujnika światła i wyświetlać ją w konsoli:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Odczyta to bieżący poziom oświetlenia w skali od 0 do 1023, używając właściwości `light` klasy `GroveLightSensor` Ta właściwość odczytuje wartość analogową z pinu. Następnie wartość ta jest wyświetlana w konsoli.

1. Dodaj krótką, jednosekundową przerwę na końcu instrukcji `loop` ponieważ poziomu oświetlenia nie trzeba sprawdzać bez przerwy. Przerwa zmniejsza zużycie energii przez urządzenie.

    ```python
    time.sleep(1)
    ```

1. W terminalu VS Code uruchom poniższe polecenie, aby uruchomić aplikację Python:

    ```sh
    python3 app.py
    ```

    Wartości natężenia światła będą wyświetlane w konsoli. Zasłoń i odsłoń czujnik światła, a wartości się zmienią:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Ten kod znajdziesz w folderze [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) folderze.

😀 Dodanie czujnika do programu lampki nocnej zakończyło się powodzeniem!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Pomiar temperatury — Raspberry Pi

W tej części lekcji dodasz czujnik temperatury do Raspberry Pi.

## Sprzęt

Używany czujnik to [czujnik wilgotności i temperatury DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), łączący 2 czujniki w jednej obudowie. Jest dość popularny; dostępnych jest wiele czujników łączących pomiar temperatury, wilgotności, a czasem także ciśnienia atmosferycznego. Elementem czujnika temperatury jest termistor o ujemnym współczynniku temperaturowym (NTC) , czyli termistor, którego rezystancja maleje wraz ze wzrostem temperatury.

To czujnik cyfrowy, wyposażony w zintegrowany przetwornik ADC, który tworzy sygnał cyfrowy zawierający dane o temperaturze i wilgotności, odczytywane przez mikrokontroler.

### Podłącz czujnik temperatury

Czujnik temperatury Grove można podłączyć do Raspberry Pi.

#### Zadanie

Podłącz czujnik temperatury

![Czujnik temperatury Grove](../../../../../translated_images/pl/grove-dht11.07f8eafceee17004.webp)

1. Podłącz jeden koniec przewodu Grove do gniazda czujnika wilgotności i temperatury. Można go włożyć tylko w jedną stronę.

1. Gdy Raspberry Pi jest wyłączone, podłącz drugi koniec przewodu Grove do gniazda cyfrowego oznaczonego **D5** na nakładce Grove Base hat podłączonej do Pi. To drugie gniazdo od lewej w rzędzie gniazd obok pinów GPIO.

![Czujnik temperatury Grove podłączony do gniazda A0](../../../../../translated_images/pl/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Zaprogramuj czujnik temperatury

Teraz można zaprogramować urządzenie tak, aby korzystało z podłączonego czujnika temperatury.

### Zadanie

Zaprogramuj urządzenie.

1. Włącz Pi i poczekaj, aż się uruchomi

1. Uruchom VS Code bezpośrednio na Pi albo połącz się z nim za pomocą rozszerzenia Remote SSH.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji konfiguracji i uruchamiania VS Code z lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. W terminalu utwórz nowy folder w katalogu `pi` domowym użytkownika o nazwie `temperature-sensor`. Utwórz w tym folderze plik o nazwie `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Otwórz ten folder w VS Code

1. Aby korzystać z czujnika temperatury i wilgotności, trzeba zainstalować dodatkowy pakiet Pip. W terminalu w VS Code uruchom następujące polecenie, aby zainstalować ten pakiet Pip na Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Dodaj poniższy kod do pliku `app.py` aby zaimportować wymagane biblioteki:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Instrukcja `from seeed_dht import DHT` importuje klasę `DHT` czujnika, która służy do obsługi czujnika temperatury Grove, z modułu `seeed_dht` .

1. Dodaj poniższy kod po powyższym, aby utworzyć instancję klasy obsługującej czujnik temperatury:

    ```python
    sensor = DHT("11", 5)
    ```

    Tworzy to instancję klasy `DHT` obsługującej **C**yfrowy **W**ilgotności i **T**emperatury. Pierwszy parametr informuje kod, że używanym czujnikiem jest *DHT11* — biblioteka, z której korzystasz, obsługuje także inne warianty tego czujnika. Drugi parametr informuje kod, że czujnik jest podłączony do portu cyfrowego `D5` na nakładce Grove Base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Dodaj po powyższym kodzie nieskończoną pętlę, która będzie odczytywać wartość z czujnika temperatury i wyświetlać ją w konsoli:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Wywołanie `sensor.read()` zwraca krotkę zawierającą wilgotność i temperaturę. Potrzebujesz tylko wartości temperatury, więc wilgotność jest pomijana. Następnie wartość temperatury jest wyświetlana w konsoli.

1. Dodaj krótką, dziesięciosekundową pauzę na końcu pętli `loop` ponieważ nie trzeba stale sprawdzać temperatury. Pauza zmniejsza zużycie energii przez urządzenie.

    ```python
    time.sleep(10)
    ```

1. W terminalu VS Code uruchom poniższe polecenie, aby uruchomić aplikację w Pythonie:

    ```sh
    python3 app.py
    ```

    W konsoli powinny pojawić się wartości temperatury. Podgrzej czujnik, na przykład przyciskając do niego kciuk lub używając wentylatora, aby zobaczyć zmiany wartości:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Ten kod znajdziesz w folderze [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Program czujnika temperatury zakończył się powodzeniem!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
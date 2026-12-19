# Wykrywanie zbliżenia — Raspberry Pi

W tej części lekcji podłączysz do Raspberry Pi czujnik zbliżeniowy i odczytasz z niego odległość.

## Sprzęt

Raspberry Pi potrzebuje czujnika zbliżeniowego.

Używanym czujnikiem będzie [czujnik odległości Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Czujnik ten wykorzystuje laserowy moduł pomiaru odległości. Jego zasięg wynosi od 10 mm do 2000 mm (1 cm – 2 m), a pomiary w tym zakresie są dość dokładne; odległości powyżej 1000 mm są zgłaszane jako 8109 mm.

Dalmierz laserowy znajduje się z tyłu czujnika, po stronie przeciwnej do gniazda Grove.

To czujnik I<sup>2</sup>C.

### Podłącz czujnik czasu przelotu

Czujnik czasu przelotu Grove można podłączyć do Raspberry Pi.

#### Zadanie — podłącz czujnik czasu przelotu

Podłącz czujnik czasu przelotu.

![Czujnik czasu przelotu Grove](../../../../../translated_images/pl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Włóż jeden koniec przewodu Grove do gniazda czujnika czasu przelotu. Pasuje tylko w jednym ułożeniu.

1. Gdy Raspberry Pi jest wyłączone, podłącz drugi koniec przewodu Grove do jednego z gniazd I<sup>2</sup>C oznaczonych **I<sup>2</sup>C** na nakładce Grove Base podłączonej do Pi. Gniazda te znajdują się w dolnym rzędzie, po przeciwnej stronie niż piny GPIO i obok szczeliny na przewód kamery.

![Czujnik czasu przelotu Grove podłączony do gniazda I²C](../../../../../translated_images/pl/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programowanie czujnika czasu przelotu

Teraz można zaprogramować Raspberry Pi tak, aby korzystało z podłączonego czujnika czasu przelotu.

### Zadanie — zaprogramuj czujnik czasu przelotu

Zaprogramuj urządzenie.

1. Włącz Pi i poczekaj, aż się uruchomi.

1. Otwórz `fruit-quality-detector` w VS Code, bezpośrednio na Pi albo łącząc się za pomocą rozszerzenia Remote SSH.

1. Zainstaluj pakiet Pip rpi-vl53l0x — pakiet Python umożliwiający komunikację z czujnikiem odległości VL53L0X działającym na zasadzie czasu przelotu. Zainstaluj go za pomocą tego polecenia pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Utwórz w tym projekcie nowy plik o nazwie `distance-sensor.py`.

    > 💁 Łatwym sposobem na symulowanie wielu urządzeń IoT jest umieszczenie każdego z nich w osobnym pliku Python, a następnie uruchomienie ich jednocześnie.

1. Dodaj do tego pliku następujący kod:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Importuje bibliotekę magistrali I<sup>2</sup>C Grove oraz bibliotekę czujnika obsługującą podstawowy sprzęt czujnika wbudowany w czujnik czasu przelotu Grove.

1. Poniżej dodaj następujący kod, aby uzyskać dostęp do czujnika:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Ten kod deklaruje czujnik odległości korzystający z magistrali I<sup>2</sup>C Grove, a następnie uruchamia czujnik.

1. Na koniec dodaj nieskończoną pętlę odczytującą odległości:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ten kod czeka, aż wartość z czujnika będzie gotowa do odczytu, a następnie wyświetla ją w konsoli.

1. Uruchom ten kod.

    > 💁 Pamiętaj, że ten plik nazywa się `distance-sensor.py`! Uruchom go za pomocą Pythona, a nie `app.py`.

1. W konsoli pojawią się pomiary odległości. Umieść obiekty w pobliżu czujnika, aby zobaczyć pomiar odległości:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Dalmierz znajduje się z tyłu czujnika, dlatego podczas pomiaru odległości używaj właściwej strony.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Ten kod znajdziesz w folderze [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Program czujnika zbliżeniowego działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
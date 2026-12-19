# Wykrywanie zbliżenia — wirtualny sprzęt IoT

W tej części lekcji dodasz czujnik zbliżeniowy do wirtualnego urządzenia IoT i odczytasz z niego odległość.

## Sprzęt

Wirtualne urządzenie IoT będzie korzystać z symulowanego czujnika odległości.

W fizycznym urządzeniu IoT użyłbyś czujnika z modułem laserowego pomiaru odległości.

### Dodawanie czujnika odległości do CounterFit

Aby użyć wirtualnego czujnika odległości, musisz dodać go do aplikacji CounterFit

#### Zadanie — dodaj czujnik odległości do CounterFit

Dodaj czujnik odległości do aplikacji CounterFit.

1. Otwórz `fruit-quality-detector` kod w VS Code i upewnij się, że środowisko wirtualne jest aktywne.

1. Zainstaluj dodatkowy pakiet Pip, aby dodać warstwę pośredniczącą CounterFit, która może komunikować się z czujnikami odległości, symulując działanie pakietu [rpi-vl53l0x Pip package](https://pypi.org/project/rpi-vl53l0x/), czyli pakietu Python współpracującego z [a VL53L0X time-of-flight distance sensor](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Upewnij się, że instalujesz go z terminala, w którym aktywne jest środowisko wirtualne.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Upewnij się, że aplikacja internetowa CounterFit jest uruchomiona

1. Utwórz czujnik odległości:

    1. W polu *Utwórz czujnik* w panelu *Czujniki* rozwiń pole *Typ czujnika* i wybierz *Odległość*.

    1. Pozostaw *Jednostki* jako `Millimeter`

    1. Ten czujnik korzysta z interfejsu I<sup>2</sup>C, więc ustaw adres na `0x29`. Jeśli użyjesz fizycznego czujnika VL53L0X, jego adres będzie ustalony na stałe.

    1. Wybierz przycisk **Dodaj** , aby utworzyć czujnik odległości

    ![Ustawienia czujnika odległości](../../../../../translated_images/pl/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Czujnik odległości zostanie utworzony i pojawi się na liście czujników.

    ![Utworzony czujnik odległości](../../../../../translated_images/pl/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programowanie czujnika odległości

Możesz teraz zaprogramować wirtualne urządzenie IoT tak, aby korzystało z symulowanego czujnika odległości.

### Zadanie — programowanie czujnika czasu przelotu

1. Utwórz nowy plik w projekcie o nazwie `fruit-quality-detector` projekcie o nazwie `distance-sensor.py`.

    > 💁 Łatwym sposobem na symulowanie wielu urządzeń IoT jest umieszczenie kodu dla każdego z nich w osobnym pliku Python, a następnie uruchomienie ich jednocześnie.

1. Rozpocznij połączenie z CounterFit za pomocą poniższego kodu:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodaj poniższy kod pod tym fragmentem:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Importuje on warstwę pośredniczącą biblioteki czujnika VL53L0X mierzącego czas przelotu.

1. Poniżej dodaj następujący kod, aby uzyskać dostęp do czujnika:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Ten kod deklaruje czujnik odległości, a następnie go uruchamia.

1. Na koniec dodaj nieskończoną pętlę odczytującą odległości:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ten kod czeka, aż wartość z czujnika będzie gotowa do odczytu, a następnie wyświetla ją w konsoli.

1. Uruchom ten kod.

    > 💁 Nie zapomnij, że ten plik nazywa się `distance-sensor.py`! Upewnij się, że uruchamiasz go za pomocą Pythona, a nie `app.py`.

1. W konsoli pojawią się odczyty odległości. Zmień wartość w CounterFit, aby zobaczyć, jak się zmienia, lub użyj wartości losowych.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> Ten kod znajdziesz w [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) folderze.

😀 Program czujnika zbliżeniowego działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Publikowanie temperatury — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji opublikujesz przez MQTT wartości temperatury odczytane przez Raspberry Pi lub wirtualne urządzenie IoT, aby można ich było później użyć do obliczenia GDD.

## Publikowanie temperatury

Po odczytaniu temperatury można opublikować ją przez MQTT do kodu „serwera”, który odczyta wartości i zapisze je, aby można ich było użyć do obliczenia GDD.

### Zadanie — opublikuj temperaturę

Zaprogramuj urządzenie tak, aby publikowało dane dotyczące temperatury.

1. Otwórz `temperature-sensor` projekt aplikacji, jeśli nie jest jeszcze otwarty

1. Powtórz czynności z lekcji 4, aby połączyć się z MQTT i wysłać telemetrię. Użyjesz tego samego publicznego brokera Mosquitto.

    Wykonaj następujące czynności:

    - Dodaj pakiet pip MQTT
    - Dodaj kod łączący się z brokerem MQTT
    - Dodaj kod publikujący telemetrię

    > ⚠️ W razie potrzeby zapoznaj się z [instrukcjami łączenia się z MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) oraz z [instrukcjami wysyłania telemetrii](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) z lekcji 4.

1. Upewnij się, że `client_name` odzwierciedla nazwę tego projektu:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. W telemetrii zamiast wartości natężenia światła wyślij wartość temperatury odczytaną z czujnika DHT, umieszczając ją we właściwości dokumentu JSON o nazwie `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Wartości temperatury nie trzeba odczytywać zbyt często — w krótkim czasie niewiele się zmieni, dlatego ustaw `time.sleep` na 10 minut:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funkcja `sleep` przyjmuje czas w sekundach, więc aby ułatwić odczyt wartości, jest ona przekazywana jako wynik obliczenia. Minuta ma 60 sekund, więc 10 × (60 sekund na minutę) daje 10-minutowe opóźnienie.

1. Uruchom kod tak samo, jak kod z poprzedniej części zadania. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że aplikacja CounterFit jest uruchomiona oraz że czujniki wilgotności i temperatury zostały utworzone na odpowiednich pinach.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Ten kod znajdziesz w folderze [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) lub w folderze [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Udało Ci się opublikować temperaturę jako telemetrię z urządzenia.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
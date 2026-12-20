# Steruj lampką nocną przez Internet — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji wyślesz dane telemetryczne dotyczące poziomu natężenia światła z Raspberry Pi lub wirtualnego urządzenia IoT do brokera MQTT.

## Publikowanie danych telemetrycznych

Następnym krokiem jest utworzenie dokumentu JSON z danymi telemetrycznymi i wysłanie go do brokera MQTT.

### Zadanie

Opublikuj dane telemetryczne w brokerze MQTT.

1. Otwórz projekt lampki nocnej w VS Code.

1. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że terminal działa w środowisku wirtualnym. Jeśli używasz Raspberry Pi, nie będziesz korzystać ze środowiska wirtualnego.

1. Dodaj następujący import na początku `app.py` pliku:

    ```python
    import json
    ```

    Biblioteka `json` służy do kodowania danych telemetrycznych w postaci dokumentu JSON.

1. Dodaj poniższy kod po `client_name` deklaracji:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Ciąg `client_telemetry_topic` jest tematem MQTT, na który urządzenie będzie publikować poziomy natężenia światła.

1. Zastąp zawartość pętli `while True:` na końcu pliku poniższym kodem:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Ten kod umieszcza poziom natężenia światła w dokumencie JSON i publikuje go w brokerze MQTT. Następnie wstrzymuje działanie, aby zmniejszyć częstotliwość wysyłania wiadomości.

1. Uruchom kod tak samo jak kod z poprzedniej części zadania. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że aplikacja CounterFit jest uruchomiona oraz że czujnik światła i dioda LED zostały utworzone na właściwych pinach.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Ten kod znajdziesz w folderze [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) lub w folderze [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Udało Ci się wysłać dane telemetryczne z urządzenia.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
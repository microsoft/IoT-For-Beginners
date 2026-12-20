# Steruj lampką nocną przez Internet — wirtualny sprzęt IoT i Raspberry Pi

Urządzenie IoT należy zaprogramować tak, aby komunikowało się z *test.mosquitto.org* za pomocą MQTT, wysyłając wartości telemetryczne z odczytem czujnika światła i odbierając polecenia sterujące diodą LED.

W tej części lekcji połączysz Raspberry Pi lub wirtualne urządzenie IoT z brokerem MQTT.

## Zainstaluj pakiet klienta MQTT

Aby komunikować się z brokerem MQTT, musisz zainstalować pakiet biblioteki MQTT z pip na swoim Pi albo w środowisku wirtualnym, jeśli używasz wirtualnego urządzenia.

### Zadanie

Zainstaluj pakiet pip

1. Otwórz projekt lampki nocnej w VS Code.

1. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że terminal działa w środowisku wirtualnym. Jeśli używasz Raspberry Pi, nie będziesz korzystać ze środowiska wirtualnego.

1. Uruchom następujące polecenie, aby zainstalować pakiet MQTT z pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Zaprogramuj urządzenie

Urządzenie jest gotowe do zaprogramowania.

### Zadanie

Napisz kod urządzenia.

1. Dodaj następujący import na początku pliku `app.py` plik:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteka `paho.mqtt.client` umożliwia aplikacji komunikację przez MQTT.

1. Dodaj poniższy kod po definicjach czujnika światła i diody LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Zastąp `<ID>` unikatowym identyfikatorem, który będzie nazwą klienta tego urządzenia, a później także identyfikatorem tematów, do których urządzenie publikuje i które subskrybuje. Broker *test.mosquitto.org* jest publiczny i korzysta z niego wiele osób, w tym inni uczniowie wykonujący to zadanie. Unikatowa nazwa klienta MQTT i nazwy tematów sprawią, że Twój kod nie będzie kolidować z kodem innych osób. Ten identyfikator będzie też potrzebny podczas tworzenia kodu serwera w dalszej części zadania.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Dodaj poniższy kod pod tym nowym kodem, aby utworzyć obiekt klienta MQTT i połączyć się z brokerem MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ten kod tworzy obiekt klienta z użyciem interfejsu API wywołań zwrotnych w wersji 2 biblioteki Paho, a `client_id` ma wartość unikatowej nazwy klienta. Łączy się z publicznym brokerem MQTT i uruchamia pętlę przetwarzania działającą w wątku w tle, która nasłuchuje wiadomości we wszystkich subskrybowanych tematach. Paho 2 wymaga Pythona w wersji 3.7 lub nowszej; użyj aktualnie obsługiwanej wersji Pythona.

1. Uruchom kod tak samo jak kod z poprzedniej części zadania. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że aplikacja CounterFit jest uruchomiona, a czujnik światła i dioda LED zostały utworzone na właściwych pinach.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Ten kod znajdziesz w folderze [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) lub w folderze [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Udało Ci się połączyć urządzenie z brokerem MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
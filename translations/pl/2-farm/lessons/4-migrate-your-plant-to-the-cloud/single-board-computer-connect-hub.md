# Połącz urządzenie IoT z chmurą — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji połączysz swoje wirtualne urządzenie IoT lub Raspberry Pi z usługą IoT Hub, aby wysyłać dane telemetryczne i odbierać polecenia.

## Połącz urządzenie z usługą IoT Hub

Następnym krokiem jest połączenie urządzenia z usługą IoT Hub.

### Zadanie — połącz się z usługą IoT Hub

1. Otwórz `soil-moisture-sensor` folder w VS Code. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że środowisko wirtualne jest uruchomione w terminalu.

1. Zainstaluj dodatkowe pakiety Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` to biblioteka służąca do komunikacji z usługą IoT Hub.

1. Dodaj następujące instrukcje importu na początku `app.py` pliku, poniżej istniejących instrukcji importu:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Ten kod importuje zestaw SDK do komunikacji z usługą IoT Hub.

1. Usuń `import paho.mqtt.client as mqtt` — ta biblioteka nie jest już potrzebna. Usuń cały kod MQTT, w tym nazwy tematów oraz cały kod używający `mqtt_client` i `handle_command`. Pozostaw pętlę `while True:` ; usuń tylko wiersz `mqtt_client.publish` z tej pętli.

1. Dodaj poniższy kod po instrukcjach importu:

    ```python
    connection_string = "<connection string>"
    ```

    Zastąp `<connection string>` ciągiem połączenia pobranym wcześniej w tej lekcji dla urządzenia.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Poniżej tego kodu dodaj poniższy fragment, aby utworzyć obiekt klienta urządzenia, który może komunikować się z usługą IoT Hub, i nawiązać połączenie:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Uruchom ten kod. Zobaczysz, że urządzenie się łączy.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Wysyłanie danych telemetrycznych

Teraz, gdy urządzenie jest połączone, możesz wysyłać dane telemetryczne do usługi IoT Hub zamiast do brokera MQTT.

### Zadanie — wysyłanie danych telemetrycznych

1. Dodaj poniższy kod wewnątrz pętli `while True` , tuż przed wywołaniem sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Ten kod tworzy komunikat IoT Hub `Message` zawierający odczyt wilgotności gleby w postaci ciągu JSON, a następnie wysyła go do usługi IoT Hub jako wiadomość z urządzenia do chmury.

## Obsługa poleceń

Urządzenie musi obsługiwać polecenie z kodu serwera, które steruje przekaźnikiem. Jest ono wysyłane jako żądanie metody bezpośredniej.

## Zadanie — obsługa żądania metody bezpośredniej

1. Dodaj poniższy kod przed `while True` pętlą:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Ten kod definiuje metodę, `handle_method_request`, która zostanie wywołana, gdy usługa IoT Hub wywoła metodę bezpośrednią. Każda metoda bezpośrednia ma nazwę, a ten kod oczekuje metody o nazwie `relay_on` włączającej przekaźnik, oraz `relay_off` wyłączającej przekaźnik.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Metody bezpośrednie wymagają odpowiedzi, która poinformuje wywołujący kod o ich obsłużeniu. Dodaj poniższy kod na końcu funkcji `handle_method_request` , aby utworzyć odpowiedź na żądanie:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Ten kod wysyła odpowiedź na żądanie metody bezpośredniej z kodem stanu HTTP 200, a następnie przekazuje ją z powrotem do usługi IoT Hub.

1. Dodaj poniższy kod po definicji tej funkcji:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Ten kod informuje klienta IoT Hub, aby wywołał funkcję `handle_method_request` po wywołaniu metody bezpośredniej.

> 💁 Ten kod znajdziesz w [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) lub [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) folderze.

😀 Program czujnika wilgotności gleby jest połączony z usługą IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
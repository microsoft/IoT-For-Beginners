# Připojte své zařízení IoT ke cloudu – virtuální hardware IoT a Raspberry Pi

V této části lekce připojíte své virtuální zařízení IoT nebo Raspberry Pi ke službě IoT Hub, abyste mohli odesílat telemetrii a přijímat příkazy.

## Připojení zařízení ke službě IoT Hub

Dalším krokem je připojení zařízení ke službě IoT Hub.

### Úkol – připojení ke službě IoT Hub

1. Otevřete `soil-moisture-sensor` složku ve VS Code. Pokud používáte virtuální zařízení IoT, ujistěte se, že v terminálu běží virtuální prostředí.

1. Nainstalujte další balíčky Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` je knihovna pro komunikaci se službou IoT Hub.

1. Přidejte následující importy na začátek souboru `app.py` pod stávající importy:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Tento kód importuje sadu SDK pro komunikaci se službou IoT Hub.

1. Odstraňte `import paho.mqtt.client as mqtt` řádek, protože tato knihovna už není potřeba. Odstraňte veškerý kód MQTT včetně názvů témat a veškerého kódu, který používá `mqtt_client` a `handle_command`. Ponechte `while True:` smyčku, jen odstraňte `mqtt_client.publish` řádek z této smyčky.

1. Pod příkazy importu přidejte následující kód:

    ```python
    connection_string = "<connection string>"
    ```

    Nahraďte `<connection string>` připojovacím řetězcem, který jste pro zařízení získali dříve v této lekci.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Pod tento kód přidejte následující část, která vytvoří objekt klienta zařízení umožňující komunikaci se službou IoT Hub a připojí jej:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Spusťte tento kód. Uvidíte, že se zařízení připojí.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Odesílání telemetrie

Nyní, když je zařízení připojeno, můžete odesílat telemetrii do služby IoT Hub namísto zprostředkovatele MQTT.

### Úkol – odesílání telemetrie

1. Přidejte následující kód do `while True` smyčky, těsně před příkaz sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Tento kód vytvoří zprávu IoT Hub `Message` obsahující údaj o vlhkosti půdy jako řetězec JSON a poté ji odešle do služby IoT Hub jako zprávu ze zařízení do cloudu.

## Zpracování příkazů

Zařízení musí zpracovat příkaz ze serverového kódu k ovládání relé. Tento příkaz se odesílá jako požadavek na přímou metodu.

## Úkol – zpracování požadavku na přímou metodu

1. Přidejte následující kód před `while True` smyčku:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Tím se definuje metoda, `handle_method_request`, která bude volána, když IoT Hub zavolá přímou metodu. Každá přímá metoda má název a tento kód očekává metodu s názvem `relay_on` pro zapnutí relé a `relay_off` pro jeho vypnutí.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Přímé metody vyžadují odpověď, která volajícímu kódu oznámí, že byly zpracovány. Na konec funkce `handle_method_request` přidejte následující kód, který vytvoří odpověď na požadavek:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Tento kód odešle odpověď na požadavek přímé metody se stavovým kódem HTTP 200 a předá ji zpět službě IoT Hub.

1. Pod definici této funkce přidejte následující kód:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Tento kód sdělí klientovi IoT Hub, aby zavolal funkci `handle_method_request` při zavolání přímé metody.

> 💁 Tento kód najdete ve složce [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) nebo ve složce [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Program snímače vlhkosti půdy je připojen ke službě IoT Hub!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
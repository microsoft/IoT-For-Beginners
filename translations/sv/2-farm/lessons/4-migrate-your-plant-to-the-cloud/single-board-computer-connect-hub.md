# Anslut din IoT-enhet till molnet – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen ansluter du din virtuella IoT-enhet eller Raspberry Pi till din IoT Hub för att skicka telemetri och ta emot kommandon.

## Anslut din enhet till IoT Hub

Nästa steg är att ansluta din enhet till IoT Hub.

### Uppgift – anslut till IoT Hub

1. Öppna `soil-moisture-sensor` mappen i VS Code. Se till att den virtuella miljön körs i terminalen om du använder en virtuell IoT-enhet.

1. Installera ytterligare några Pip-paket:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` är ett bibliotek för kommunikation med din IoT Hub.

1. Lägg till följande importer högst upp i `app.py` filen, under de befintliga importerna:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Den här koden importerar SDK:t för kommunikation med din IoT Hub.

1. Ta bort `import paho.mqtt.client as mqtt` raden eftersom det här biblioteket inte längre behövs. Ta bort all MQTT-kod, inklusive ämnesnamnen, all kod som använder `mqtt_client` och `handle_command`. Behåll `while True:` loopen, ta bara bort `mqtt_client.publish` raden från den här loopen.

1. Lägg till följande kod under importinstruktionerna:

    ```python
    connection_string = "<connection string>"
    ```

    Ersätt `<connection string>` med anslutningssträngen som du hämtade för enheten tidigare i lektionen.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Lägg till följande kod under den här koden för att skapa ett enhetsklientobjekt som kan kommunicera med IoT Hub och ansluta det:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Kör den här koden. Du ser att enheten ansluts.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Skicka telemetri

Nu när enheten är ansluten kan du skicka telemetri till IoT Hub i stället för till MQTT-mäklaren.

### Uppgift – skicka telemetri

1. Lägg till följande kod inuti `while True` loopen, precis före sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Den här koden skapar ett IoT Hub- `Message` som innehåller avläsningen av markfuktigheten som en JSON-sträng och skickar den sedan till IoT Hub som ett enhet-till-moln-meddelande.

## Hantera kommandon

Enheten måste hantera ett kommando från serverkoden för att styra reläet. Det skickas som en direktmetodbegäran.

## Uppgift – hantera en direktmetodbegäran

1. Lägg till följande kod före `while True` loopen:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Det här definierar en metod, `handle_method_request`, som anropas när IoT Hub anropar en direktmetod. Varje direktmetod har ett namn, och den här koden förväntar sig en metod med namnet `relay_on` för att slå på reläet, och `relay_off` för att slå av reläet.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Direktmetoder kräver ett svar som talar om för anropskoden att de har hanterats. Lägg till följande kod i slutet av `handle_method_request` funktionen för att skapa ett svar på begäran:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Den här koden skickar ett svar på direktmetodbegäran med HTTP-statuskoden 200 och skickar tillbaka det till IoT Hub.

1. Lägg till följande kod under den här funktionsdefinitionen:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Den här koden instruerar IoT Hub-klienten att anropa funktionen `handle_method_request` när en direktmetod anropas.

> 💁 Du hittar den här koden i mappen [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) eller [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Programmet för markfuktighetssensorn är anslutet till din IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
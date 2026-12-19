# Verbind je IoT-apparaat met de cloud - Virtuele IoT-hardware en Raspberry Pi

In dit deel van de les verbind je je virtuele IoT-apparaat of Raspberry Pi met je IoT Hub, zodat je telemetrie kunt verzenden en opdrachten kunt ontvangen.

## Verbind je apparaat met IoT Hub

De volgende stap is om je apparaat met IoT Hub te verbinden.

### Taak - verbinden met IoT Hub

1. Open de `soil-moisture-sensor` map in VS Code. Zorg ervoor dat de virtuele omgeving actief is in de terminal als je een virtueel IoT-apparaat gebruikt.

1. Installeer enkele aanvullende Pip-pakketten:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` is een bibliotheek om met je IoT Hub te communiceren.

1. Voeg de volgende imports bovenaan het `app.py` bestand toe, onder de bestaande imports:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Deze code importeert de SDK om met je IoT Hub te communiceren.

1. Verwijder de `import paho.mqtt.client as mqtt` regel, want deze bibliotheek is niet langer nodig. Verwijder alle MQTT-code, inclusief de onderwerpnamen, en alle code die gebruikmaakt van `mqtt_client` en de `handle_command`. Behoud de `while True:` lus, verwijder alleen de `mqtt_client.publish` regel uit deze lus.

1. Voeg de volgende code toe onder de importinstructies:

    ```python
    connection_string = "<connection string>"
    ```

    Vervang `<connection string>` door de verbindingsreeks die je eerder in deze les voor het apparaat hebt opgehaald.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Voeg onder deze code het volgende toe om een apparaatclientobject te maken dat met IoT Hub kan communiceren en om verbinding te maken:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Voer deze code uit. Je ziet dat je apparaat verbinding maakt.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Telemetrie verzenden

Nu je apparaat is verbonden, kun je telemetrie naar IoT Hub verzenden in plaats van naar de MQTT-broker.

### Taak - telemetrie verzenden

1. Voeg de volgende code toe binnen de `while True` lus, vlak vóór sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Deze code maakt een IoT Hub `Message` met daarin de bodemvochtigheidsmeting als een JSON-tekenreeks en verzendt deze vervolgens naar IoT Hub als een apparaat-naar-cloudbericht.

## Opdrachten afhandelen

Je apparaat moet een opdracht van de servercode afhandelen om het relais te bedienen. Deze wordt verzonden als een aanvraag voor een directe methode.

## Taak - een aanvraag voor een directe methode afhandelen

1. Voeg de volgende code toe vóór de `while True` lus:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Dit definieert een methode, `handle_method_request`, die wordt aangeroepen wanneer IoT Hub een directe methode aanroept. Elke directe methode heeft een naam en deze code verwacht een methode met de naam `relay_on` om het relais in te schakelen, en `relay_off` om het relais uit te schakelen.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Voor directe methoden is een antwoord nodig om de aanroepende code te laten weten dat ze zijn afgehandeld. Voeg de volgende code toe aan het einde van de `handle_method_request` functie om een antwoord op de aanvraag te maken:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Deze code verzendt een antwoord op de aanvraag voor de directe methode met HTTP-statuscode 200 en stuurt dit terug naar IoT Hub.

1. Voeg de volgende code toe onder deze functiedefinitie:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Deze code geeft de IoT Hub-client de opdracht om de `handle_method_request` functie aan te roepen wanneer een directe methode wordt aangeroepen.

> 💁 Je vindt deze code in de [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) of [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) map.

😀 Het programma voor je bodemvochtigheidssensor is verbonden met je IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
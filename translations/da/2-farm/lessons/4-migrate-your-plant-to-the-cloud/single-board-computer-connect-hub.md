# Tilslut din IoT-enhed til skyen – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen tilslutter du din virtuelle IoT-enhed eller Raspberry Pi til din IoT Hub for at sende telemetri og modtage kommandoer.

## Tilslut din enhed til IoT Hub

Næste trin er at tilslutte din enhed til IoT Hub.

### Opgave – tilslut til IoT Hub

1. Åbn mappen `soil-moisture-sensor` i VS Code. Sørg for, at det virtuelle miljø kører i terminalen, hvis du bruger en virtuel IoT-enhed.

1. Installer nogle ekstra Pip-pakker:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` er et bibliotek til kommunikation med din IoT Hub.

1. Tilføj følgende importer øverst i `app.py` filen, under de eksisterende importer:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Denne kode importerer SDK'et til kommunikation med din IoT Hub.

1. Fjern `import paho.mqtt.client as mqtt` linjen, da dette bibliotek ikke længere er nødvendigt. Fjern al MQTT-kode, herunder emnenavnene, samt al kode, der bruger `mqtt_client` og `handle_command`. Behold `while True:` -løkken, og slet blot `mqtt_client.publish` linjen fra denne løkke.

1. Tilføj følgende kode under importangivelserne:

    ```python
    connection_string = "<connection string>"
    ```

    Erstat `<connection string>` med den forbindelsesstreng, du hentede til enheden tidligere i denne lektion.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Tilføj følgende under denne kode for at oprette et enhedsklientobjekt, der kan kommunikere med IoT Hub, og tilslut det:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Kør denne kode. Du vil se, at din enhed opretter forbindelse.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Send telemetri

Nu, hvor din enhed er tilsluttet, kan du sende telemetri til IoT Hub i stedet for MQTT-mægleren.

### Opgave – send telemetri

1. Tilføj følgende kode i `while True` -løkken, lige før sleep-kaldet:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Denne kode opretter en IoT Hub `Message` med jordfugtighedsmålingen som en JSON-streng og sender den derefter til IoT Hub som en enhed-til-sky-meddelelse.

## Håndter kommandoer

Din enhed skal håndtere en kommando fra serverkoden for at styre relæet. Den sendes som en direkte metodeanmodning.

## Opgave – håndter en direkte metodeanmodning

1. Tilføj følgende kode før `while True` -løkken:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Dette definerer en metode, `handle_method_request`, som kaldes, når IoT Hub kalder en direkte metode. Hver direkte metode har et navn, og denne kode forventer en metode med navnet `relay_on` for at tænde relæet, og `relay_off` for at slukke relæet.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Direkte metoder kræver et svar, der fortæller den kaldende kode, at de er blevet håndteret. Tilføj følgende kode til sidst i `handle_method_request` -funktionen for at oprette et svar på anmodningen:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Denne kode sender et svar på den direkte metodeanmodning med HTTP-statuskoden 200 og sender det tilbage til IoT Hub.

1. Tilføj følgende kode under denne funktionsdefinition:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Denne kode får IoT Hub-klienten til at kalde `handle_method_request` -funktionen, når der kaldes en direkte metode.

> 💁 Du kan finde denne kode i [kode/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) eller [kode/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) -mappen.

😀 Dit jordfugtighedssensorprogram er tilsluttet din IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
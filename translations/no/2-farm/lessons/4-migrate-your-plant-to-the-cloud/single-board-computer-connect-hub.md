# Koble IoT-enheten din til skyen – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen kobler du den virtuelle IoT-enheten din eller Raspberry Pi til IoT Hub for å sende telemetri og motta kommandoer.

## Koble enheten til IoT Hub

Neste trinn er å koble enheten til IoT Hub.

### Oppgave – koble til IoT Hub

1. Åpne `soil-moisture-sensor` -mappen i VS Code. Pass på at det virtuelle miljøet kjører i terminalen hvis du bruker en virtuell IoT-enhet.

1. Installer noen ekstra Pip-pakker:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` er et bibliotek for kommunikasjon med IoT Hub.

1. Legg til følgende importer øverst i `app.py` -filen, under de eksisterende importene:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Denne koden importerer SDK-en for kommunikasjon med IoT Hub.

1. Fjern `import paho.mqtt.client as mqtt` -linjen, siden dette biblioteket ikke lenger trengs. Fjern all MQTT-koden, inkludert emnenavnene, all kode som bruker `mqtt_client` og `handle_command`. Behold `while True:` -løkken, bare slett `mqtt_client.publish` -linjen fra denne løkken.

1. Legg til følgende kode under importsetningene:

    ```python
    connection_string = "<connection string>"
    ```

    Erstatt `<connection string>` med tilkoblingsstrengen du hentet for enheten tidligere i denne leksjonen.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Legg til følgende kode under dette for å opprette et enhetsklientobjekt som kan kommunisere med IoT Hub, og koble det til:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Kjør denne koden. Du vil se at enheten kobler seg til.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Send telemetri

Nå som enheten er tilkoblet, kan du sende telemetri til IoT Hub i stedet for MQTT-megleren.

### Oppgave – send telemetri

1. Legg til følgende kode inne i `while True` -løkken, rett før sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Denne koden oppretter en IoT Hub `Message` som inneholder jordfuktighetsmålingen som en JSON-streng, og sender den deretter til IoT Hub som en melding fra enhet til sky.

## Håndter kommandoer

Enheten må håndtere en kommando fra serverkoden for å styre reléet. Denne sendes som en forespørsel om en direkte metode.

## Oppgave – håndter en forespørsel om direkte metode

1. Legg til følgende kode før `while True` -løkken:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Dette definerer en metode, `handle_method_request`, som kalles når IoT Hub kaller en direkte metode. Hver direkte metode har et navn, og denne koden forventer en metode kalt `relay_on` for å slå på reléet, og `relay_off` for å slå av reléet.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Direkte metoder krever et svar som forteller koden som kaller dem, at de er håndtert. Legg til følgende kode på slutten av `handle_method_request` -funksjonen for å opprette et svar på forespørselen:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Denne koden sender et svar på forespørselen om direkte metode med HTTP-statuskoden 200, og sender dette tilbake til IoT Hub.

1. Legg til følgende kode under funksjonsdefinisjonen:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Denne koden ber IoT Hub-klienten om å kalle `handle_method_request` -funksjonen når en direkte metode kalles.

> 💁 Du finner denne koden i [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) eller [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) -mappen.

😀 Jordfuktighetssensorprogrammet ditt er koblet til IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
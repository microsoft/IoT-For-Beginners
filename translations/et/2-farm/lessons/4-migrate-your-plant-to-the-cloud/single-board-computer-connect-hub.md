# Ühenda oma IoT-seade pilvega – virtuaalne IoT-riistvara ja Raspberry Pi

Selles õppetüki osas ühendad oma virtuaalse IoT-seadme või Raspberry Pi IoT Hubiga, et saata telemeetriat ja võtta vastu käske.

## Ühenda oma seade IoT Hubiga

Järgmine samm on seadme ühendamine IoT Hubiga.

### Ülesanne – loo ühendus IoT Hubiga

1. Ava `soil-moisture-sensor` kaust VS Code'is. Kui kasutad virtuaalset IoT-seadet, veendu, et terminalis töötaks virtuaalkeskkond.

1. Paigalda mõned täiendavad Pipi paketid:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` on teek IoT Hubiga suhtlemiseks.

1. Lisa järgmised impordid `app.py` faili algusse, olemasolevate importlausete järele:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    See kood impordib SDK, mille abil IoT Hubiga suhelda.

1. Eemalda `import paho.mqtt.client as mqtt` rida, sest seda teeki pole enam vaja. Eemalda kogu MQTT-kood, sealhulgas teemade nimed ja kogu kood, mis kasutab `mqtt_client` ja `handle_command`. Jäta alles `while True:` tsükkel, kustuta sellest lihtsalt `mqtt_client.publish` rida.

1. Lisa järgmine kood impordilausete järele:

    ```python
    connection_string = "<connection string>"
    ```

    Asenda `<connection string>` selle seadme ühendusstringiga, mille hankisid selles õppetükis varem.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Lisa selle koodi järele järgmine kood, et luua seadmekliendi objekt, millega saab IoT Hubiga suhelda, ja luua ühendus:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Käivita see kood. Näed, kuidas seade loob ühenduse.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Saada telemeetriat

Nüüd, kui seade on ühendatud, saad MQTT-vahendaja asemel saata telemeetriat IoT Hubi.

### Ülesanne – saada telemeetriat

1. Lisa järgmine kood `while True` tsükli sisse, vahetult enne unerežiimi käivitamist:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    See kood loob IoT Hubi `Message` mulla niiskuse näitu JSON-stringina sisaldava objekti ja saadab selle seejärel IoT Hubi seadme-pilve sõnumina.

## Käsitle käske

Sinu seade peab käsitlema serverikoodist saadetud käsku, millega juhitakse releed. See saadetakse otsemeetodi päringuna.

## Ülesanne – käsitle otsemeetodi päringut

1. Lisa järgmine kood enne `while True` tsüklit:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    See määratleb meetodi, `handle_method_request`, mis kutsutakse välja siis, kui IoT Hub kutsub otsemeetodi. Igal otsemeetodil on nimi ja see kood ootab meetodit nimega `relay_on` relee sisselülitamiseks ja `relay_off` relee väljalülitamiseks.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Otsemeetodid vajavad vastust, mis annab väljakutsuvale koodile teada, et need on käsitletud. Lisa järgmine kood `handle_method_request` funktsiooni lõppu, et luua päringule vastus:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    See kood vastab otsemeetodi päringule HTTP olekukoodiga 200 ja saadab vastuse IoT Hubi tagasi.

1. Lisa järgmine kood selle funktsiooni määratluse järele:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    See kood annab IoT Hubi kliendile juhise kutsuda välja `handle_method_request` funktsioon, kui kutsutakse otsemeetod.

> 💁 Selle koodi leiad kaustast [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) või [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) kaustast.

😀 Sinu mulla niiskusanduri programm on ühendatud IoT Hubiga!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
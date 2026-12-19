# Povežite napravo IoT z oblakom – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste svojo navidezno napravo IoT ali Raspberry Pi povezali s središčem IoT Hub, da boste lahko pošiljali telemetrijo in prejemali ukaze.

## Povežite napravo s središčem IoT Hub

Naslednji korak je povezava naprave s središčem IoT Hub.

### Naloga – povezava s središčem IoT Hub

1. Odprite `soil-moisture-sensor` mapo v VS Code. Če uporabljate navidezno napravo IoT, se prepričajte, da se v terminalu izvaja navidezno okolje.

1. Namestite nekaj dodatnih paketov Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` je knjižnica za komunikacijo s središčem IoT Hub.

1. Na vrh datoteke dodajte naslednje uvoze `app.py` datoteke, pod obstoječimi uvozi:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Ta koda uvozi SDK za komunikacijo s središčem IoT Hub.

1. Odstranite vrstico `import paho.mqtt.client as mqtt` saj ta knjižnica ni več potrebna. Odstranite vso kodo MQTT, vključno z imeni tem, in vso kodo, ki uporablja `mqtt_client` in `handle_command`. Ohranite `while True:` zanko, iz nje pa samo izbrišite `mqtt_client.publish` vrstico.

1. Pod stavke za uvoz dodajte naslednjo kodo:

    ```python
    connection_string = "<connection string>"
    ```

    Zamenjajte `<connection string>` z nizom povezave za napravo, ki ste ga pridobili prej v tej lekciji.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Pod to kodo dodajte naslednjo kodo, da ustvarite odjemalski objekt naprave, ki lahko komunicira s središčem IoT Hub, in ga povežete:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Zaženite to kodo. Videli boste, da se naprava poveže.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Pošiljanje telemetrije

Zdaj, ko je naprava povezana, lahko telemetrijo pošiljate v središče IoT Hub namesto posredniku MQTT.

### Naloga – pošiljanje telemetrije

1. Naslednjo kodo dodajte znotraj zanke `while True` tik pred premorom:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Ta koda ustvari sporočilo za IoT Hub `Message` z odčitkom vlažnosti tal v obliki niza JSON, nato pa ga pošlje v središče IoT Hub kot sporočilo od naprave do oblaka.

## Obravnava ukazov

Naprava mora obravnavati ukaz strežniške kode za krmiljenje releja. Ta se pošlje kot zahteva za neposredno metodo.

## Naloga – obravnava zahteve za neposredno metodo

1. Pred zanko `while True` dodajte naslednjo kodo:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Ta koda določa metodo `handle_method_request`, ki bo poklicana, ko središče IoT Hub pokliče neposredno metodo. Vsaka neposredna metoda ima ime, ta koda pa pričakuje metodo z imenom `relay_on` za vklop releja, in `relay_off` za izklop releja.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Neposredne metode zahtevajo odgovor, ki klicni kodi sporoči, da je bila metoda obdelana. Na koncu funkcije `handle_method_request` dodajte naslednjo kodo, da ustvarite odgovor na zahtevo:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Ta koda odgovori na zahtevo za neposredno metodo s kodo stanja HTTP 200 in odgovor pošlje nazaj v središče IoT Hub.

1. Pod definicijo te funkcije dodajte naslednjo kodo:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Ta koda naroči odjemalcu IoT Hub, naj pokliče funkcijo `handle_method_request` ob klicu neposredne metode.

> 💁 To kodo najdete v mapi [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ali [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) mapi.

😀 Program senzorja vlažnosti tal je povezan s središčem IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
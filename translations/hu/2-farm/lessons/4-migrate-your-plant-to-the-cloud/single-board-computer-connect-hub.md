# Csatlakoztasd IoT-eszközödet a felhőhöz – virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében csatlakoztatod virtuális IoT-eszközödet vagy Raspberry Pi-eszközödet az IoT Hubhoz, hogy telemetriai adatokat küldj és parancsokat fogadj.

## Eszköz csatlakoztatása az IoT Hubhoz

A következő lépés az eszköz csatlakoztatása az IoT Hubhoz.

### Feladat – csatlakozás az IoT Hubhoz

1. Nyisd meg a `soil-moisture-sensor` mappát a VS Code-ban. Ha virtuális IoT-eszközt használsz, győződj meg arról, hogy a virtuális környezet fut a terminálban.

1. Telepíts néhány további pip-csomagot:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` egy könyvtár az IoT Hubbal való kommunikációhoz.

1. Add hozzá a következő importokat a `app.py` fájl tetejéhez, a meglévő importok alá:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Ez a kód importálja az IoT Hubbal való kommunikációhoz szükséges SDK-t.

1. Távolítsd el a `import paho.mqtt.client as mqtt` sort, mivel erre a könyvtárra már nincs szükség. Távolítsd el az összes MQTT-kódot, beleértve a témaneveket, a(z) `mqtt_client` és a `handle_command`. Tartsd meg a `while True:` ciklust, csak töröld a `mqtt_client.publish` sort ebből a ciklusból.

1. Add hozzá a következő kódot az importutasítások alá:

    ```python
    connection_string = "<connection string>"
    ```

    Cseréld le a `<connection string>` értékét arra a kapcsolati karakterláncra, amelyet korábban, a lecke során lekértél az eszközhöz.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. A kód alá add hozzá a következő részt egy olyan eszköz-ügyfélobjektum létrehozásához, amely képes kommunikálni az IoT Hubbal, majd csatlakozni hozzá:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Futtasd ezt a kódot. Látni fogod, hogy az eszköz csatlakozik.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Telemetriai adatok küldése

Most, hogy az eszköz csatlakozott, telemetriai adatokat küldhetsz az IoT Hubnak az MQTT-közvetítő helyett.

### Feladat – telemetriai adatok küldése

1. Add hozzá a következő kódot a `while True` ciklusba, közvetlenül az alvási utasítás elé:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Ez a kód létrehoz egy IoT Hub `Message` -üzenetet, amely JSON-karakterláncként tartalmazza a talaj nedvességtartalmának értékét, majd eszközről felhőbe küldött üzenetként továbbítja azt az IoT Hubnak.

## Parancsok kezelése

Az eszköznek kezelnie kell a kiszolgálókódtól érkező, a relét vezérlő parancsot. Ez közvetlen metódushívásként érkezik.

## Feladat – közvetlen metódushívás kezelése

1. Add hozzá a következő kódot a `while True` ciklus elé:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Ez egy metódust definiál, `handle_method_request`, amelyet az IoT Hub hív meg, amikor közvetlen metódushívás érkezik. Minden közvetlen metódusnak van neve, és ez a kód egy olyan metódust vár, amelynek neve `relay_on` bekapcsolja a relét, a(z) `relay_off` pedig kikapcsolja a relét.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. A közvetlen metódusoknak választ kell adniuk, hogy jelezzék a hívó kódnak, hogy a kérés feldolgozása megtörtént. Add hozzá a következő kódot a(z) `handle_method_request` függvény végéhez, hogy választ hozz létre a kérésre:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Ez a kód 200-as HTTP-állapotkóddal válaszol a közvetlen metódushívásra, majd visszaküldi a választ az IoT Hubnak.

1. Add hozzá a következő kódot a függvénydefiníció alá:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Ez a kód arra utasítja az IoT Hub-ügyfelet, hogy hívja meg a(z) `handle_method_request` függvényt, amikor közvetlen metódushívás érkezik.

> 💁 Ezt a kódot a(z) [kód/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) vagy a(z) [kód/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) mappában találod.

😀 A talajnedvesség-érzékelő programod csatlakozott az IoT Hubhoz!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
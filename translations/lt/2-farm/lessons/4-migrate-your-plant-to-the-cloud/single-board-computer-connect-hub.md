# Prijunkite savo IoT įrenginį prie debesies – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje prijungsite virtualųjį IoT įrenginį arba Raspberry Pi prie savo IoT Hub, kad galėtumėte siųsti telemetrijos duomenis ir gauti komandas.

## Prijunkite įrenginį prie IoT Hub

Kitas žingsnis – prijungti įrenginį prie IoT Hub.

### Užduotis – prijungti prie IoT Hub

1. Atidarykite `soil-moisture-sensor` aplanką VS Code. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad terminale veikia virtualioji aplinka.

1. Įdiekite kelis papildomus Pip paketus:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` yra biblioteka, skirta ryšiui su IoT Hub palaikyti.

1. Failo `app.py` viršuje, po esamomis importavimo direktyvomis, pridėkite šias importavimo direktyvas:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Šis kodas importuoja SDK, skirtą ryšiui su IoT Hub palaikyti.

1. Pašalinkite `import paho.mqtt.client as mqtt` eilutę, nes ši biblioteka nebereikalinga. Pašalinkite visą MQTT kodą, įskaitant temų pavadinimus, ir visą kodą, kuriame naudojamas `mqtt_client` ir `handle_command`. Palikite `while True:` ciklą, tik pašalinkite iš jo eilutę `mqtt_client.publish` .

1. Po importavimo direktyvomis pridėkite šį kodą:

    ```python
    connection_string = "<connection string>"
    ```

    Pakeiskite `<connection string>` ryšio eilute, kurią šioje pamokoje anksčiau gavote įrenginiui.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Po šiuo kodu pridėkite toliau pateiktą kodą, kad sukurtumėte įrenginio kliento objektą, galintį palaikyti ryšį su IoT Hub, ir prisijungtumėte prie jo:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Paleiskite šį kodą. Pamatysite, kad įrenginys prisijungė.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Siųskite telemetrijos duomenis

Dabar, kai įrenginys prijungtas, galite siųsti telemetrijos duomenis į IoT Hub, o ne į MQTT tarpininką.

### Užduotis – siųsti telemetrijos duomenis

1. Pridėkite šį kodą į `while True` ciklo vidų, prieš miego komandą:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Šis kodas sukuria IoT Hub pranešimą `Message` su dirvožemio drėgmės rodmeniu, pateiktu kaip JSON eilutė, ir išsiunčia jį į IoT Hub kaip įrenginio į debesį pranešimą.

## Apdorokite komandas

Įrenginys turi apdoroti serverio kodo komandą relei valdyti. Ji siunčiama kaip tiesioginio metodo užklausa.

## Užduotis – apdoroti tiesioginio metodo užklausą

1. Pridėkite šį kodą prieš `while True` ciklą:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Taip apibrėžiamas metodas, `handle_method_request`kuris bus iškviestas, kai IoT Hub iškvies tiesioginį metodą. Kiekvienas tiesioginis metodas turi pavadinimą, o šis kodas tikisi metodo, pavadinto `relay_on` relei įjungti, ir metodo, pavadinto `relay_off` relei išjungti.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Tiesioginiams metodams reikalingas atsakymas, kuris informuotų iškviečiantį kodą, kad jie buvo apdoroti. Pridėkite toliau pateiktą kodą funkcijos `handle_method_request` pabaigoje, kad sukurtumėte atsakymą į užklausą:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Šis kodas siunčia atsakymą į tiesioginio metodo užklausą su HTTP būsenos kodu 200 ir grąžina jį į IoT Hub.

1. Po šio funkcijos apibrėžimo pridėkite šį kodą:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Šis kodas nurodo IoT Hub klientui iškviesti `handle_method_request` funkciją, kai iškviečiamas tiesioginis metodas.

> 💁 Šį kodą galite rasti aplanke [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) arba [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) aplanke.

😀 Jūsų dirvožemio drėgmės jutiklio programa prijungta prie IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
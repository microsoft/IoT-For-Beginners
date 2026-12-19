# Unganisha kifaa chako cha IoT kwenye wingu - Vifaa pepe vya IoT na Raspberry Pi

Katika sehemu hii ya somo, utaunganisha kifaa chako pepe cha IoT au Raspberry Pi kwenye IoT Hub yako, ili kutuma data ya telemetry na kupokea amri.

## Unganisha kifaa chako kwenye IoT Hub

Hatua inayofuata ni kuunganisha kifaa chako kwenye IoT Hub.

### Kazi - unganisha kwenye IoT Hub

1. Fungua `soil-moisture-sensor` folda katika VS Code. Hakikisha mazingira pepe yanaendeshwa kwenye terminal ikiwa unatumia kifaa pepe cha IoT.

1. Sakinisha vifurushi vingine vya ziada vya Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ni maktaba ya kuwasiliana na IoT Hub yako.

1. Ongeza maagizo yafuatayo ya uingizaji juu ya faili ya `app.py` chini ya maagizo ya uingizaji yaliyopo:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Msimbo huu huleta SDK ya kuwasiliana na IoT Hub yako.

1. Ondoa mstari wa `import paho.mqtt.client as mqtt` kwa kuwa maktaba hii haihitajiki tena. Ondoa msimbo wote wa MQTT, ikiwemo majina ya mada, na msimbo wote unaotumia `mqtt_client` na `handle_command`. Hifadhi `while True:` kitanzi, futa tu mstari wa `mqtt_client.publish` kutoka kwenye kitanzi hiki.

1. Ongeza msimbo ufuatao chini ya maagizo ya uingizaji:

    ```python
    connection_string = "<connection string>"
    ```

    Badilisha `<connection string>` kwa mfuatano wa muunganisho ulioupata kwa ajili ya kifaa mapema katika somo hili.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Chini ya msimbo huu, ongeza yafuatayo ili kuunda kitu cha mteja wa kifaa kinachoweza kuwasiliana na IoT Hub, kisha ukiunganishe:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Tekeleza msimbo huu. Utaona kifaa chako kikiunganishwa.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Tuma data ya telemetry

Kwa kuwa sasa kifaa chako kimeunganishwa, unaweza kutuma data ya telemetry kwenye IoT Hub badala ya wakala wa MQTT.

### Kazi - tuma data ya telemetry

1. Ongeza msimbo ufuatao ndani ya kitanzi cha `while True` , kabla tu ya kusubiri:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Msimbo huu huunda ujumbe wa IoT Hub `Message` ulio na kipimo cha unyevu wa udongo kama mfuatano wa JSON, kisha hutuma ujumbe huo kwenye IoT Hub kama ujumbe kutoka kifaa kwenda kwenye wingu.

## Shughulikia amri

Kifaa chako kinahitaji kushughulikia amri kutoka kwa msimbo wa seva ili kudhibiti relay. Amri hii hutumwa kama ombi la mbinu ya moja kwa moja.

## Kazi - shughulikia ombi la mbinu ya moja kwa moja

1. Ongeza msimbo ufuatao kabla ya kitanzi cha `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Hii inafafanua mbinu, `handle_method_request`, ambayo itaitwa wakati IoT Hub inapopokea mwito wa mbinu ya moja kwa moja. Kila mbinu ya moja kwa moja ina jina, na msimbo huu unatarajia mbinu inayoitwa `relay_on` ili kuwasha relay, na `relay_off` ili kuzima relay.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Mbinu za moja kwa moja zinahitaji jibu ili kuujulisha msimbo unaoziita kuwa zimeshughulikiwa. Ongeza msimbo ufuatao mwishoni mwa chaguo za kukokotoa za `handle_method_request` ili kuunda jibu kwa ombi:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Msimbo huu hutuma jibu kwa ombi la mbinu ya moja kwa moja lenye msimbo wa hali ya HTTP wa 200, kisha hulituma tena kwa IoT Hub.

1. Ongeza msimbo ufuatao chini ya ufafanuzi huu wa chaguo za kukokotoa:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Msimbo huu huiambia mteja wa IoT Hub kuita chaguo la kukokotoa la `handle_method_request` wakati mbinu ya moja kwa moja inapoitwa.

> 💁 Unaweza kupata msimbo huu katika folda ya [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) au [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Programu yako ya kihisi cha unyevu wa udongo imeunganishwa kwenye IoT Hub yako!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
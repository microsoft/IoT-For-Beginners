# మీ IoT పరికరాన్ని క్లౌడ్‌కు కనెక్ట్ చేయండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, టెలిమెట్రీని పంపడానికి మరియు ఆదేశాలను స్వీకరించడానికి మీ వర్చువల్ IoT పరికరాన్ని లేదా Raspberry Piని మీ IoT Hubకు కనెక్ట్ చేస్తారు.

## మీ పరికరాన్ని IoT Hubకు కనెక్ట్ చేయండి

తదుపరి దశ మీ పరికరాన్ని IoT Hubకు కనెక్ట్ చేయడం.

### పని - IoT Hubకు కనెక్ట్ చేయండి

1. దీన్ని తెరవండి `soil-moisture-sensor` VS Codeలోని ఫోల్డర్‌ను. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తున్నట్లయితే, టెర్మినల్‌లో వర్చువల్ ఎన్విరాన్‌మెంట్ నడుస్తోందని నిర్ధారించుకోండి.

1. కొన్ని అదనపు Pip ప్యాకేజీలను ఇన్‌స్టాల్ చేయండి:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` మీ IoT Hubతో కమ్యూనికేట్ చేయడానికి ఉపయోగించే లైబ్రరీ.

1. కింది imports‌ను `app.py` ఫైల్‌లో, ఇప్పటికే ఉన్న imports కింద చేర్చండి:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    ఈ కోడ్ మీ IoT Hubతో కమ్యూనికేట్ చేయడానికి SDKని దిగుమతి చేస్తుంది.

1. తొలగించండి `import paho.mqtt.client as mqtt` లైన్‌ను, ఎందుకంటే ఈ లైబ్రరీ ఇకపై అవసరం లేదు. టాపిక్ పేర్లతో సహా మొత్తం MQTT కోడ్‌ను, ఉపయోగించే కోడ్ అంతటినీ తొలగించండి `mqtt_client` మరియు `handle_command`. `while True:` లూప్‌ను అలాగే ఉంచి, ఈ లూప్‌లోని `mqtt_client.publish` లైన్‌ను మాత్రమే తొలగించండి.

1. import స్టేట్‌మెంట్‌ల కింద కింది కోడ్‌ను జోడించండి:

    ```python
    connection_string = "<connection string>"
    ```

    దీని స్థానంలో `<connection string>` ఈ పాఠంలో ఇంతకుముందు పరికరం కోసం పొందిన connection string‌ను ఉంచండి.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. ఈ కోడ్ కింద, IoT Hubతో కమ్యూనికేట్ చేసి దానికి కనెక్ట్ అయ్యే device client ఆబ్జెక్ట్‌ను రూపొందించడానికి కింది కోడ్‌ను జోడించండి:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. ఈ కోడ్‌ను నడపండి. మీ పరికరం కనెక్ట్ అవడాన్ని మీరు చూస్తారు.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## టెలిమెట్రీని పంపండి

ఇప్పుడు మీ పరికరం కనెక్ట్ అయింది కాబట్టి, MQTT బ్రోకర్‌కు బదులుగా IoT Hubకు టెలిమెట్రీని పంపవచ్చు.

### పని - టెలిమెట్రీని పంపండి

1. కింది కోడ్‌ను `while True` లూప్‌లో, sleep‌కు ముందు జోడించండి:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    ఈ కోడ్ ఒక IoT Hub `Message` ను సృష్టిస్తుంది; అందులో మట్టి తేమ రీడింగ్ JSON స్ట్రింగ్‌గా ఉంటుంది. ఆ తర్వాత దీన్ని పరికరం నుంచి క్లౌడ్‌కు పంపే సందేశంగా IoT Hubకు పంపుతుంది.

## ఆదేశాలను నిర్వహించండి

రిలేను నియంత్రించడానికి సర్వర్ కోడ్ నుంచి వచ్చే ఆదేశాన్ని మీ పరికరం నిర్వహించాలి. ఇది direct method అభ్యర్థనగా పంపబడుతుంది.

## పని - direct method అభ్యర్థనను నిర్వహించండి

1. కింది కోడ్‌ను `while True` లూప్‌కు ముందు జోడించండి:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    ఇది ఒక method‌ను నిర్వచిస్తుంది, `handle_method_request`, IoT Hub నుంచి direct method పిలిచినప్పుడు ఇది అమలవుతుంది. ప్రతి direct method‌కు ఒక పేరు ఉంటుంది. రిలేను ఆన్ చేయడానికి `relay_on` అనే method‌ను, రిలేను ఆఫ్ చేయడానికి `relay_off` అనే method‌ను ఈ కోడ్ ఆశిస్తుంది.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. అవి నిర్వహించబడ్డాయని పిలిచిన కోడ్‌కు తెలియజేయడానికి direct methods ఒక ప్రతిస్పందనను కోరుతాయి. అభ్యర్థనకు ప్రతిస్పందనను రూపొందించడానికి `handle_method_request` ఫంక్షన్ చివర కింది కోడ్‌ను జోడించండి:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    ఈ కోడ్ HTTP స్థితి కోడ్ 200తో direct method అభ్యర్థనకు ప్రతిస్పందనను పంపి, దాన్ని తిరిగి IoT Hubకు పంపుతుంది.

1. ఈ ఫంక్షన్ నిర్వచనం కింద కింది కోడ్‌ను జోడించండి:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    direct method పిలిచినప్పుడు `handle_method_request` ఫంక్షన్‌ను పిలవాలని ఈ కోడ్ IoT Hub క్లయింట్‌కు తెలియజేస్తుంది.

> 💁 ఈ కోడ్‌ను మీరు [కోడ్/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) లేదా [కోడ్/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ మట్టి తేమ సెన్సార్ ప్రోగ్రామ్ మీ IoT Hubకు కనెక్ట్ అయింది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
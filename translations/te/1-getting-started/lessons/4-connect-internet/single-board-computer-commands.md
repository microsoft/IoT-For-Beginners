# ఇంటర్నెట్ ద్వారా మీ నైట్‌లైట్‌ను నియంత్రించండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, MQTT బ్రోకర్ నుంచి మీ Raspberry Pi లేదా వర్చువల్ IoT పరికరానికి పంపిన ఆదేశాలకు మీరు subscribe అవుతారు.

## ఆదేశాలకు subscribe అవ్వండి

తర్వాతి దశ MQTT బ్రోకర్ నుంచి పంపిన ఆదేశాలకు subscribe అయి, వాటికి ప్రతిస్పందించడం.

### పని

ఆదేశాలకు subscribe అవ్వండి.

1. VS Codeలో నైట్‌లైట్ ప్రాజెక్ట్‌ను తెరవండి.

1. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, టెర్మినల్‌లో వర్చువల్ ఎన్విరాన్‌మెంట్ నడుస్తోందని నిర్ధారించుకోండి. మీరు Raspberry Pi ఉపయోగిస్తుంటే, వర్చువల్ ఎన్విరాన్‌మెంట్‌ను ఉపయోగించరు.

1. దీనికి సంబంధించిన నిర్వచనాల తర్వాత కింది కోడ్‌ను జోడించండి `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    ఇది `server_command_topic` LED ఆదేశాలను స్వీకరించడానికి పరికరం subscribe అయ్యే MQTT topic.

1. దీనికి సంబంధించిన `mqtt_client.loop_start()` లైన్‌కు ముందు, ప్రధాన లూప్‌కు కాస్త పైన కింది కోడ్‌ను జోడించండి:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    ఈ కోడ్ ఒక ఫంక్షన్‌ను నిర్వచిస్తుంది, `handle_command`, ఇది సందేశాన్ని JSON డాక్యుమెంట్‌గా చదివి, దానిలోని `led_on` ప్రాపర్టీ విలువను చూస్తుంది. దాని విలువ `True` అయితే LED ఆన్ అవుతుంది; లేకపోతే ఆఫ్ అవుతుంది.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. అసైన్‌మెంట్‌లోని మునుపటి భాగం కోడ్‌ను నడిపిన విధంగానే ఈ కోడ్‌ను నడపండి. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, CounterFit యాప్ నడుస్తోందని, అలాగే లైట్ సెన్సర్ మరియు LED సరైన పిన్‌లకు సృష్టించబడ్డాయని నిర్ధారించుకోండి.

1. మీ భౌతిక లేదా వర్చువల్ పరికరం గుర్తించే కాంతి స్థాయిలను మార్చండి. స్వీకరించే సందేశాలు, పంపే ఆదేశాలు టెర్మినల్‌లో చూపబడతాయి. కాంతి స్థాయిని బట్టి LED కూడా ఆన్, ఆఫ్ అవుతుంది.

> ఈ కోడ్‌ను మీరు కనుగొనవచ్చు [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ఫోల్డర్‌లో లేదా [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) ఫోల్డర్‌లో.

😀 MQTT బ్రోకర్ నుంచి వచ్చే ఆదేశాలకు ప్రతిస్పందించేలా మీ పరికరానికి విజయవంతంగా కోడ్ రాశారు.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
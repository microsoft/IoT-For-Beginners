# మీ నైట్‌లైట్‌ను ఇంటర్నెట్ ద్వారా నియంత్రించండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, మీరు మీ Raspberry Pi లేదా వర్చువల్ IoT పరికరం నుండి కాంతి స్థాయిల టెలిమెట్రీని MQTT బ్రోకర్‌కు పంపుతారు.

## టెలిమెట్రీని ప్రచురించండి

తర్వాతి దశగా, టెలిమెట్రీతో JSON డాక్యుమెంట్‌ను సృష్టించి MQTT బ్రోకర్‌కు పంపాలి.

### పని

MQTT బ్రోకర్‌కు టెలిమెట్రీని ప్రచురించండి.

1. VS Codeలో nightlight ప్రాజెక్ట్‌ను తెరవండి.

1. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, టెర్మినల్‌లో వర్చువల్ ఎన్విరాన్‌మెంట్ నడుస్తోందని నిర్ధారించుకోండి. మీరు Raspberry Piని ఉపయోగిస్తుంటే, వర్చువల్ ఎన్విరాన్‌మెంట్‌ను ఉపయోగించరు.

1. దిగువ import‌ను ఫైల్ పైభాగంలో జోడించండి `app.py` ఫైల్‌లో:

    ```python
    import json
    ```

    ఈ `json` లైబ్రరీ టెలిమెట్రీని JSON డాక్యుమెంట్‌గా ఎన్‌కోడ్ చేయడానికి ఉపయోగించబడుతుంది.

1. క్రింది భాగాన్ని `client_name` ప్రకటన తర్వాత జోడించండి:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    ఇది `client_telemetry_topic` పరికరం కాంతి స్థాయిలను ప్రచురించే MQTT topic.

1. ఫైల్ చివర ఉన్న `while True:` లూప్‌లోని విషయాన్ని కింది దానితో భర్తీ చేయండి:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    ఈ కోడ్ కాంతి స్థాయిని JSON డాక్యుమెంట్‌గా ప్యాక్ చేసి MQTT బ్రోకర్‌కు ప్రచురిస్తుంది. ఆ తర్వాత, సందేశాలు పంపే తరచుదనాన్ని తగ్గించడానికి కొంతసేపు ఆగుతుంది.

1. అసైన్‌మెంట్‌లోని మునుపటి భాగం కోడ్‌ను నడిపిన విధంగానే ఈ కోడ్‌ను నడపండి. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, CounterFit యాప్ నడుస్తోందని, కాంతి సెన్సార్ మరియు LED సరైన పిన్‌లకు సృష్టించబడ్డాయని నిర్ధారించుకోండి.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 ఈ కోడ్‌ను [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ఫోల్డర్‌లో లేదా [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీరు మీ పరికరం నుండి టెలిమెట్రీని విజయవంతంగా పంపారు.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
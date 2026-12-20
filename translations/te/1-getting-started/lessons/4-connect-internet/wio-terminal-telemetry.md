# ఇంటర్నెట్ ద్వారా మీ నైట్‌లైట్‌ను నియంత్రించండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, మీ Wio Terminal నుంచి కాంతి స్థాయిల టెలిమెట్రీని MQTT బ్రోకర్‌కు పంపుతారు.

## JSON Arduino లైబ్రరీలను ఇన్‌స్టాల్ చేయండి

MQTT ద్వారా సందేశాలను పంపడానికి JSONను ఉపయోగించడం ఒక ప్రసిద్ధ పద్ధతి. JSON పత్రాలను చదవడం, రాయడం సులభతరం చేసే Arduino లైబ్రరీ ఉంది.

### పని

Arduino JSON లైబ్రరీని ఇన్‌స్టాల్ చేయండి.

1. VS Codeలో నైట్‌లైట్ ప్రాజెక్ట్‌ను తెరవండి.

1. కింది దాన్ని అదనపు పంక్తిగా జోడించండి `lib_deps` జాబితాకు `platformio.ini` ఫైల్‌లో:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ఇది దిగుమతి చేస్తుంది [ArduinoJson](https://arduinojson.org), ఇది Arduino JSON లైబ్రరీ.

## టెలిమెట్రీని ప్రచురించండి

తర్వాతి దశ టెలిమెట్రీతో JSON పత్రాన్ని సృష్టించి, దాన్ని MQTT బ్రోకర్‌కు పంపడం.

### పని - టెలిమెట్రీని ప్రచురించండి

MQTT బ్రోకర్‌కు టెలిమెట్రీని ప్రచురించండి.

1. కింది కోడ్‌ను చివరన జోడించండి `config.h` ఫైల్‌లో MQTT బ్రోకర్ కోసం టెలిమెట్రీ టాపిక్ పేరును నిర్వచించడానికి:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    ఇది `CLIENT_TELEMETRY_TOPIC` పరికరం కాంతి స్థాయిలను ప్రచురించే టాపిక్.

1. ఈ `main.cpp` ఫైల్‌ను తెరవండి

1. ఫైల్ పైభాగానికి కింది `#include` డైరెక్టివ్‌ను జోడించండి:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. కింది కోడ్‌ను `loop` ఫంక్షన్‌లో, దానికి కొద్దిగా ముందు జోడించండి `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    ఈ కోడ్ కాంతి స్థాయిని చదివి, ArduinoJsonను ఉపయోగించి ఈ స్థాయిని కలిగి ఉన్న JSON పత్రాన్ని సృష్టిస్తుంది. ఆ తర్వాత దీన్ని స్ట్రింగ్‌గా సీరియలైజ్ చేసి, MQTT క్లయింట్ టెలిమెట్రీ MQTT టాపిక్‌లో ప్రచురిస్తుంది.

1. కోడ్‌ను మీ Wio Terminalకు అప్‌లోడ్ చేసి, MQTT బ్రోకర్‌కు పంపుతున్న కాంతి స్థాయిలను చూడటానికి Serial Monitorను ఉపయోగించండి.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 మీరు ఈ కోడ్‌ను [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీరు మీ పరికరం నుంచి టెలిమెట్రీని విజయవంతంగా పంపారు.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
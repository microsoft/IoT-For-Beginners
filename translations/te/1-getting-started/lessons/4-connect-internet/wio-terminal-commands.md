# ఇంటర్నెట్ ద్వారా మీ నైట్‌లైట్‌ను నియంత్రించండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, మీరు MQTT బ్రోకర్ నుండి మీ Wio Terminal‌కు పంపిన ఆదేశాలను స్వీకరించడానికి సబ్‌స్క్రైబ్ చేస్తారు.

## ఆదేశాలకు సబ్‌స్క్రైబ్ చేయండి

తదుపరి దశ MQTT బ్రోకర్ నుండి పంపిన ఆదేశాలకు సబ్‌స్క్రైబ్ చేసి, వాటికి ప్రతిస్పందించడం.

### పని

ఆదేశాలకు సబ్‌స్క్రైబ్ చేయండి.

1. VS Codeలో నైట్‌లైట్ ప్రాజెక్ట్‌ను తెరవండి.

1. కింది కోడ్‌ను `config.h` ఫైల్ చివర చేర్చి, ఆదేశాల కోసం టాపిక్ పేరును నిర్వచించండి:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    ది `SERVER_COMMAND_TOPIC` LED ఆదేశాలను స్వీకరించడానికి పరికరం సబ్‌స్క్రైబ్ చేసే టాపిక్.

1. కింది లైన్‌ను `reconnectMQTTClient` ఫంక్షన్ చివర చేర్చి, MQTT క్లయింట్ మళ్లీ కనెక్ట్ అయినప్పుడు ఆదేశాల టాపిక్‌కు సబ్‌స్క్రైబ్ చేయండి:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. కింది కోడ్‌ను `reconnectMQTTClient` ఫంక్షన్ కింద చేర్చండి.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    సర్వర్ నుండి సందేశం అందుకున్నప్పుడు MQTT క్లయింట్ పిలిచే callbackగా ఈ ఫంక్షన్ పనిచేస్తుంది.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. కింది కోడ్‌ను `createMQTTClient` ఫంక్షన్‌కు చేర్చండి:

    ```cpp
    client.setCallback(clientCallback);
    ```

    ఈ కోడ్ `clientCallback` MQTT బ్రోకర్ నుండి సందేశం అందుకున్నప్పుడు పిలవాల్సిన callbackగా సెట్ చేస్తుంది.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. కోడ్‌ను మీ Wio Terminal‌కు అప్‌లోడ్ చేసి, MQTT బ్రోకర్‌కు పంపబడుతున్న కాంతి స్థాయులను చూడటానికి Serial Monitorను ఉపయోగించండి.

1. మీ భౌతిక లేదా వర్చువల్ పరికరం గుర్తించే కాంతి స్థాయులను సర్దుబాటు చేయండి. టెర్మినల్‌లో సందేశాలు అందుకోవడం, ఆదేశాలు పంపడం కనిపిస్తుంది. కాంతి స్థాయిని బట్టి LED ఆన్ లేదా ఆఫ్ కావడాన్ని కూడా చూస్తారు.

> 💁 ఈ కోడ్‌ను మీరు [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 MQTT బ్రోకర్ నుండి వచ్చే ఆదేశాలకు ప్రతిస్పందించేలా మీ పరికరానికి విజయవంతంగా కోడ్ రాశారు.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
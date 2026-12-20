# మీ IoT పరికరాన్ని క్లౌడ్‌కు కనెక్ట్ చేయండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, టెలిమెట్రీని పంపడానికి మరియు ఆదేశాలను స్వీకరించడానికి మీ Wio Terminal‌ను మీ IoT Hub‌కు కనెక్ట్ చేస్తారు.

## మీ పరికరాన్ని IoT Hub‌కు కనెక్ట్ చేయండి

తదుపరి దశ మీ పరికరాన్ని IoT Hub‌కు కనెక్ట్ చేయడం.

### పని - IoT Hub‌కు కనెక్ట్ చేయండి

1. తెరవండి `soil-moisture-sensor` ప్రాజెక్ట్‌ను VS Codeలో

1. తెరవండి `platformio.ini` ఫైల్‌ను. ఇందులోని `knolleary/PubSubClient` లైబ్రరీ డిపెండెన్సీని తొలగించండి. పబ్లిక్ MQTT బ్రోకర్‌కు కనెక్ట్ కావడానికి దీన్ని ఉపయోగించారు; IoT Hub‌కు కనెక్ట్ కావడానికి ఇది అవసరం లేదు.

1. కింది లైబ్రరీ డిపెండెన్సీలను జోడించండి:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    ఈ `Seeed Arduino RTC` లైబ్రరీ Wio Terminal‌లోని రియల్-టైమ్ క్లాక్‌తో పరస్పర చర్య చేయడానికి కోడ్‌ను అందిస్తుంది; సమయాన్ని ట్రాక్ చేయడానికి దీన్ని ఉపయోగిస్తారు. మిగతా లైబ్రరీలు మీ IoT పరికరాన్ని IoT Hub‌కు కనెక్ట్ చేయడానికి అనుమతిస్తాయి.

1. కింది భాగాన్ని `platformio.ini` ఫైల్ చివర జోడించండి:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Arduino IoT Hub కోడ్‌ను కంపైల్ చేసేటప్పుడు అవసరమైన కంపైలర్ ఫ్లాగ్‌ను ఇది సెట్ చేస్తుంది.

1. తెరవండి `config.h` హెడర్ ఫైల్‌ను. MQTT సెట్టింగ్‌లన్నింటినీ తొలగించి, పరికరం కనెక్షన్ స్ట్రింగ్ కోసం కింది స్థిరాంకాన్ని జోడించండి:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    భర్తీ చేయండి `<connection string>` దీనితో, అంటే మీరు ఇంతకు ముందు కాపీ చేసిన మీ పరికరం కనెక్షన్ స్ట్రింగ్‌తో.

1. IoT Hub‌కు కనెక్షన్ సమయ-ఆధారిత టోకెన్‌ను ఉపయోగిస్తుంది. అంటే IoT పరికరానికి ప్రస్తుత సమయం తెలిసి ఉండాలి. Windows, macOS లేదా Linux వంటి ఆపరేటింగ్ సిస్టమ్‌లకు భిన్నంగా, మైక్రోకంట్రోలర్‌లు ప్రస్తుత సమయాన్ని ఇంటర్నెట్ ద్వారా స్వయంచాలకంగా సమకాలీకరించవు. కాబట్టి మీరు ప్రస్తుత సమయాన్ని ఒక [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) సర్వర్ నుంచి పొందడానికి కోడ్‌ను జోడించాలి. సమయాన్ని పొందిన తర్వాత, దాన్ని Wio Terminal‌లోని రియల్-టైమ్ క్లాక్‌లో నిల్వ చేయవచ్చు. దీంతో పరికరానికి విద్యుత్ సరఫరా నిలిచిపోకపోతే, తర్వాత సరైన సమయాన్ని అడగవచ్చు. కింది కోడ్‌తో `ntp.h` అనే కొత్త ఫైల్‌ను జోడించండి:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    ఈ కోడ్ వివరాలు ఈ పాఠం పరిధికి మించినవి. ఇది `initTime` అనే ఫంక్షన్‌ను నిర్వచిస్తుంది; ఆ ఫంక్షన్ NTP సర్వర్ నుంచి ప్రస్తుత సమయాన్ని పొంది, దాన్ని Wio Terminal‌లోని గడియారానికి సెట్ చేస్తుంది.

1. తెరవండి `main.cpp` ఫైల్‌ను, మరియు `PubSubClient.h` హెడర్ ఫైల్‌తో సహా MQTT కోడ్ మొత్తాన్ని తొలగించండి; అలాగే `PubSubClient` వేరియబుల్ ప్రకటనను, `reconnectMQTTClient` మరియు `createMQTTClient` మెథడ్‌లను, ఈ వేరియబుల్స్ మరియు మెథడ్‌లకు సంబంధించిన అన్ని కాల్‌లను తొలగించండి. ఈ ఫైల్‌లో WiFi‌కు కనెక్ట్ కావడానికి, నేల తేమను పొందడానికి, దానితో JSON డాక్యుమెంట్‌ను రూపొందించడానికి సంబంధించిన కోడ్ మాత్రమే ఉండాలి.

1. కింది `#include` డైరెక్టివ్‌లను `main.cpp` ఫైల్ ప్రారంభంలో జోడించండి. ఇవి IoT Hub లైబ్రరీల కోసం హెడర్ ఫైళ్లను, అలాగే సమయాన్ని సెట్ చేయడానికి అవసరమైన హెడర్ ఫైళ్లను చేర్చుతాయి:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. కింది కాల్‌ను `setup` ఫంక్షన్ చివర జోడించి ప్రస్తుత సమయాన్ని సెట్ చేయండి:

    ```cpp
    initTime();
    ```

1. కింది వేరియబుల్ ప్రకటనను ఫైల్ ప్రారంభంలో, include డైరెక్టివ్‌లకు కాస్త దిగువన జోడించండి:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    ఇది ఒక `IOTHUB_DEVICE_CLIENT_LL_HANDLE`ను ప్రకటిస్తుంది; ఇది IoT Hub‌కు కనెక్షన్‌కు సంబంధించిన హ్యాండిల్.

1. దీని కింద, కింది కోడ్‌ను జోడించండి:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    IoT Hub‌కు కనెక్షన్ స్థితి మారినప్పుడు, ఉదాహరణకు కనెక్ట్ అయినప్పుడు లేదా డిస్‌కనెక్ట్ అయినప్పుడు, ఈ కాల్‌బ్యాక్ ఫంక్షన్ పిలవబడుతుంది. స్థితి సీరియల్ పోర్ట్‌కు పంపబడుతుంది.

1. దీని కింద, IoT Hub‌కు కనెక్ట్ అయ్యే ఫంక్షన్‌ను జోడించండి:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    ఈ కోడ్ IoT Hub లైబ్రరీ కోడ్‌ను ప్రారంభించి, ఆపై `config.h` హెడర్ ఫైల్‌లోని కనెక్షన్ స్ట్రింగ్‌ను ఉపయోగించి కనెక్షన్‌ను సృష్టిస్తుంది. ఈ కనెక్షన్ MQTTపై ఆధారపడి ఉంటుంది. కనెక్షన్ విఫలమైతే, అది సీరియల్ పోర్ట్‌కు పంపబడుతుంది - అవుట్‌పుట్‌లో ఇది కనిపిస్తే, కనెక్షన్ స్ట్రింగ్‌ను తనిఖీ చేయండి. చివరగా కనెక్షన్ స్థితి కాల్‌బ్యాక్ సెటప్ చేయబడుతుంది.

1. ఈ ఫంక్షన్‌ను `setup` ఫంక్షన్‌లో, `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT క్లయింట్‌లాగే, ఈ కోడ్ ఒకే థ్రెడ్‌లో నడుస్తుంది. కాబట్టి హబ్ నుంచి పంపబడే, అలాగే హబ్‌కు పంపే సందేశాలను ప్రాసెస్ చేయడానికి సమయం అవసరం. దీన్ని చేయడానికి, కింది భాగాన్ని `loop` ఫంక్షన్ ప్రారంభంలో జోడించండి:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. ఈ కోడ్‌ను బిల్డ్ చేసి అప్‌లోడ్ చేయండి. సీరియల్ మానిటర్‌లో కనెక్షన్ కనిపిస్తుంది:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    అవుట్‌పుట్‌లో ముందుగా NTP సమయం పొందబడటం, ఆ తర్వాత పరికర క్లయింట్ కనెక్ట్ కావడం కనిపిస్తుంది. కనెక్ట్ కావడానికి కొన్ని సెకన్లు పట్టవచ్చు; కాబట్టి పరికరం కనెక్ట్ అవుతున్నప్పుడు అవుట్‌పుట్‌లో నేల తేమ కనిపించవచ్చు.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## టెలిమెట్రీని పంపండి

ఇప్పుడు మీ పరికరం కనెక్ట్ అయింది కాబట్టి, MQTT బ్రోకర్‌కు బదులుగా IoT Hub‌కు టెలిమెట్రీని పంపవచ్చు.

### పని - టెలిమెట్రీని పంపండి

1. కింది ఫంక్షన్‌ను `setup` ఫంక్షన్‌కు పైన జోడించండి:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    ఈ కోడ్ పారామీటర్‌గా పంపిన స్ట్రింగ్ నుంచి IoT Hub సందేశాన్ని సృష్టించి, దాన్ని హబ్‌కు పంపి, ఆపై సందేశ ఆబ్జెక్ట్‌ను శుభ్రపరుస్తుంది.

1. ఈ కోడ్‌ను `loop` ఫంక్షన్‌లో, టెలిమెట్రీని సీరియల్ పోర్ట్‌కు పంపే లైన్ తర్వాత వెంటనే కాల్ చేయండి:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## ఆదేశాలను నిర్వహించండి

రిలేను నియంత్రించడానికి సర్వర్ కోడ్ నుంచి వచ్చే ఆదేశాన్ని మీ పరికరం నిర్వహించాలి. ఇది డైరెక్ట్ మెథడ్ అభ్యర్థనగా పంపబడుతుంది.

## పని - డైరెక్ట్ మెథడ్ అభ్యర్థనను నిర్వహించండి

1. కింది కోడ్‌ను `connectIoTHub` ఫంక్షన్‌కు ముందు జోడించండి:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    IoT Hub లైబ్రరీకి డైరెక్ట్ మెథడ్ అభ్యర్థన అందినప్పుడు పిలవగలిగే కాల్‌బ్యాక్ మెథడ్‌ను ఈ కోడ్ నిర్వచిస్తుంది. అభ్యర్థించిన మెథడ్ `method_name` పారామీటర్‌లో పంపబడుతుంది. ఈ ఫంక్షన్ పిలిచిన మెథడ్‌ను సీరియల్ పోర్ట్‌కు ప్రింట్ చేసి, ఆపై మెథడ్ పేరును బట్టి రిలేను ఆన్ లేదా ఆఫ్ చేస్తుంది.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. కింది కోడ్‌ను `directMethodCallback` ఫంక్షన్ చివర జోడించండి:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    డైరెక్ట్ మెథడ్ అభ్యర్థనలకు ప్రతిస్పందన అవసరం. ఆ ప్రతిస్పందనలో రెండు భాగాలు ఉంటాయి - టెక్స్ట్‌గా ఒక ప్రతిస్పందన, అలాగే రిటర్న్ కోడ్. ఈ కోడ్ కింది JSON డాక్యుమెంట్ వంటి ఫలితాన్ని సృష్టిస్తుంది:

    ```JSON
    {
        "Result": ""
    }
    ```

    ఆ తర్వాత ఇది `response` పారామీటర్‌లోకి కాపీ చేయబడుతుంది; ఈ ప్రతిస్పందన పరిమాణం `response_size` పారామీటర్‌లో సెట్ చేయబడుతుంది. ఆ తర్వాత ఈ కోడ్ `IOTHUB_CLIENT_OK` ను రిటర్న్ చేసి, మెథడ్ సరిగ్గా నిర్వహించబడిందని సూచిస్తుంది.

1. కాల్‌బ్యాక్‌ను అనుసంధానించడానికి, కింది భాగాన్ని `connectIoTHub` ఫంక్షన్ చివర జోడించండి:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. ఈ `loop` ఫంక్షన్, IoT Hub పంపిన ఈవెంట్‌లను ప్రాసెస్ చేయడానికి `IoTHubDeviceClient_LL_DoWork` ఫంక్షన్‌ను పిలుస్తుంది. అయితే `delay`కారణంగా ఇది ప్రతి 10 సెకన్లకోసారి మాత్రమే పిలవబడుతుంది; అంటే డైరెక్ట్ మెథడ్‌లు కూడా ప్రతి 10 సెకన్లకోసారి మాత్రమే ప్రాసెస్ అవుతాయి. దీన్ని మరింత సమర్థవంతం చేయడానికి, 10 సెకన్ల ఆలస్యాన్ని అనేక చిన్న ఆలస్యాలుగా అమలు చేసి, ప్రతిసారీ `IoTHubDeviceClient_LL_DoWork` ను పిలవవచ్చు. దీన్ని చేయడానికి, కింది కోడ్‌ను `loop` ఫంక్షన్‌కు పైన జోడించండి:

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    ఈ కోడ్ పదేపదే లూప్ అవుతూ, ప్రతిసారీ `IoTHubDeviceClient_LL_DoWork` ను పిలిచి 100 ms ఆలస్యం చేస్తుంది. లోని  `delay_time` పారామీటర్‌లో ఇచ్చిన సమయానికి ఆలస్యం అయ్యే వరకు ఇది అవసరమైనన్ని సార్లు చేస్తుంది. అంటే డైరెక్ట్ మెథడ్ అభ్యర్థనలను ప్రాసెస్ చేయడానికి పరికరం గరిష్ఠంగా 100 ms మాత్రమే వేచి ఉంటుంది.

1. లోని `loop` ఫంక్షన్‌లో, `IoTHubDeviceClient_LL_DoWork`కాల్‌ను తొలగించి, `delay(10000)` కాల్‌కు బదులుగా ఈ కొత్త ఫంక్షన్‌ను పిలవడానికి కింది భాగాన్ని జోడించండి:

    ```cpp
    work_delay(10000);
    ```

> 💁 ఈ కోడ్‌ను [కోడ్/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ నేల తేమ సెన్సర్ ప్రోగ్రామ్ మీ IoT Hub‌కు కనెక్ట్ అయింది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
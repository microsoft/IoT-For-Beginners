# మీ నైట్‌లైట్‌ను ఇంటర్నెట్ ద్వారా నియంత్రించండి - Wio Terminal

IoT పరికరం దీనితో కమ్యూనికేట్ చేసేలా కోడ్ రాయాలి *test.mosquitto.org* లైట్ సెన్సర్ రీడింగ్‌తో టెలిమెట్రీ విలువలను MQTT ద్వారా పంపడానికి, LEDను నియంత్రించే ఆదేశాలను స్వీకరించడానికి.

ఈ పాఠంలోని ఈ భాగంలో, మీరు మీ Wio Terminalను MQTT బ్రోకర్‌కు కనెక్ట్ చేస్తారు.

## WiFi మరియు MQTT Arduino లైబ్రరీలను ఇన్‌స్టాల్ చేయండి

MQTT బ్రోకర్‌తో కమ్యూనికేట్ చేయడానికి, Wio Terminalలోని WiFi చిప్‌ను ఉపయోగించి MQTTతో కమ్యూనికేట్ చేయగల కొన్ని Arduino లైబ్రరీలను ఇన్‌స్టాల్ చేయాలి. Arduino పరికరాల కోసం అభివృద్ధి చేస్తున్నప్పుడు, ఓపెన్-సోర్స్ కోడ్‌ను కలిగి ఉండి, అనేక రకాల సామర్థ్యాలను అందించే విస్తృత లైబ్రరీలను ఉపయోగించవచ్చు. WiFi ద్వారా కమ్యూనికేట్ చేయడానికి వీలుగా Seeed, Wio Terminal కోసం లైబ్రరీలను ప్రచురిస్తుంది. MQTT బ్రోకర్లతో కమ్యూనికేట్ చేయడానికి ఇతర డెవలపర్లు లైబ్రరీలను ప్రచురించారు; మీరు మీ పరికరంతో వీటిని ఉపయోగిస్తారు.

ఈ లైబ్రరీలు సోర్స్ కోడ్ రూపంలో అందించబడతాయి; వీటిని PlatformIOలోకి స్వయంచాలకంగా దిగుమతి చేసుకుని మీ పరికరం కోసం కంపైల్ చేయవచ్చు. ఈ విధంగా, ఆ లైబ్రరీకి అవసరమైన నిర్దిష్ట హార్డ్‌వేర్ పరికరంలో ఉందని భావిస్తే, Arduino ఫ్రేమ్‌వర్క్‌కు మద్దతిచ్చే ఏ పరికరంలోనైనా Arduino లైబ్రరీలు పనిచేస్తాయి. Seeed WiFi లైబ్రరీల వంటి కొన్ని లైబ్రరీలు నిర్దిష్ట హార్డ్‌వేర్‌కు మాత్రమే ఉపయోగపడతాయి.

లైబ్రరీలను గ్లోబల్‌గా ఇన్‌స్టాల్ చేసి అవసరమైనప్పుడు కంపైల్ చేయవచ్చు లేదా నిర్దిష్ట ప్రాజెక్ట్‌లో ఇన్‌స్టాల్ చేయవచ్చు. ఈ అసైన్‌మెంట్ కోసం, లైబ్రరీలను ప్రాజెక్ట్‌లో ఇన్‌స్టాల్ చేస్తాం.

✅ లైబ్రరీల నిర్వహణ, అలాగే లైబ్రరీలను ఎలా కనుగొని ఇన్‌స్టాల్ చేయాలో మరింత తెలుసుకోవడానికి, చూడండి [PlatformIO లైబ్రరీ డాక్యుమెంటేషన్](https://docs.platformio.org/en/latest/librarymanager/index.html).

### పని - WiFi మరియు MQTT Arduino లైబ్రరీలను ఇన్‌స్టాల్ చేయండి

Arduino లైబ్రరీలను ఇన్‌స్టాల్ చేయండి.

1. VS Codeలో nightlight ప్రాజెక్ట్‌ను తెరవండి.

1. కింది దాన్ని చివరలో జోడించండి `platformio.ini` ఫైల్‌కు:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    ఇది Seeed WiFi లైబ్రరీలను దిగుమతి చేస్తుంది. ఈ `@ <number>` సింటాక్స్ లైబ్రరీ యొక్క నిర్దిష్ట వెర్షన్ నంబర్‌ను సూచిస్తుంది.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. కింది దాన్ని జోడించండి `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    ఇది దిగుమతి చేస్తుంది [PubSubClient](https://github.com/knolleary/pubsubclient), ఒక Arduino MQTT క్లయింట్

## WiFiకి కనెక్ట్ చేయండి

ఇప్పుడు Wio Terminalను WiFiకి కనెక్ట్ చేయవచ్చు.

### పని - WiFiకి కనెక్ట్ చేయండి

Wio Terminalను WiFiకి కనెక్ట్ చేయండి.

1. లో కొత్త ఫైల్‌ను సృష్టించండి `src` ఫోల్డర్‌లో `config.h`. దీన్ని ఎంచుకోవడం ద్వారా చేయవచ్చు `src` ఫోల్డర్‌ను లేదా దానిలోని `main.cpp` ఫైల్‌ను ఎంచుకుని, ఎక్స్‌ప్లోరర్‌లోని **కొత్త ఫైల్** బటన్‌ను ఎంచుకోండి. మీ కర్సర్ ఎక్స్‌ప్లోరర్‌పై ఉన్నప్పుడు మాత్రమే ఈ బటన్ కనిపిస్తుంది.

    ![కొత్త ఫైల్ బటన్](../../../../../translated_images/te/vscode-new-file-button.182702340fe6723c.webp)

1. మీ WiFi ఆధారాల కోసం స్థిరాంకాలను నిర్వచించడానికి ఈ ఫైల్‌లో కింది కోడ్‌ను జోడించండి:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    దీని స్థానంలో `<SSID>` మీ WiFi యొక్క SSIDను ఉంచండి. దీని స్థానంలో `<PASSWORD>` మీ WiFi పాస్‌వర్డ్‌ను ఉంచండి.

1. తెరవండి `main.cpp` ఫైల్‌ను

1. కింది `#include` డైరెక్టివ్‌లను ఫైల్ పైభాగంలో జోడించండి:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    ఇందులో మీరు ఇంతకు ముందు జోడించిన లైబ్రరీల హెడర్ ఫైళ్లతో పాటు, config హెడర్ ఫైల్ కూడా చేర్చబడుతుంది. లైబ్రరీల కోడ్‌ను చేర్చాలని PlatformIOకు తెలియజేయడానికి ఈ హెడర్ ఫైళ్లు అవసరం. ఈ హెడర్ ఫైళ్లను స్పష్టంగా చేర్చకపోతే, కొంత కోడ్ కంపైల్ కాదు; అప్పుడు కంపైలర్ లోపాలు వస్తాయి.

1. కింది కోడ్‌ను దీనికి పైన జోడించండి `setup` ఫంక్షన్‌కు:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    ఈ కోడ్ పరికరం WiFiకి కనెక్ట్ కానంతవరకు లూప్ అవుతూ, config హెడర్ ఫైల్‌లోని SSID మరియు పాస్‌వర్డ్‌ను ఉపయోగించి కనెక్ట్ కావడానికి ప్రయత్నిస్తుంది.

1. ఈ ఫంక్షన్‌కు కాల్‌ను దీని దిగువన జోడించండి `setup` ఫంక్షన్‌లో, పిన్‌లను కాన్ఫిగర్ చేసిన తర్వాత.

    ```cpp
    connectWiFi();
    ```

1. WiFi కనెక్షన్ పనిచేస్తుందో లేదో తనిఖీ చేయడానికి ఈ కోడ్‌ను మీ పరికరానికి అప్‌లోడ్ చేయండి. సీరియల్ మానిటర్‌లో ఇది కనిపించాలి.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTTకి కనెక్ట్ చేయండి

Wio Terminal WiFiకి కనెక్ట్ అయిన తర్వాత, అది MQTT బ్రోకర్‌కు కనెక్ట్ కాగలదు.

### పని - MQTTకి కనెక్ట్ చేయండి

MQTT బ్రోకర్‌కు కనెక్ట్ చేయండి.

1. కింది కోడ్‌ను దీని చివరలో జోడించండి `config.h` MQTT బ్రోకర్ కనెక్షన్ వివరాలను నిర్వచించడానికి ఫైల్:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    దీని స్థానంలో `<ID>` ఈ పరికర క్లయింట్ పేరుగా, అలాగే ఈ పరికరం ప్రచురించే మరియు సబ్‌స్క్రైబ్ చేసే టాపిక్‌ల కోసం తర్వాత ఉపయోగించే ప్రత్యేక IDని ఉంచండి. ఈ *test.mosquitto.org* బ్రోకర్ అందరికీ అందుబాటులో ఉంటుంది; ఈ అసైన్‌మెంట్ చేస్తున్న ఇతర విద్యార్థులతో సహా చాలామంది దీన్ని ఉపయోగిస్తారు. ప్రత్యేకమైన MQTT క్లయింట్ పేరు, టాపిక్ పేర్లు ఉండటం వల్ల మీ కోడ్ ఇతరుల కోడ్‌తో ఘర్షణ పడదు. ఈ అసైన్‌మెంట్‌లో తర్వాత సర్వర్ కోడ్‌ను రూపొందించేటప్పుడు కూడా మీకు ఈ ID అవసరమవుతుంది.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. తెరవండి `main.cpp` ఫైల్‌ను, కింది కోడ్‌ను దీని కింద జోడించండి `connectWiFi` ఫంక్షన్‌కు, మరియు దీని పైన `setup` ఫంక్షన్‌కు:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    ఈ కోడ్ Wio Terminal WiFi లైబ్రరీలను ఉపయోగించి WiFi క్లయింట్‌ను సృష్టించి, దానితో MQTT క్లయింట్‌ను రూపొందిస్తుంది.

1. ఈ కోడ్ కింద, కింది దాన్ని జోడించండి:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    ఈ ఫంక్షన్ MQTT బ్రోకర్‌తో కనెక్షన్‌ను పరీక్షిస్తుంది; కనెక్ట్ కాకపోతే మళ్లీ కనెక్ట్ అవుతుంది. కనెక్ట్ కానంతవరకు ఇది నిరంతరం లూప్ అవుతూ, config హెడర్ ఫైల్‌లో నిర్వచించిన ప్రత్యేక క్లయింట్ పేరును ఉపయోగించి కనెక్ట్ కావడానికి ప్రయత్నిస్తుంది.

    If the connection fails, it retries after 5 seconds.

1. కింది కోడ్‌ను దీని కింద జోడించండి `reconnectMQTTClient` ఫంక్షన్‌కు:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    ఈ కోడ్ క్లయింట్ కోసం MQTT బ్రోకర్‌ను సెట్ చేయడంతో పాటు, సందేశం అందినప్పుడు అమలయ్యే callbackను కూడా ఏర్పాటు చేస్తుంది. ఆ తర్వాత ఇది బ్రోకర్‌కు కనెక్ట్ కావడానికి ప్రయత్నిస్తుంది.

1. కాల్ చేయండి `createMQTTClient` ఫంక్షన్‌ను `setup` ఫంక్షన్‌లో, WiFi కనెక్ట్ అయిన తర్వాత.

1. మొత్తం ఫంక్షన్‌ను దీనితో భర్తీ చేయండి `loop` కిందివాటితో:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    ఈ కోడ్ మొదట MQTT బ్రోకర్‌కు మళ్లీ కనెక్ట్ అవుతుంది. ఈ కనెక్షన్‌లు సులభంగా తెగిపోవచ్చు కాబట్టి, అవసరమైతే క్రమం తప్పకుండా తనిఖీ చేసి మళ్లీ కనెక్ట్ కావడం మంచిది. ఆపై, సబ్‌స్క్రైబ్ చేసిన టాపిక్‌కు వస్తున్న సందేశాలను ప్రాసెస్ చేయడానికి MQTT క్లయింట్‌లోని `loop` మెథడ్‌ను ఇది కాల్ చేస్తుంది. ఈ యాప్ సింగిల్-థ్రెడ్‌డ్ కావడంతో, బ్యాక్‌గ్రౌండ్ థ్రెడ్‌లో సందేశాలను స్వీకరించలేం. అందువల్ల, నెట్‌వర్క్ కనెక్షన్‌లో వేచి ఉన్న సందేశాలను ప్రాసెస్ చేయడానికి ప్రధాన థ్రెడ్‌లో సమయాన్ని కేటాయించాలి.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. కోడ్‌ను మీ Wio Terminalకు అప్‌లోడ్ చేసి, పరికరం WiFi మరియు MQTTకి కనెక్ట్ అవుతున్నట్లు చూడటానికి Serial Monitorను ఉపయోగించండి.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 ఈ కోడ్‌ను మీరు కనుగొనవచ్చు [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ఫోల్డర్‌లో.

😀 మీరు మీ పరికరాన్ని MQTT బ్రోకర్‌కు విజయవంతంగా కనెక్ట్ చేశారు.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
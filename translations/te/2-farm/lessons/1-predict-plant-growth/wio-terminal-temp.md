# ఉష్ణోగ్రతను కొలవండి - Wio Terminal

ఈ పాఠంలోని భాగంలో, మీరు మీ Wio Terminal‌కు ఉష్ణోగ్రత సెన్సార్‌ను జోడించి, దాని నుంచి ఉష్ణోగ్రత విలువలను చదువుతారు.

## హార్డ్‌వేర్

Wio Terminal‌కు ఉష్ణోగ్రత సెన్సార్ అవసరం.

మీరు ఉపయోగించబోయే సెన్సార్ [DHT11 తేమ మరియు ఉష్ణోగ్రత సెన్సార్](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)అనే ఒకే పరికరంలో రెండు సెన్సార్లను కలిపి ఉంటుంది. ఇది చాలా ప్రాచుర్యం పొందింది. ఉష్ణోగ్రత, తేమ, కొన్నిసార్లు వాతావరణ పీడనాన్ని కొలిచే అనేక సెన్సార్లు వాణిజ్యపరంగా అందుబాటులో ఉన్నాయి. ఉష్ణోగ్రత సెన్సార్ భాగం ప్రతికూల ఉష్ణోగ్రత గుణకం కలిగిన (NTC) థర్మిస్టర్. ఉష్ణోగ్రత పెరిగేకొద్దీ దీని నిరోధకత తగ్గుతుంది.

ఇది డిజిటల్ సెన్సార్, కాబట్టి ఉష్ణోగ్రత, తేమ డేటాను కలిగిన డిజిటల్ సంకేతాన్ని రూపొందించడానికి ఇందులో అంతర్నిర్మిత ADC ఉంటుంది. మైక్రోకంట్రోలర్ ఈ డేటాను చదవగలదు.

### ఉష్ణోగ్రత సెన్సార్‌ను కనెక్ట్ చేయండి

Grove ఉష్ణోగ్రత సెన్సార్‌ను Wio Terminal యొక్క డిజిటల్ పోర్ట్‌కు కనెక్ట్ చేయవచ్చు.

#### పని - ఉష్ణోగ్రత సెన్సార్‌ను కనెక్ట్ చేయండి

ఉష్ణోగ్రత సెన్సార్‌ను కనెక్ట్ చేయండి.

![ఒక Grove ఉష్ణోగ్రత సెన్సార్](../../../../../translated_images/te/grove-dht11.07f8eafceee17004.webp)

1. Grove కేబుల్ యొక్క ఒక చివరను తేమ మరియు ఉష్ణోగ్రత సెన్సార్‌లోని సాకెట్‌లోకి చొప్పించండి. అది ఒకే దిశలో మాత్రమే సరిపోతుంది.

1. Wio Terminal‌ను మీ కంప్యూటర్ లేదా మరే ఇతర విద్యుత్ సరఫరా నుంచి అయినా డిస్‌కనెక్ట్ చేసి, Grove కేబుల్ యొక్క మరో చివరను స్క్రీన్ వైపు నుంచి చూస్తున్నప్పుడు Wio Terminal కుడివైపున ఉన్న Grove సాకెట్‌కు కనెక్ట్ చేయండి. ఇది పవర్ బటన్‌కు అత్యంత దూరంగా ఉన్న సాకెట్.

![కుడివైపు సాకెట్‌కు కనెక్ట్ చేసిన Grove ఉష్ణోగ్రత సెన్సార్](../../../../../translated_images/te/wio-temperature-sensor.2934928f38c7f79a.webp)

## ఉష్ణోగ్రత సెన్సార్‌కు ప్రోగ్రామ్ రాయండి

ఇప్పుడు జోడించిన ఉష్ణోగ్రత సెన్సార్‌ను ఉపయోగించేలా Wio Terminal‌కు ప్రోగ్రామ్ రాయవచ్చు.

### పని - ఉష్ణోగ్రత సెన్సార్‌కు ప్రోగ్రామ్ రాయండి

పరికరానికి ప్రోగ్రామ్ రాయండి.

1. PlatformIO ఉపయోగించి కొత్త Wio Terminal ప్రాజెక్ట్‌ను సృష్టించండి. ఈ ప్రాజెక్ట్‌కు పేరు పెట్టండి `temperature-sensor`. లో కోడ్‌ను జోడించండి `setup` సీరియల్ పోర్ట్‌ను కాన్ఫిగర్ చేయడానికి ఫంక్షన్.

    > ⚠️ అవసరమైతే, [ప్రాజెక్ట్ 1, పాఠం 1లో PlatformIO ప్రాజెక్ట్‌ను సృష్టించే సూచనలను చూడవచ్చు](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Seeed Grove తేమ మరియు ఉష్ణోగ్రత సెన్సార్ లైబ్రరీకి సంబంధించిన లైబ్రరీ డిపెండెన్సీని ప్రాజెక్ట్‌ల `platformio.ini` ఫైల్‌కు జోడించండి:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ అవసరమైతే, [ప్రాజెక్ట్ 1, పాఠం 4లో PlatformIO ప్రాజెక్ట్‌కు లైబ్రరీలను జోడించే సూచనలను చూడవచ్చు](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. క్రింది `#include` డైరెక్టివ్‌లను ఫైల్ పైభాగంలో, ఇప్పటికే ఉన్న దాని కింద జోడించండి `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    ఈ కోడ్ సెన్సార్‌తో పరస్పర చర్య చేయడానికి అవసరమైన ఫైళ్లను దిగుమతి చేస్తుంది. ఈ `DHT.h` హెడర్ ఫైల్‌లో సెన్సార్‌కు సంబంధించిన కోడ్ ఉంటుంది. ఈ `SPI.h` హెడర్‌ను జోడించడం వల్ల, యాప్ కంపైల్ అయినప్పుడు సెన్సార్‌తో సంభాషించడానికి అవసరమైన కోడ్ లింక్ అవుతుంది.

1. కు ముందు`setup` ఫంక్షన్‌లో, DHT సెన్సార్‌ను ప్రకటించండి:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    ఇది `DHT` క్లాస్‌కు చెందిన ఒక ఇన్‌స్టెన్స్‌ను ప్రకటిస్తుంది. ఈ క్లాస్ **డి**జిటల్ **ఆర్ద్రత**మరియు **ఉష్ణోగ్రత**సెన్సార్‌ను నిర్వహిస్తుంది. ఇది పోర్ట్‌కు కనెక్ట్ చేయబడింది `D0`, అంటే Wio Terminal కుడివైపున ఉన్న Grove సాకెట్‌కు. ఉపయోగిస్తున్న సెన్సార్ *DHT11* అని కోడ్‌కు తెలియజేయడానికి రెండవ పరామీటర్ ఉపయోగపడుతుంది - మీరు ఉపయోగిస్తున్న లైబ్రరీ ఈ సెన్సార్ యొక్క ఇతర రకాలకు కూడా మద్దతు ఇస్తుంది.

1. లో `setup` సీరియల్ కనెక్షన్‌ను సెటప్ చేయడానికి కోడ్‌ను జోడించండి:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. ఫంక్షన్ చివరలో, చివరి `setup` తర్వాత `delay`, DHT సెన్సార్‌ను ప్రారంభించడానికి ఒక కాల్‌ను జోడించండి:

    ```cpp
    dht.begin();
    ```

1. లో `loop` సెన్సార్‌ను పిలిచి, ఉష్ణోగ్రతను సీరియల్ పోర్ట్‌కు ప్రింట్ చేయడానికి కోడ్‌ను జోడించండి:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    ఈ కోడ్ 2 ఫ్లోట్‌లతో ఖాళీ శ్రేణిని ప్రకటించి, దానిని `readTempAndHumidity` కు చేసే కాల్‌కు పంపుతుంది `DHT` ఇన్‌స్టెన్స్‌పై. ఈ కాల్ శ్రేణిలో 2 విలువలను నింపుతుంది - తేమ శ్రేణిలోని 0వ అంశంలోకి వెళ్తుంది (C++లో శ్రేణుల సూచికలు 0 నుంచి మొదలవుతాయని గుర్తుంచుకోండి. కాబట్టి 0వ అంశమే శ్రేణిలోని 'మొదటి' అంశం), ఉష్ణోగ్రత 1వ అంశంలోకి వెళ్తుంది.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. కోడ్‌ను బిల్డ్ చేసి Wio Terminal‌కు అప్‌లోడ్ చేయండి.

    > ⚠️ అవసరమైతే, [ప్రాజెక్ట్ 1, పాఠం 1లో PlatformIO ప్రాజెక్ట్‌ను సృష్టించే సూచనలను చూడవచ్చు](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. అప్‌లోడ్ చేసిన తర్వాత, సీరియల్ మానిటర్‌ను ఉపయోగించి ఉష్ణోగ్రతను పర్యవేక్షించవచ్చు:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 ఈ కోడ్‌ను [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ ఉష్ణోగ్రత సెన్సార్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
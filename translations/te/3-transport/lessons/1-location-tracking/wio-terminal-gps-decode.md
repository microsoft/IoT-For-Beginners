# GPS డేటాను డీకోడ్ చేయడం - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, Wio Terminal GPS సెన్సార్ నుంచి చదివిన NMEA సందేశాలను డీకోడ్ చేసి, అక్షాంశం మరియు రేఖాంశాన్ని వెలికితీస్తారు.

## GPS డేటాను డీకోడ్ చేయడం

సీరియల్ పోర్ట్ నుంచి ముడి NMEA డేటాను చదివిన తర్వాత, ఓపెన్ సోర్స్ NMEA లైబ్రరీని ఉపయోగించి దాన్ని డీకోడ్ చేయవచ్చు.

### పని - GPS డేటాను డీకోడ్ చేయడం

GPS డేటాను డీకోడ్ చేసేలా పరికరాన్ని ప్రోగ్రామ్ చేయండి.

1. తెరవండి `gps-sensor` యాప్ ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే

1. దీని కోసం లైబ్రరీ డిపెండెన్సీని జోడించండి [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) లైబ్రరీని ప్రాజెక్ట్ `platformio.ini` ఫైల్‌కు. ఈ లైబ్రరీలో NMEA డేటాను డీకోడ్ చేయడానికి కోడ్ ఉంది.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. లో `main.cpp`, TinyGPSPlus లైబ్రరీ కోసం include ఆదేశాన్ని జోడించండి:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. ప్రకటనకు దిగువన `Serial3`, NMEA వాక్యాలను ప్రాసెస్ చేయడానికి TinyGPSPlus ఆబ్జెక్ట్‌ను ప్రకటించండి:

    ```cpp
    TinyGPSPlus gps;
    ```

1. లోని విషయాలను మార్చండి `printGPSData` ఫంక్షన్‌ను కింది విధంగా మార్చండి:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    ఈ కోడ్ UART సీరియల్ పోర్ట్ నుంచి తదుపరి అక్షరాన్ని `gps` NMEA డీకోడర్‌లోకి చదువుతుంది. ప్రతి అక్షరం తర్వాత, డీకోడర్ చెల్లుబాటు అయ్యే వాక్యాన్ని చదివిందో లేదో తనిఖీ చేస్తుంది; ఆ తర్వాత చెల్లుబాటు అయ్యే స్థానాన్ని చదివిందో లేదో తనిఖీ చేస్తుంది. స్థానం చెల్లుబాటు అయితే, ఆ స్థానాన్ని ఈ ఫిక్స్‌కు తోడ్పడిన ఉపగ్రహాల సంఖ్యతో పాటు సీరియల్ మానిటర్‌కు పంపుతుంది.

1. కోడ్‌ను బిల్డ్ చేసి Wio Terminal‌కు అప్‌లోడ్ చేయండి.

1. అప్‌లోడ్ చేసిన తర్వాత, సీరియల్ మానిటర్‌ను ఉపయోగించి GPS స్థాన డేటాను పర్యవేక్షించవచ్చు.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ఈ కోడ్‌ను మీరు ఇక్కడ కనుగొనవచ్చు [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) ఫోల్డర్‌లో.

😀 డేటా డీకోడింగ్‌తో కూడిన మీ GPS సెన్సార్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
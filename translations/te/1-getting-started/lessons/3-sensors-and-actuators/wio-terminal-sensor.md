# సెన్సార్‌ను జోడించండి - Wio Terminal

పాఠంలోని ఈ భాగంలో, మీరు మీ Wio Terminalలోని కాంతి సెన్సార్‌ను ఉపయోగిస్తారు.

## హార్డ్‌వేర్

ఈ పాఠం కోసం ఉపయోగించే సెన్సార్ ఒక **కాంతి సెన్సార్** ఇది కాంతిని విద్యుత్ సంకేతంగా మార్చడానికి ఒక [ఫోటోడయోడ్](https://wikipedia.org/wiki/Photodiode) ను ఉపయోగిస్తుంది. ఇది కాంతి సాపేక్ష పరిమాణాన్ని సూచించడానికి 0 నుంచి 1,023 వరకు పూర్ణాంక విలువను పంపే అనలాగ్ సెన్సార్. ఈ విలువ ఏ ప్రామాణిక కొలత ప్రమాణానికీ సరిపోలదు, ఉదాహరణకు [లక్స్](https://wikipedia.org/wiki/Lux).

కాంతి సెన్సార్ Wio Terminalలో అంతర్నిర్మితంగా ఉంటుంది మరియు వెనుకవైపు ఉన్న పారదర్శక ప్లాస్టిక్ కిటికీ ద్వారా కనిపిస్తుంది.

![Wio Terminal వెనుకవైపు ఉన్న కాంతి సెన్సార్](../../../../../translated_images/te/wio-light-sensor.b1f529f3c95f5165.webp)

## కాంతి సెన్సార్‌ను ప్రోగ్రామ్ చేయండి

అంతర్నిర్మిత కాంతి సెన్సార్‌ను ఉపయోగించేలా ఇప్పుడు పరికరాన్ని ప్రోగ్రామ్ చేయవచ్చు.

### పని

పరికరాన్ని ప్రోగ్రామ్ చేయండి.

1. ఈ అసైన్‌మెంట్ మునుపటి భాగంలో మీరు సృష్టించిన nightlight ప్రాజెక్ట్‌ను VS Codeలో తెరవండి

1. కింది పంక్తిని `setup` ఫంక్షన్ చివరలో జోడించండి:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    ఈ పంక్తి సెన్సార్ హార్డ్‌వేర్‌తో కమ్యూనికేట్ చేయడానికి ఉపయోగించే పిన్‌లను కాన్ఫిగర్ చేస్తుంది.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. ఈ ఫంక్షన్‌లోని విషయాలను తొలగించండి: `loop` ఫంక్షన్.

1. ఇప్పుడు ఖాళీగా ఉన్న `loop` ఫంక్షన్‌కు కింది కోడ్‌ను జోడించండి.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    ఈ కోడ్ `WIO_LIGHT` పిన్ నుంచి అనలాగ్ విలువను చదువుతుంది. ఇది పరికరంలోని కాంతి సెన్సార్ నుంచి 0-1,023 మధ్య విలువను చదువుతుంది. ఆ తర్వాత ఈ విలువ సీరియల్ పోర్ట్‌కు పంపబడుతుంది, తద్వారా ఈ కోడ్ నడుస్తున్నప్పుడు మీరు దాన్ని Serial Monitorలో చూడవచ్చు. `Serial.print` చివరలో కొత్త పంక్తిని చేర్చకుండా పాఠ్యాన్ని రాస్తుంది, కాబట్టి ప్రతి పంక్తి `Light value:` తో మొదలై, వాస్తవ కాంతి విలువతో ముగుస్తుంది.

1. ఒక సెకను (1,000ms) పాటు చిన్న విరామాన్ని `loop` చివరలో జోడించండి, ఎందుకంటే కాంతి స్థాయులను నిరంతరం తనిఖీ చేయాల్సిన అవసరం లేదు. విరామం పరికరం విద్యుత్ వినియోగాన్ని తగ్గిస్తుంది.

    ```cpp
    delay(1000);
    ```

1. Wio Terminalను మీ కంప్యూటర్‌కు మళ్లీ కనెక్ట్ చేసి, మునుపటిలాగే కొత్త కోడ్‌ను అప్‌లోడ్ చేయండి.

1. Serial Monitorను కనెక్ట్ చేయండి. కాంతి విలువలు టెర్మినల్‌లో కనిపిస్తాయి. Wio Terminal వెనుకవైపు ఉన్న కాంతి సెన్సార్‌ను కప్పి, మళ్లీ తెరవండి; విలువలు మారుతాయి.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 మీరు ఈ కోడ్‌ను [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ nightlight ప్రోగ్రామ్‌కు సెన్సార్‌ను విజయవంతంగా జోడించారు!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
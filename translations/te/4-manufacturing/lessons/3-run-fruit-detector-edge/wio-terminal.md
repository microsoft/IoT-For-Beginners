# IoT Edge ఆధారిత చిత్ర వర్గీకరణ ప్రోగ్రామ్‌తో చిత్రాన్ని వర్గీకరించండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, IoT Edge పరికరంలో నడుస్తున్న Image Classifier‌ను ఉపయోగిస్తారు.

## IoT Edge వర్గీకరణ ప్రోగ్రామ్‌ను ఉపయోగించండి

IoT పరికరాన్ని IoT Edge చిత్ర వర్గీకరణ ప్రోగ్రామ్‌ను ఉపయోగించేలా మళ్లించవచ్చు. Image Classifier కోసం URL `http://<IP address or name>/image`, బదులుగా `<IP address or name>` IoT Edge నడుస్తున్న కంప్యూటర్ యొక్క IP చిరునామా లేదా హోస్ట్ పేరును ఉపయోగించండి.

### పని - IoT Edge వర్గీకరణ ప్రోగ్రామ్‌ను ఉపయోగించండి

1. తెరవండి `fruit-quality-detector` యాప్ ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే.

1. చిత్ర వర్గీకరణ ప్రోగ్రామ్ HTTPS కాకుండా HTTPని ఉపయోగించే REST APIగా నడుస్తోంది. కాబట్టి HTTP కాల్‌లతో మాత్రమే పనిచేసే WiFi క్లయింట్‌ను ఉపయోగించాలి. దీని వల్ల సర్టిఫికెట్ అవసరం లేదు. దీన్ని తొలగించండి `CERTIFICATE` నుండి `config.h` ఫైల్.

1. లోని ప్రిడిక్షన్ URL `config.h` ఫైల్‌లోని URLను కొత్త URLకు మార్చాలి. మీరు `PREDICTION_KEY` ను కూడా తొలగించవచ్చు, ఎందుకంటే ఇది అవసరం లేదు.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    దీన్ని భర్తీ చేయండి `<URL>` మీ వర్గీకరణ ప్రోగ్రామ్ కోసం URLతో.

1. లో `main.cpp`, WiFi Client Secure కోసం ఉన్న include డైరెక్టివ్‌ను మార్చి, ప్రామాణిక HTTP వెర్షన్‌ను దిగుమతి చేసుకోండి:

    ```cpp
    #include <WiFiClient.h>
    ```

1. యొక్క డిక్లరేషన్‌ను మార్చి `WiFiClient` HTTP వెర్షన్‌గా చేయండి:

    ```cpp
    WiFiClient client;
    ```

1. WiFi క్లయింట్‌లో సర్టిఫికెట్‌ను సెట్ చేసే లైన్‌ను ఎంచుకోండి. ఆ లైన్‌ను తొలగించండి `client.setCACert(CERTIFICATE);` నుండి `connectWiFi` ఫంక్షన్.

1. లోని `classifyImage` ఫంక్షన్‌లో, `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` హెడర్‌లో ప్రిడిక్షన్ కీని సెట్ చేసే లైన్‌ను తొలగించండి.

1. మీ కోడ్‌ను అప్‌లోడ్ చేసి అమలు చేయండి. కెమెరాను కొన్ని పండ్ల వైపు చూపించి, C బటన్‌ను నొక్కండి. సీరియల్ మానిటర్‌లో అవుట్‌పుట్ కనిపిస్తుంది:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 ఈ కోడ్‌ను ఇక్కడ కనుగొనవచ్చు: [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) ఫోల్డర్.

😀 మీ పండ్ల నాణ్యత వర్గీకరణ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
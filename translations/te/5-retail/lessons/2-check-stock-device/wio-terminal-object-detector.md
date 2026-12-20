# మీ IoT పరికరం నుంచి మీ ఆబ్జెక్ట్ డిటెక్టర్‌ను పిలవండి - Wio Terminal

మీ ఆబ్జెక్ట్ డిటెక్టర్‌ను ప్రచురించిన తర్వాత, దాన్ని మీ IoT పరికరం నుంచి ఉపయోగించవచ్చు.

## ఇమేజ్ క్లాసిఫైయర్ ప్రాజెక్ట్‌ను కాపీ చేయండి

మీ స్టాక్ డిటెక్టర్‌లో ఎక్కువ భాగం, మునుపటి పాఠంలో మీరు సృష్టించిన ఇమేజ్ క్లాసిఫైయర్‌లాగే ఉంటుంది.

### పని - ఇమేజ్ క్లాసిఫైయర్ ప్రాజెక్ట్‌ను కాపీ చేయండి

1. దశలను అనుసరిస్తూ మీ ArduCamను మీ Wio Terminalకు కనెక్ట్ చేయండి [తయారీ ప్రాజెక్ట్‌లోని 2వ పాఠం](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    కెమెరాను ఒకే స్థానంలో స్థిరంగా ఉంచడం కూడా మీరు కోరుకోవచ్చు. ఉదాహరణకు, కేబుల్‌ను పెట్టె లేదా డబ్బాపై వేలాడదీయవచ్చు లేదా రెండు వైపులా అంటుకునే టేప్‌తో కెమెరాను పెట్టెకు అతికించవచ్చు.

1. PlatformIOను ఉపయోగించి సరికొత్త Wio Terminal ప్రాజెక్ట్‌ను సృష్టించండి. ఈ ప్రాజెక్ట్‌కు పేరు పెట్టండి `stock-counter`.

1. దశలను మళ్లీ అనుసరించండి [తయారీ ప్రాజెక్ట్‌లోని 2వ పాఠం](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) కెమెరా నుంచి చిత్రాలను సంగ్రహించడానికి.

1. దశలను మళ్లీ అనుసరించండి [తయారీ ప్రాజెక్ట్‌లోని 2వ పాఠం](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ఇమేజ్ క్లాసిఫైయర్‌ను పిలవడానికి. వస్తువులను గుర్తించేందుకు ఈ కోడ్‌లో ఎక్కువ భాగాన్ని మళ్లీ ఉపయోగిస్తారు.

## క్లాసిఫైయర్ కోడ్‌ను ఇమేజ్ డిటెక్టర్‌గా మార్చండి

చిత్రాలను వర్గీకరించడానికి మీరు ఉపయోగించిన కోడ్, వస్తువులను గుర్తించే కోడ్‌తో చాలా పోలి ఉంటుంది. ప్రధాన తేడా ఏమిటంటే, Custom Vision నుంచి మీరు పొందిన URLకు చేసే కాల్ మరియు ఆ కాల్ ఫలితాలు.

### పని - క్లాసిఫైయర్ కోడ్‌ను ఇమేజ్ డిటెక్టర్‌గా మార్చండి

1. దీని పైభాగంలో కింది include directiveను జోడించండి `main.cpp` ఫైల్:

    ```cpp
    #include <vector>
    ```

1. దీనిని పేరు మార్చండి `classifyImage` ఫంక్షన్‌గా `detectStock`, ఫంక్షన్ పేరు మరియు దానికి చేసే కాల్ రెండింటినీ `buttonPressed` ఫంక్షన్‌లో.

1. దీనికి పైన `detectStock` ఫంక్షన్, తక్కువ సంభావ్యత ఉన్న గుర్తింపులను వడపోయేందుకు ఒక thresholdను ప్రకటించండి:

    ```cpp
    const float threshold = 0.3f;
    ```

    ప్రతి ట్యాగ్‌కు ఒక ఫలితాన్ని మాత్రమే ఇచ్చే ఇమేజ్ క్లాసిఫైయర్‌కు భిన్నంగా, ఆబ్జెక్ట్ డిటెక్టర్ అనేక ఫలితాలను ఇస్తుంది. కాబట్టి తక్కువ సంభావ్యత ఉన్న ఫలితాలను వడపోయాలి.

1. దీనికి పైన `detectStock` ఫంక్షన్, అంచనాలను ప్రాసెస్ చేయడానికి ఒక ఫంక్షన్‌ను ప్రకటించండి:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    ఇది అంచనాల జాబితాను తీసుకుని వాటిని సీరియల్ మానిటర్‌లో ముద్రిస్తుంది.

1. లో `detectStock` ఫంక్షన్, దాని లోపలి విషయాలను భర్తీ చేయండి `for` అంచనాల గుండా వెళ్లే loopను కింది దానితో భర్తీ చేయండి:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    ఇది అంచనాల గుండా వెళ్లి, సంభావ్యతను thresholdతో పోలుస్తుంది. threshold కంటే ఎక్కువ సంభావ్యత ఉన్న అన్ని అంచనాలు ఒక `list` లోకి జోడించబడతాయి మరియు `processPredictions` ఫంక్షన్‌కు పంపబడతాయి.

1. మీ కోడ్‌ను అప్‌లోడ్ చేసి అమలు చేయండి. కెమెరాను షెల్ఫ్‌పై ఉన్న వస్తువుల వైపు చూపించి C బటన్‌ను నొక్కండి. సీరియల్ మానిటర్‌లో ఈ అవుట్‌పుట్ కనిపిస్తుంది:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 మీరు సర్దుబాటు చేయాల్సి రావచ్చు `threshold` మీ చిత్రాలకు తగిన విలువకు.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/te/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ఈ కోడ్‌ను ఇక్కడ కనుగొనవచ్చు [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) ఫోల్డర్‌లో.

😀 మీ స్టాక్ కౌంటర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
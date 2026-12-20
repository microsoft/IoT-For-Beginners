# మీ IoT పరికరం నుంచి మీ వస్తు గుర్తింపు మోడల్‌ను ఉపయోగించండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

మీ వస్తు గుర్తింపు మోడల్‌ను ప్రచురించిన తర్వాత, దాన్ని మీ IoT పరికరం నుంచి ఉపయోగించవచ్చు.

## చిత్ర వర్గీకరణ ప్రాజెక్ట్‌ను కాపీ చేయండి

మీ స్టాక్ గుర్తింపు ప్రోగ్రామ్‌లో ఎక్కువ భాగం, మునుపటి పాఠంలో మీరు రూపొందించిన చిత్ర వర్గీకరణ ప్రోగ్రామ్‌లాగే ఉంటుంది.

### పని - చిత్ర వర్గీకరణ ప్రాజెక్ట్‌ను కాపీ చేయండి

1. పేరిట ఒక ఫోల్డర్‌ను సృష్టించండి `stock-counter` మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే మీ కంప్యూటర్‌లో, లేదా మీ Raspberry Piలో. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, వర్చువల్ వాతావరణాన్ని ఏర్పాటు చేసుకున్నారని నిర్ధారించుకోండి.

1. కెమెరా హార్డ్‌వేర్‌ను ఏర్పాటు చేయండి.

    * మీరు Raspberry Piని ఉపయోగిస్తుంటే, PiCameraను అమర్చాలి. కెమెరాను ఒకే స్థానంలో స్థిరపరచాలనుకోవచ్చు; ఉదాహరణకు, కేబుల్‌ను ఒక పెట్టె లేదా డబ్బాపై వేలాడదీయడం ద్వారా లేదా రెండు వైపులా అంటుకునే టేపుతో కెమెరాను పెట్టెకు అంటించడం ద్వారా.
    * మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, CounterFit మరియు CounterFit PyCamera shimను ఇన్‌స్టాల్ చేయాలి. స్థిర చిత్రాలను ఉపయోగించబోతుంటే, మీ వస్తు గుర్తింపు మోడల్ ఇంతకు ముందు చూడని కొన్ని చిత్రాలను తీయండి. మీ వెబ్‌క్యామ్‌ను ఉపయోగించబోతుంటే, మీరు గుర్తించబోయే స్టాక్ కనిపించేలా దాన్ని అమర్చండి.

1. లోని దశలను మళ్లీ అనుసరించండి [తయారీ ప్రాజెక్ట్‌లోని పాఠం 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) కెమెరా నుంచి చిత్రాలను తీయడానికి.

1. లోని దశలను మళ్లీ అనుసరించండి [తయారీ ప్రాజెక్ట్‌లోని పాఠం 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) చిత్ర వర్గీకరణ మోడల్‌ను ఉపయోగించడానికి. ఈ కోడ్‌లో ఎక్కువ భాగాన్ని వస్తువులను గుర్తించడానికి మళ్లీ ఉపయోగించవచ్చు.

## వర్గీకరణ మోడల్ నుంచి చిత్ర గుర్తింపు మోడల్‌కు కోడ్‌ను మార్చండి

చిత్రాలను వర్గీకరించడానికి మీరు ఉపయోగించిన కోడ్, వస్తువులను గుర్తించే కోడ్‌కు చాలా దగ్గరగా ఉంటుంది. Custom Vision SDKలో ఉపయోగించే పద్ధతి, ఆ పద్ధతి పిలుపు నుంచి వచ్చే ఫలితాలే ప్రధాన తేడాలు.

### పని - వర్గీకరణ మోడల్ నుంచి చిత్ర గుర్తింపు మోడల్‌కు కోడ్‌ను మార్చండి

1. చిత్రాన్ని వర్గీకరించి, అంచనాలను ప్రాసెస్ చేసే మూడు కోడ్ పంక్తులను తొలగించండి:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ఈ మూడు పంక్తులను తీసివేయండి.

1. చిత్రంలోని వస్తువులను గుర్తించడానికి కింది కోడ్‌ను జోడించండి:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ఈ కోడ్ దీనిని పిలుస్తుంది `detect_image` వస్తు గుర్తింపు మోడల్‌ను అమలు చేయడానికి predictorలోని పద్ధతిని. ఆ తర్వాత, నిర్ణీత పరిమితి కంటే ఎక్కువ సంభావ్యత ఉన్న అన్ని అంచనాలను సేకరించి, వాటిని కన్సోల్‌లో ముద్రిస్తుంది.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. ఈ కోడ్‌ను అమలు చేస్తే, అది ఒక చిత్రాన్ని తీసి వస్తు గుర్తింపు మోడల్‌కు పంపుతుంది, ఆపై గుర్తించిన వస్తువులను ముద్రిస్తుంది. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, CounterFitలో తగిన చిత్రం ఎంచుకున్నారని లేదా మీ వెబ్‌క్యామ్ ఎంచుకోబడిందని నిర్ధారించుకోండి. మీరు Raspberry Piని ఉపయోగిస్తుంటే, మీ కెమెరా షెల్ఫ్‌పై ఉన్న వస్తువుల వైపు చూపుతోందని నిర్ధారించుకోండి.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 మీరు దీన్ని సర్దుబాటు చేయాల్సి రావచ్చు `threshold` మీ చిత్రాలకు తగిన విలువకు.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/te/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ఈ కోడ్‌ను మీరు ఇక్కడ కనుగొనవచ్చు [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) లేదా [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) ఫోల్డర్‌లో.

😀 మీ స్టాక్ కౌంటర్ ప్రోగ్రామ్ విజయవంతంగా పూర్తయింది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# చిత్రాన్ని వర్గీకరించండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

ఈ పాఠంలోని భాగంలో, కెమెరా ద్వారా తీసిన చిత్రాన్ని వర్గీకరించడానికి మీరు Custom Vision సేవకు పంపుతారు.

## చిత్రాలను Custom Visionకు పంపండి

చిత్రాలను వర్గీకరించడానికి ఉపయోగించగల Python SDK Custom Vision సేవలో ఉంది.

### పని - చిత్రాలను Custom Visionకు పంపండి

1. దీన్ని తెరవండి `fruit-quality-detector` VS Codeలోని ఫోల్డర్‌ను. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, టెర్మినల్‌లో వర్చువల్ ఎన్విరాన్‌మెంట్ నడుస్తోందని నిర్ధారించుకోండి.

1. Custom Visionకు చిత్రాలను పంపడానికి అవసరమైన Python SDK, Pip ప్యాకేజీగా అందుబాటులో ఉంది. కింది ఆదేశంతో దాన్ని ఇన్‌స్టాల్ చేయండి:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. ఫైల్ ప్రారంభంలో కింది import స్టేట్‌మెంట్‌లను జోడించండి `app.py` ఫైల్:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    ఇది Custom Vision లైబ్రరీల నుంచి కొన్ని మాడ్యూల్‌లను తీసుకొస్తుంది. ఒకటి prediction keyతో ప్రామాణీకరించడానికి, మరొకటి Custom Visionను పిలవగల prediction client తరగతిని అందించడానికి ఉపయోగపడుతుంది.

1. ఫైల్ చివర కింది కోడ్‌ను జోడించండి:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    దీన్ని `<prediction_url>` మీరు కాపీ చేసిన URLతో భర్తీ చేయండి *Prediction URL* ఈ పాఠంలో ముందుగా తెరిచిన డైలాగ్‌లో. దీన్ని భర్తీ చేయండి `<prediction key>` అదే డైలాగ్ నుంచి మీరు కాపీ చేసిన prediction keyతో.

1. ద్వారా అందించబడిన prediction URL *Prediction URL* డైలాగ్, REST endpoint‌ను నేరుగా పిలిచేటప్పుడు ఉపయోగించడానికి రూపొందించబడింది. Python SDK ఈ URLలోని భాగాలను వేర్వేరు చోట్ల ఉపయోగిస్తుంది. అవసరమైన భాగాలుగా ఈ URLను విడగొట్టడానికి కింది కోడ్‌ను జోడించండి:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    ఇది URLను విడగొట్టి, దీని endpoint‌ను వెలికితీస్తుంది `https://<location>.api.cognitive.microsoft.com`, project ID, అలాగే ప్రచురించిన iteration పేరు.

1. కింది కోడ్‌తో prediction చేయడానికి predictor ఆబ్జెక్ట్‌ను సృష్టించండి:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    ఆ `prediction_credentials` prediction keyను చుట్టి ఉంచుతుంది. వీటిని ఉపయోగించి endpointను సూచించే prediction client ఆబ్జెక్ట్‌ను సృష్టిస్తారు.

1. కింది కోడ్‌ను ఉపయోగించి చిత్రాన్ని Custom Visionకు పంపండి:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    ఇది చిత్రాన్ని తిరిగి ప్రారంభానికి వెనక్కి తిప్పి, ఆపై prediction clientకు పంపుతుంది.

1. చివరగా, కింది కోడ్‌తో ఫలితాలను చూపించండి:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ఇది తిరిగి వచ్చిన అన్ని predictionsలో లూప్ చేసి, వాటిని టెర్మినల్‌లో చూపిస్తుంది. తిరిగి వచ్చిన probabilities అనేవి 0–1 మధ్య ఉండే floating point సంఖ్యలు. 0 అంటే ఆ tagతో సరిపోలే అవకాశం 0%, 1 అంటే 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. మీ కెమెరాను పండ్ల వైపు లేదా తగిన చిత్ర సమూహం వైపు చూపించి మీ కోడ్‌ను అమలు చేయండి; వర్చువల్ IoT హార్డ్‌వేర్‌ను ఉపయోగిస్తుంటే, మీ వెబ్‌క్యామ్‌లో కనిపించే పండ్లను చూపించండి. కన్సోల్‌లో ఈ అవుట్‌పుట్ కనిపిస్తుంది:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    తీసిన చిత్రాన్ని, అలాగే ఈ విలువలను **Predictions** Custom Visionలోని ట్యాబ్‌లో చూడగలుగుతారు.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/te/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 ఈ కోడ్‌ను మీరు కనుగొనవచ్చు: [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) లేదా [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) ఫోల్డర్‌లో.

😀 మీ పండ్ల నాణ్యత వర్గీకరణ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
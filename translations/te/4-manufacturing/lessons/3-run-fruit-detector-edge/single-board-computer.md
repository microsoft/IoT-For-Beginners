# IoT Edge ఆధారిత ఇమేజ్ క్లాసిఫైయర్‌ను ఉపయోగించి చిత్రాన్ని వర్గీకరించండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, IoT Edge పరికరంలో నడుస్తున్న ఇమేజ్ క్లాసిఫైయర్‌ను మీరు ఉపయోగిస్తారు.

## IoT Edge క్లాసిఫైయర్‌ను ఉపయోగించండి

IoT పరికరాన్ని IoT Edge ఇమేజ్ క్లాసిఫైయర్‌ను ఉపయోగించేలా మళ్లించవచ్చు. ఇమేజ్ క్లాసిఫైయర్ యొక్క URL `http://<IP address or name>/image`ను, భర్తీ చేస్తూ `<IP address or name>` IoT Edge నడుస్తున్న కంప్యూటర్ యొక్క IP చిరునామా లేదా హోస్ట్ పేరును ఉపయోగించండి.

Custom Vision కోసం Python లైబ్రరీ క్లౌడ్‌లో హోస్ట్ చేసిన మోడళ్లతో మాత్రమే పనిచేస్తుంది; IoT Edgeలో హోస్ట్ చేసిన మోడళ్లతో పనిచేయదు. అందువల్ల క్లాసిఫైయర్‌ను పిలవడానికి మీరు REST APIని ఉపయోగించాలి.

### పని - IoT Edge క్లాసిఫైయర్‌ను ఉపయోగించండి

1. తెరవండి `fruit-quality-detector` ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే, దాన్ని VS Codeలో తెరవండి. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, వర్చువల్ ఎన్విరాన్‌మెంట్ యాక్టివేట్ అయి ఉందని నిర్ధారించుకోండి.

1. తెరవండి `app.py` ఫైల్‌ను, మరియు వీటి నుండి import స్టేట్‌మెంట్‌లను తొలగించండి `azure.cognitiveservices.vision.customvision.prediction` మరియు `msrest.authentication`.

1. ఫైల్ పైభాగంలో ఈ importను జోడించండి:

    ```python
    import requests
    ```

1. చిత్రాన్ని ఫైల్‌లో సేవ్ చేసిన తర్వాత ఉన్న మొత్తం కోడ్‌ను తొలగించండి, `image_file.write(image.read())` నుండి ఫైల్ చివరి వరకు.

1. ఫైల్ చివర ఈ కోడ్‌ను జోడించండి:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    భర్తీ చేయండి `<URL>` మీ క్లాసిఫైయర్ URLతో.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. మీ కెమెరాను కొంత పండ్ల వైపు లేదా తగిన చిత్రాల సమూహం వైపు చూపిస్తూ మీ కోడ్‌ను అమలు చేయండి; వర్చువల్ IoT హార్డ్‌వేర్‌ను ఉపయోగిస్తుంటే, మీ వెబ్‌క్యామ్‌లో పండ్లు కనిపించేలా చేయండి. కన్సోల్‌లో ఫలితం కనిపిస్తుంది:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 ఈ కోడ్‌ను మీరు ఈ ఫోల్డర్‌లో కనుగొనవచ్చు [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) లేదా [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) ఫోల్డర్‌లో.

😀 మీ పండ్ల నాణ్యతను వర్గీకరించే ప్రోగ్రామ్ విజయవంతంగా పనిచేసింది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
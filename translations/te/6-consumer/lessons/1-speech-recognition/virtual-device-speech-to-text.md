# స్పీచ్‌ను టెక్స్ట్‌గా మార్చడం - వర్చువల్ IoT పరికరం

ఈ పాఠంలోని ఈ భాగంలో, మీ మైక్రోఫోన్‌లో రికార్డ్ చేసిన స్పీచ్‌ను స్పీచ్ సర్వీస్‌ను ఉపయోగించి టెక్స్ట్‌గా మార్చే కోడ్‌ను రాస్తారు.

## స్పీచ్‌ను టెక్స్ట్‌గా మార్చండి

Windows, Linux మరియు macOSలో, స్పీచ్ సర్వీసెస్ Python SDKను ఉపయోగించి మీ మైక్రోఫోన్‌ను వినవచ్చు, గుర్తించిన స్పీచ్‌ను టెక్స్ట్‌గా మార్చవచ్చు. ఇది నిరంతరం వింటూ, ఆడియో స్థాయిలను గుర్తిస్తుంది. ఆడియో స్థాయి తగ్గినప్పుడు, ఉదాహరణకు ఒక మాటల సమూహం ముగిసినప్పుడు, స్పీచ్‌ను టెక్స్ట్‌గా మార్చడానికి పంపుతుంది.

### పని - స్పీచ్‌ను టెక్స్ట్‌గా మార్చడం

1. మీ కంప్యూటర్‌లో ఒక ఫోల్డర్‌లో కొత్త Python యాప్‌ను సృష్టించండి; ఆ ఫోల్డర్ పేరు `smart-timer` అనే ఒకే ఫైల్‌ను కలిగి ఉండేలా `app.py` మరియు Python వర్చువల్ ఎన్విరాన్‌మెంట్‌ను కూడా సృష్టించండి.

1. స్పీచ్ సర్వీసెస్ కోసం Pip ప్యాకేజీని ఇన్‌స్టాల్ చేయండి. వర్చువల్ ఎన్విరాన్‌మెంట్ యాక్టివేట్ చేసిన టెర్మినల్ నుంచే దీన్ని ఇన్‌స్టాల్ చేస్తున్నారని నిర్ధారించుకోండి.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ మీకు ఈ క్రింది లోపం వస్తే:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > మీరు Pipను అప్‌డేట్ చేయాలి. ఈ క్రింది కమాండ్‌తో అప్‌డేట్ చేసి, ఆపై ప్యాకేజీని మళ్లీ ఇన్‌స్టాల్ చేయడానికి ప్రయత్నించండి
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. క్రింది imports‌ను `app.py` ఫైల్‌కు జోడించండి:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    ఇది స్పీచ్‌ను గుర్తించడానికి ఉపయోగించే కొన్ని తరగతులను దిగుమతి చేస్తుంది.

1. కొన్ని కాన్ఫిగరేషన్‌లను ప్రకటించడానికి క్రింది కోడ్‌ను జోడించండి:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    దీన్ని `<key>` మీ స్పీచ్ సర్వీస్ API కీతో భర్తీ చేయండి. దీన్ని `<location>` మీరు స్పీచ్ సర్వీస్ వనరును సృష్టించినప్పుడు ఉపయోగించిన స్థానంతో భర్తీ చేయండి.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. స్పీచ్ రికగ్నైజర్‌ను సృష్టించడానికి క్రింది కోడ్‌ను జోడించండి:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. స్పీచ్ రికగ్నైజర్ బ్యాక్‌గ్రౌండ్ థ్రెడ్‌లో నడుస్తూ, ఆడియోను విని అందులోని స్పీచ్‌ను టెక్స్ట్‌గా మారుస్తుంది. మీరు ఒక callback ఫంక్షన్‌ను ఉపయోగించి టెక్స్ట్‌ను పొందవచ్చు — ఇది మీరు నిర్వచించి, రికగ్నైజర్‌కు పంపే ఫంక్షన్. స్పీచ్ గుర్తించిన ప్రతిసారీ callback పిలవబడుతుంది. callbackను నిర్వచించి, రికగ్నైజర్‌కు పంపడానికి, అలాగే టెక్స్ట్‌ను ప్రాసెస్ చేసి consoleలో రాసే ఫంక్షన్‌ను నిర్వచించడానికి క్రింది కోడ్‌ను జోడించండి:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. మీరు స్పష్టంగా ప్రారంభించినప్పుడే రికగ్నైజర్ వినడం మొదలుపెడుతుంది. గుర్తింపును ప్రారంభించడానికి క్రింది కోడ్‌ను జోడించండి. ఇది బ్యాక్‌గ్రౌండ్‌లో నడుస్తుంది కాబట్టి, యాప్‌ను నడుస్తూ ఉంచడానికి నిద్రించే అనంత లూప్ కూడా మీ అప్లికేషన్‌లో ఉండాలి.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. ఈ యాప్‌ను అమలు చేయండి. మీ మైక్రోఫోన్‌లో మాట్లాడండి; టెక్స్ట్‌గా మార్చిన ఆడియో consoleలో చూపబడుతుంది.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    విభిన్న రకాల వాక్యాలను, అలాగే ఒకేలా వినిపించినా వేర్వేరు అర్థాలున్న పదాలు ఉండే వాక్యాలను ప్రయత్నించండి. ఉదాహరణకు, మీరు ఇంగ్లీష్‌లో మాట్లాడుతుంటే, 'I want to buy two bananas and an apple too' అని చెప్పండి. పదాల శబ్దాన్ని మాత్రమే కాకుండా, వాటి సందర్భాన్ని బట్టి to, two, too పదాల్లో సరైనదాన్ని ఇది ఎలా ఉపయోగిస్తుందో గమనించండి.

> ఈ కోడ్‌ను మీరు ఈ [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ స్పీచ్‌ను టెక్స్ట్‌గా మార్చే ప్రోగ్రామ్ విజయవంతంగా పనిచేసింది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
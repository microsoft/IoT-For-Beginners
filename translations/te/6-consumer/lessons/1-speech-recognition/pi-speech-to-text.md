# మాటను వచనంగా మార్చడం - Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, రికార్డ్ చేసిన ఆడియోలోని మాటను వచనంగా మార్చడానికి స్పీచ్ సర్వీస్‌ను ఉపయోగించే కోడ్‌ను మీరు రాస్తారు.

## ఆడియోను స్పీచ్ సర్వీస్‌కు పంపండి

REST APIని ఉపయోగించి ఆడియోను స్పీచ్ సర్వీస్‌కు పంపవచ్చు. స్పీచ్ సర్వీస్‌ను ఉపయోగించడానికి, ముందుగా మీరు యాక్సెస్ టోకెన్‌ను అభ్యర్థించాలి, ఆపై REST APIని యాక్సెస్ చేయడానికి ఆ టోకెన్‌ను ఉపయోగించాలి. ఈ యాక్సెస్ టోకెన్‌ల గడువు 10 నిమిషాల తర్వాత ముగుస్తుంది. కాబట్టి అవి ఎల్లప్పుడూ తాజాగా ఉండేలా మీ కోడ్ వాటిని క్రమం తప్పకుండా అభ్యర్థించాలి.

### పని - యాక్సెస్ టోకెన్ పొందడం

1. మీ Piలోని `smart-timer` ప్రాజెక్ట్‌ను తెరవండి.

1. ను తీసివేయండి `play_audio` ఫంక్షన్‌ను. మీరు చెప్పినదాన్ని స్మార్ట్ టైమర్ తిరిగి పలకాలని కోరుకోవడం లేదు కాబట్టి ఇది ఇక అవసరం లేదు.

1. దిగువ దిగుమతిని పైభాగంలో జోడించండి `app.py` ఫైల్:

    ```python
    import requests
    ```

1. క్రింది కోడ్‌ను దాని పైన జోడించండి `while True` స్పీచ్ సర్వీస్ కోసం కొన్ని సెట్టింగ్‌లను ప్రకటించడానికి లూప్:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    ను భర్తీ చేయండి `<key>` మీ స్పీచ్ సర్వీస్ రిసోర్స్‌కు సంబంధించిన API కీతో. భర్తీ చేయండి `<location>` స్పీచ్ సర్వీస్ రిసోర్స్‌ను సృష్టించినప్పుడు మీరు ఉపయోగించిన స్థానంతో.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. దీని కింద, యాక్సెస్ టోకెన్ పొందడానికి క్రింది ఫంక్షన్‌ను జోడించండి:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ఇది API కీని హెడర్‌గా పంపుతూ, టోకెన్ జారీ చేసే ఎండ్‌పాయింట్‌కు కాల్ చేస్తుంది. ఈ కాల్ స్పీచ్ సర్వీస్‌లకు కాల్ చేయడానికి ఉపయోగించగల యాక్సెస్ టోకెన్‌ను అందిస్తుంది.

1. దీని కింద, REST APIని ఉపయోగించి రికార్డ్ చేసిన ఆడియోలోని మాటను వచనంగా మార్చే ఫంక్షన్‌ను ప్రకటించండి:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. ఈ ఫంక్షన్‌లో, REST API URL మరియు హెడర్‌లను సెటప్ చేయండి:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    ఇది స్పీచ్ సర్వీస్ రిసోర్స్ ఉన్న స్థానాన్ని ఉపయోగించి URLను రూపొందిస్తుంది. తర్వాత, యాక్సెస్ టోకెన్‌ను `get_access_token` ఫంక్షన్ నుంచి హెడర్‌లలో నింపుతుంది; అలాగే ఆడియోను రికార్డ్ చేయడానికి ఉపయోగించిన నమూనా రేటును కూడా జోడిస్తుంది. చివరగా, ఆడియోలోని భాషను కలిగిన URLతో పంపాల్సిన కొన్ని పారామీటర్‌లను నిర్వచిస్తుంది.

1. దీని కింద, REST APIకి కాల్ చేసి వచనాన్ని పొందడానికి క్రింది కోడ్‌ను జోడించండి:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    ఇది URLకు కాల్ చేసి, ప్రతిస్పందనలో వచ్చే JSON విలువను డీకోడ్ చేస్తుంది. ప్రతిస్పందనలోని `RecognitionStatus` విలువ, కాల్ మాటను విజయవంతంగా వచనంగా మార్చగలిగిందో లేదో సూచిస్తుంది; ఇది `Success` అయితే ఫంక్షన్ వచనాన్ని తిరిగి ఇస్తుంది, లేకపోతే ఖాళీ స్ట్రింగ్‌ను తిరిగి ఇస్తుంది.

1. దాని పైన `while True:` లూప్‌లో, మాటను వచనంగా మార్చే సర్వీస్ నుంచి వచ్చిన వచనాన్ని ప్రాసెస్ చేయడానికి ఒక ఫంక్షన్‌ను నిర్వచించండి. ప్రస్తుతానికి ఈ ఫంక్షన్ వచనాన్ని కన్సోల్‌లో మాత్రమే ముద్రిస్తుంది.

    ```python
    def process_text(text):
        print(text)
    ```

1. చివరగా, కాల్‌ను భర్తీ చేయండి `play_audio` లోని `while True` లూప్‌లో, కాల్‌తో `convert_speech_to_text` ఫంక్షన్‌కు వచనాన్ని పంపుతూ, ఆ ఫంక్షన్‌ను పిలవండి `process_text` ఫంక్షన్:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. కోడ్‌ను నడపండి. బటన్‌ను నొక్కి మైక్రోఫోన్‌లో మాట్లాడండి. పూర్తయ్యాక బటన్‌ను వదలండి; ఆడియో వచనంగా మార్చబడి కన్సోల్‌లో ముద్రించబడుతుంది.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    వివిధ రకాల వాక్యాలను ప్రయత్నించండి; ఒకేలా వినిపించినా వేర్వేరు అర్థాలున్న పదాలు ఉండే వాక్యాలనూ ప్రయత్నించండి. ఉదాహరణకు, మీరు ఇంగ్లీషులో మాట్లాడుతుంటే, 'I want to buy two bananas and an apple too' అని చెప్పి, పదాల శబ్దాన్ని మాత్రమే కాకుండా సందర్భాన్ని బట్టి సరైన to, two, too పదాలను ఎలా ఉపయోగిస్తుందో గమనించండి.

> 💁 ఈ కోడ్‌ను మీరు ఇక్కడ కనుగొనవచ్చు: [కోడ్-స్పీచ్-టు-టెక్స్ట్/పి](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) ఫోల్డర్‌లో.

😀 మీ స్పీచ్-టు-టెక్స్ట్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
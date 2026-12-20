# మాటను అనువదించండి - Raspberry Pi

ఈ పాఠంలోని భాగంలో, అనువాద సేవను ఉపయోగించి పాఠ్యాన్ని అనువదించే కోడ్‌ను మీరు రాస్తారు.

## అనువాద సేవను ఉపయోగించి పాఠ్యాన్ని మాటగా మార్చండి

స్పీచ్ సేవ యొక్క REST API నేరుగా అనువాదాలకు మద్దతు ఇవ్వదు. బదులుగా, స్పీచ్-టు-టెక్స్ట్ సేవ రూపొందించిన పాఠ్యాన్ని, అలాగే మాట్లాడిన ప్రతిస్పందన పాఠ్యాన్ని అనువదించడానికి Translator సేవను ఉపయోగించవచ్చు. ఈ సేవలో పాఠ్యాన్ని అనువదించడానికి ఉపయోగించగల REST API ఉంది.

### పని - పాఠ్యాన్ని అనువదించడానికి Translator వనరును ఉపయోగించండి

1. మీ స్మార్ట్ టైమర్‌లో రెండు భాషలు సెట్ చేయబడతాయి - LUISకు శిక్షణ ఇవ్వడానికి ఉపయోగించిన సర్వర్ భాష (వినియోగదారునితో మాట్లాడే సందేశాలను రూపొందించడానికి కూడా ఇదే భాష ఉపయోగించబడుతుంది), అలాగే వినియోగదారు మాట్లాడే భాష. ఈ `language` వినియోగదారు మాట్లాడే భాషగా ఉండేలా వేరియబుల్‌ను సెట్ చేయండి, అలాగే ఈ పేరుతో కొత్త వేరియబుల్‌ను జోడించండి `server_language` LUISకు శిక్షణ ఇవ్వడానికి ఉపయోగించిన భాష కోసం:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    దీన్ని భర్తీ చేయండి `<user language>` మీరు మాట్లాడే భాషకు సంబంధించిన లోకేల్ పేరుతో, ఉదాహరణకు `fr-FR` ఫ్రెంచ్ కోసం, లేదా `zn-HK` కాంటనీస్ కోసం.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/te/bing-translate.348aa796d6efe2a9.webp)

1. Translator API కీని ఈ దాని కింద జోడించండి `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    దీన్ని భర్తీ చేయండి `<key>` మీ Translator సేవా వనరుకు సంబంధించిన API కీతో.

1. ఈ దాని పైన `say` ఫంక్షన్, పాఠ్యాన్ని అనువదించే ఒక `translate_text` ఫంక్షన్‌ను నిర్వచించండి:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    ఈ ఫంక్షన్‌కు మూల, లక్ష్య భాషలను పంపిస్తారు - ప్రసంగాన్ని గుర్తించేటప్పుడు మీ యాప్ వినియోగదారు భాష నుంచి సర్వర్ భాషకు, మాట్లాడిన ప్రతిస్పందనను అందించేటప్పుడు సర్వర్ భాష నుంచి వినియోగదారు భాషకు మార్చాలి.

1. ఈ ఫంక్షన్‌లో, REST API కాల్ కోసం URL, హెడర్‌లను నిర్వచించండి:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ఈ API URL స్థానం-నిర్దిష్టమైనది కాదు; బదులుగా, స్థానాన్ని హెడర్‌గా పంపిస్తారు. API కీని నేరుగా ఉపయోగిస్తారు కాబట్టి, స్పీచ్ సేవలాగా టోకెన్ జారీ చేసే API నుంచి యాక్సెస్ టోకెన్ పొందాల్సిన అవసరం లేదు.

1. దీని కింద, కాల్ కోసం పారామీటర్లు మరియు బాడీని నిర్వచించండి:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ఈ `params` API కాల్‌కు పంపాల్సిన పారామీటర్లను నిర్వచిస్తుంది; అందులో మూల, లక్ష్య భాషలు ఉంటాయి. ఈ కాల్‌లో `from` భాషలోని పాఠ్యాన్ని `to` భాషలోకి అనువదిస్తారు.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST APIకి కాల్ చేసి, ప్రతిస్పందనను పొందండి:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    వచ్చే ప్రతిస్పందన ఒక JSON శ్రేణి; అందులో అనువాదాలను కలిగిన ఒక అంశం ఉంటుంది. ఈ అంశంలో బాడీలో పంపిన అన్ని అంశాల అనువాదాల కోసం ఒక శ్రేణి ఉంటుంది.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. మొదటి అంశంలోని మొదటి అనువాదం నుంచి `test` ప్రాపర్టీని తిరిగి ఇవ్వండి:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ఈ `while True` లూప్‌ను, కాల్ నుంచి వచ్చే పాఠ్యాన్ని అనువదించేలా నవీకరించండి `convert_speech_to_text` వినియోగదారు భాష నుంచి సర్వర్ భాషలోకి:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    ఈ కోడ్ పాఠ్యపు అసలు, అనువదించిన రూపాలను కన్సోల్‌లో కూడా ప్రింట్ చేస్తుంది.

1. ఈ `say` ఫంక్షన్‌ను, చెప్పాల్సిన పాఠ్యాన్ని సర్వర్ భాష నుంచి వినియోగదారు భాషలోకి అనువదించేలా నవీకరించండి:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    ఈ కోడ్ పాఠ్యపు అసలు, అనువదించిన రూపాలను కన్సోల్‌లో కూడా ప్రింట్ చేస్తుంది.

1. మీ కోడ్‌ను అమలు చేయండి. మీ ఫంక్షన్ యాప్ నడుస్తోందని నిర్ధారించుకుని, వినియోగదారు భాషలో టైమర్‌ను కోరండి; ఆ భాషను మీరే మాట్లాడవచ్చు లేదా అనువాద యాప్‌ను ఉపయోగించవచ్చు.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 వేర్వేరు భాషల్లో ఒకే విషయాన్ని చెప్పే విధానాలు భిన్నంగా ఉండటం వల్ల, LUISకు మీరు ఇచ్చిన ఉదాహరణలతో పోలిస్తే కొద్దిగా భిన్నమైన అనువాదాలు రావచ్చు. అలా జరిగితే, LUISకు మరిన్ని ఉదాహరణలు జోడించి, మళ్లీ శిక్షణ ఇచ్చి, ఆపై మోడల్‌ను తిరిగి ప్రచురించండి.

> ఈ కోడ్‌ను మీరు ఈ [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ బహుభాషా టైమర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
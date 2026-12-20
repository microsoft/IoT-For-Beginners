# మాటలను అనువదించండి - వర్చువల్ IoT పరికరం

ఈ పాఠంలోని భాగంలో, స్పీచ్ సేవను ఉపయోగించి మాటలను వచనంగా మార్చేటప్పుడు వాటిని అనువదించడానికి కోడ్ రాస్తారు. ఆ తర్వాత, మాట్లాడే ప్రతిస్పందనను రూపొందించే ముందు Translator సేవను ఉపయోగించి వచనాన్ని అనువదిస్తారు.

## మాటలను అనువదించడానికి స్పీచ్ సేవను ఉపయోగించండి

స్పీచ్ సేవ మాటలను తీసుకుని, వాటిని అదే భాషలో వచనంగా మార్చడమే కాకుండా, అవుట్‌పుట్‌ను ఇతర భాషల్లోకి కూడా అనువదించగలదు.

### పని - మాటలను అనువదించడానికి స్పీచ్ సేవను ఉపయోగించండి

1. తెరవండి `smart-timer` ప్రాజెక్ట్‌ను VS Codeలో తెరిచి, టెర్మినల్‌లో వర్చువల్ ఎన్విరాన్‌మెంట్ లోడ్ అయిందని నిర్ధారించుకోండి.

1. ఇప్పటికే ఉన్న దిగుమతుల కింద కింది import స్టేట్‌మెంట్‌లను జోడించండి:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    ఇది మాటలను అనువదించడానికి ఉపయోగించే తరగతులను, అలాగే ఈ పాఠంలో తర్వాత Translator సేవకు కాల్ చేయడానికి ఉపయోగించే `requests` లైబ్రరీని దిగుమతి చేస్తుంది.

1. మీ స్మార్ట్ టైమర్‌లో 2 భాషలు సెట్ చేయబడతాయి - LUISకు శిక్షణ ఇవ్వడానికి ఉపయోగించిన సర్వర్ భాష (వినియోగదారుతో మాట్లాడే సందేశాలను రూపొందించడానికి కూడా ఇదే భాష ఉపయోగించబడుతుంది), అలాగే వినియోగదారు మాట్లాడే భాష. వినియోగదారు మాట్లాడే భాషగా ఉండేలా `language` వేరియబుల్‌ను నవీకరించి, LUISకు శిక్షణ ఇవ్వడానికి ఉపయోగించిన భాష కోసం `server_language` అనే కొత్త వేరియబుల్‌ను జోడించండి:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    దీన్ని మార్చండి `<user language>` మీరు మాట్లాడే భాషకు సంబంధించిన లోకేల్ పేరుతో; ఉదాహరణకు, `fr-FR` ఫ్రెంచ్ కోసం లేదా `zn-HK` కాంటనీస్ కోసం.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/te/bing-translate.348aa796d6efe2a9.webp)

1. వీటిని మార్చండి `recognizer_config` మరియు `recognizer` డిక్లరేషన్‌లను కింది వాటితో భర్తీ చేయండి:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    ఇది వినియోగదారు భాషలో మాటలను గుర్తించడానికి, అలాగే వినియోగదారు మరియు సర్వర్ భాషల్లోకి అనువాదాలను రూపొందించడానికి అనువాద కాన్ఫిగరేషన్‌ను సృష్టిస్తుంది. ఆ తర్వాత, ఈ కాన్ఫిగరేషన్‌ను ఉపయోగించి అనువాద గుర్తింపుదారుని సృష్టిస్తుంది - అంటే స్పీచ్ గుర్తింపు అవుట్‌పుట్‌ను అనేక భాషల్లోకి అనువదించగల స్పీచ్ గుర్తింపుదారుని సృష్టిస్తుంది.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. నవీకరించండి `recognized` ఫంక్షన్‌లోని మొత్తం విషయాన్ని కింది దానితో భర్తీ చేయండి:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    గుర్తించబడిన ఈవెంట్ మాటలు అనువదించబడినందుకు ప్రేరేపించబడిందో లేదో ఈ కోడ్ తనిఖీ చేస్తుంది (మాటలు గుర్తించబడినా, అనువదించబడని సందర్భాలు వంటి ఇతర సమయాల్లోనూ ఈ ఈవెంట్ ప్రేరేపించబడవచ్చు). మాటలు అనువదించబడితే, సర్వర్ భాషకు సరిపోయే అనువాదాన్ని `args.result.translations` డిక్షనరీలో కనుగొంటుంది.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. అనువాదాలను పరీక్షించడానికి ఈ కోడ్‌ను అమలు చేయండి. మీ ఫంక్షన్ యాప్ నడుస్తోందని నిర్ధారించుకుని, వినియోగదారు భాషలో టైమర్‌ను అడగండి. ఆ భాషను మీరే మాట్లాడవచ్చు లేదా అనువాద యాప్‌ను ఉపయోగించవచ్చు.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator సేవను ఉపయోగించి వచనాన్ని అనువదించండి

స్పీచ్ సేవ వచనాన్ని తిరిగి మాటలుగా మార్చడానికి మద్దతు ఇవ్వదు. దానికి బదులుగా, వచనాన్ని అనువదించడానికి Translator సేవను ఉపయోగించవచ్చు. ఈ సేవలో వచనాన్ని అనువదించడానికి ఉపయోగించగల REST API ఉంది.

### పని - వచనాన్ని అనువదించడానికి Translator వనరును ఉపయోగించండి

1. కింద Translator API కీని జోడించండి `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    దీన్ని మార్చండి `<key>` మీ Translator సేవ వనరుకు సంబంధించిన API కీతో.

1. దాని పైన `say` ఫంక్షన్, ఒక `translate_text` సర్వర్ భాష నుంచి వినియోగదారు భాషలోకి వచనాన్ని అనువదించే ఫంక్షన్‌ను నిర్వచించండి:

    ```python
    def translate_text(text):
    ```

1. ఈ ఫంక్షన్‌లో, REST API కాల్ కోసం URL, హెడర్‌లను నిర్వచించండి:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ఈ API కోసం URL స్థానాన్ని బట్టి మారదు; బదులుగా, స్థానాన్ని హెడర్‌గా పంపుతారు. API కీని నేరుగా ఉపయోగిస్తారు కాబట్టి, స్పీచ్ సేవలా కాకుండా టోకెన్ ఇష్యూయర్ API నుంచి యాక్సెస్ టోకెన్ పొందాల్సిన అవసరం లేదు.

1. దీని కింద, కాల్ కోసం పారామీటర్‌లు మరియు బాడీని నిర్వచించండి:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    ది `params` API కాల్‌కు పంపాల్సిన పారామీటర్‌లను నిర్వచిస్తుంది; ఇందులో from, to భాషలను పంపుతుంది. ఈ కాల్‌లో వచనాన్ని `from` భాష నుంచి `to` భాషలోకి అనువదిస్తారు.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST APIకి కాల్ చేసి, ప్రతిస్పందనను పొందండి:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    తిరిగి వచ్చే ప్రతిస్పందన ఒక JSON అర్రే. అందులో అనువాదాలను కలిగి ఉన్న ఒక అంశం ఉంటుంది. ఈ అంశంలో, బాడీలో పంపిన అన్ని అంశాల అనువాదాల కోసం ఒక అర్రే ఉంటుంది.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. తిరిగి ఇవ్వండి `test` అర్రేలోని మొదటి అంశంలోని మొదటి అనువాదం నుంచి ప్రాపర్టీని:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. నవీకరించండి `say` SSML రూపొందించడానికి ముందు చెప్పాల్సిన వచనాన్ని అనువదించేలా ఫంక్షన్‌ను మార్చండి:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    ఈ కోడ్ వచనం యొక్క అసలు, అనువదించిన రూపాలను కూడా కన్సోల్‌లో ప్రింట్ చేస్తుంది.

1. మీ కోడ్‌ను అమలు చేయండి. మీ ఫంక్షన్ యాప్ నడుస్తోందని నిర్ధారించుకుని, వినియోగదారు భాషలో టైమర్‌ను అడగండి. ఆ భాషను మీరే మాట్లాడవచ్చు లేదా అనువాద యాప్‌ను ఉపయోగించవచ్చు.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 వివిధ భాషల్లో ఒక విషయాన్ని చెప్పే విధానాలు వేర్వేరుగా ఉండటం వల్ల, LUISకు ఇచ్చిన ఉదాహరణల కంటే కొద్దిగా భిన్నమైన అనువాదాలు రావచ్చు. అలా అయితే, LUISకు మరిన్ని ఉదాహరణలు జోడించి, మళ్లీ శిక్షణ ఇచ్చి, ఆపై మోడల్‌ను మళ్లీ ప్రచురించండి.

> 💁 ఈ కోడ్‌ను మీరు ఇక్కడ కనుగొనవచ్చు: [కోడ్/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) ఫోల్డర్.

😀 మీ బహుభాషా టైమర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
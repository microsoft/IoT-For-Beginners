# వచనాన్ని మాటగా మార్చడం - వర్చువల్ IoT పరికరం

ఈ పాఠంలోని ఈ భాగంలో, స్పీచ్ సేవను ఉపయోగించి వచనాన్ని మాటగా మార్చే కోడ్‌ను మీరు రాస్తారు.

## వచనాన్ని మాటగా మార్చండి

మాటను వచనంగా మార్చడానికి గత పాఠంలో మీరు ఉపయోగించిన స్పీచ్ సేవల SDK, వచనాన్ని తిరిగి మాటగా మార్చడానికి కూడా ఉపయోగించవచ్చు. మాటను రూపొందించేటప్పుడు వివిధ స్వరాలను ఉపయోగించవచ్చు కాబట్టి, మాటను అభ్యర్థించేటప్పుడు ఉపయోగించాల్సిన స్వరాన్ని అందించాలి.

ప్రతి భాషకు వేర్వేరు స్వరాల శ్రేణి అందుబాటులో ఉంటుంది. ప్రతి భాషకు మద్దతు ఉన్న స్వరాల జాబితాను స్పీచ్ సేవల SDK నుండి పొందవచ్చు.

### పని - వచనాన్ని మాటగా మార్చండి

1. తెరవండి `smart-timer` ప్రాజెక్ట్‌ను VS Codeలో తెరిచి, టెర్మినల్‌లో వర్చువల్ ఎన్విరాన్‌మెంట్ లోడ్ అయిందని నిర్ధారించుకోండి.

1. దిగుమతి చేయండి `SpeechSynthesizer` ను `azure.cognitiveservices.speech` ప్యాకేజీ నుండి, ఇప్పటికే ఉన్న దిగుమతులకు జోడించడం ద్వారా:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. దానికి పైన, `say` ఫంక్షన్‌లో, స్పీచ్ సింథసైజర్‌తో ఉపయోగించడానికి స్పీచ్ కాన్ఫిగరేషన్‌ను సృష్టించండి:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    ఇది రికగ్నైజర్ ఉపయోగించిన అదే API కీ, లొకేషన్ మరియు భాషను ఉపయోగిస్తుంది.

1. దీని కింద, వాయిస్‌ను పొందడానికి, దాన్ని స్పీచ్ కాన్ఫిగ్‌లో సెట్ చేయడానికి ఈ కోడ్‌ను జోడించండి:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    ఇది అందుబాటులో ఉన్న అన్ని స్వరాల జాబితాను తిరిగి పొందుతుంది, ఆపై ఉపయోగిస్తున్న భాషకు సరిపోలే మొదటి స్వరాన్ని కనుగొంటుంది.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. లోని విషయాలను నవీకరించండి `say` ప్రతిస్పందన కోసం SSML రూపొందించేలా ఫంక్షన్‌ను నవీకరించండి:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. దీని కింద, స్పీచ్ రికగ్నిషన్‌ను ఆపి, SSMLను పలికించి, ఆపై రికగ్నిషన్‌ను మళ్లీ ప్రారంభించండి:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    టెక్స్ట్ పలికే సమయంలో రికగ్నిషన్‌ను ఆపుతారు. అలా చేయడం వల్ల టైమర్ ప్రారంభమైందని ప్రకటించే మాటను గుర్తించి, LUISకు పంపి, కొత్త టైమర్‌ను సెట్ చేయాలనే అభ్యర్థనగా అర్థం చేసుకునే అవకాశం నివారించబడుతుంది.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. యాప్‌ను నడిపి, ఫంక్షన్ యాప్ కూడా నడుస్తోందని నిర్ధారించుకోండి. కొన్ని టైమర్‌లను సెట్ చేయండి. మీ టైమర్ సెట్ అయిందని తెలిపే మాట వినిపిస్తుంది; టైమర్ పూర్తయినప్పుడు మరో మాట వినిపిస్తుంది.

> ఈ కోడ్‌ను మీరు ఈ ఫోల్డర్‌లో కనుగొనవచ్చు: [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) ఫోల్డర్‌లో.

😀 మీ టైమర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
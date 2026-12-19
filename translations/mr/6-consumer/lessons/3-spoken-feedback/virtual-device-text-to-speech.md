# मजकुराचे भाषणात रूपांतर - आभासी IoT डिव्हाइस

या धड्याच्या भागात, स्पीच सेवेद्वारे मजकुराचे भाषणात रूपांतर करण्यासाठी तुम्ही कोड लिहाल.

## मजकुराचे भाषणात रूपांतर करा

मागील धड्यात मजकुराचे भाषणात रूपांतर करण्यासाठी वापरलेले स्पीच सर्व्हिसेस SDK, मजकुराचे पुन्हा भाषणात रूपांतर करण्यासाठी वापरता येते. भाषणाची विनंती करताना, कोणता आवाज वापरायचा हे द्यावे लागते, कारण विविध आवाजांमध्ये भाषण तयार करता येते.

प्रत्येक भाषेसाठी विविध आवाज उपलब्ध असतात. प्रत्येक भाषेसाठी समर्थित आवाजांची यादी तुम्ही स्पीच सर्व्हिसेस SDK मधून मिळवू शकता.

### कार्य - मजकुराचे भाषणात रूपांतर करा

1. उघडा `smart-timer` प्रकल्प VS Code मध्ये उघडा आणि टर्मिनलमध्ये आभासी वातावरण लोड झाले आहे याची खात्री करा.

1. इम्पोर्ट करा `SpeechSynthesizer` मधून `azure.cognitiveservices.speech` पॅकेजमधून, विद्यमान imports मध्ये ते जोडून:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. च्या वर `say` फंक्शन, स्पीच सिंथेसायझरसह वापरण्यासाठी स्पीच कॉन्फिगरेशन तयार करा:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    यामध्ये रिकग्नायझरने वापरलेली तीच API key, location आणि language वापरली आहे.

1. याच्या खाली, आवाज मिळवण्यासाठी आणि तो स्पीच कॉन्फिगरेशनवर सेट करण्यासाठी खालील कोड जोडा:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    यामुळे उपलब्ध असलेल्या सर्व आवाजांची यादी मिळते आणि त्यानंतर वापरल्या जाणाऱ्या भाषेशी जुळणारा पहिला आवाज शोधला जातो.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. मधील मजकूर अद्ययावत करा `say` फंक्शन, प्रतिसादासाठी SSML तयार करण्यासाठी:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. याच्या खाली, स्पीच रिकग्निशन थांबवा, SSML बोलून दाखवा आणि मग रिकग्निशन पुन्हा सुरू करा:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    मजकूर बोलून दाखवत असताना रिकग्निशन थांबवले जाते, जेणेकरून टाइमर सुरू झाल्याची घोषणा ओळखली जाणार नाही, LUIS कडे पाठवली जाणार नाही आणि कदाचित नवीन टाइमर सेट करण्याची विनंती म्हणून तिचा अर्थ लावला जाणार नाही.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. अॅप चालवा आणि फंक्शन अॅपही चालू आहे याची खात्री करा. काही टाइमर सेट करा. तुमचा टाइमर सेट झाल्याचे सांगणारा बोलका प्रतिसाद आणि टाइमर पूर्ण झाल्यावर आणखी एक बोलका प्रतिसाद तुम्हाला ऐकू येईल.

> 💁 हा कोड तुम्हाला येथे सापडेल: [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) फोल्डरमध्ये.

😀 तुमचा टाइमर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
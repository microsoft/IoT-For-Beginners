# टेक्स्ट से स्पीच - वर्चुअल IoT डिवाइस

इस पाठ के इस भाग में, आप स्पीच सेवा का उपयोग करके टेक्स्ट को स्पीच में बदलने के लिए कोड लिखेंगे।

## टेक्स्ट को स्पीच में बदलें

पिछले पाठ में स्पीच को टेक्स्ट में बदलने के लिए आपने जिस स्पीच सर्विसेज़ SDK का उपयोग किया था, उसका उपयोग टेक्स्ट को वापस स्पीच में बदलने के लिए भी किया जा सकता है। स्पीच का अनुरोध करते समय, आपको उपयोग की जाने वाली आवाज़ देनी होगी, क्योंकि स्पीच को अलग-अलग आवाज़ों में जनरेट किया जा सकता है।

हर भाषा कई अलग-अलग आवाज़ों का समर्थन करती है, और स्पीच सर्विसेज़ SDK से आप प्रत्येक भाषा के लिए समर्थित आवाज़ों की सूची प्राप्त कर सकते हैं।

### कार्य - टेक्स्ट को स्पीच में बदलें

1. इस `smart-timer` प्रोजेक्ट को VS Code में खोलें, और सुनिश्चित करें कि टर्मिनल में वर्चुअल एनवायरनमेंट लोड किया गया है।

1. मौजूदा इम्पोर्ट्स में जोड़ने के लिए `SpeechSynthesizer` को `azure.cognitiveservices.speech` पैकेज से इम्पोर्ट करें:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. फ़ंक्शन के ऊपर `say` , स्पीच सिंथेसाइज़र के साथ उपयोग करने के लिए स्पीच कॉन्फ़िगरेशन बनाएँ:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    इसमें वही API कुंजी, स्थान और भाषा उपयोग की गई है जो रिकग्नाइज़र के लिए उपयोग की गई थी।

1. इसके नीचे, आवाज़ प्राप्त करने और उसे स्पीच कॉन्फ़िगरेशन पर सेट करने के लिए निम्नलिखित कोड जोड़ें:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    इससे सभी उपलब्ध आवाज़ों की सूची प्राप्त होती है, फिर उसमें से पहली ऐसी आवाज़ ढूँढ़ी जाती है जो उपयोग की जा रही भाषा से मेल खाती हो।

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. की सामग्री को `say` प्रतिक्रिया के लिए SSML जनरेट करने हेतु अपडेट करें:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. इसके नीचे, स्पीच रिकग्निशन रोकें, SSML बोलें, फिर रिकग्निशन दोबारा शुरू करें:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    टेक्स्ट बोले जाने के दौरान रिकग्निशन रोक दिया जाता है, ताकि टाइमर शुरू होने की घोषणा का पता न चले, वह LUIS को न भेजी जाए और संभवतः नया टाइमर सेट करने के अनुरोध के रूप में न समझी जाए।

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. ऐप चलाएँ, और सुनिश्चित करें कि फ़ंक्शन ऐप भी चल रहा है। कुछ टाइमर सेट करें—आपको एक बोलकर दी गई प्रतिक्रिया सुनाई देगी कि आपका टाइमर सेट हो गया है, और टाइमर पूरा होने पर एक और बोलकर दी गई प्रतिक्रिया सुनाई देगी।

> आप यह कोड [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) फ़ोल्डर में पा सकते हैं।

😀 आपका टाइमर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
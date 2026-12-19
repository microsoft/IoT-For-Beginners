# पाठलाई बोलीमा रूपान्तरण — भर्चुअल IoT उपकरण

यस पाठको यस भागमा, स्पीच सेवाको प्रयोग गरेर पाठलाई बोलीमा रूपान्तरण गर्ने कोड लेख्नुहुनेछ।

## पाठलाई बोलीमा रूपान्तरण गर्नुहोस्

अघिल्लो पाठमा बोलीलाई पाठमा रूपान्तरण गर्न प्रयोग गर्नुभएको स्पीच सर्भिसेज SDK, पाठलाई फेरि बोलीमा रूपान्तरण गर्न पनि प्रयोग गर्न सकिन्छ। बोली अनुरोध गर्दा, कुन आवाज प्रयोग गर्ने भनेर दिनुपर्छ, किनभने विभिन्न आवाजहरू प्रयोग गरेर बोली सिर्जना गर्न सकिन्छ।

प्रत्येक भाषामा विभिन्न आवाजहरूको दायरा उपलब्ध हुन्छ, र स्पीच सर्भिसेज SDK बाट प्रत्येक भाषाका लागि समर्थित आवाजहरूको सूची प्राप्त गर्न सकिन्छ।

### कार्य — पाठलाई बोलीमा रूपान्तरण गर्नुहोस्

1. खोल्नुहोस् `smart-timer` प्रोजेक्टलाई VS Code मा, र टर्मिनलमा भर्चुअल वातावरण लोड भएको सुनिश्चित गर्नुहोस्।

1. आयात गर्नुहोस् `SpeechSynthesizer` लाई `azure.cognitiveservices.speech` प्याकेजबाट; यसलाई विद्यमान इम्पोर्टहरूमा थप्नुहोस्:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. भन्दा माथि `say` फङ्सनका लागि, स्पीच सिन्थेसाइजरसँग प्रयोग गर्न स्पीच कन्फिगरेसन सिर्जना गर्नुहोस्:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    यसले पहिचानकर्ताले प्रयोग गरेको उही API कुञ्जी, स्थान र भाषा प्रयोग गर्छ।

1. यसको तल, आवाज प्राप्त गर्न र स्पीच कन्फिगमा सेट गर्न निम्न कोड थप्नुहोस्:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    यसले उपलब्ध सबै आवाजहरूको सूची प्राप्त गर्छ, त्यसपछि प्रयोग भइरहेको भाषासँग मेल खाने पहिलो आवाज फेला पार्छ।

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. अद्यावधिक गर्नुहोस् `say` फङ्सनको सामग्रीलाई प्रतिक्रियाका लागि SSML उत्पन्न गर्ने गरी:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. यसको तल, स्पीच पहिचान रोक्नुहोस्, SSML बोलाउनुहोस्, त्यसपछि पहिचान फेरि सुरु गर्नुहोस्:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    टेक्स्ट बोलिँदै गर्दा पहिचान रोकिएको हुन्छ, ताकि टाइमर सुरु भएको घोषणा सुनिएर पहिचान नहोस्, LUIS मा नपठाइयोस् र नयाँ टाइमर सेट गर्ने अनुरोधका रूपमा सम्भवतः अर्थ्याइयोस्।

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. एप चलाउनुहोस्, र फङ्सन एप पनि चलिरहेको छ भनी सुनिश्चित गर्नुहोस्। केही टाइमर सेट गर्नुहोस्; टाइमर सेट भएको बताउने बोली प्रतिक्रिया सुनिनेछ, त्यसपछि टाइमर पूरा हुँदा अर्को बोली प्रतिक्रिया सुनिनेछ।

> यो कोड तपाईंले [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको टाइमर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
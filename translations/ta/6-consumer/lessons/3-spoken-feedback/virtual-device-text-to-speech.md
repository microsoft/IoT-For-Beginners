# உரையிலிருந்து பேச்சு - மெய்நிகர் IoT சாதனம்

இந்தப் பாடத்தின் பகுதியில், பேச்சுச் சேவையைப் பயன்படுத்தி உரையைப் பேச்சாக மாற்றுவதற்கான குறியீட்டை எழுதுவீர்கள்.

## உரையைப் பேச்சாக மாற்றுதல்

பேச்சை உரையாக மாற்றுவதற்கு முந்தைய பாடத்தில் நீங்கள் பயன்படுத்திய பேச்சுச் சேவைகள் SDK-ஐ, உரையை மீண்டும் பேச்சாக மாற்றவும் பயன்படுத்தலாம். பேச்சைக் கோரும்போது, பயன்படுத்த வேண்டிய குரலை வழங்க வேண்டும்; ஏனெனில் பல்வேறு குரல்களைப் பயன்படுத்தி பேச்சை உருவாக்கலாம்.

ஒவ்வொரு மொழிக்கும் பல்வேறு குரல்கள் ஆதரிக்கப்படுகின்றன. ஒவ்வொரு மொழிக்கும் ஆதரிக்கப்படும் குரல்களின் பட்டியலைப் பேச்சுச் சேவைகள் SDK-இலிருந்து பெறலாம்.

### பணி - உரையைப் பேச்சாக மாற்றுதல்

1. திறக்கவும் `smart-timer` VS Code-இல் உள்ள திட்டத்தைத் திறந்து, முனையத்தில் மெய்நிகர் சூழல் ஏற்றப்பட்டுள்ளதை உறுதிசெய்யவும்.

1. இறக்குமதி செய்யவும் `SpeechSynthesizer` இதிலிருந்து `azure.cognitiveservices.speech` தொகுப்பை ஏற்கனவே உள்ள இறக்குமதிகளில் சேர்க்கவும்:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. இதற்கு மேலே `say` செயல்பாட்டில் பயன்படுத்த, பேச்சுத் தொகுப்பாக்கியுடன் பயன்படுத்துவதற்கான பேச்சு உள்ளமைவை உருவாக்கவும்:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    இதில் அடையாளங்காட்டி விசை, இருப்பிடம் மற்றும் பேச்சை அடையாளம் காண்பவர் பயன்படுத்திய மொழி ஆகியவையே பயன்படுத்தப்படுகின்றன.

1. இதற்குக் கீழே, குரலைப் பெற்று பேச்சு உள்ளமைவில் அமைக்கப் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    இது கிடைக்கக்கூடிய அனைத்து குரல்களின் பட்டியலைப் பெற்று, பயன்படுத்தப்படும் மொழியுடன் பொருந்தும் முதல் குரலைக் கண்டறியும்.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. இதன் உள்ளடக்கங்களைப் புதுப்பிக்கவும் `say` பதிலுக்கான SSML-ஐ உருவாக்கும் செயல்பாடு:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. இதற்குக் கீழே, பேச்சு அடையாளம் காணுதலை நிறுத்தி, SSML-ஐப் பேசி, பின்னர் மீண்டும் அடையாளம் காணுதலைத் தொடங்கவும்:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    உரையைப் பேசும்போது, டைமர் தொடங்குவதை அறிவிக்கும் ஒலி கண்டறியப்பட்டு LUIS-க்கு அனுப்பப்படுவதையும், அது புதிய டைமரை அமைப்பதற்கான கோரிக்கையாகத் தவறாகப் பொருள் கொள்ளப்படுவதையும் தவிர்க்க, பேச்சு அடையாளம் காணுதல் நிறுத்தப்படுகிறது.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. செயலியை இயக்கி, செயல்பாட்டு செயலியும் இயங்குவதை உறுதிசெய்யவும். சில டைமர்களை அமைக்கவும். டைமர் அமைக்கப்பட்டதாகவும், டைமர் முடிந்ததும் மற்றொரு அறிவிப்பாகவும் குரல் பதிலைக் கேட்பீர்கள்.

> 💁 இந்தக் குறியீட்டை இங்கே காணலாம்: [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) கோப்புறையில்.

😀 உங்கள் டைமர் நிரல் வெற்றிகரமாகச் செயல்பட்டது!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
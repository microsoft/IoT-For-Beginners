# பேச்சை உரையாக மாற்றுதல் - மெய்நிகர் IoT சாதனம்

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் மைக்ரோஃபோனில் பதிவுசெய்யப்பட்ட பேச்சை பேச்சுச் சேவையைப் பயன்படுத்தி உரையாக மாற்றும் குறியீட்டை எழுதுவீர்கள்.

## பேச்சை உரையாக மாற்றுதல்

Windows, Linux மற்றும் macOS இல், பேச்சுச் சேவைகளுக்கான Python SDK-ஐப் பயன்படுத்தி உங்கள் மைக்ரோஃபோனைக் கேட்டு, கண்டறியப்படும் பேச்சை உரையாக மாற்றலாம். அது தொடர்ந்து கேட்டு, ஒலி அளவைக் கண்டறியும். ஒலி அளவு குறையும்போது, எடுத்துக்காட்டாக ஒரு பேச்சுத் தொகுதியின் முடிவில், அந்தப் பேச்சை உரையாக மாற்றுவதற்காக அனுப்பும்.

### பணி - பேச்சை உரையாக மாற்றுதல்

1. உங்கள் கணினியில், ... என்ற பெயருடைய கோப்புறையில் புதிய Python பயன்பாட்டை உருவாக்கவும் `smart-timer` ஒற்றைக் கோப்பைக் கொண்டதாக `app.py` மற்றும் Python மெய்நிகர் சூழலுடன்.

1. பேச்சுச் சேவைகளுக்கான Pip தொகுப்பை நிறுவவும். மெய்நிகர் சூழல் செயல்படுத்தப்பட்டுள்ள முனையத்திலிருந்து இதை நிறுவுகிறீர்கள் என்பதை உறுதிப்படுத்தவும்.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ பின்வரும் பிழை ஏற்பட்டால்:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > நீங்கள் Pip-ஐப் புதுப்பிக்க வேண்டும். கீழே உள்ள கட்டளையைப் பயன்படுத்திப் புதுப்பித்த பிறகு, தொகுப்பை மீண்டும் நிறுவ முயற்சிக்கவும்
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. பின்வரும் இறக்குமதிகளைச் சேர்க்கவும் `app.py` கோப்பு:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    இது பேச்சை அடையாளம் காணப் பயன்படும் சில வகுப்புகளை இறக்குமதி செய்கிறது.

1. சில உள்ளமைவுகளை அறிவிக்க, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    மாற்றவும் `<key>` உங்கள் பேச்சுச் சேவைக்கான API விசையுடன். இதை மாற்றவும் `<location>` பேச்சுச் சேவை வளத்தை உருவாக்கியபோது நீங்கள் பயன்படுத்திய இருப்பிடத்துடன்.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. பேச்சு அடையாளங்காட்டியை உருவாக்க, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. பேச்சு அடையாளங்காட்டி பின்னணித் தொடரிழையில் இயங்கி, ஒலியைக் கேட்டு அதிலுள்ள பேச்சை உரையாக மாற்றும். நீங்கள் வரையறுத்து அடையாளங்காட்டிக்கு அனுப்பும் திரும்பழைப்பு செயல்பாட்டைப் பயன்படுத்தி உரையைப் பெறலாம். பேச்சு கண்டறியப்படும் ஒவ்வொரு முறையும் திரும்பழைப்பு அழைக்கப்படும். திரும்பழைப்பை வரையறுத்து அடையாளங்காட்டிக்கு அனுப்பவும், மேலும் உரையைச் செயலாக்கி கன்சோலில் எழுதும் செயல்பாட்டை வரையறுக்கவும், பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. பேச்சு அடையாளங்காட்டி, நீங்கள் வெளிப்படையாகத் தொடங்கினால் மட்டுமே கேட்கத் தொடங்கும். அடையாளம் காணுதலைத் தொடங்க, பின்வரும் குறியீட்டைச் சேர்க்கவும். இது பின்னணியில் இயங்குவதால், பயன்பாட்டை இயங்கவைத்திருக்க, உறங்கும் முடிவில்லா சுழற்சியும் உங்கள் பயன்பாட்டுக்குத் தேவைப்படும்.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. இந்தப் பயன்பாட்டை இயக்கவும். உங்கள் மைக்ரோஃபோனில் பேசவும்; உரையாக மாற்றப்பட்ட ஒலி கன்சோலில் வெளியிடப்படும்.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    வெவ்வேறு வகையான வாக்கியங்களையும், ஒலிக்க ஒரே மாதிரியாக இருந்தாலும் வெவ்வேறு அர்த்தங்களைக் கொண்ட சொற்கள் உள்ள வாக்கியங்களையும் முயற்சிக்கவும். எடுத்துக்காட்டாக, நீங்கள் ஆங்கிலத்தில் பேசுகிறீர்கள் என்றால், 'I want to buy two bananas and an apple too' என்று சொல்லிப் பாருங்கள். அந்தச் சொற்களின் ஒலியை மட்டுமல்லாமல், அவை இடம்பெறும் சூழலையும் வைத்து சரியான to, two, too என்பதை அது எவ்வாறு பயன்படுத்துகிறது என்பதைக் கவனியுங்கள்.

> 💁 இந்தக் குறியீட்டை இதில் காணலாம்: [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) கோப்புறை.

😀 உங்கள் பேச்சை உரையாக மாற்றும் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
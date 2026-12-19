# பேச்சை உரையாக மாற்றுதல் - Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், பதிவுசெய்யப்பட்ட ஒலியில் உள்ள பேச்சை உரையாக மாற்ற, பேச்சுச் சேவையைப் பயன்படுத்தி குறியீடு எழுதுவீர்கள்.

## ஒலியைப் பேச்சுச் சேவைக்கு அனுப்புதல்

REST API-ஐப் பயன்படுத்தி ஒலியைப் பேச்சுச் சேவைக்கு அனுப்பலாம். பேச்சுச் சேவையைப் பயன்படுத்த, முதலில் அணுகல் டோக்கனைக் கோர வேண்டும்; பின்னர் REST API-ஐ அணுக அந்த டோக்கனைப் பயன்படுத்த வேண்டும். இந்த அணுகல் டோக்கன்கள் 10 நிமிடங்களுக்குப் பிறகு காலாவதியாகிவிடும். எனவே, அவை எப்போதும் புதுப்பித்த நிலையில் இருப்பதை உறுதிசெய்ய, உங்கள் குறியீடு அவற்றைத் தொடர்ந்து கோர வேண்டும்.

### பணி - அணுகல் டோக்கனைப் பெறுதல்

1. திறக்கவும் `smart-timer` உங்கள் Pi-இல் உள்ள திட்டத்தை.

1. அகற்றவும் `play_audio` செயல்பாட்டை. நீங்கள் சொன்னதை ஸ்மார்ட் டைமர் மீண்டும் சொல்ல வேண்டாம் என்பதால், இனி இந்தச் செயல்பாடு தேவையில்லை.

1. பின்வரும் இறக்குமதியை `app.py` கோப்பின் தொடக்கத்தில் சேர்க்கவும்:

    ```python
    import requests
    ```

1. பின்வரும் குறியீட்டை `while True` சுழற்சிக்கு மேலே சேர்த்து, பேச்சுச் சேவைக்கான சில அமைப்புகளை அறிவிக்கவும்:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    மாற்றவும் `<key>` உங்கள் பேச்சுச் சேவை வளத்திற்கான API விசையுடன் `<location>` பேச்சுச் சேவை வளத்தை உருவாக்கியபோது நீங்கள் பயன்படுத்திய இருப்பிடத்துடன்

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. இதற்குக் கீழே, அணுகல் டோக்கனைப் பெறுவதற்கான பின்வரும் செயல்பாட்டைச் சேர்க்கவும்:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    இது, API விசையை தலைப்பாக அனுப்பி, டோக்கனை வழங்கும் முனைப்புள்ளியை அழைக்கிறது. இந்த அழைப்பு, பேச்சுச் சேவைகளை அழைக்கப் பயன்படுத்தக்கூடிய அணுகல் டோக்கனை வழங்குகிறது.

1. இதற்குக் கீழே, பதிவுசெய்யப்பட்ட ஒலியில் உள்ள பேச்சை REST API-ஐப் பயன்படுத்தி உரையாக மாற்றும் செயல்பாட்டை அறிவிக்கவும்:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. இந்தச் செயல்பாட்டிற்குள், REST API URL மற்றும் தலைப்புகளை அமைக்கவும்:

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

    இது பேச்சுச் சேவை வளத்தின் இருப்பிடத்தைப் பயன்படுத்தி URL-ஐ உருவாக்குகிறது. பின்னர், `get_access_token` செயல்பாட்டிலிருந்து பெறப்பட்ட அணுகல் டோக்கனையும், ஒலியைப் பதிவுசெய்யப் பயன்படுத்திய மாதிரி வீதத்தையும் தலைப்புகளில் நிரப்புகிறது. இறுதியாக, ஒலியில் உள்ள மொழியைக் கொண்ட URL உடன் அனுப்ப வேண்டிய சில அளவுருக்களை வரையறுக்கிறது.

1. இதற்குக் கீழே, REST API-ஐ அழைத்து உரையைப் பெற பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    இது URL-ஐ அழைத்து, பதிலில் வரும் JSON மதிப்பைப் பிரித்தெடுக்கிறது. பதிலில் உள்ள `RecognitionStatus` மதிப்பு, அழைப்பு பேச்சை உரையாக வெற்றிகரமாகப் பிரித்தெடுக்க முடிந்ததா என்பதைக் குறிக்கிறது; இது `Success` என்றால், செயல்பாட்டிலிருந்து உரை திருப்பி அனுப்பப்படும்; இல்லையெனில், வெற்று சரம் திருப்பி அனுப்பப்படும்.

1. இதற்கு மேலே `while True:` சுழற்சியில், பேச்சை உரையாக மாற்றும் சேவையிலிருந்து திரும்பப் பெறப்பட்ட உரையைச் செயலாக்கும் செயல்பாட்டை வரையறுக்கவும். இப்போதைக்கு, இந்தச் செயல்பாடு உரையை கன்சோலில் மட்டும் அச்சிடும்.

    ```python
    def process_text(text):
        print(text)
    ```

1. இறுதியாக, அழைப்பை மாற்றவும் `play_audio` சுழற்சியில் உள்ள `while True` செயல்பாட்டை அழைப்பதற்குப் பதிலாக `convert_speech_to_text` செயல்பாட்டை அழைத்து, உரையை `process_text` செயல்பாட்டிற்கு அனுப்பவும்:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. குறியீட்டை இயக்கவும். பொத்தானை அழுத்தி, மைக்ரோஃபோனில் பேசவும். பேசி முடித்ததும் பொத்தானை விடுவிக்கவும்; ஒலி உரையாக மாற்றப்பட்டு கன்சோலில் அச்சிடப்படும்.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    வெவ்வேறு வகையான வாக்கியங்களையும், ஒரே மாதிரியாக ஒலித்தாலும் வெவ்வேறு அர்த்தங்களைக் கொண்ட சொற்கள் இடம்பெறும் வாக்கியங்களையும் முயற்சித்துப் பாருங்கள். உதாரணமாக, நீங்கள் ஆங்கிலத்தில் பேசுகிறீர்கள் என்றால், 'I want to buy two bananas and an apple too' என்று சொல்லிப் பாருங்கள். சொல்லின் ஒலியை மட்டும் அடிப்படையாகக் கொள்ளாமல், அதன் சூழலைக் கொண்டு சரியான to, two மற்றும் too என்பதை அது எவ்வாறு பயன்படுத்துகிறது என்பதைக் கவனியுங்கள்.

> 💁 இந்தக் குறியீட்டை இங்கே காணலாம்: [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) கோப்புறையில்.

😀 உங்கள் பேச்சை உரையாக மாற்றும் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
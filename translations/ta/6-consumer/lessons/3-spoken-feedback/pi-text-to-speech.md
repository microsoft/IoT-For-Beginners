# உரையைப் பேச்சாக மாற்றுதல் - Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், பேச்சுச் சேவையைப் பயன்படுத்தி உரையைப் பேச்சாக மாற்றும் குறியீட்டை எழுதுவீர்கள்.

## பேச்சுச் சேவையைப் பயன்படுத்தி உரையைப் பேச்சாக மாற்றுதல்

உரையை REST API மூலம் பேச்சுச் சேவைக்கு அனுப்பி, உங்கள் IoT சாதனத்தில் மீண்டும் இயக்கக்கூடிய ஒலிக் கோப்பைப் பெறலாம். பேச்சைக் கோரும்போது, பயன்படுத்த வேண்டிய குரலை வழங்க வேண்டும்; ஏனெனில் பல்வேறு குரல்களைப் பயன்படுத்தி பேச்சை உருவாக்க முடியும்.

ஒவ்வொரு மொழியிலும் பல்வேறு குரல்கள் கிடைக்கின்றன. ஒவ்வொரு மொழிக்கும் ஆதரிக்கப்படும் குரல்களின் பட்டியலைப் பெற, பேச்சுச் சேவைக்கு REST கோரிக்கையை அனுப்பலாம்.

### பணி - ஒரு குரலைப் பெறுதல்

1. திறக்கவும் `smart-timer` VS Code-இல் உள்ள திட்டத்தை.

1. பின்வரும் குறியீட்டை இதற்கு மேலே சேர்க்கவும் `say` ஒரு மொழிக்கான குரல்களின் பட்டியலைக் கோரும் செயல்பாடு:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    இந்தக் குறியீடு என்றழைக்கப்படும் ஒரு செயல்பாட்டை வரையறுக்கிறது `get_voice` அது குரல்களின் பட்டியலைப் பெற பேச்சுச் சேவையைப் பயன்படுத்துகிறது. பின்னர், பயன்படுத்தப்படும் மொழியுடன் பொருந்தும் முதல் குரலை இது கண்டறிகிறது.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### பணி - உரையைப் பேச்சாக மாற்றுதல்

1. இதற்குக் கீழே, பேச்சுச் சேவைகளிலிருந்து பெற வேண்டிய ஒலி வடிவத்திற்கான மாறிலியை வரையறுக்கவும். ஒலியைக் கோரும்போது, பல்வேறு வடிவங்களில் பெறலாம்.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    நீங்கள் பயன்படுத்தக்கூடிய வடிவம் உங்கள் வன்பொருளைப் பொறுத்தது. உங்களுக்கு `Invalid sample rate` ஒலியை இயக்கும்போது பிழைகள் ஏற்பட்டால், இதை வேறொரு மதிப்பாக மாற்றவும். ஆதரிக்கப்படும் மதிப்புகளின் பட்டியலை இதில் காணலாம் [Microsoft Docs-இல் உள்ள Text to speech REST API ஆவணத்தில்](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). நீங்கள் பயன்படுத்த வேண்டியது `riff` வடிவிலான ஒலி; முயற்சிக்க வேண்டிய மதிப்புகள் `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` மற்றும் `riff-48khz-16bit-mono-pcm`.

1. இதற்குக் கீழே, என்றழைக்கப்படும் ஒரு செயல்பாட்டை அறிவிக்கவும் `get_speech` அது பேச்சுச் சேவை REST API-ஐப் பயன்படுத்தி உரையைப் பேச்சாக மாற்றும்:

    ```python
    def get_speech(text):
    ```

1. இல் உள்ள `get_speech` செயல்பாட்டில், அழைக்க வேண்டிய URL-ஐயும் அனுப்ப வேண்டிய தலைப்புகளையும் வரையறுக்கவும்:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    இந்தத் தலைப்புகள், உருவாக்கப்பட்ட அணுகல் டோக்கனைப் பயன்படுத்துமாறு அமைக்கின்றன; உள்ளடக்கத்தை SSML ஆக அமைத்து, தேவையான ஒலி வடிவத்தையும் வரையறுக்கின்றன.

1. இதற்குக் கீழே, REST API-க்கு அனுப்ப வேண்டிய SSML-ஐ வரையறுக்கவும்:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    இந்த SSML, மாற்ற வேண்டிய உரையுடன் பயன்படுத்த வேண்டிய மொழியையும் குரலையும் அமைக்கிறது.

1. இறுதியாக, REST கோரிக்கையை அனுப்பி பைனரி ஒலித் தரவைத் திருப்பியளிக்கும் குறியீட்டை இந்தச் செயல்பாட்டில் சேர்க்கவும்:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### பணி - ஒலியை இயக்குதல்

1. இதற்குக் கீழே `get_speech` செயல்பாடு, REST API அழைப்பிலிருந்து திரும்பப் பெறப்பட்ட ஒலியை இயக்க புதிய செயல்பாட்டை வரையறுக்கவும்:

    ```python
    def play_speech(speech):
    ```

1. இந்தச் செயல்பாட்டுக்கு அனுப்பப்படும் `speech` REST API-யிலிருந்து திரும்பப் பெறப்பட்ட பைனரி ஒலித் தரவாக இருக்கும். இதை wave கோப்பாகத் திறந்து, ஒலியை இயக்க PyAudio-க்கு அனுப்ப, பின்வரும் குறியீட்டைப் பயன்படுத்தவும்:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    இந்தக் குறியீடு, ஒலியைப் பதிவு செய்வதற்குப் பயன்படுத்தியதைப் போன்ற PyAudio ஸ்ட்ரீமைப் பயன்படுத்துகிறது. இங்கு உள்ள வேறுபாடு என்னவென்றால், ஸ்ட்ரீம் வெளியீட்டுச் ஸ்ட்ரீமாக அமைக்கப்பட்டு, ஒலித் தரவிலிருந்து தரவு வாசிக்கப்பட்டு ஸ்ட்ரீமுக்கு அனுப்பப்படுகிறது.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. இதன் உள்ளடக்கத்தை மாற்றவும் `say` செயல்பாட்டை பின்வருமாறு:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    இந்தக் குறியீடு உரையை பைனரி ஒலித் தரவாகப் பேச்சாக மாற்றி, ஒலியை இயக்குகிறது.

1. செயலியை இயக்கி, செயல்பாட்டுச் செயலியும் இயங்கிக்கொண்டிருப்பதை உறுதிசெய்யவும். சில டைமர்களை அமைக்கவும்; உங்கள் டைமர் அமைக்கப்பட்டுவிட்டது என்று சொல்லும் குரல் பதிலைக் கேட்பீர்கள். டைமர் முடிந்ததும் மற்றொரு குரல் பதிலையும் கேட்பீர்கள்.

    உங்களுக்கு `Invalid sample rate` பிழைகள் ஏற்பட்டால், `playback_format` மேலே விவரித்தபடி மாற்றவும்.

> இந்தக் குறியீட்டை இதில் காணலாம் [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) கோப்புறையில்.

😀 உங்கள் டைமர் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
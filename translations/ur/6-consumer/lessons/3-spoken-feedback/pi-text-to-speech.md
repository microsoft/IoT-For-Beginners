# متن سے تقریر — Raspberry Pi

اس سبق کے اس حصے میں، آپ اسپیچ سروس استعمال کرتے ہوئے متن کو تقریر میں تبدیل کرنے کے لیے کوڈ لکھیں گے۔

## اسپیچ سروس استعمال کرتے ہوئے متن کو تقریر میں تبدیل کریں

متن کو REST API کے ذریعے اسپیچ سروس کو بھیجا جا سکتا ہے تاکہ ایک آڈیو فائل حاصل کی جائے جسے آپ کے IoT ڈیوائس پر چلایا جا سکے۔ تقریر کی درخواست کرتے وقت، آپ کو استعمال ہونے والی آواز بتانی ہوگی، کیونکہ تقریر مختلف آوازوں میں تیار کی جا سکتی ہے۔

ہر زبان میں مختلف آوازیں دستیاب ہوتی ہیں، اور ہر زبان کے لیے معاون آوازوں کی فہرست حاصل کرنے کے لیے آپ اسپیچ سروس سے REST درخواست کر سکتے ہیں۔

### کام — ایک آواز حاصل کریں

1. کھولیں `smart-timer` پروجیکٹ VS Code میں۔

1. درج ذیل کوڈ کو `say` فنکشن کے اوپر شامل کریں تاکہ کسی زبان کی آوازوں کی فہرست کی درخواست کی جا سکے:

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

    یہ کوڈ ایک فنکشن متعین کرتا ہے جسے `get_voice` کہا جاتا ہے، جو آوازوں کی فہرست حاصل کرنے کے لیے اسپیچ سروس استعمال کرتا ہے۔ پھر یہ استعمال ہونے والی زبان سے مطابقت رکھنے والی پہلی آواز تلاش کرتا ہے۔

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### کام — متن کو تقریر میں تبدیل کریں

1. اس کے نیچے، اسپیچ سروسز سے حاصل کیے جانے والے آڈیو فارمیٹ کے لیے ایک مستقل متعین کریں۔ آڈیو کی درخواست کرتے وقت، آپ کئی مختلف فارمیٹس میں سے انتخاب کر سکتے ہیں۔

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    آپ کون سا فارمیٹ استعمال کر سکتے ہیں، یہ آپ کے ہارڈویئر پر منحصر ہے۔ اگر آپ کو `Invalid sample rate` آڈیو چلاتے وقت خرابیوں کا سامنا ہو تو اسے کسی دوسری قدر میں تبدیل کریں۔ معاون اقدار کی فہرست آپ کو اس دستاویز میں مل سکتی ہے: [Microsoft Docs پر متن سے تقریر کے REST API کی دستاویزات](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)۔ آپ کو `riff` فارمیٹ آڈیو استعمال کرنا ہوگا، اور آزمانے کے لیے اقدار یہ ہیں: `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` اور `riff-48khz-16bit-mono-pcm`.

1. اس کے نیچے، ایک فنکشن متعین کریں جسے `get_speech` کہا جائے گا، جو اسپیچ سروس REST API استعمال کرتے ہوئے متن کو تقریر میں تبدیل کرے گا:

    ```python
    def get_speech(text):
    ```

1. فنکشن میں `get_speech` کال کرنے کے لیے URL اور بھیجنے کے لیے ہیڈرز متعین کریں:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    یہ ہیڈرز کو تیار کردہ رسائی ٹوکن استعمال کرنے کے لیے ترتیب دیتا ہے، مواد کو SSML کے طور پر متعین کرتا ہے اور مطلوبہ آڈیو فارمیٹ کی وضاحت کرتا ہے۔

1. اس کے نیچے، REST API کو بھیجنے کے لیے SSML متعین کریں:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    یہ SSML استعمال کی جانے والی زبان اور آواز کے ساتھ، تبدیل کیے جانے والے متن کو بھی متعین کرتا ہے۔

1. آخر میں، REST درخواست بھیجنے اور بائنری آڈیو ڈیٹا واپس کرنے کے لیے اس فنکشن میں کوڈ شامل کریں:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### کام — آڈیو چلائیں

1. فنکشن کے نیچے `get_speech` REST API کال سے واپس آنے والی آڈیو چلانے کے لیے ایک نیا فنکشن متعین کریں:

    ```python
    def play_speech(speech):
    ```

1. اس فنکشن کو دیا جانے والا `speech` REST API سے واپس آنے والا بائنری آڈیو ڈیٹا ہوگا۔ اسے ویو فائل کے طور پر کھولنے اور آڈیو چلانے کے لیے PyAudio کو دینے کے واسطے درج ذیل کوڈ استعمال کریں:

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

    یہ کوڈ PyAudio اسٹریم استعمال کرتا ہے، بالکل اسی طرح جیسے آڈیو ریکارڈ کرتے وقت ہوتا ہے۔ یہاں فرق یہ ہے کہ اسٹریم کو آؤٹ پٹ اسٹریم کے طور پر ترتیب دیا جاتا ہے، اور آڈیو ڈیٹا سے معلومات پڑھ کر اسٹریم میں بھیجی جاتی ہیں۔

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. کے مواد کو `say` فنکشن میں درج ذیل سے تبدیل کریں:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    یہ کوڈ متن کو بائنری آڈیو ڈیٹا میں تبدیل کرتا ہے اور آڈیو چلاتا ہے۔

1. ایپ چلائیں، اور یقینی بنائیں کہ فنکشن ایپ بھی چل رہی ہے۔ کچھ ٹائمر سیٹ کریں؛ آپ کو بول کر بتایا جائے گا کہ آپ کا ٹائمر سیٹ ہو گیا ہے، اور پھر ٹائمر مکمل ہونے پر ایک اور زبانی جواب سنائی دے گا۔

    اگر آپ کو `Invalid sample rate` کی خرابیاں پیش آئیں تو `playback_format` جیسا کہ اوپر بتایا گیا ہے، اسے تبدیل کریں۔

> 💁 آپ کو یہ کوڈ یہاں مل سکتا ہے: [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) فولڈر۔

😀 آپ کا ٹائمر پروگرام کامیاب رہا۔!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
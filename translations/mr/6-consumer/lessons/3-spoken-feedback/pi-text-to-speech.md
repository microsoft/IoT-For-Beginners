# मजकूराचे भाषणात रूपांतर - Raspberry Pi

या धड्याच्या भागात, स्पीच सेवेचा वापर करून मजकूराचे भाषणात रूपांतर करण्यासाठी तुम्ही कोड लिहाल.

## स्पीच सेवेचा वापर करून मजकूराचे भाषणात रूपांतर करा

तुमच्या IoT डिव्हाइसवर प्ले करता येईल अशी ऑडिओ फाइल मिळवण्यासाठी REST API वापरून मजकूर स्पीच सेवेकडे पाठवता येतो. भाषणाची विनंती करताना, वापरायचा आवाज द्यावा लागतो, कारण विविध आवाजांमध्ये भाषण तयार करता येते.

प्रत्येक भाषेसाठी अनेक वेगवेगळे आवाज उपलब्ध आहेत. प्रत्येक भाषेसाठी समर्थित आवाजांची यादी मिळवण्यासाठी तुम्ही स्पीच सेवेला REST विनंती करू शकता.

### कार्य - आवाज मिळवा

1. उघडा `smart-timer` प्रकल्प VS Code मध्ये.

1. खालील कोडच्या वर जोडा `say` भाषेसाठी आवाजांची यादी मागवण्याकरिता फंक्शन:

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

    हा कोड नावाचे फंक्शन परिभाषित करतो `get_voice` जे आवाजांची यादी मिळवण्यासाठी स्पीच सेवेचा वापर करते. त्यानंतर, वापरल्या जात असलेल्या भाषेशी जुळणारा पहिला आवाज ते शोधते.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### कार्य - मजकूराचे भाषणात रूपांतर करा

1. याच्या खाली, स्पीच सेवांकडून मिळवायच्या ऑडिओ फॉरमॅटसाठी एक स्थिरांक परिभाषित करा. ऑडिओची विनंती करताना, तुम्ही अनेक वेगवेगळ्या फॉरमॅटपैकी एक निवडू शकता.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    तुम्ही वापरू शकणारा फॉरमॅट तुमच्या हार्डवेअरवर अवलंबून असतो. ऑडिओ प्ले करताना `Invalid sample rate` त्रुटी आल्यास, हे दुसऱ्या मूल्याने बदला. समर्थित मूल्यांची यादी तुम्हाला [Microsoft Docs वरील Text to speech REST API दस्तऐवजीकरणात मिळेल](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). तुम्हाला वापरावे लागेल `riff` ऑडिओ फॉरमॅट, आणि वापरून पाहण्याची मूल्ये आहेत `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` आणि `riff-48khz-16bit-mono-pcm`.

1. याच्या खाली, नावाचे फंक्शन घोषित करा `get_speech` जे स्पीच सेवेच्या REST API चा वापर करून मजकूराचे भाषणात रूपांतर करेल:

    ```python
    def get_speech(text):
    ```

1. या `get_speech` फंक्शनमध्ये, कॉल करायची URL आणि पाठवायचे हेडर्स परिभाषित करा:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    हे हेडर्समध्ये तयार केलेला प्रवेश टोकन वापरते, मजकूराचा प्रकार SSML म्हणून सेट करते आणि आवश्यक ऑडिओ फॉरमॅट ठरवते.

1. याच्या खाली, REST API कडे पाठवायचे SSML परिभाषित करा:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    हे SSML भाषा आणि वापरायचा आवाज, तसेच रूपांतरित करायचा मजकूर सेट करते.

1. शेवटी, REST विनंती करण्यासाठी आणि बायनरी ऑडिओ डेटा परत करण्यासाठी या फंक्शनमध्ये कोड जोडा:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### कार्य - ऑडिओ प्ले करा

1. च्या खाली `get_speech` फंक्शन, REST API कॉलमधून परत आलेला ऑडिओ प्ले करण्यासाठी नवीन फंक्शन परिभाषित करा:

    ```python
    def play_speech(speech):
    ```

1. या फंक्शनला दिलेला `speech` पॅरामीटर हा REST API मधून परत आलेला बायनरी ऑडिओ डेटा असेल. हा वेव्ह फाइल म्हणून उघडण्यासाठी आणि ऑडिओ प्ले करण्यासाठी PyAudio कडे पाठवण्यासाठी खालील कोड वापरा:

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

    हा कोड ऑडिओ कॅप्चर करताना वापरल्या जाणाऱ्या PyAudio स्ट्रीमचाच वापर करतो. इथे फरक इतकाच आहे की स्ट्रीम आउटपुट स्ट्रीम म्हणून सेट केला आहे आणि ऑडिओ डेटामधून डेटा वाचून स्ट्रीमकडे पाठवला जातो.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. मधील मजकूर बदला `say` फंक्शनमध्ये खालीलप्रमाणे:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    हा कोड मजकूराचे बायनरी ऑडिओ डेटामध्ये रूपांतर करतो आणि ऑडिओ प्ले करतो.

1. अॅप चालवा आणि फंक्शन अॅपदेखील चालू असल्याची खात्री करा. काही टाइमर सेट करा. तुमचा टाइमर सेट झाल्याचे सांगणारा आवाज तुम्हाला ऐकू येईल आणि टाइमर पूर्ण झाल्यावर आणखी एक बोलका प्रतिसाद ऐकू येईल.

    तुम्हाला `Invalid sample rate` त्रुटी आल्यास, वर वर्णन केल्याप्रमाणे `playback_format` बदला.

> 💁 तुम्हाला हा कोड [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) फोल्डरमध्ये मिळेल.

😀 तुमचा टाइमर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
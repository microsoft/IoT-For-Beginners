# पाठलाई वाक्‌मा रूपान्तरण — Raspberry Pi

यस पाठको यस भागमा, तपाईंले स्पिच सेवाको प्रयोग गरेर पाठलाई वाक्‌मा रूपान्तरण गर्ने कोड लेख्नुहुनेछ।

## स्पिच सेवा प्रयोग गरेर पाठलाई वाक्‌मा रूपान्तरण गर्नुहोस्

तपाईंको IoT उपकरणमा बजाउन सकिने अडियो फाइलका रूपमा वाक्‌ प्राप्त गर्न REST API प्रयोग गरेर पाठ स्पिच सेवामा पठाउन सकिन्छ। वाक्‌ अनुरोध गर्दा प्रयोग गर्नुपर्ने आवाज उपलब्ध गराउनुपर्छ, किनकि विभिन्न आवाजहरू प्रयोग गरेर वाक्‌ तयार गर्न सकिन्छ।

प्रत्येक भाषाका लागि विभिन्न आवाजहरू उपलब्ध छन्, र प्रत्येक भाषाका लागि समर्थित आवाजहरूको सूची प्राप्त गर्न तपाईं स्पिच सेवामा REST अनुरोध पठाउन सक्नुहुन्छ।

### कार्य — आवाज प्राप्त गर्नुहोस्

1. खोल्नुहोस् `smart-timer` प्रोजेक्टलाई VS Code मा।

1. यसको माथि निम्न कोड थप्नुहोस् `say` कुनै भाषाका आवाजहरूको सूची अनुरोध गर्ने function:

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

    यो कोडले नामको function परिभाषित गर्छ `get_voice` जसले आवाजहरूको सूची प्राप्त गर्न स्पिच सेवा प्रयोग गर्छ। त्यसपछि यसले प्रयोग भइरहेको भाषासँग मेल खाने पहिलो आवाज फेला पार्छ।

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### कार्य — पाठलाई वाक्‌मा रूपान्तरण गर्नुहोस्

1. यसको तल, स्पिच सेवाबाट प्राप्त गरिने अडियो ढाँचाका लागि एउटा स्थिर मान परिभाषित गर्नुहोस्। अडियो अनुरोध गर्दा तपाईंले विभिन्न ढाँचाहरूमध्ये कुनै पनि छनोट गर्न सक्नुहुन्छ।

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    तपाईंले प्रयोग गर्न सक्ने ढाँचा तपाईंको हार्डवेयरमा निर्भर गर्छ। अडियो बजाउँदा `Invalid sample rate` त्रुटिहरू आएमा यसलाई अर्को मानमा परिवर्तन गर्नुहोस्। समर्थित मानहरूको सूची तपाईंले यहाँ पाउन सक्नुहुन्छ: [Microsoft Docs मा पाठलाई वाक्‌मा रूपान्तरण गर्ने REST API को दस्तावेज](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). तपाईंले प्रयोग गर्नुपर्नेछ `riff` ढाँचाको अडियो, र प्रयास गर्नुपर्ने मानहरू हुन् `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` र `riff-48khz-16bit-mono-pcm`.

1. यसको तल, नामको एउटा function घोषणा गर्नुहोस् `get_speech` जसले स्पिच सेवा REST API प्रयोग गरेर पाठलाई वाक्‌मा रूपान्तरण गर्नेछ:

    ```python
    def get_speech(text):
    ```

1. मा `get_speech` function, कल गर्नुपर्ने URL र पठाउनुपर्ने headers परिभाषित गर्नुहोस्:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    यसले प्रयोग गर्नुपर्ने headers सेट गर्छ, उत्पन्न गरिएको पहुँच टोकन प्रयोग गर्छ, सामग्रीलाई SSML का रूपमा सेट गर्छ र आवश्यक अडियो ढाँचा परिभाषित गर्छ।

1. यसको तल, REST API मा पठाउनुपर्ने SSML परिभाषित गर्नुहोस्:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    यो SSML ले रूपान्तरण गर्नुपर्ने पाठसँगै प्रयोग गर्नुपर्ने भाषा र आवाज सेट गर्छ।

1. अन्त्यमा, REST अनुरोध गर्न र बाइनरी अडियो डेटा फर्काउन यस function मा कोड थप्नुहोस्:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### कार्य — अडियो बजाउनुहोस्

1. यसको तल `get_speech` function, REST API कलबाट फर्किएको अडियो बजाउन नयाँ function परिभाषित गर्नुहोस्:

    ```python
    def play_speech(speech):
    ```

1. यो `speech` function मा पठाइने डेटा REST API बाट फर्किएको बाइनरी अडियो डेटा हुनेछ। यसलाई wave फाइलका रूपमा खोल्न र अडियो बजाउन PyAudio मा पठाउन निम्न कोड प्रयोग गर्नुहोस्:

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

    यो कोडले अडियो क्याप्चर गर्दा प्रयोग गरेजस्तै PyAudio stream प्रयोग गर्छ। यहाँको भिन्नता भनेको stream लाई आउटपुट stream का रूपमा सेट गरिएको हुन्छ, र अडियो डेटाबाट डेटा पढेर stream मा पठाइन्छ।

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. को सामग्री प्रतिस्थापन गर्नुहोस् `say` function लाई निम्न कोडले:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    यो कोडले पाठलाई बाइनरी अडियो डेटाका रूपमा वाक्‌मा रूपान्तरण गर्छ र अडियो बजाउँछ।

1. एप चलाउनुहोस्, र function app पनि चलिरहेको छ भनी सुनिश्चित गर्नुहोस्। केही टाइमरहरू सेट गर्नुहोस्। तपाईंले टाइमर सेट गरिएको बताउने आवाज सुन्नुहुनेछ, त्यसपछि टाइमर पूरा हुँदा अर्को आवाज सुनिनेछ।

    यदि तपाईंलाई `Invalid sample rate` त्रुटिहरू आएमा, `playback_format` लाई माथि वर्णन गरिएअनुसार परिवर्तन गर्नुहोस्।

> 💁 तपाईंले यो कोड यहाँ पाउन सक्नुहुन्छ: [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) फोल्डरमा।

😀 तपाईंको टाइमर कार्यक्रम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
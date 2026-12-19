# टेक्स्ट से स्पीच - Raspberry Pi

इस पाठ के इस भाग में, आप स्पीच सेवा का उपयोग करके टेक्स्ट को स्पीच में बदलने के लिए कोड लिखेंगे।

## स्पीच सेवा का उपयोग करके टेक्स्ट को स्पीच में बदलें

टेक्स्ट को REST API का उपयोग करके स्पीच सेवा को भेजा जा सकता है, ताकि एक ऑडियो फ़ाइल प्राप्त की जा सके जिसे आपके IoT डिवाइस पर चलाया जा सकता है। स्पीच का अनुरोध करते समय, आपको उपयोग की जाने वाली आवाज़ देनी होगी, क्योंकि स्पीच अलग-अलग आवाज़ों में बनाई जा सकती है।

हर भाषा में कई अलग-अलग आवाज़ें उपलब्ध होती हैं, और हर भाषा के लिए उपलब्ध आवाज़ों की सूची प्राप्त करने हेतु आप स्पीच सेवा को REST अनुरोध भेज सकते हैं।

### कार्य - एक आवाज़ प्राप्त करें

1. खोलें `smart-timer` प्रोजेक्ट को VS Code में।

1. निम्नलिखित कोड जोड़ें `say` किसी भाषा के लिए आवाज़ों की सूची का अनुरोध करने वाले फ़ंक्शन से पहले:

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

    यह कोड एक फ़ंक्शन परिभाषित करता है जिसका नाम है `get_voice` जो आवाज़ों की सूची प्राप्त करने के लिए स्पीच सेवा का उपयोग करता है। फिर यह उपयोग की जा रही भाषा से मेल खाने वाली पहली आवाज़ ढूँढ़ता है।

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### कार्य - टेक्स्ट को स्पीच में बदलें

1. इसके नीचे, स्पीच सेवाओं से प्राप्त किए जाने वाले ऑडियो फ़ॉर्मैट के लिए एक कॉन्स्टेंट परिभाषित करें। ऑडियो का अनुरोध करते समय, आप कई अलग-अलग फ़ॉर्मैट में से चुन सकते हैं।

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    आप कौन-सा फ़ॉर्मैट इस्तेमाल कर सकते हैं, यह आपके हार्डवेयर पर निर्भर करता है। अगर आपको ऑडियो चलाते समय `Invalid sample rate` त्रुटियाँ मिलें, तो इसे किसी अन्य मान में बदलें। आप समर्थित मानों की सूची यहाँ पा सकते हैं: [Microsoft Docs पर टेक्स्ट-टू-स्पीच REST API का दस्तावेज़](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)। आपको इसका उपयोग करना होगा `riff` फ़ॉर्मैट ऑडियो, और आज़माने के लिए मान हैं `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` और `riff-48khz-16bit-mono-pcm`.

1. इसके नीचे, नाम का एक फ़ंक्शन घोषित करें `get_speech` जो स्पीच सेवा REST API का उपयोग करके टेक्स्ट को स्पीच में बदलेगा:

    ```python
    def get_speech(text):
    ```

1. में `get_speech` फ़ंक्शन, कॉल करने के लिए URL और भेजने के लिए हेडर परिभाषित करें:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    यह हेडर को जनरेट किए गए एक्सेस टोकन का उपयोग करने के लिए सेट करता है, कंटेंट को SSML पर सेट करता है और आवश्यक ऑडियो फ़ॉर्मैट परिभाषित करता है।

1. इसके नीचे, REST API को भेजने के लिए SSML परिभाषित करें:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    यह SSML उपयोग की जाने वाली भाषा और आवाज़ के साथ-साथ बदलने के लिए टेक्स्ट भी सेट करता है।

1. अंत में, REST अनुरोध करने और बाइनरी ऑडियो डेटा लौटाने के लिए इस फ़ंक्शन में कोड जोड़ें:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### कार्य - ऑडियो चलाएँ

1. इसके नीचे `get_speech` फ़ंक्शन, REST API कॉल से लौटाए गए ऑडियो को चलाने के लिए एक नया फ़ंक्शन परिभाषित करें:

    ```python
    def play_speech(speech):
    ```

1. यह `speech` इस फ़ंक्शन को दिया गया डेटा, REST API से लौटाया गया बाइनरी ऑडियो डेटा होगा। इसे वेव फ़ाइल के रूप में खोलने और ऑडियो चलाने के लिए PyAudio को देने हेतु निम्नलिखित कोड का उपयोग करें:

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

    यह कोड ऑडियो कैप्चर करने की तरह ही PyAudio स्ट्रीम का उपयोग करता है। यहाँ अंतर यह है कि स्ट्रीम को आउटपुट स्ट्रीम के रूप में सेट किया जाता है, और ऑडियो डेटा से डेटा पढ़कर स्ट्रीम में भेजा जाता है।

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. की सामग्री बदलें `say` फ़ंक्शन को निम्नलिखित से:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    यह कोड टेक्स्ट को बाइनरी ऑडियो डेटा के रूप में स्पीच में बदलता है और ऑडियो चलाता है।

1. ऐप चलाएँ और सुनिश्चित करें कि फ़ंक्शन ऐप भी चल रहा है। कुछ टाइमर सेट करें। आपको एक बोला हुआ संदेश सुनाई देगा कि आपका टाइमर सेट हो गया है, और फिर टाइमर पूरा होने पर एक और बोला हुआ संदेश सुनाई देगा।

    अगर आपको `Invalid sample rate` त्रुटियाँ मिलें, तो `playback_format` को ऊपर बताए अनुसार बदलें।

> 💁 आप यह कोड यहाँ पा सकते हैं: [बोले गए-प्रतिक्रिया वाला/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) फ़ोल्डर।

😀 आपका टाइमर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
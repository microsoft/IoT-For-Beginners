# स्पीच को टेक्स्ट में बदलना - Raspberry Pi

इस पाठ के इस भाग में, आप स्पीच सेवा का उपयोग करके रिकॉर्ड किए गए ऑडियो में मौजूद स्पीच को टेक्स्ट में बदलने के लिए कोड लिखेंगे।

## ऑडियो को स्पीच सेवा पर भेजें

ऑडियो को REST API का उपयोग करके स्पीच सेवा पर भेजा जा सकता है। स्पीच सेवा का उपयोग करने के लिए, पहले आपको एक एक्सेस टोकन का अनुरोध करना होगा, फिर REST API तक पहुँचने के लिए उस टोकन का उपयोग करना होगा। ये एक्सेस टोकन 10 मिनट बाद समाप्त हो जाते हैं, इसलिए आपका कोड नियमित रूप से इनका अनुरोध करे, ताकि ये हमेशा अद्यतित रहें।

### कार्य - एक्सेस टोकन प्राप्त करें

1. खोलें `smart-timer` प्रोजेक्ट को अपने Pi पर।

1. हटाएँ `play_audio` फ़ंक्शन। अब इसकी आवश्यकता नहीं है, क्योंकि आप नहीं चाहते कि कोई स्मार्ट टाइमर आपकी कही हुई बात आपको दोहराकर सुनाए।

1. के शीर्ष पर निम्नलिखित इम्पोर्ट जोड़ें `app.py` फ़ाइल:

    ```python
    import requests
    ```

1. निम्नलिखित कोड जोड़ें `while True` लूप के ऊपर, स्पीच सेवा की कुछ सेटिंग घोषित करने के लिए:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    बदलें `<key>` को अपनी स्पीच सेवा के संसाधन की API key से। बदलें `<location>` को उस स्थान से, जिसका उपयोग आपने स्पीच सेवा संसाधन बनाते समय किया था।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. इसके नीचे, एक्सेस टोकन प्राप्त करने के लिए निम्नलिखित फ़ंक्शन जोड़ें:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    यह API key को हेडर के रूप में भेजते हुए, टोकन जारी करने वाले एंडपॉइंट को कॉल करता है। इस कॉल से एक एक्सेस टोकन मिलता है, जिसका उपयोग स्पीच सेवाओं को कॉल करने के लिए किया जा सकता है।

1. इसके नीचे, REST API का उपयोग करके रिकॉर्ड किए गए ऑडियो में स्पीच को टेक्स्ट में बदलने के लिए एक फ़ंक्शन घोषित करें:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. इस फ़ंक्शन के भीतर, REST API URL और हेडर सेट करें:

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

    यह स्पीच सेवा संसाधन के स्थान का उपयोग करके URL बनाता है। फिर यह हेडर में `get_access_token` फ़ंक्शन से मिला एक्सेस टोकन और ऑडियो रिकॉर्ड करने के लिए उपयोग की गई सैंपल रेट जोड़ता है। अंत में, यह ऑडियो में मौजूद भाषा को शामिल करने वाले URL के साथ भेजे जाने वाले कुछ पैरामीटर तय करता है।

1. इसके नीचे, REST API को कॉल करने और टेक्स्ट प्राप्त करने के लिए निम्नलिखित कोड जोड़ें:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    यह URL को कॉल करता है और जवाब में आए JSON मान को डिकोड करता है। जवाब में मौजूद `RecognitionStatus` मान बताता है कि कॉल स्पीच को टेक्स्ट में सफलतापूर्वक निकाल पाई या नहीं, और यदि यह `Success` है, तो फ़ंक्शन से टेक्स्ट लौटाया जाता है; अन्यथा एक खाली स्ट्रिंग लौटाई जाती है।

1. के ऊपर `while True:` लूप में, स्पीच-टू-टेक्स्ट सेवा से लौटाए गए टेक्स्ट को प्रोसेस करने के लिए एक फ़ंक्शन परिभाषित करें। अभी के लिए यह फ़ंक्शन केवल टेक्स्ट को कंसोल पर प्रिंट करेगा।

    ```python
    def process_text(text):
        print(text)
    ```

1. अंत में, कॉल को बदलें `play_audio` में `while True` लूप को कॉल से `convert_speech_to_text` फ़ंक्शन, जिसमें टेक्स्ट को पास किया जाता है `process_text` फ़ंक्शन:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. कोड चलाएँ। बटन दबाएँ और माइक्रोफ़ोन में बोलें। बोलना पूरा होने पर बटन छोड़ दें; ऑडियो टेक्स्ट में बदलकर कंसोल पर प्रिंट हो जाएगा।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    अलग-अलग तरह के वाक्य आज़माएँ, साथ ही ऐसे वाक्य भी जिनमें शब्दों की ध्वनि एक जैसी हो, लेकिन उनके अर्थ अलग हों। उदाहरण के लिए, यदि आप अंग्रेज़ी में बोल रहे हैं, तो कहें, 'I want to buy two bananas and an apple too' और ध्यान दें कि यह संदर्भ के आधार पर सही to, two और too का उपयोग कैसे करता है, केवल उनकी ध्वनि के आधार पर नहीं।

> 💁 यह कोड आपको यहाँ मिलेगा [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) फ़ोल्डर में।

😀 आपका स्पीच-टू-टेक्स्ट प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
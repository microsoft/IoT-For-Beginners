# वाक् से टेक्स्ट - वर्चुअल IoT डिवाइस

इस पाठ के इस भाग में, आप स्पीच सेवा का उपयोग करके अपने माइक्रोफ़ोन से रिकॉर्ड की गई वाणी को टेक्स्ट में बदलने के लिए कोड लिखेंगे।

## वाणी को टेक्स्ट में बदलें

Windows, Linux और macOS पर, स्पीच सेवाओं के Python SDK का उपयोग आपके माइक्रोफ़ोन को सुनने और पहचानी गई किसी भी वाणी को टेक्स्ट में बदलने के लिए किया जा सकता है। यह लगातार सुनता रहेगा, ऑडियो के स्तर का पता लगाएगा और ऑडियो का स्तर घटने पर, जैसे वाक्यांश के अंत में, वाणी को टेक्स्ट में बदलने के लिए भेजेगा।

### कार्य - वाणी को टेक्स्ट में बदलें

1. अपने कंप्यूटर पर, नाम के फ़ोल्डर में एक नया Python ऐप बनाएँ `smart-timer` जिसमें केवल एक फ़ाइल हो, जिसका नाम हो `app.py` और एक Python वर्चुअल एनवायरनमेंट हो।

1. स्पीच सेवाओं के लिए Pip पैकेज इंस्टॉल करें। सुनिश्चित करें कि आप इसे ऐसे टर्मिनल से इंस्टॉल कर रहे हैं जिसमें वर्चुअल एनवायरनमेंट सक्रिय हो।

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ अगर आपको यह त्रुटि दिखाई दे:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > आपको Pip अपडेट करना होगा। यह काम नीचे दिए गए कमांड से करें, फिर पैकेज को दोबारा इंस्टॉल करने का प्रयास करें
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. में निम्नलिखित इम्पोर्ट जोड़ें `app.py` फ़ाइल में:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    यह वाणी को पहचानने के लिए इस्तेमाल की जाने वाली कुछ क्लास इम्पोर्ट करता है।

1. कुछ कॉन्फ़िगरेशन घोषित करने के लिए निम्नलिखित कोड जोड़ें:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    बदलें `<key>` को अपनी स्पीच सेवा की API कुंजी से। बदलें `<location>` को उस स्थान से जिसका उपयोग आपने स्पीच सेवा संसाधन बनाते समय किया था।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. स्पीच रिकग्नाइज़र बनाने के लिए निम्नलिखित कोड जोड़ें:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. स्पीच रिकग्नाइज़र बैकग्राउंड थ्रेड में चलता है, ऑडियो सुनता है और उसमें मौजूद वाणी को टेक्स्ट में बदलता है। आप कॉलबैक फ़ंक्शन का उपयोग करके टेक्स्ट प्राप्त कर सकते हैं—यह ऐसा फ़ंक्शन है जिसे आप परिभाषित करके रिकग्नाइज़र को देते हैं। हर बार वाणी का पता चलने पर कॉलबैक को कॉल किया जाता है। कॉलबैक को परिभाषित करने और उसे रिकग्नाइज़र को देने के लिए, साथ ही टेक्स्ट को संसाधित करके कंसोल पर लिखने वाला फ़ंक्शन परिभाषित करने के लिए निम्नलिखित कोड जोड़ें:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. रिकग्नाइज़र सुनना तभी शुरू करता है जब आप उसे स्पष्ट रूप से शुरू करते हैं। पहचान शुरू करने के लिए निम्नलिखित कोड जोड़ें। यह बैकग्राउंड में चलता है, इसलिए ऐप्लिकेशन को चालू रखने के लिए उसमें सोने वाला एक अनंत लूप भी होना चाहिए।

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. इस ऐप को चलाएँ। अपने माइक्रोफ़ोन में बोलें और टेक्स्ट में बदला गया ऑडियो कंसोल पर दिखेगा।

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    अलग-अलग तरह के वाक्य आज़माएँ, साथ ही ऐसे वाक्य भी जिनमें शब्दों की ध्वनि एक जैसी हो लेकिन अर्थ अलग-अलग हों। उदाहरण के लिए, अगर आप अंग्रेज़ी में बोल रहे हैं, तो कहें 'I want to buy two bananas and an apple too' और ध्यान दें कि यह शब्द के संदर्भ के आधार पर सही to, two और too का उपयोग कैसे करता है, केवल उनकी ध्वनि के आधार पर नहीं।

> 💁 यह कोड आपको यहाँ मिलेगा: [कोड-स्पीच-टू-टेक्स्ट/वर्चुअल-IoT-डिवाइस](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) फ़ोल्डर में।

😀 आपका वाणी-से-टेक्स्ट प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
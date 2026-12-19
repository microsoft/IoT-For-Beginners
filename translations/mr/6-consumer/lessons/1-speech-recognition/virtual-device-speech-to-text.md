# भाषणाचे मजकूरात रूपांतर - आभासी IoT उपकरण

या धड्याच्या भागात, स्पीच सेवेद्वारे तुमच्या मायक्रोफोनमधून घेतलेले भाषण मजकुरात रूपांतरित करण्यासाठी तुम्ही कोड लिहाल.

## भाषणाचे मजकूरात रूपांतर करा

Windows, Linux आणि macOS वर, मायक्रोफोनवरून आवाज ऐकण्यासाठी आणि आढळलेले कोणतेही भाषण मजकुरात रूपांतरित करण्यासाठी स्पीच सर्व्हिसेस Python SDK वापरता येते. ते सतत ऐकत राहते, ऑडिओची पातळी ओळखते आणि ऑडिओची पातळी कमी झाल्यावर—उदाहरणार्थ, भाषणाचा एखादा भाग संपल्यावर—भाषणाचे मजकुरात रूपांतर करण्यासाठी ते पाठवते.

### कार्य - भाषणाचे मजकूरात रूपांतर करा

1. तुमच्या संगणकावर नावाच्या फोल्डरमध्ये एक नवीन Python अॅप तयार करा `smart-timer` ज्यात नावाची एकच फाइल असेल `app.py` आणि Python व्हर्च्युअल एन्व्हायर्नमेंट असेल.

1. स्पीच सर्व्हिसेससाठी Pip पॅकेज इन्स्टॉल करा. व्हर्च्युअल एन्व्हायर्नमेंट सक्रिय असलेल्या टर्मिनलमधूनच ते इन्स्टॉल करत आहात याची खात्री करा.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ तुम्हाला खालील त्रुटी आल्यास:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > तुम्हाला Pip अपडेट करावे लागेल. पुढील कमांड वापरून ते करा, त्यानंतर पॅकेज पुन्हा इन्स्टॉल करण्याचा प्रयत्न करा
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. खालील imports जोडा `app.py` फाइलमध्ये:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    यामुळे भाषण ओळखण्यासाठी वापरले जाणारे काही क्लासेस इम्पोर्ट होतात.

1. काही कॉन्फिगरेशन घोषित करण्यासाठी पुढील कोड जोडा:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    याच्या जागी `<key>` तुमच्या स्पीच सर्व्हिसची API key टाका. याच्या जागी `<location>` स्पीच सर्व्हिस रिसोर्स तयार करताना तुम्ही वापरलेले स्थान टाका.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. स्पीच रिकग्नायझर तयार करण्यासाठी पुढील कोड जोडा:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. स्पीच रिकग्नायझर पार्श्वभूमीतील थ्रेडवर चालतो, ऑडिओ ऐकतो आणि त्यातील भाषणाचे मजकुरात रूपांतर करतो. कॉलबॅक फंक्शन वापरून तुम्ही मजकूर मिळवू शकता—हे असे फंक्शन असते जे तुम्ही परिभाषित करून रिकग्नायझरला देता. प्रत्येक वेळी भाषण आढळल्यावर कॉलबॅकला कॉल केले जाते. कॉलबॅक परिभाषित करून तो रिकग्नायझरला देण्यासाठी, तसेच मजकूरावर प्रक्रिया करून तो कन्सोलवर लिहिणारे फंक्शन परिभाषित करण्यासाठी पुढील कोड जोडा:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. तुम्ही स्पष्टपणे सुरू केल्यावरच रिकग्नायझर ऐकायला सुरुवात करतो. ओळख प्रक्रिया सुरू करण्यासाठी पुढील कोड जोडा. हे पार्श्वभूमीत चालते, त्यामुळे अॅप्लिकेशन चालू ठेवण्यासाठी त्यात झोप घेणारा अनंत लूपही असणे आवश्यक आहे.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. हे अॅप चालवा. मायक्रोफोनमध्ये बोला; मजकुरात रूपांतरित केलेले ऑडिओ कन्सोलवर दिसेल.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    विविध प्रकारची वाक्ये बोलून पाहा. तसेच, ऐकायला सारखे पण अर्थ वेगळे असलेले शब्द असलेली वाक्येही वापरून पाहा. उदाहरणार्थ, तुम्ही इंग्रजीत बोलत असल्यास, 'I want to buy two bananas and an apple too' असे म्हणा आणि लक्षात घ्या की तो शब्दांच्या केवळ उच्चारावर नव्हे, तर संदर्भावरून योग्य to, two आणि too वापरतो.

> 💁 हा कोड तुम्हाला येथे मिळेल: [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) फोल्डरमध्ये.

😀 तुमचा भाषणाचे मजकूरात रूपांतर करणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
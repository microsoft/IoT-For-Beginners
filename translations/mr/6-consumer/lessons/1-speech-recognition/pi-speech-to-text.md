# मजकूरात रूपांतरित केलेले भाषण - Raspberry Pi

या धड्याच्या या भागात, कॅप्चर केलेल्या ऑडिओमधील भाषणाचे मजकुरात रूपांतर करण्यासाठी तुम्ही स्पीच सेवेद्वारे कोड लिहाल.

## ऑडिओ स्पीच सेवेकडे पाठवा

REST API वापरून ऑडिओ स्पीच सेवेकडे पाठवता येतो. स्पीच सेवा वापरण्यासाठी, प्रथम तुम्हाला अॅक्सेस टोकनची विनंती करावी लागेल आणि नंतर REST API वापरण्यासाठी ते टोकन वापरावे लागेल. ही अॅक्सेस टोकन १० मिनिटांनंतर कालबाह्य होतात, त्यामुळे ती नेहमी अद्ययावत राहतील याची खात्री करण्यासाठी तुमच्या कोडने नियमितपणे त्यांची विनंती केली पाहिजे.

### कार्य - अॅक्सेस टोकन मिळवा

1. उघडा `smart-timer` तुमच्या Pi वरील प्रकल्प.

1. काढून टाका `play_audio` फंक्शन. आता याची गरज नाही, कारण तुम्ही जे बोललात ते स्मार्ट टाइमरने तुम्हाला पुन्हा ऐकवावे असे तुम्हाला नको आहे.

1. च्या सुरुवातीला खालील import जोडा `app.py` फाइल:

    ```python
    import requests
    ```

1. खालील कोड याच्या आधी जोडा `while True` लूप, स्पीच सेवेसाठी काही सेटिंग्ज घोषित करण्यासाठी:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    बदला `<key>` तुमच्या स्पीच सेवा संसाधनाच्या API कीने. बदला `<location>` स्पीच सेवा संसाधन तयार करताना तुम्ही वापरलेल्या स्थानाने.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. याच्या खाली, अॅक्सेस टोकन मिळवण्यासाठी खालील फंक्शन जोडा:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    हे टोकन जारी करणाऱ्या एंडपॉइंटला API की हेडर म्हणून देऊन कॉल करते. या कॉलमधून अॅक्सेस टोकन मिळते, जे स्पीच सेवांना कॉल करण्यासाठी वापरता येते.

1. याच्या खाली, REST API वापरून कॅप्चर केलेल्या ऑडिओमधील भाषणाचे मजकुरात रूपांतर करण्यासाठी फंक्शन घोषित करा:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. या फंक्शनमध्ये REST API URL आणि हेडर सेट करा:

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

    हे स्पीच सेवा संसाधनाचे स्थान वापरून URL तयार करते. त्यानंतर ते हेडरमध्ये `get_access_token` फंक्शनमधील अॅक्सेस टोकन, तसेच ऑडिओ कॅप्चर करण्यासाठी वापरलेला सॅम्पल रेट भरते. शेवटी, ऑडिओमधील भाषा असलेल्या URL सोबत पाठवायचे काही पॅरामीटर्स ते परिभाषित करते.

1. याच्या खाली, REST API कॉल करून मजकूर मिळवण्यासाठी पुढील कोड जोडा:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    हे URL ला कॉल करते आणि प्रतिसादात आलेले JSON मूल्य डीकोड करते. प्रतिसादातील `RecognitionStatus` मूल्य दर्शवते की कॉलला भाषणाचे मजकुरात यशस्वीरीत्या रूपांतर करता आले की नाही, आणि जर ते `Success` असेल, तर फंक्शनमधून मजकूर परत केला जातो; अन्यथा रिकामी स्ट्रिंग परत केली जाते.

1. याच्या वर `while True:` लूपमध्ये, स्पीच-टू-टेक्स्ट सेवेकडून परत आलेला मजकूर प्रक्रिया करण्यासाठी फंक्शन परिभाषित करा. सध्या हे फंक्शन फक्त मजकूर कन्सोलवर छापेल.

    ```python
    def process_text(text):
        print(text)
    ```

1. शेवटी, यासाठीचा कॉल बदला `play_audio` लूपमध्ये, यासाठीच्या कॉलने `while True` फंक्शन, मजकूर पुढील फंक्शनला देऊन `convert_speech_to_text` फंक्शन: `process_text` च्या फंक्शनला कॉल करा:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. कोड चालवा. बटण दाबा आणि मायक्रोफोनमध्ये बोला. बोलून झाल्यावर बटण सोडा; ऑडिओचे मजकुरात रूपांतर होऊन तो कन्सोलवर छापला जाईल.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    वेगवेगळ्या प्रकारची वाक्ये वापरून पाहा. एकसारखे ऐकू येणारे, पण वेगवेगळे अर्थ असलेले शब्द असलेली वाक्येही वापरून पाहा. उदाहरणार्थ, तुम्ही इंग्रजीत बोलत असाल, तर 'I want to buy two bananas and an apple too' असे म्हणा आणि लक्षात घ्या की शब्दांचा केवळ आवाज नव्हे, तर संदर्भ लक्षात घेऊन ते योग्य to, two आणि too वापरते.

> 💁 तुम्हाला हा कोड [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) फोल्डरमध्ये मिळेल.

😀 तुमचा स्पीच-टू-टेक्स्ट प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
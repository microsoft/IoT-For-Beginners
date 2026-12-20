# किसी छवि का वर्गीकरण करें - आभासी IoT हार्डवेयर और Raspberry Pi

इस पाठ के इस भाग में, आप कैमरे से ली गई छवि को वर्गीकृत करने के लिए Custom Vision सेवा को भेजेंगे।

## Custom Vision को छवियाँ भेजें

Custom Vision सेवा में एक Python SDK है, जिसका उपयोग आप छवियों का वर्गीकरण करने के लिए कर सकते हैं।

### कार्य - Custom Vision को छवियाँ भेजें

1. खोलें `fruit-quality-detector` VS Code में फ़ोल्डर। यदि आप आभासी IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि टर्मिनल में वर्चुअल एनवायरनमेंट चल रहा हो।

1. Custom Vision को छवियाँ भेजने के लिए Python SDK, Pip पैकेज के रूप में उपलब्ध है। इसे इस कमांड से इंस्टॉल करें:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. फ़ाइल के सबसे ऊपर निम्नलिखित import कथन जोड़ें: `app.py` फ़ाइल:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    इससे Custom Vision लाइब्रेरी के कुछ मॉड्यूल आते हैं—एक, prediction key से प्रमाणित करने के लिए और दूसरा, ऐसा prediction client class उपलब्ध कराने के लिए जो Custom Vision को कॉल कर सके।

1. फ़ाइल के अंत में निम्नलिखित कोड जोड़ें:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    इसे बदलें `<prediction_url>` उस URL से जिसे आपने *Prediction URL* डायलॉग से इस पाठ के पहले कॉपी किया था। इसे बदलें `<prediction key>` उसी डायलॉग से कॉपी की गई prediction key से।

1. द्वारा दिया गया prediction URL *Prediction URL* डायलॉग को सीधे REST endpoint कॉल करते समय उपयोग के लिए बनाया गया है। Python SDK URL के हिस्सों को अलग-अलग जगहों पर उपयोग करता है। इस URL को आवश्यक हिस्सों में बाँटने के लिए निम्नलिखित कोड जोड़ें:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    इससे URL के हिस्से अलग होते हैं और इसका endpoint निकाला जाता है `https://<location>.api.cognitive.microsoft.com`, project ID और प्रकाशित iteration का नाम।

1. prediction करने के लिए निम्नलिखित कोड से predictor ऑब्जेक्ट बनाएँ:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    यह `prediction_credentials` prediction key को लपेटता है। फिर इनका उपयोग endpoint की ओर संकेत करने वाला prediction client ऑब्जेक्ट बनाने के लिए किया जाता है।

1. निम्नलिखित कोड का उपयोग करके छवि को Custom Vision पर भेजें:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    इससे छवि वापस शुरुआत पर चली जाती है, फिर उसे prediction client को भेजा जाता है।

1. अंत में, निम्नलिखित कोड से परिणाम दिखाएँ:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    यह लौटाए गए सभी predictions पर लूप चलाएगा और उन्हें टर्मिनल में दिखाएगा। लौटाई गई संभावनाएँ 0 से 1 तक की floating point संख्याएँ हैं; 0 का अर्थ है कि टैग से मेल खाने की संभावना 0% है और 1 का अर्थ है 100%।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. कुछ फलों की ओर कैमरा करके, या फलों की उपयुक्त छवि दिखाकर, अपना कोड चलाएँ। यदि आप आभासी IoT हार्डवेयर का उपयोग कर रहे हैं, तो फल अपने वेबकैम पर दिखाएँ। आपको कंसोल में आउटपुट दिखाई देगा:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    आप ली गई छवि और ये मान **Predictions** टैब में Custom Vision के अंदर देख पाएँगे।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/hi/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 यह कोड आपको इस [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) या [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) फ़ोल्डर में मिलेगा।

😀 आपका फल गुणवत्ता वर्गीकारक प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
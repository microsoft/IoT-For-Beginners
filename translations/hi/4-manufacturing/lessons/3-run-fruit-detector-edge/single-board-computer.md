# IoT Edge-आधारित छवि वर्गीकारक का उपयोग करके छवि का वर्गीकरण करें - वर्चुअल IoT हार्डवेयर और Raspberry Pi

इस पाठ के इस भाग में, आप IoT Edge डिवाइस पर चल रहे छवि वर्गीकारक का उपयोग करेंगे।

## IoT Edge वर्गीकारक का उपयोग करें

IoT डिवाइस को IoT Edge छवि वर्गीकारक का उपयोग करने के लिए फिर से निर्देशित किया जा सकता है। छवि वर्गीकारक का URL है `http://<IP address or name>/image`, इसकी जगह `<IP address or name>` IoT Edge चलाने वाले कंप्यूटर का IP पता या होस्ट नाम डालें।

Custom Vision की Python लाइब्रेरी केवल क्लाउड पर होस्ट किए गए मॉडल के साथ काम करती है, IoT Edge पर होस्ट किए गए मॉडल के साथ नहीं। इसका अर्थ है कि वर्गीकारक को कॉल करने के लिए आपको REST API का उपयोग करना होगा।

### कार्य - IoT Edge वर्गीकारक का उपयोग करें

1. खोलें `fruit-quality-detector` प्रोजेक्ट, यदि वह पहले से VS Code में खुला नहीं है। यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि वर्चुअल एनवायरनमेंट सक्रिय है।

1. खोलें `app.py` फ़ाइल, और इनमें से import कथन हटाएँ `azure.cognitiveservices.vision.customvision.prediction` और `msrest.authentication`.

1. फ़ाइल के शीर्ष पर निम्नलिखित import जोड़ें:

    ```python
    import requests
    ```

1. फ़ाइल में छवि को सहेजने के बाद का सारा कोड हटाएँ, यहाँ से `image_file.write(image.read())` फ़ाइल के अंत तक।

1. फ़ाइल के अंत में निम्नलिखित कोड जोड़ें:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    बदलें `<URL>` अपने वर्गीकारक के URL से।

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. कुछ फल, फलों की उपयुक्त छवि, या यदि आप वर्चुअल IoT हार्डवेयर का उपयोग कर रहे हैं तो अपने वेबकैम पर दिखाई देने वाले फल की ओर कैमरा करके अपना कोड चलाएँ। आपको कंसोल में आउटपुट दिखाई देगा:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 आप यह कोड यहाँ पा सकते हैं: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) या [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) फ़ोल्डर।

😀 आपका फल गुणवत्ता वर्गीकारक प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
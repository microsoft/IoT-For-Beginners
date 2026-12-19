# IoT Edge-आधारित प्रतिमा वर्गीकारक वापरून प्रतिमेचे वर्गीकरण करा - Virtual IoT Hardware आणि Raspberry Pi

या धड्याच्या भागात, तुम्ही IoT Edge डिव्हाइसवर चालणारा Image Classifier वापराल.

## IoT Edge वर्गीकारक वापरा

IoT डिव्हाइसला IoT Edge प्रतिमा वर्गीकारक वापरण्यासाठी पुनर्निर्देशित करता येते. Image Classifier साठीचा URL आहे `http://<IP address or name>/image`, याऐवजी `<IP address or name>` IoT Edge चालवणाऱ्या संगणकाचा IP पत्ता किंवा होस्टनाव वापरा.

Custom Vision साठीची Python लायब्ररी फक्त क्लाउडवर होस्ट केलेल्या मॉडेल्ससह कार्य करते; IoT Edge वर होस्ट केलेल्या मॉडेल्ससह नाही. याचा अर्थ वर्गीकारकाला कॉल करण्यासाठी तुम्हाला REST API वापरावे लागेल.

### कार्य - IoT Edge वर्गीकारक वापरा

1. उघडा `fruit-quality-detector` प्रकल्प VS Code मध्ये, तो आधीच उघडलेला नसल्यास. तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, आभासी वातावरण सक्रिय असल्याची खात्री करा.

1. उघडा `app.py` फाइल आणि येथील import विधाने काढून टाका `azure.cognitiveservices.vision.customvision.prediction` आणि `msrest.authentication`.

1. फाइलच्या सुरुवातीला खालील import जोडा:

    ```python
    import requests
    ```

1. प्रतिमा फाइलमध्ये जतन केल्यानंतरचा सर्व कोड, येथून `image_file.write(image.read())` फाइलच्या शेवटपर्यंत, हटवा.

1. फाइलच्या शेवटी खालील कोड जोडा:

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

    याऐवजी `<URL>` तुमच्या वर्गीकारकाचा URL वापरा.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. कॅमेरा काही फळांकडे, योग्य प्रतिमासंचाकडे किंवा आभासी IoT हार्डवेअर वापरत असल्यास वेबकॅमवर दिसणाऱ्या फळांकडे रोखून तुमचा कोड चालवा. तुम्हाला कन्सोलमध्ये पुढील आउटपुट दिसेल:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 तुम्हाला हा कोड येथे मिळेल: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) किंवा [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) फोल्डरमध्ये.

😀 तुमचा फळांच्या गुणवत्तेचे वर्गीकरण करणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
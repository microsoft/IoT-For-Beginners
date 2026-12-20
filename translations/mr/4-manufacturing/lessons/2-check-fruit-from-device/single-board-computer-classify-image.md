# प्रतिमा वर्गीकृत करा - व्हर्च्युअल IoT हार्डवेअर आणि Raspberry Pi

या धड्याच्या भागात, प्रतिमा वर्गीकृत करण्यासाठी तुम्ही कॅमेऱ्याने टिपलेली प्रतिमा Custom Vision सेवेकडे पाठवाल.

## Custom Vision कडे प्रतिमा पाठवा

प्रतिमा वर्गीकृत करण्यासाठी वापरता येईल असा Python SDK Custom Vision सेवेसाठी उपलब्ध आहे.

### कार्य - Custom Vision कडे प्रतिमा पाठवा

1. उघडा `fruit-quality-detector` फोल्डर VS Code मध्ये. तुम्ही व्हर्च्युअल IoT डिव्हाइस वापरत असल्यास, टर्मिनलमध्ये व्हर्च्युअल वातावरण चालू असल्याची खात्री करा.

1. Custom Vision कडे प्रतिमा पाठवण्यासाठीचा Python SDK Pip पॅकेज म्हणून उपलब्ध आहे. पुढील कमांड वापरून ते इन्स्टॉल करा:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. पुढील import विधाने जोडा `app.py` फाइलच्या शीर्षस्थानी:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    यामुळे Custom Vision लायब्ररीतील काही मॉड्यूल्स उपलब्ध होतात—एक prediction key वापरून प्रमाणीकरण करण्यासाठी आणि दुसरे Custom Vision ला कॉल करू शकणारा prediction client वर्ग पुरवण्यासाठी.

1. फाइलच्या शेवटी पुढील कोड जोडा:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    बदला `<prediction_url>` तुम्ही या धड्यात आधी कॉपी केलेल्या *Prediction URL* संवादातील URL ने. त्याच संवादातून कॉपी केलेल्या prediction key ने `<prediction key>` बदला.

1. दिलेला prediction URL *Prediction URL* संवाद REST एंडपॉइंटला थेट कॉल करताना वापरण्यासाठी तयार केलेला आहे. Python SDK URL चे भाग वेगवेगळ्या ठिकाणी वापरतो. आवश्यक भाग वेगळे करण्यासाठी पुढील कोड जोडा:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    यामुळे URL विभागला जातो आणि `https://<location>.api.cognitive.microsoft.com`चा एंडपॉइंट, प्रोजेक्ट ID आणि प्रकाशित iteration चे नाव मिळते.

1. पुढील कोड वापरून prediction करण्यासाठी predictor ऑब्जेक्ट तयार करा:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    याद्वारे `prediction_credentials` prediction key गुंडाळली जाते. त्यानंतर या गोष्टींचा वापर करून एंडपॉइंटकडे निर्देश करणारा prediction client ऑब्जेक्ट तयार केला जातो.

1. पुढील कोड वापरून प्रतिमा Custom Vision कडे पाठवा:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    यामुळे प्रतिमा पुन्हा सुरुवातीला नेली जाते आणि नंतर prediction client कडे पाठवली जाते.

1. शेवटी, पुढील कोड वापरून परिणाम दाखवा:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    यामुळे परत आलेल्या सर्व predictions मधून लूप चालेल आणि त्या टर्मिनलवर दाखवल्या जातील. परत आलेल्या संभाव्यता 0-1 मधील दशांश संख्या असतात; 0 म्हणजे टॅगशी जुळण्याची 0% शक्यता आणि 1 म्हणजे 100% शक्यता.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. तुमचा कोड चालवा. कॅमेरा काही फळांकडे, योग्य प्रतिमासंचाकडे किंवा व्हर्च्युअल IoT हार्डवेअर वापरत असल्यास वेबकॅममध्ये दिसणाऱ्या फळांकडे ठेवा. तुम्हाला कन्सोलमध्ये पुढील आउटपुट दिसेल:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Custom Vision मधील **Predictions** टॅबमध्ये टिपलेली प्रतिमा आणि ही मूल्ये तुम्हाला दिसतील.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/mr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 तुम्हाला हा कोड येथे सापडेल: [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) किंवा [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) फोल्डरमध्ये.

😀 तुमचा फळांच्या गुणवत्तेचे वर्गीकरण करणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
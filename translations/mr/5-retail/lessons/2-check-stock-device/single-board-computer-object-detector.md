# तुमच्या IoT डिव्हाइसवरून ऑब्जेक्ट डिटेक्टर कॉल करा - Virtual IoT Hardware आणि Raspberry Pi

तुमचा ऑब्जेक्ट डिटेक्टर प्रकाशित झाल्यानंतर, तो तुमच्या IoT डिव्हाइसवरून वापरता येतो.

## इमेज क्लासिफायर प्रकल्प कॉपी करा

तुमच्या स्टॉक डिटेक्टरचा बहुतांश भाग तुम्ही मागील धड्यात तयार केलेल्या इमेज क्लासिफायरसारखाच आहे.

### कार्य - इमेज क्लासिफायर प्रकल्प कॉपी करा

1. या नावाचा फोल्डर तयार करा `stock-counter` तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास तुमच्या संगणकावर, किंवा तुमच्या Raspberry Pi वर. तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास आभासी वातावरण सेट केले आहे याची खात्री करा.

1. कॅमेरा हार्डवेअर सेट करा.

    * तुम्ही Raspberry Pi वापरत असल्यास, तुम्हाला PiCamera बसवावी लागेल. कॅमेरा एका ठरावीक जागी स्थिर करायचा असल्यास, उदाहरणार्थ केबल एखाद्या बॉक्स किंवा डब्यावरून लटकवून, किंवा दुहेरी बाजूच्या टेपने कॅमेरा बॉक्सला चिकटवून, तसेही करू शकता.
    * तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, CounterFit आणि CounterFit PyCamera shim इन्स्टॉल करावे लागेल. तुम्ही स्थिर प्रतिमा वापरणार असल्यास, तुमच्या ऑब्जेक्ट डिटेक्टरने अद्याप पाहिलेल्या नाहीत अशा काही प्रतिमा कॅप्चर करा. तुम्ही वेबकॅम वापरणार असल्यास, तुम्ही शोधत असलेला स्टॉक दिसेल अशा प्रकारे तो ठेवला आहे याची खात्री करा.

1. यातील पायऱ्यांची पुनरावृत्ती करा [मॅन्युफॅक्चरिंग प्रकल्पातील धडा 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) कॅमेऱ्यातून प्रतिमा कॅप्चर करण्यासाठी.

1. यातील पायऱ्यांची पुनरावृत्ती करा [मॅन्युफॅक्चरिंग प्रकल्पातील धडा 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) इमेज क्लासिफायर कॉल करण्यासाठी. या कोडचा बहुतांश भाग ऑब्जेक्ट शोधण्यासाठी पुन्हा वापरला जाईल.

## क्लासिफायरचा कोड बदलून इमेज डिटेक्टरचा कोड करा

प्रतिमांचे वर्गीकरण करण्यासाठी तुम्ही वापरलेला कोड ऑब्जेक्ट शोधण्याच्या कोडसारखाच आहे. मुख्य फरक Custom Vision SDK वर कॉल केलेली पद्धत आणि कॉलचे परिणाम यांमध्ये आहे.

### कार्य - क्लासिफायरचा कोड बदलून इमेज डिटेक्टरचा कोड करा

1. प्रतिमेचे वर्गीकरण आणि अंदाजांवर प्रक्रिया करणाऱ्या कोडच्या तीन ओळी हटवा:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    या तीन ओळी काढून टाका.

1. प्रतिमेतील ऑब्जेक्ट शोधण्यासाठी पुढील कोड जोडा:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    हा कोड कॉल करतो `detect_image` ऑब्जेक्ट डिटेक्टर चालवण्यासाठी प्रेडिक्टरवरील पद्धत. त्यानंतर तो ठरवलेल्या मर्यादेपेक्षा जास्त संभाव्यता असलेले सर्व अंदाज गोळा करून कन्सोलवर छापतो.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. हा कोड चालवल्यास तो प्रतिमा कॅप्चर करून ऑब्जेक्ट डिटेक्टरकडे पाठवेल आणि शोधलेले ऑब्जेक्ट छापेल. तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, CounterFit मध्ये योग्य प्रतिमा सेट केलेली आहे किंवा आमचा वेबकॅम निवडलेला आहे याची खात्री करा. तुम्ही Raspberry Pi वापरत असल्यास, तुमचा कॅमेरा शेल्फवरील ऑब्जेक्ट्सकडे रोखलेला आहे याची खात्री करा.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 तुम्हाला हे मूल्य बदलावे लागू शकते `threshold` तुमच्या प्रतिमांसाठी योग्य मूल्यावर.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/mr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 हा कोड तुम्हाला येथे मिळेल [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) किंवा [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) फोल्डरमध्ये.

😀 तुमचा स्टॉक मोजणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
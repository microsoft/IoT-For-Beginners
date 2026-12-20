# तुमच्या IoT डिव्हाइसवरून ऑब्जेक्ट डिटेक्टरला कॉल करा - Wio Terminal

तुमचा ऑब्जेक्ट डिटेक्टर प्रकाशित झाल्यानंतर, तो तुमच्या IoT डिव्हाइसवरून वापरता येतो.

## इमेज क्लासिफायर प्रकल्प कॉपी करा

तुमचा बहुतांश स्टॉक डिटेक्टर, तुम्ही मागील धड्यात तयार केलेल्या इमेज क्लासिफायरसारखाच आहे.

### कार्य - इमेज क्लासिफायर प्रकल्प कॉपी करा

1. उत्पादन प्रकल्पाच्या [धडा २](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    उदाहरणार्थ, केबल एखाद्या बॉक्सवरून किंवा डब्यावरून खाली सोडून, किंवा दुहेरी बाजूंच्या टेपने कॅमेरा बॉक्सला चिकटवून, कॅमेरा एकाच जागी स्थिर ठेवण्याचीही तुमची इच्छा असू शकते.

1. PlatformIO वापरून एक अगदी नवीन Wio Terminal प्रकल्प तयार करा. या प्रकल्पाला म्हणा `stock-counter`.

1. उत्पादन प्रकल्पाच्या [धडा २](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) कॅमेऱ्यातून प्रतिमा टिपण्यासाठी.

1. उत्पादन प्रकल्पाच्या [धडा २](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) इमेज क्लासिफायरला कॉल करण्यासाठीच्या पायऱ्यांची पुनरावृत्ती करा. या कोडचा बहुतांश भाग ऑब्जेक्ट्स शोधण्यासाठी पुन्हा वापरला जाईल.

## कोड क्लासिफायरकडून इमेज डिटेक्टरमध्ये बदला

प्रतिमांचे वर्गीकरण करण्यासाठी तुम्ही वापरलेला कोड, ऑब्जेक्ट्स शोधण्याच्या कोडसारखाच आहे. मुख्य फरक म्हणजे Custom Vision वरून मिळवलेली कॉल करायची URL आणि कॉलचे परिणाम.

### कार्य - कोड क्लासिफायरकडून इमेज डिटेक्टरमध्ये बदला

1. खालील include निर्देशिका फाइलच्या सुरुवातीला जोडा `main.cpp` फाइलमध्ये:

    ```cpp
    #include <vector>
    ```

1. याचे नाव `classifyImage` फंक्शन असे बदला `detectStock`, फंक्शनचे नाव आणि `buttonPressed` फंक्शनमधील कॉल दोन्हीही.

1. च्या वर `detectStock` कमी संभाव्यता असलेले डिटेक्शन वगळण्यासाठी थ्रेशोल्ड घोषित करा:

    ```cpp
    const float threshold = 0.3f;
    ```

    प्रत्येक टॅगसाठी फक्त एकच परिणाम देणाऱ्या इमेज क्लासिफायरच्या उलट, ऑब्जेक्ट डिटेक्टर अनेक परिणाम देतो; त्यामुळे कमी संभाव्यता असलेले परिणाम वगळणे आवश्यक आहे.

1. च्या वर `detectStock` प्रेडिक्शन्सवर प्रक्रिया करण्यासाठी फंक्शन घोषित करा:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    हे प्रेडिक्शन्सची यादी घेते आणि ती सिरियल मॉनिटरवर छापते.

1. तुमच्या `detectStock` फंक्शनमध्ये, `for` प्रेडिक्शन्समधून पुनरावृत्ती करणाऱ्या लूपमधील मजकूर खालीलप्रमाणे बदला:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    यामुळे प्रेडिक्शन्समधून पुनरावृत्ती होते आणि संभाव्यतेची थ्रेशोल्डशी तुलना केली जाते. थ्रेशोल्डपेक्षा जास्त संभाव्यता असलेली सर्व प्रेडिक्शन्स एका `list` मध्ये जोडली जातात आणि `processPredictions` फंक्शनला दिली जातात.

1. तुमचा कोड अपलोड करून चालवा. कॅमेरा शेल्फवरील वस्तूंकडे रोखा आणि C बटण दाबा. तुम्हाला सिरियल मॉनिटरमध्ये आउटपुट दिसेल:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 तुम्हाला `threshold` तुमच्या प्रतिमांसाठी योग्य मूल्यावर समायोजित करावे लागू शकते.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/mr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 हा कोड तुम्हाला [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) फोल्डरमध्ये सापडेल.

😀 तुमचा स्टॉक काउंटर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
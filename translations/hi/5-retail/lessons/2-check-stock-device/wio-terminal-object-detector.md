# अपने IoT डिवाइस से ऑब्जेक्ट डिटेक्टर को कॉल करें - Wio Terminal

ऑब्जेक्ट डिटेक्टर प्रकाशित हो जाने के बाद, इसका उपयोग आपके IoT डिवाइस से किया जा सकता है।

## इमेज क्लासिफ़ायर प्रोजेक्ट कॉपी करें

आपके स्टॉक डिटेक्टर का अधिकांश हिस्सा उस इमेज क्लासिफ़ायर जैसा ही है जिसे आपने पिछले पाठ में बनाया था।

### कार्य - इमेज क्लासिफ़ायर प्रोजेक्ट कॉपी करें

1. अपने ArduCam को Wio Terminal से कनेक्ट करें, इन चरणों का पालन करते हुए: [निर्माण परियोजना के पाठ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    आप कैमरे को एक ही जगह पर स्थिर भी कर सकते हैं, उदाहरण के लिए, केबल को किसी डिब्बे या कैन के ऊपर लटकाकर, या दो-तरफ़ा टेप से कैमरे को किसी डिब्बे पर चिपकाकर।

1. PlatformIO का उपयोग करके एक बिल्कुल नया Wio Terminal प्रोजेक्ट बनाएँ। इस प्रोजेक्ट का नाम रखें `stock-counter`.

1. इन चरणों को दोहराएँ [निर्माण परियोजना के पाठ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) कैमरे से छवियाँ कैप्चर करने के लिए।

1. इन चरणों को दोहराएँ [निर्माण परियोजना के पाठ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) इमेज क्लासिफ़ायर को कॉल करने के लिए। इस कोड का अधिकांश हिस्सा ऑब्जेक्ट का पता लगाने के लिए फिर से इस्तेमाल किया जाएगा।

## क्लासिफ़ायर के कोड को इमेज डिटेक्टर में बदलें

छवियों का वर्गीकरण करने के लिए आपने जो कोड इस्तेमाल किया था, वह ऑब्जेक्ट का पता लगाने वाले कोड से बहुत मिलता-जुलता है। मुख्य अंतर Custom Vision से प्राप्त किए गए कॉल के URL और कॉल के परिणामों में है।

### कार्य - क्लासिफ़ायर के कोड को इमेज डिटेक्टर में बदलें

1. के शीर्ष पर निम्नलिखित include निर्देश जोड़ें `main.cpp` फ़ाइल:

    ```cpp
    #include <vector>
    ```

1. का नाम बदलकर `classifyImage` फ़ंक्शन का नाम रखें `detectStock`फ़ंक्शन के नाम और में उसके कॉल, दोनों को `buttonPressed` फ़ंक्शन।

1. के ऊपर `detectStock` फ़ंक्शन, कम संभावना वाले डिटेक्शन को हटाने के लिए एक थ्रेशोल्ड घोषित करें:

    ```cpp
    const float threshold = 0.3f;
    ```

    ऐसे इमेज क्लासिफ़ायर के विपरीत जो हर टैग के लिए केवल एक परिणाम लौटाता है, ऑब्जेक्ट डिटेक्टर कई परिणाम लौटाएगा, इसलिए कम संभावना वाले परिणामों को हटाना होगा।

1. के ऊपर `detectStock` फ़ंक्शन, प्रेडिक्शन को प्रोसेस करने वाला एक फ़ंक्शन घोषित करें:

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

    यह प्रेडिक्शन की एक सूची लेता है और उन्हें सीरियल मॉनिटर पर प्रिंट करता है।

1. में `detectStock` फ़ंक्शन, के भीतर मौजूद सामग्री को बदलें `for` प्रेडिक्शन पर लूप चलाने वाले loop को निम्नलिखित से बदलें:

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

    यह प्रेडिक्शन पर लूप चलाता है और उनकी संभावना की तुलना थ्रेशोल्ड से करता है। थ्रेशोल्ड से अधिक संभावना वाले सभी प्रेडिक्शन को एक में जोड़ा जाता है `list` और इसे `processPredictions` फ़ंक्शन को पास किया जाता है।

1. अपना कोड अपलोड करें और चलाएँ। कैमरे को शेल्फ़ पर रखी वस्तुओं की ओर करें और C बटन दबाएँ। आपको सीरियल मॉनिटर में आउटपुट दिखाई देगा:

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

    > 💁 आपको `threshold` को अपनी छवियों के लिए उपयुक्त मान पर समायोजित करना पड़ सकता है।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/hi/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 यह कोड आपको [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) फ़ोल्डर में मिलेगा।

😀 आपका स्टॉक काउंटर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
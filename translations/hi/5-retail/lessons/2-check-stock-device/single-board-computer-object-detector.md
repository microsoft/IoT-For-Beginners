# अपने IoT डिवाइस से ऑब्जेक्ट डिटेक्टर को कॉल करें - वर्चुअल IoT हार्डवेयर और Raspberry Pi

आपके ऑब्जेक्ट डिटेक्टर को प्रकाशित करने के बाद, इसे अपने IoT डिवाइस से इस्तेमाल किया जा सकता है।

## इमेज क्लासिफ़ायर प्रोजेक्ट की प्रतिलिपि बनाएँ

आपके स्टॉक डिटेक्टर का अधिकांश हिस्सा उस इमेज क्लासिफ़ायर जैसा ही है, जिसे आपने पिछले पाठ में बनाया था।

### कार्य - इमेज क्लासिफ़ायर प्रोजेक्ट की प्रतिलिपि बनाएँ

1. एक फ़ोल्डर बनाएँ जिसका नाम `stock-counter` रखें। वर्चुअल IoT डिवाइस का उपयोग करने पर इसे अपने कंप्यूटर पर बनाएँ, या Raspberry Pi पर बनाएँ। यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो वर्चुअल एनवायरनमेंट सेट अप करना सुनिश्चित करें।

1. कैमरा हार्डवेयर सेट अप करें।

    * यदि आप Raspberry Pi का उपयोग कर रहे हैं, तो आपको PiCamera लगाना होगा। आप कैमरे को एक ही जगह पर स्थिर भी कर सकते हैं, उदाहरण के लिए, केबल को किसी बॉक्स या डिब्बे पर लटकाकर, या दोतरफ़ा टेप से कैमरे को बॉक्स पर चिपकाकर।
    * यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो आपको CounterFit और CounterFit PyCamera shim इंस्टॉल करना होगा। यदि आप स्थिर चित्रों का उपयोग करने वाले हैं, तो कुछ ऐसी तस्वीरें लें जिन्हें आपके ऑब्जेक्ट डिटेक्टर ने अभी तक नहीं देखा है। यदि आप अपना वेबकैम इस्तेमाल करने वाले हैं, तो सुनिश्चित करें कि वह इस तरह रखा गया है कि जिस स्टॉक का पता लगाना है, वह दिखाई दे।

1. इन चरणों को दोहराएँ [निर्माण परियोजना के पाठ 2 में दिए गए](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) कैमरे से तस्वीरें लेने के लिए।

1. इन चरणों को दोहराएँ [निर्माण परियोजना के पाठ 2 में दिए गए](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) इमेज क्लासिफ़ायर को कॉल करने के लिए। इस कोड का अधिकांश हिस्सा ऑब्जेक्ट का पता लगाने के लिए फिर से इस्तेमाल किया जाएगा।

## कोड को क्लासिफ़ायर से इमेज डिटेक्टर में बदलें

छवियों का वर्गीकरण करने के लिए आपने जिस कोड का उपयोग किया था, वह ऑब्जेक्ट का पता लगाने वाले कोड से बहुत मिलता-जुलता है। मुख्य अंतर Custom Vision SDK पर कॉल की जाने वाली मेथड और कॉल के परिणामों में है।

### कार्य - कोड को क्लासिफ़ायर से इमेज डिटेक्टर में बदलें

1. छवि का वर्गीकरण करने और पूर्वानुमानों को संसाधित करने वाली कोड की तीन पंक्तियाँ हटाएँ:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ये तीन पंक्तियाँ हटाएँ।

1. छवि में ऑब्जेक्ट का पता लगाने के लिए निम्नलिखित कोड जोड़ें:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    यह कोड `detect_image` मेथड को प्रेडिक्टर पर कॉल करके ऑब्जेक्ट डिटेक्टर चलाता है। इसके बाद यह एक सीमा से अधिक संभावना वाले सभी पूर्वानुमान एकत्र करता है और उन्हें कंसोल पर प्रिंट करता है।

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. इस कोड को चलाने पर यह एक तस्वीर लेगा, उसे ऑब्जेक्ट डिटेक्टर को भेजेगा और पता लगाए गए ऑब्जेक्ट प्रिंट करेगा। यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि CounterFit में उपयुक्त छवि सेट की गई है या आपका वेबकैम चुना गया है। यदि आप Raspberry Pi का उपयोग कर रहे हैं, तो सुनिश्चित करें कि आपका कैमरा शेल्फ़ पर रखी वस्तुओं की ओर हो।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 आपको `threshold` को अपनी छवियों के लिए उपयुक्त मान पर सेट करना पड़ सकता है।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/hi/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 यह कोड आपको [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) या [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) फ़ोल्डर में मिल सकता है।

😀 आपका स्टॉक काउंटर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
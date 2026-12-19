# आफ्नो IoT उपकरणबाट वस्तु पत्ता लगाउने प्रणाली चलाउनुहोस् - Virtual IoT Hardware र Raspberry Pi

तपाईंको वस्तु पत्ता लगाउने प्रणाली प्रकाशित भएपछि, यसलाई आफ्नो IoT उपकरणबाट प्रयोग गर्न सकिन्छ।

## छवि वर्गीकारकको प्रोजेक्ट प्रतिलिपि गर्नुहोस्

तपाईंको स्टक पत्ता लगाउने प्रणालीको अधिकांश भाग अघिल्लो पाठमा बनाएको छवि वर्गीकारककै जस्तै हुन्छ।

### कार्य - छवि वर्गीकारकको प्रोजेक्ट प्रतिलिपि गर्नुहोस्

1. भनिने फोल्डर बनाउनुहोस् `stock-counter` यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने आफ्नो कम्प्युटरमा, वा Raspberry Pi मा। यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने भर्चुअल वातावरण सेटअप गर्न नबिर्सनुहोस्।

1. क्यामेराको हार्डवेयर सेटअप गर्नुहोस्।

    * यदि तपाईं Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने PiCamera जडान गर्नुपर्नेछ। क्यामेरालाई एउटै स्थानमा स्थिर राख्नु पनि उपयोगी हुन सक्छ; उदाहरणका लागि, यसको केबललाई बाकस वा क्यानमाथि झुन्ड्याएर, वा दुईतर्फी टेपले क्यामेरालाई बाकसमा टाँसेर।
    * यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने CounterFit र CounterFit PyCamera shim स्थापना गर्नुपर्नेछ। यदि तपाईं स्थिर तस्बिरहरू प्रयोग गर्न लाग्नुभएको हो भने, तपाईंको वस्तु पत्ता लगाउने प्रणालीले पहिले नदेखेका केही तस्बिरहरू खिच्नुहोस्। यदि वेबक्याम प्रयोग गर्न लाग्नुभएको हो भने, तपाईंले पत्ता लगाउन खोजेको स्टक देखिने गरी त्यसलाई राख्नुहोस्।

1. यी चरणहरू दोहोर्याउनुहोस् [निर्माण परियोजनाको पाठ २](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) क्यामेराबाट तस्बिरहरू खिच्न।

1. यी चरणहरू दोहोर्याउनुहोस् [निर्माण परियोजनाको पाठ २](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) छवि वर्गीकारक चलाउन। यो कोडको अधिकांश भाग वस्तुहरू पत्ता लगाउन पुनः प्रयोग गरिनेछ।

## कोडलाई वर्गीकारकबाट छवि पत्ता लगाउने प्रणालीमा परिवर्तन गर्नुहोस्

तस्बिरहरू वर्गीकरण गर्न तपाईंले प्रयोग गरेको कोड, वस्तुहरू पत्ता लगाउने कोडसँग निकै मिल्दोजुल्दो छ। मुख्य भिन्नता भनेको Custom Vision SDK मा बोलाइने विधि र त्यसले फर्काउने नतिजा हो।

### कार्य - कोडलाई वर्गीकारकबाट छवि पत्ता लगाउने प्रणालीमा परिवर्तन गर्नुहोस्

1. तस्बिर वर्गीकरण गर्ने र भविष्यवाणीहरू प्रशोधन गर्ने कोडका तीनवटा लाइन मेटाउनुहोस्:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    यी तीनवटा लाइन हटाउनुहोस्।

1. तस्बिरमा भएका वस्तुहरू पत्ता लगाउन तलको कोड थप्नुहोस्:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    यो कोडले `detect_image` विधिलाई प्रिडिक्टरमा चलाएर वस्तु पत्ता लगाउँछ। त्यसपछि यसले सीमाभन्दा बढी सम्भाव्यता भएका सबै भविष्यवाणीहरू सङ्कलन गरी कन्सोलमा देखाउँछ।

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. यो कोड चलाउँदा एउटा तस्बिर खिचिनेछ, वस्तु पत्ता लगाउने प्रणालीमा पठाइनेछ र पत्ता लागेका वस्तुहरू देखाइनेछन्। यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने CounterFit मा उपयुक्त तस्बिर सेट गरिएको छ वा हाम्रो वेबक्याम चयन गरिएको छ भन्ने निश्चित गर्नुहोस्। यदि तपाईं Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने, क्यामेरा सेल्फमा भएका वस्तुहरूतर्फ फर्किएको छ भन्ने निश्चित गर्नुहोस्।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 तपाईंले `threshold` लाई आफ्ना तस्बिरहरूका लागि उपयुक्त मानमा समायोजन गर्नुपर्ने हुन सक्छ।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ne/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 तपाईंले यो कोड [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) वा [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको स्टक गणना गर्ने प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
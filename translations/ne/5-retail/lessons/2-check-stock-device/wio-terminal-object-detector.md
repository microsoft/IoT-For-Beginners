# आफ्नो IoT उपकरणबाट वस्तु पत्ता लगाउने प्रणाली चलाउनुहोस् - Wio Terminal

वस्तु पत्ता लगाउने प्रणाली प्रकाशित गरिसकेपछि, यसलाई आफ्नो IoT उपकरणबाट प्रयोग गर्न सकिन्छ।

## छवि वर्गीकरण परियोजना प्रतिलिपि गर्नुहोस्

तपाईंको स्टक पत्ता लगाउने प्रणालीको अधिकांश भाग तपाईंले अघिल्लो पाठमा बनाएको छवि वर्गीकरण प्रणालीसँग उस्तै छ।

### कार्य - छवि वर्गीकरण परियोजना प्रतिलिपि गर्नुहोस्

1. उत्पादन परियोजनाको [पाठ २ मा दिइएका चरणहरू पालना गर्दै आफ्नो ArduCam लाई Wio Terminal मा जडान गर्नुहोस्](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    तपाईंले क्यामेरालाई एउटै स्थानमा स्थिर पार्न पनि सक्नुहुन्छ, उदाहरणका लागि, केबललाई बक्स वा क्यानमाथि झुन्ड्याएर, वा दोहोरो टाँसिने टेपले क्यामेरालाई बक्समा टाँसेर।

1. PlatformIO प्रयोग गरी नयाँ Wio Terminal परियोजना सिर्जना गर्नुहोस्। यस परियोजनाको नाम राख्नुहोस् `stock-counter`.

1. यसका चरणहरू दोहोर्याउनुहोस् [उत्पादन परियोजनाको पाठ २](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) क्यामेराबाट छविहरू खिच्न।

1. यसका चरणहरू दोहोर्याउनुहोस् [उत्पादन परियोजनाको पाठ २](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) छवि वर्गीकरण प्रणाली चलाउन। यस कोडको अधिकांश भाग वस्तुहरू पत्ता लगाउन पुनः प्रयोग गरिनेछ।

## कोडलाई वर्गीकरण प्रणालीबाट छवि पत्ता लगाउने प्रणालीमा बदल्नुहोस्

तपाईंले छविहरू वर्गीकरण गर्न प्रयोग गरेको कोड वस्तुहरू पत्ता लगाउने कोडसँग धेरै मिल्दोजुल्दो छ। मुख्य भिन्नता भनेको Custom Vision बाट प्राप्त गरी कल गरिने URL र कलको नतिजा हो।

### कार्य - कोडलाई वर्गीकरण प्रणालीबाट छवि पत्ता लगाउने प्रणालीमा बदल्नुहोस्

1. को शीर्षमा निम्न include directive थप्नुहोस् `main.cpp` फाइल:

    ```cpp
    #include <vector>
    ```

1. को नाम बदल्नुहोस् `classifyImage` फङ्सनमा `detectStock`; फङ्सनको नाम र `buttonPressed` फङ्सनमा भएको कल दुवै।

1. भन्दा माथि `detectStock` कम सम्भाव्यता भएका पत्ता लगाइहरू हटाउन सीमा मान घोषणा गर्नुहोस्:

    ```cpp
    const float threshold = 0.3f;
    ```

    प्रत्येक ट्यागका लागि एउटा मात्र नतिजा दिने छवि वर्गीकरण प्रणालीभन्दा फरक, वस्तु पत्ता लगाउने प्रणालीले धेरै नतिजाहरू फर्काउँछ, त्यसैले कम सम्भाव्यता भएका नतिजाहरू हटाउनुपर्छ।

1. भन्दा माथि `detectStock` भविष्यवाणीहरू प्रशोधन गर्न एउटा फङ्सन घोषणा गर्नुहोस्:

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

    यसले भविष्यवाणीहरूको सूची लिन्छ र तिनलाई सिरियल मनिटरमा प्रिन्ट गर्छ।

1. भित्र `detectStock` फङ्सनमा, `for` भविष्यवाणीहरूमा लुप गर्ने लुपका सामग्रीलाई निम्नले बदल्नुहोस्:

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

    यसले भविष्यवाणीहरूमा लुप गरेर सम्भाव्यतालाई सीमा मानसँग तुलना गर्छ। सीमा मानभन्दा बढी सम्भाव्यता भएका सबै भविष्यवाणीहरूलाई एउटा `list` मा थपिन्छन् र `processPredictions` फङ्सनमा पठाइन्छन्।

1. आफ्नो कोड अपलोड गरेर चलाउनुहोस्। क्यामेरालाई तखतामा भएका वस्तुहरूतर्फ सोझ्याएर C बटन थिच्नुहोस्। तपाईंले सिरियल मनिटरमा नतिजा देख्नुहुनेछ:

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

    > 💁 तपाईंले `threshold` लाई आफ्ना छविहरूका लागि उपयुक्त मानमा मिलाउनुपर्ने हुन सक्छ।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ne/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 तपाईंले यो कोड [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको स्टक गणना गर्ने कार्यक्रम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
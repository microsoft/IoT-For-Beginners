# अपने IoT डिवाइस से स्टॉक की गणना करें - Wio Terminal

पूर्वानुमानों और उनके बाउंडिंग बॉक्स का संयोजन किसी छवि में स्टॉक की गणना करने के लिए उपयोग किया जा सकता है।

## स्टॉक की गणना करें

![टमाटर पेस्ट के 4 डिब्बे, हर डिब्बे के चारों ओर बाउंडिंग बॉक्स के साथ](../../../../../translated_images/hi/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

ऊपर दिखाई गई छवि में बाउंडिंग बॉक्स थोड़े-से एक-दूसरे पर चढ़े हुए हैं। यदि यह ओवरलैप बहुत अधिक होता, तो बाउंडिंग बॉक्स एक ही वस्तु का संकेत दे सकते थे। वस्तुओं की सही गणना करने के लिए, आपको उन बॉक्स को अनदेखा करना होगा जिनमें काफ़ी ओवरलैप हो।

### कार्य - ओवरलैप को अनदेखा करके स्टॉक की गणना करें

1. खोलें `stock-counter` अपना प्रोजेक्ट, यदि वह पहले से खुला न हो।

1. के ऊपर `processPredictions` फ़ंक्शन, निम्नलिखित कोड जोड़ें:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    यह अनुमत ओवरलैप का प्रतिशत निर्धारित करता है, जिसके बाद बाउंडिंग बॉक्स को एक ही वस्तु माना जाएगा। 0.20 का अर्थ है 20% ओवरलैप।

1. इसके नीचे और `processPredictions` फ़ंक्शन के ऊपर, दो आयतों के बीच ओवरलैप की गणना करने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    यह कोड एक `Point` स्ट्रक्चर को परिभाषित करता है, जो छवि पर बिंदुओं को संग्रहित करता है, और एक `Rect` स्ट्रक्चर को परिभाषित करता है, जो ऊपर-बाएँ और नीचे-दाएँ निर्देशांकों का उपयोग करके आयत बनाता है। इसके बाद यह एक `area` फ़ंक्शन परिभाषित करता है, जो ऊपर-बाएँ और नीचे-दाएँ निर्देशांकों से आयत के क्षेत्रफल की गणना करता है।

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. के नीचे `overlappingArea` फ़ंक्शन, बाउंडिंग बॉक्स को एक में बदलने के लिए फ़ंक्शन घोषित करें `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    यह ऑब्जेक्ट डिटेक्टर से एक पूर्वानुमान लेता है, बाउंडिंग बॉक्स निकालता है और आयत को परिभाषित करने के लिए बाउंडिंग बॉक्स के मानों का उपयोग करता है। दायाँ किनारा बाएँ किनारे में चौड़ाई जोड़कर निकाला जाता है। नीचे का किनारा ऊपर के किनारे में ऊँचाई जोड़कर निकाला जाता है।

1. पूर्वानुमानों की एक-दूसरे से तुलना करनी होगी और यदि 2 पूर्वानुमानों में निर्धारित सीमा से अधिक ओवरलैप हो, तो उनमें से एक को हटाना होगा। ओवरलैप की सीमा एक प्रतिशत है, इसलिए इसे सबसे छोटे बाउंडिंग बॉक्स के आकार से गुणा करना होगा, ताकि यह जाँचा जा सके कि ओवरलैप बाउंडिंग बॉक्स के दिए गए प्रतिशत से अधिक है, न कि पूरी छवि के दिए गए प्रतिशत से। शुरुआत में `processPredictions` फ़ंक्शन की सामग्री हटाएँ।

1. खाली `processPredictions` फ़ंक्शन में निम्नलिखित जोड़ें:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    यह कोड उन पूर्वानुमानों को संग्रहित करने के लिए एक वेक्टर घोषित करता है जिनमें ओवरलैप नहीं है। इसके बाद यह सभी पूर्वानुमानों पर लूप चलाता है और बाउंडिंग बॉक्स से एक `Rect` बनाता है।

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. इसके बाद, पास हुए पूर्वानुमानों का विवरण सीरियल मॉनिटर पर भेजने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    यह कोड पास हुए पूर्वानुमानों पर लूप चलाता है और उनका विवरण सीरियल मॉनिटर पर प्रिंट करता है।

1. इसके नीचे, गिनी गई वस्तुओं की संख्या सीरियल मॉनिटर पर प्रिंट करने के लिए कोड जोड़ें:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    इसके बाद स्टॉक का स्तर कम होने पर सूचना देने के लिए इसे IoT सेवा पर भेजा जा सकता है।

1. अपना कोड अपलोड करें और चलाएँ। कैमरे को शेल्फ़ पर रखी वस्तुओं की ओर करें और C बटन दबाएँ। `overlap_threshold` मान को बदलकर देखें कि कौन-से पूर्वानुमान अनदेखा किए जाते हैं।

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 आप यह कोड [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) फ़ोल्डर में पा सकते हैं।

😀 आपका स्टॉक काउंटर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
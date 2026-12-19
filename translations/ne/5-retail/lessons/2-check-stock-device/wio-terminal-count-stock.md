# आफ्नो IoT उपकरणबाट स्टक गणना गर्नुहोस् - Wio Terminal

भविष्यवाणीहरू र तिनका बाउन्डिङ बक्सहरूलाई संयोजन गरेर छविमा भएका स्टकका वस्तुहरू गणना गर्न सकिन्छ।

## स्टक गणना गर्नुहोस्

![प्रत्येक क्यान वरिपरि बाउन्डिङ बक्स बनाइएका टमाटर पेस्टका ४ क्यान](../../../../../translated_images/ne/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

माथि देखाइएको छविमा बाउन्डिङ बक्सहरू अलिकति ओभरल्याप भएका छन्। यो ओभरल्याप धेरै ठूलो भएको भए, बाउन्डिङ बक्सहरूले एउटै वस्तु जनाउन सक्थे। वस्तुहरू सही रूपमा गणना गर्न, उल्लेखनीय रूपमा ओभरल्याप भएका बक्सहरूलाई बेवास्ता गर्नुपर्छ।

### कार्य - ओभरल्यापलाई बेवास्ता गरेर स्टक गणना गर्नुहोस्

1. आफ्नो `stock-counter` परियोजना खोल्नुहोस्, यदि यो पहिले नै खुला छैन भने।

1. यसको माथि `processPredictions` फङ्सनमा, निम्न कोड थप्नुहोस्:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    यसले बाउन्डिङ बक्सहरूलाई एउटै वस्तु मान्नुअघि स्वीकार्य हुने ओभरल्यापको प्रतिशत परिभाषित गर्छ। 0.20 ले 20% ओभरल्याप जनाउँछ।

1. यसको तल र `processPredictions` फङ्सनको माथि, दुई आयतबीचको ओभरल्याप गणना गर्न निम्न कोड थप्नुहोस्:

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

    यो कोडले छविका बिन्दुहरू भण्डारण गर्न एउटा `Point` struct परिभाषित गर्छ, र `Rect` माथिल्लो बायाँ र तल्लो दायाँ निर्देशाङ्क प्रयोग गरेर आयत परिभाषित गर्न अर्को `area` struct परिभाषित गर्छ। त्यसपछि यसले माथिल्लो बायाँ र तल्लो दायाँ निर्देशाङ्कबाट आयतको क्षेत्रफल गणना गर्ने एउटा फङ्सन परिभाषित गर्छ।

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. यसको तल `overlappingArea` फङ्सनमा, बाउन्डिङ बक्सलाई एउटा `Rect`:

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

    मा रूपान्तरण गर्ने फङ्सन घोषणा गर्नुहोस्। यसले वस्तु पहिचानकर्ताबाट एउटा भविष्यवाणी लिन्छ, बाउन्डिङ बक्स निकाल्छ र त्यसका मानहरू प्रयोग गरेर आयत परिभाषित गर्छ। दायाँ किनारा बायाँ किनारामा चौडाइ जोडेर गणना गरिन्छ। तलको किनारा माथि उचाइ जोडेर गणना गरिन्छ।

1. भविष्यवाणीहरूलाई एकअर्कासँग तुलना गर्नुपर्छ। यदि दुई भविष्यवाणीबीचको ओभरल्याप तोकिएको सीमाभन्दा बढी छ भने, तीमध्ये एउटालाई हटाउनुपर्छ। ओभरल्यापको सीमा प्रतिशतमा हुन्छ, त्यसैले ओभरल्यापले बाउन्डिङ बक्सको दिइएको प्रतिशत नाघेको छ कि छैन जाँच्न यसलाई सबैभन्दा सानो बाउन्डिङ बक्सको आकारले गुणा गर्नुपर्छ—पूरै छविको दिइएको प्रतिशतले होइन। सुरुमा `processPredictions` फङ्सनभित्रको सामग्री हटाउनुहोस्।

1. खाली `processPredictions` फङ्सनमा निम्न कोड थप्नुहोस्:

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

    यो कोडले ओभरल्याप नभएका भविष्यवाणीहरू भण्डारण गर्न भेक्टर घोषणा गर्छ। त्यसपछि यसले सबै भविष्यवाणीहरूमा लूप चलाउँछ र बाउन्डिङ बक्सबाट एउटा `Rect` बनाउँछ।

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. त्यसपछि, सफल भएका भविष्यवाणीहरूको विवरण सिरियल मनिटरमा पठाउन निम्न कोड थप्नुहोस्:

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

    यो कोडले सफल भएका भविष्यवाणीहरूमा लूप चलाउँछ र तिनका विवरणहरू सिरियल मनिटरमा प्रिन्ट गर्छ।

1. यसको तल, गणना गरिएका वस्तुहरूको संख्या सिरियल मनिटरमा प्रिन्ट गर्न कोड थप्नुहोस्:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    त्यसपछि स्टकको स्तर कम हुँदा सूचना दिन यो डेटा IoT सेवामा पठाउन सकिन्छ।

1. आफ्नो कोड अपलोड गरेर चलाउनुहोस्। क्यामेरालाई शेल्फमा भएका वस्तुहरूतर्फ फर्काएर C बटन थिच्नुहोस्। `overlap_threshold` मान समायोजन गरेर कुन भविष्यवाणीहरू बेवास्ता गरिन्छन् हेर्नुहोस्।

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

> 💁 तपाईंले यो कोड [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको स्टक गणना गर्ने प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
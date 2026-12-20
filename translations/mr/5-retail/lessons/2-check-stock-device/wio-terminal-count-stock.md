# तुमच्या IoT डिव्हाइसवरून साठ्याची मोजणी करा - Wio Terminal

अंदाज आणि त्यांच्या बाउंडिंग बॉक्सचा वापर करून प्रतिमेतील साठ्याची मोजणी करता येते.

## साठ्याची मोजणी करा

![प्रत्येक डब्याभोवती बाउंडिंग बॉक्स असलेले टोमॅटो पेस्टचे 4 डबे](../../../../../translated_images/mr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

वरील प्रतिमेत बाउंडिंग बॉक्स थोडे एकमेकांवर आलेले आहेत. हे आच्छादन खूप जास्त असल्यास, बाउंडिंग बॉक्स एकाच वस्तूचे असू शकतात. वस्तूंची अचूक मोजणी करण्यासाठी, लक्षणीय आच्छादन असलेल्या बॉक्सकडे दुर्लक्ष करणे आवश्यक आहे.

### कार्य - आच्छादनाकडे दुर्लक्ष करून साठ्याची मोजणी करा

1. तुमचा `stock-counter` प्रकल्प आधीच उघडलेला नसल्यास तो उघडा.

1. च्या वर `processPredictions` फंक्शनमध्ये, पुढील कोड जोडा:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    यामध्ये बाउंडिंग बॉक्स एकाच वस्तूचे मानण्यापूर्वी किती टक्के आच्छादन मान्य आहे हे निश्चित केले आहे. 0.20 म्हणजे 20% आच्छादन.

1. याच्या खाली आणि `processPredictions` फंक्शनच्या वर, दोन आयतांमधील आच्छादन मोजण्यासाठी पुढील कोड जोडा:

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

    हा कोड `Point` प्रतिमेवरील बिंदू साठवण्यासाठी एक struct परिभाषित करतो आणि `Rect` वरच्या डाव्या व खालच्या उजव्या निर्देशांकांचा वापर करून आयत परिभाषित करण्यासाठी एक struct परिभाषित करतो. त्यानंतर, वरच्या डाव्या व खालच्या उजव्या निर्देशांकांवरून आयताचे क्षेत्रफळ मोजणारे एक `area` फंक्शन परिभाषित करतो.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. च्या खाली `overlappingArea` फंक्शनमध्ये, बाउंडिंग बॉक्सचे रूपांतर `Rect`:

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

    यामध्ये ऑब्जेक्ट डिटेक्टरकडून एक अंदाज घेतला जातो, बाउंडिंग बॉक्स काढला जातो आणि बाउंडिंग बॉक्समधील मूल्यांचा वापर करून आयत परिभाषित केला जातो. उजवी बाजू डाव्या बाजूला रुंदी जोडून मोजली जाते. खालची बाजू वरच्या बाजूला उंची जोडून मोजली जाते.

1. अंदाजांची एकमेकांशी तुलना करणे आवश्यक आहे; दोन अंदाजांमधील आच्छादन मर्यादेपेक्षा जास्त असल्यास, त्यांपैकी एक हटवणे आवश्यक आहे. आच्छादनाची मर्यादा टक्केवारीत असल्याने, दिलेली टक्केवारी संपूर्ण प्रतिमेची नसून बाउंडिंग बॉक्सच्या दिलेल्या टक्केवारीपेक्षा आच्छादन जास्त आहे का हे तपासण्यासाठी तिचा सर्वात लहान बाउंडिंग बॉक्सच्या आकाराने गुणाकार करणे आवश्यक आहे. सुरुवात करण्यासाठी, `processPredictions` फंक्शनमधील मजकूर हटवा.

1. रिकाम्या `processPredictions` फंक्शनमध्ये पुढील कोड जोडा:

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

    हा कोड आच्छादन नसलेले अंदाज साठवण्यासाठी एक vector घोषित करतो. त्यानंतर, सर्व अंदाजांमधून लूप चालवून बाउंडिंग बॉक्समधून एक `Rect` तयार करतो.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. यानंतर, पास झालेल्या अंदाजांचे तपशील सीरियल मॉनिटरवर पाठवण्यासाठी पुढील कोड जोडा:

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

    हा कोड पास झालेल्या अंदाजांमधून लूप चालवतो आणि त्यांचे तपशील सीरियल मॉनिटरवर प्रिंट करतो.

1. याच्या खाली, मोजलेल्या वस्तूंची संख्या सीरियल मॉनिटरवर प्रिंट करण्यासाठी कोड जोडा:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    साठ्याची पातळी कमी असल्यास सूचना देण्यासाठी हे IoT सेवेकडे पाठवता येईल.

1. तुमचा कोड अपलोड करून चालवा. कॅमेरा शेल्फवरील वस्तूंकडे रोखा आणि C बटण दाबा. अंदाजांकडे दुर्लक्ष होत आहे हे पाहण्यासाठी `overlap_threshold` मूल्य बदलून पाहा.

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

> 💁 हा कोड तुम्हाला [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुमचा साठा मोजणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
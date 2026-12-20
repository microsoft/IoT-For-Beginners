# உங்கள் IoT சாதனத்திலிருந்து இருப்புப் பொருட்களைக் கணக்கிடுங்கள் - Wio Terminal

கணிப்புகளையும் அவற்றின் எல்லைப் பெட்டிகளையும் இணைத்துப் பயன்படுத்தி, ஒரு படத்தில் உள்ள இருப்புப் பொருட்களைக் கணக்கிடலாம்.

## இருப்புப் பொருட்களைக் கணக்கிடுதல்

![ஒவ்வொரு டின்னையும் சுற்றி எல்லைப் பெட்டிகள் உள்ள 4 தக்காளி விழுது டின்கள்](../../../../../translated_images/ta/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

மேலே காட்டப்பட்டுள்ள படத்தில், எல்லைப் பெட்டிகள் சிறிதளவு ஒன்றுடன் ஒன்று ஒட்டியுள்ளன. இந்த ஒட்டுதல் அதிகமாக இருந்தால், எல்லைப் பெட்டிகள் ஒரே பொருளைக் குறிக்கக்கூடும். பொருட்களைச் சரியாகக் கணக்கிட, கணிசமாக ஒன்றுடன் ஒன்று ஒட்டும் பெட்டிகளைப் புறக்கணிக்க வேண்டும்.

### பணி - ஒட்டுதலைப் புறக்கணித்து இருப்புப் பொருட்களைக் கணக்கிடுதல்

1. உங்கள் `stock-counter` திட்டம் ஏற்கனவே திறக்கப்படவில்லை என்றால், அதைத் திறக்கவும்.

1. இதற்கு மேலே `processPredictions` செயல்பாட்டில், பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    எல்லைப் பெட்டிகள் ஒரே பொருளாகக் கருதப்படுவதற்கு முன் அனுமதிக்கப்படும் ஒட்டுதலின் சதவீதத்தை இது வரையறுக்கிறது. 0.20 என்பது 20% ஒட்டுதலைக் குறிக்கிறது.

1. இதற்குக் கீழேயும், `processPredictions` செயல்பாட்டிற்கு மேலேயும், இரண்டு செவ்வகங்களுக்கு இடையிலான ஒட்டுதலைக் கணக்கிட பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு ஒரு `Point` படத்தில் உள்ள புள்ளிகளைச் சேமிக்க struct-ஐயும், மேலும் ஒரு `Rect` மேல் இடது மற்றும் கீழ் வலது ஆயத்தொலைவுகளைப் பயன்படுத்தி ஒரு செவ்வகத்தை வரையறுக்கும் struct-ஐயும் வரையறுக்கிறது. பின்னர், மேல் இடது மற்றும் கீழ் வலது ஆயத்தொலைவுகளிலிருந்து செவ்வகத்தின் பரப்பளவைக் கணக்கிடும் ஒரு `area` செயல்பாட்டை வரையறுக்கிறது.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. இதற்குக் கீழே `overlappingArea` செயல்பாட்டில், எல்லைப் பெட்டியை `Rect`:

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

    ஆக மாற்றும் செயல்பாட்டை அறிவிக்கவும். இது பொருள் கண்டறியும் கருவியிலிருந்து ஒரு கணிப்பைப் பெற்று, எல்லைப் பெட்டியைப் பிரித்தெடுத்து, அதன் மதிப்புகளைப் பயன்படுத்தி ஒரு செவ்வகத்தை வரையறுக்கிறது. வலது பக்கம் என்பது இடது பக்கத்துடன் அகலத்தைக் கூட்டிக் கணக்கிடப்படுகிறது. கீழ்ப்பக்கம் என்பது மேற்பக்கத்துடன் உயரத்தைக் கூட்டிக் கணக்கிடப்படுகிறது.

1. கணிப்புகள் ஒன்றுடன் ஒன்று ஒப்பிடப்பட வேண்டும்; இரண்டு கணிப்புகள் வரம்பை விட அதிகமாக ஒட்டினால், அவற்றில் ஒன்றை நீக்க வேண்டும். ஒட்டுதல் வரம்பு ஒரு சதவீதமாக இருப்பதால், ஒட்டுதல் எல்லைப் பெட்டியின் குறிப்பிட்ட சதவீதத்தை மீறுகிறதா என்பதைச் சரிபார்க்க, அது மிகச்சிறிய எல்லைப் பெட்டியின் அளவால் பெருக்கப்பட வேண்டும்; முழுப் படத்தின் குறிப்பிட்ட சதவீதத்தால் அல்ல. முதலில் `processPredictions` செயல்பாட்டின் உள்ளடக்கத்தை நீக்கவும்.

1. காலியாக உள்ள `processPredictions` செயல்பாட்டில் பின்வருவனவற்றைச் சேர்க்கவும்:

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

    ஒன்றுடன் ஒன்று ஒட்டாத கணிப்புகளைச் சேமிக்க இந்தக் குறியீடு ஒரு vector-ஐ அறிவிக்கிறது. பின்னர், எல்லா கணிப்புகளிலும் சுழன்று, எல்லைப் பெட்டியிலிருந்து ஒரு `Rect` உருவாக்குகிறது.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. இதற்குப் பிறகு, தேர்ச்சி பெற்ற கணிப்புகளின் விவரங்களை சீரியல் மானிட்டருக்கு அனுப்ப பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு தேர்ச்சி பெற்ற கணிப்புகளில் சுழன்று, அவற்றின் விவரங்களை சீரியல் மானிட்டரில் அச்சிடுகிறது.

1. இதற்குக் கீழே, கணக்கிடப்பட்ட பொருட்களின் எண்ணிக்கையை சீரியல் மானிட்டரில் அச்சிடும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    இருப்புப் பொருட்களின் அளவு குறைவாக இருந்தால் எச்சரிக்க, இதை IoT சேவைக்கு அனுப்பலாம்.

1. உங்கள் குறியீட்டைப் பதிவேற்றி இயக்கவும். அலமாரியில் உள்ள பொருட்களை நோக்கிக் கேமராவை வைத்து C பொத்தானை அழுத்தவும். கணிப்புகள் புறக்கணிக்கப்படுவதைப் பார்க்க, `overlap_threshold` மதிப்பை மாற்றிப் பாருங்கள்.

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

> இந்தக் குறியீட்டை [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் இருப்புப் பொருட்களைக் கணக்கிடும் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
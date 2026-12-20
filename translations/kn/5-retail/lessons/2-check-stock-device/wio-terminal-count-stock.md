# ನಿಮ್ಮ IoT ಸಾಧನದಿಂದ ಸ್ಟಾಕ್ ಎಣಿಸಿ - Wio Terminal

ಭವಿಷ್ಯವಾಣಿಗಳು ಮತ್ತು ಅವುಗಳ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳ ಸಂಯೋಜನೆಯನ್ನು ಬಳಸಿ ಚಿತ್ರದಲ್ಲಿನ ಸ್ಟಾಕ್ ಅನ್ನು ಎಣಿಸಬಹುದು.

## ಸ್ಟಾಕ್ ಎಣಿಸಿ

![ಪ್ರತಿಯೊಂದು ಡಬ್ಬಿಯ ಸುತ್ತಲೂ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಹೊಂದಿರುವ 4 ಟೊಮೆಟೊ ಪೇಸ್ಟ್ ಡಬ್ಬಿಗಳು](../../../../../translated_images/kn/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

ಮೇಲೆ ತೋರಿಸಿರುವ ಚಿತ್ರದಲ್ಲಿ, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳು ಸ್ವಲ್ಪ ಅತಿಕ್ರಮಿಸುತ್ತವೆ. ಈ ಅತಿಕ್ರಮಣವು ಹೆಚ್ಚು ದೊಡ್ಡದಾಗಿದ್ದರೆ, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳು ಒಂದೇ ವಸ್ತುವನ್ನು ಸೂಚಿಸಬಹುದು. ವಸ್ತುಗಳನ್ನು ಸರಿಯಾಗಿ ಎಣಿಸಲು, ಗಮನಾರ್ಹವಾಗಿ ಅತಿಕ್ರಮಿಸುವ ಬಾಕ್ಸ್‌ಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಕು.

### ಕಾರ್ಯ - ಅತಿಕ್ರಮಣವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಸ್ಟಾಕ್ ಎಣಿಸಿ

1. ನಿಮ್ಮ `stock-counter` ಯೋಜನೆಯನ್ನು ಈಗಾಗಲೇ ತೆರೆಯದಿದ್ದರೆ ತೆರೆಯಿರಿ.

1. ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ `processPredictions` ಫಂಕ್ಷನ್‌ಗೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಒಂದೇ ವಸ್ತುವೆಂದು ಪರಿಗಣಿಸುವ ಮೊದಲು ಅನುಮತಿಸಲಾದ ಅತಿಕ್ರಮಣದ ಶೇಕಡಾವಾರು ಪ್ರಮಾಣವನ್ನು ಇದು ನಿರ್ಧರಿಸುತ್ತದೆ. 0.20 ಎಂದರೆ 20% ಅತಿಕ್ರಮಣ.

1. ಇದರ ಕೆಳಗೆ ಮತ್ತು `processPredictions` ಫಂಕ್ಷನ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ, ಎರಡು ಆಯತಗಳ ನಡುವಿನ ಅತಿಕ್ರಮಣವನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಒಂದು `Point` ಚಿತ್ರದಲ್ಲಿನ ಬಿಂದುಗಳನ್ನು ಸಂಗ್ರಹಿಸಲು struct ಅನ್ನು ಮತ್ತು ಒಂದು `Rect` ಮೇಲಿನ ಎಡ ಮತ್ತು ಕೆಳಗಿನ ಬಲ ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಬಳಸಿ ಆಯತವನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುವ struct ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ನಂತರ ಅದು ಒಂದು `area` ಮೇಲಿನ ಎಡ ಮತ್ತು ಕೆಳಗಿನ ಬಲ ನಿರ್ದೇಶಾಂಕಗಳಿಂದ ಆಯತದ ವಿಸ್ತೀರ್ಣವನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡುವ ಫಂಕ್ಷನ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. ಇದರ ಕೆಳಗೆ `overlappingArea` ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್ ಅನ್ನು ಆಯತವಾಗಿ ಪರಿವರ್ತಿಸುವ ಫಂಕ್ಷನ್ ಅನ್ನು ಘೋಷಿಸಿ: `Rect`:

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

    ಇದು ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್‌ನಿಂದ ಭವಿಷ್ಯವಾಣಿಯನ್ನು ತೆಗೆದುಕೊಂಡು, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್ ಅನ್ನು ಹೊರತೆಗೆಯುತ್ತದೆ ಮತ್ತು ಅದರ ಮೌಲ್ಯಗಳನ್ನು ಬಳಸಿ ಆಯತವನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುತ್ತದೆ. ಎಡಭಾಗಕ್ಕೆ ಅಗಲವನ್ನು ಸೇರಿಸಿ ಬಲಭಾಗವನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗುತ್ತದೆ. ಮೇಲ್ಭಾಗಕ್ಕೆ ಎತ್ತರವನ್ನು ಸೇರಿಸಿ ಕೆಳಭಾಗವನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗುತ್ತದೆ.

1. ಭವಿಷ್ಯವಾಣಿಗಳನ್ನು ಒಂದಕ್ಕೊಂದು ಹೋಲಿಸಬೇಕು; 2 ಭವಿಷ್ಯವಾಣಿಗಳು ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿನ ಪ್ರಮಾಣದಲ್ಲಿ ಅತಿಕ್ರಮಿಸಿದರೆ, ಅವುಗಳಲ್ಲಿ ಒಂದನ್ನು ಅಳಿಸಬೇಕು. ಅತಿಕ್ರಮಣದ ಮಿತಿಯು ಶೇಕಡಾವಾರು ಪ್ರಮಾಣವಾಗಿರುವುದರಿಂದ, ಅತಿಕ್ರಮಣವು ಇಡೀ ಚಿತ್ರದ ನಿರ್ದಿಷ್ಟ ಶೇಕಡಾವಾರು ಪ್ರಮಾಣವನ್ನಲ್ಲ, ಚಿಕ್ಕ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ನ ನಿರ್ದಿಷ್ಟ ಶೇಕಡಾವಾರು ಪ್ರಮಾಣವನ್ನು ಮೀರಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಲು ಅದನ್ನು ಚಿಕ್ಕ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ನ ಗಾತ್ರದಿಂದ ಗುಣಿಸಬೇಕು. ಮೊದಲು ಇದರಲ್ಲಿರುವ ವಿಷಯವನ್ನು ಅಳಿಸಿ `processPredictions` ಫಂಕ್ಷನ್.

1. ಖಾಲಿ `processPredictions` ಫಂಕ್ಷನ್‌ಗೆ ಕೆಳಗಿನವುಗಳನ್ನು ಸೇರಿಸಿ:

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

    ಅತಿಕ್ರಮಿಸದ ಭವಿಷ್ಯವಾಣಿಗಳನ್ನು ಸಂಗ್ರಹಿಸಲು ಈ ಕೋಡ್ ವೆಕ್ಟರ್ ಅನ್ನು ಘೋಷಿಸುತ್ತದೆ. ನಂತರ ಅದು ಎಲ್ಲಾ ಭವಿಷ್ಯವಾಣಿಗಳ ಮೂಲಕ ಲೂಪ್ ಮಾಡಿ, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ನಿಂದ ಒಂದು `Rect` ಅನ್ನು ರಚಿಸುತ್ತದೆ.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ಇದರ ನಂತರ, ಅಂಗೀಕರಿಸಲಾದ ಭವಿಷ್ಯವಾಣಿಗಳ ವಿವರಗಳನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ಗೆ ಕಳುಹಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಅಂಗೀಕರಿಸಲಾದ ಭವಿಷ್ಯವಾಣಿಗಳ ಮೂಲಕ ಲೂಪ್ ಮಾಡಿ, ಅವುಗಳ ವಿವರಗಳನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಮುದ್ರಿಸುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, ಎಣಿಸಿದ ವಸ್ತುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಮುದ್ರಿಸಲು ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    ಸ್ಟಾಕ್ ಮಟ್ಟಗಳು ಕಡಿಮೆಯಿದ್ದರೆ ಎಚ್ಚರಿಸಲು ಇದನ್ನು IoT ಸೇವೆಗೆ ಕಳುಹಿಸಬಹುದು.

1. ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ರನ್ ಮಾಡಿ. ಕ್ಯಾಮೆರಾವನ್ನು ಶೆಲ್ಫ್‌ನಲ್ಲಿರುವ ವಸ್ತುಗಳ ಕಡೆಗೆ ತೋರಿಸಿ C ಬಟನ್ ಒತ್ತಿ. ಭವಿಷ್ಯವಾಣಿಗಳು ನಿರ್ಲಕ್ಷಿಸಲ್ಪಡುವುದನ್ನು ನೋಡಲು `overlap_threshold` ಮೌಲ್ಯವನ್ನು ಹೊಂದಿಸಿ ನೋಡಿ.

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

> ಈ ಕೋಡ್ ಅನ್ನು [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಸ್ಟಾಕ್ ಎಣಿಕೆ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
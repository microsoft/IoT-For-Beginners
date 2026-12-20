# ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਸਟਾਕ ਗਿਣੋ - Wio Terminal

ਭਵਿੱਖਬਾਣੀਆਂ ਅਤੇ ਉਹਨਾਂ ਦੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਦੇ ਸੁਮੇਲ ਦੀ ਵਰਤੋਂ ਚਿੱਤਰ ਵਿੱਚ ਸਟਾਕ ਗਿਣਨ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।

## ਸਟਾਕ ਗਿਣੋ

![ਹਰੇਕ ਡੱਬੇ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਵਾਲੇ ਟਮਾਟਰ ਪੇਸਟ ਦੇ 4 ਡੱਬੇ](../../../../../translated_images/pa/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

ਉੱਪਰ ਦਿਖਾਏ ਚਿੱਤਰ ਵਿੱਚ, ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਥੋੜ੍ਹੇ ਜਿਹੇ ਇੱਕ-ਦੂਜੇ ਉੱਤੇ ਆ ਰਹੇ ਹਨ। ਜੇ ਇਹ ਓਵਰਲੈਪ ਕਾਫ਼ੀ ਵੱਡਾ ਹੁੰਦਾ, ਤਾਂ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਇੱਕੋ ਵਸਤੂ ਨੂੰ ਦਰਸਾ ਸਕਦੇ ਸਨ। ਵਸਤੂਆਂ ਨੂੰ ਸਹੀ ਢੰਗ ਨਾਲ ਗਿਣਨ ਲਈ, ਤੁਹਾਨੂੰ ਵੱਡੇ ਓਵਰਲੈਪ ਵਾਲੇ ਬਾਕਸਾਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਨਾ ਪਵੇਗਾ।

### ਕੰਮ - ਓਵਰਲੈਪ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਕੇ ਸਟਾਕ ਗਿਣੋ

1. ਆਪਣਾ ਖੋਲ੍ਹੋ `stock-counter` ਪ੍ਰੋਜੈਕਟ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਇਸ ਤੋਂ ਉੱਪਰ `processPredictions` ਫੰਕਸ਼ਨ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    ਇਹ ਉਹ ਪ੍ਰਤੀਸ਼ਤ ਓਵਰਲੈਪ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ ਜਿਸ ਤੱਕ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਨੂੰ ਇੱਕੋ ਵਸਤੂ ਨਹੀਂ ਮੰਨਿਆ ਜਾਵੇਗਾ। 0.20 ਦਾ ਮਤਲਬ 20% ਓਵਰਲੈਪ ਹੈ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਅਤੇ `processPredictions` ਫੰਕਸ਼ਨ ਤੋਂ ਉੱਪਰ, ਦੋ ਆਇਤਾਂ ਵਿਚਕਾਰ ਓਵਰਲੈਪ ਦੀ ਗਣਨਾ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਕੋਡ ਇੱਕ `Point` struct ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ ਚਿੱਤਰ ਉੱਤੇ ਬਿੰਦੂ ਸਟੋਰ ਕਰਨ ਲਈ ਹੈ, ਅਤੇ ਇੱਕ `Rect` struct ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ ਉੱਪਰਲੇ ਖੱਬੇ ਅਤੇ ਹੇਠਲੇ ਸੱਜੇ ਕੋਆਰਡੀਨੇਟ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਇਤ ਬਣਾਉਣ ਲਈ ਹੈ। ਫਿਰ ਇਹ ਇੱਕ `area` ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ ਉੱਪਰਲੇ ਖੱਬੇ ਅਤੇ ਹੇਠਲੇ ਸੱਜੇ ਕੋਆਰਡੀਨੇਟ ਤੋਂ ਆਇਤ ਦੇ ਖੇਤਰਫਲ ਦੀ ਗਣਨਾ ਕਰਦਾ ਹੈ।

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. ਇਸ ਤੋਂ ਹੇਠਾਂ `overlappingArea` ਫੰਕਸ਼ਨ, ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਨੂੰ ਇੱਕ `Rect`:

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

    ਵਿੱਚ ਬਦਲਣ ਲਈ ਫੰਕਸ਼ਨ ਘੋਸ਼ਿਤ ਕਰੋ। ਇਹ ਆਬਜੈਕਟ ਡਿਟੈਕਟਰ ਤੋਂ ਭਵਿੱਖਬਾਣੀ ਲੈਂਦਾ ਹੈ, ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਕੱਢਦਾ ਹੈ ਅਤੇ ਆਇਤ ਨਿਰਧਾਰਤ ਕਰਨ ਲਈ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦੀਆਂ ਕਦਰਾਂ ਵਰਤਦਾ ਹੈ। ਸੱਜੇ ਪਾਸੇ ਦੀ ਗਣਨਾ ਖੱਬੇ ਪਾਸੇ ਵਿੱਚ ਚੌੜਾਈ ਜੋੜ ਕੇ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਹੇਠਲੇ ਪਾਸੇ ਦੀ ਗਣਨਾ ਉੱਪਰਲੇ ਪਾਸੇ ਵਿੱਚ ਉਚਾਈ ਜੋੜ ਕੇ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।

1. ਭਵਿੱਖਬਾਣੀਆਂ ਦੀ ਇੱਕ-ਦੂਜੇ ਨਾਲ ਤੁਲਨਾ ਕਰਨੀ ਲੋੜੀਂਦੀ ਹੈ, ਅਤੇ ਜੇ 2 ਭਵਿੱਖਬਾਣੀਆਂ ਦਾ ਓਵਰਲੈਪ ਨਿਰਧਾਰਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਹੋਵੇ, ਤਾਂ ਉਹਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਨੂੰ ਮਿਟਾਉਣਾ ਲੋੜੀਂਦਾ ਹੈ। ਓਵਰਲੈਪ ਦੀ ਸੀਮਾ ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਹੈ, ਇਸ ਲਈ ਇਸਨੂੰ ਸਭ ਤੋਂ ਛੋਟੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦੇ ਆਕਾਰ ਨਾਲ ਗੁਣਾ ਕਰਨਾ ਪਵੇਗਾ, ਤਾਂ ਜੋ ਜਾਂਚਿਆ ਜਾ ਸਕੇ ਕਿ ਓਵਰਲੈਪ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦੇ ਦਿੱਤੇ ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ ਵੱਧ ਹੈ, ਨਾ ਕਿ ਪੂਰੇ ਚਿੱਤਰ ਦੇ ਦਿੱਤੇ ਪ੍ਰਤੀਸ਼ਤ ਤੋਂ। ਸ਼ੁਰੂ ਕਰਨ ਲਈ, `processPredictions` ਫੰਕਸ਼ਨ ਦੀ ਸਮੱਗਰੀ ਮਿਟਾਓ।

1. ਖਾਲੀ `processPredictions` ਫੰਕਸ਼ਨ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਕੋਡ ਉਹਨਾਂ ਭਵਿੱਖਬਾਣੀਆਂ ਨੂੰ ਸਟੋਰ ਕਰਨ ਲਈ ਇੱਕ ਵੈਕਟਰ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਓਵਰਲੈਪ ਨਹੀਂ ਹੁੰਦਾ। ਫਿਰ ਇਹ ਸਾਰੀਆਂ ਭਵਿੱਖਬਾਣੀਆਂ ਉੱਤੇ ਲੂਪ ਕਰਦਾ ਹੈ ਅਤੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਤੋਂ ਇੱਕ `Rect` ਬਣਾਉਂਦਾ ਹੈ।

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ਇਸ ਤੋਂ ਬਾਅਦ, ਪਾਸ ਹੋਈਆਂ ਭਵਿੱਖਬਾਣੀਆਂ ਦੇ ਵੇਰਵੇ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਨੂੰ ਭੇਜਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਕੋਡ ਪਾਸ ਹੋਈਆਂ ਭਵਿੱਖਬਾਣੀਆਂ ਉੱਤੇ ਲੂਪ ਕਰਦਾ ਹੈ ਅਤੇ ਉਹਨਾਂ ਦੇ ਵੇਰਵੇ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਉੱਤੇ ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਗਿਣੀਆਂ ਗਈਆਂ ਚੀਜ਼ਾਂ ਦੀ ਗਿਣਤੀ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਉੱਤੇ ਪ੍ਰਿੰਟ ਕਰਨ ਲਈ ਕੋਡ ਜੋੜੋ:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    ਫਿਰ ਘੱਟ ਸਟਾਕ ਪੱਧਰ ਹੋਣ 'ਤੇ ਸੂਚਨਾ ਦੇਣ ਲਈ ਇਸਨੂੰ IoT ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਜਾ ਸਕਦਾ ਹੈ।

1. ਆਪਣਾ ਕੋਡ ਅੱਪਲੋਡ ਕਰਕੇ ਚਲਾਓ। ਕੈਮਰਾ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਪਈਆਂ ਵਸਤੂਆਂ ਵੱਲ ਕਰੋ ਅਤੇ C ਬਟਨ ਦਬਾਓ। `overlap_threshold` ਕਦਰ ਬਦਲ ਕੇ ਵੇਖੋ ਕਿ ਭਵਿੱਖਬਾਣੀਆਂ ਨੂੰ ਕਿਵੇਂ ਅਣਡਿੱਠਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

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

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ਫੋਲਡਰ।

😀 ਤੁਹਾਡਾ ਸਟਾਕ ਗਿਣਨ ਵਾਲਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
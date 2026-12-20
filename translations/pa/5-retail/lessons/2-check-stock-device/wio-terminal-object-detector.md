# ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਆਪਣੇ ਆਬਜੈਕਟ ਡਿਟੈਕਟਰ ਨੂੰ ਕਾਲ ਕਰੋ - Wio Terminal

ਤੁਹਾਡਾ ਆਬਜੈਕਟ ਡਿਟੈਕਟਰ ਪ੍ਰਕਾਸ਼ਿਤ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਤੁਹਾਡੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ।

## ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਪ੍ਰੋਜੈਕਟ ਕਾਪੀ ਕਰੋ

ਤੁਹਾਡੇ ਸਟਾਕ ਡਿਟੈਕਟਰ ਦਾ ਜ਼ਿਆਦਾਤਰ ਹਿੱਸਾ ਉਸੇ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਵਰਗਾ ਹੈ ਜੋ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਬਣਾਇਆ ਸੀ।

### ਕਾਰਜ - ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਪ੍ਰੋਜੈਕਟ ਕਾਪੀ ਕਰੋ

1. ਨਿਰਮਾਣ ਪ੍ਰੋਜੈਕਟ ਦੇ [ਪਾਠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    ਕਦਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰਦੇ ਹੋਏ, ਆਪਣੇ ArduCam ਨੂੰ Wio Terminal ਨਾਲ ਜੋੜੋ। ਤੁਸੀਂ ਕੈਮਰੇ ਨੂੰ ਇੱਕੋ ਥਾਂ 'ਤੇ ਟਿਕਾਉਣਾ ਵੀ ਚਾਹ ਸਕਦੇ ਹੋ, ਉਦਾਹਰਨ ਲਈ, ਕੇਬਲ ਨੂੰ ਕਿਸੇ ਡੱਬੇ ਜਾਂ ਕੈਨ ਉੱਤੇ ਲਟਕਾ ਕੇ, ਜਾਂ ਦੋ-ਪਾਸੀ ਟੇਪ ਨਾਲ ਕੈਮਰੇ ਨੂੰ ਡੱਬੇ ਨਾਲ ਚਿਪਕਾ ਕੇ।

1. PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਬਿਲਕੁਲ ਨਵਾਂ Wio Terminal ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ। ਇਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ ਰੱਖੋ `stock-counter`.

1. ਦੇ ਕਦਮ ਦੁਹਰਾਓ [ਨਿਰਮਾਣ ਪ੍ਰੋਜੈਕਟ ਦੇ ਪਾਠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ਕੈਮਰੇ ਤੋਂ ਤਸਵੀਰਾਂ ਕੈਪਚਰ ਕਰਨ ਲਈ।

1. ਦੇ ਕਦਮ ਦੁਹਰਾਓ [ਨਿਰਮਾਣ ਪ੍ਰੋਜੈਕਟ ਦੇ ਪਾਠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ। ਇਸ ਕੋਡ ਦਾ ਜ਼ਿਆਦਾਤਰ ਹਿੱਸਾ ਆਬਜੈਕਟਾਂ ਦਾ ਪਤਾ ਲਗਾਉਣ ਲਈ ਮੁੜ ਵਰਤਿਆ ਜਾਵੇਗਾ।

## ਕੋਡ ਨੂੰ ਵਰਗੀਕਰਤਾ ਤੋਂ ਚਿੱਤਰ ਡਿਟੈਕਟਰ ਵਿੱਚ ਬਦਲੋ

ਤਸਵੀਰਾਂ ਦਾ ਵਰਗੀਕਰਣ ਕਰਨ ਲਈ ਵਰਤਿਆ ਗਿਆ ਕੋਡ, ਆਬਜੈਕਟਾਂ ਦਾ ਪਤਾ ਲਗਾਉਣ ਵਾਲੇ ਕੋਡ ਨਾਲ ਬਹੁਤ ਮਿਲਦਾ-ਜੁਲਦਾ ਹੈ। ਮੁੱਖ ਫ਼ਰਕ ਉਹ URL ਹੈ ਜਿਸਨੂੰ ਕਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ ਜੋ ਤੁਸੀਂ Custom Vision ਤੋਂ ਪ੍ਰਾਪਤ ਕੀਤਾ ਸੀ, ਅਤੇ ਕਾਲ ਦੇ ਨਤੀਜੇ ਹਨ।

### ਕਾਰਜ - ਕੋਡ ਨੂੰ ਵਰਗੀਕਰਤਾ ਤੋਂ ਚਿੱਤਰ ਡਿਟੈਕਟਰ ਵਿੱਚ ਬਦਲੋ

1. ਹੇਠਾਂ ਦਿੱਤਾ include directive `main.cpp` ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ ਜੋੜੋ:

    ```cpp
    #include <vector>
    ```

1. ਦਾ ਨਾਮ ਬਦਲੋ `classifyImage` ਫੰਕਸ਼ਨ ਦਾ ਨਾਮ ਇਹ ਰੱਖੋ `detectStock`, ਫੰਕਸ਼ਨ ਦੇ ਨਾਮ ਅਤੇ `buttonPressed` ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੀਤੀ ਕਾਲ ਦੋਵਾਂ ਦਾ।

1. ਤੋਂ ਉੱਪਰ `detectStock` ਫੰਕਸ਼ਨ, ਘੱਟ ਸੰਭਾਵਨਾ ਵਾਲੀਆਂ ਪਛਾਣਾਂ ਨੂੰ ਹਟਾਉਣ ਲਈ ਇੱਕ ਥ੍ਰੈਸ਼ਹੋਲਡ ਘੋਸ਼ਿਤ ਕਰੋ:

    ```cpp
    const float threshold = 0.3f;
    ```

    ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦੇ ਉਲਟ, ਜੋ ਹਰੇਕ ਟੈਗ ਲਈ ਸਿਰਫ਼ ਇੱਕ ਨਤੀਜਾ ਵਾਪਸ ਕਰਦਾ ਹੈ, ਆਬਜੈਕਟ ਡਿਟੈਕਟਰ ਕਈ ਨਤੀਜੇ ਵਾਪਸ ਕਰੇਗਾ, ਇਸ ਲਈ ਘੱਟ ਸੰਭਾਵਨਾ ਵਾਲੇ ਸਾਰੇ ਨਤੀਜਿਆਂ ਨੂੰ ਹਟਾਉਣ ਦੀ ਲੋੜ ਹੈ।

1. ਤੋਂ ਉੱਪਰ `detectStock` ਫੰਕਸ਼ਨ, ਪਛਾਣਾਂ ਨੂੰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਇੱਕ ਫੰਕਸ਼ਨ ਘੋਸ਼ਿਤ ਕਰੋ:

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

    ਇਹ ਪਛਾਣਾਂ ਦੀ ਇੱਕ ਸੂਚੀ ਲੈਂਦਾ ਹੈ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ 'ਤੇ ਦਿਖਾਉਂਦਾ ਹੈ।

1. ਵਿੱਚ `detectStock` ਫੰਕਸ਼ਨ, ਦੇ ਅੰਦਰਲੀ ਸਮੱਗਰੀ ਨੂੰ ਬਦਲੋ `for` ਉਸ ਲੂਪ ਨੂੰ, ਜੋ ਪਛਾਣਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ, ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ:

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

    ਇਹ ਪਛਾਣਾਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ ਅਤੇ ਸੰਭਾਵਨਾ ਦੀ ਥ੍ਰੈਸ਼ਹੋਲਡ ਨਾਲ ਤੁਲਨਾ ਕਰਦਾ ਹੈ। ਉਹ ਸਾਰੀਆਂ ਪਛਾਣਾਂ ਜਿਨ੍ਹਾਂ ਦੀ ਸੰਭਾਵਨਾ ਥ੍ਰੈਸ਼ਹੋਲਡ ਤੋਂ ਵੱਧ ਹੈ, ਇੱਕ `list` ਵਿੱਚ ਜੋੜੀਆਂ ਜਾਂਦੀਆਂ ਹਨ ਅਤੇ `processPredictions` ਫੰਕਸ਼ਨ ਨੂੰ ਭੇਜੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।

1. ਆਪਣਾ ਕੋਡ ਅੱਪਲੋਡ ਕਰਕੇ ਚਲਾਓ। ਕੈਮਰੇ ਨੂੰ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਪਈਆਂ ਚੀਜ਼ਾਂ ਵੱਲ ਕਰੋ ਅਤੇ C ਬਟਨ ਦਬਾਓ। ਤੁਹਾਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਨਤੀਜਾ ਦਿਖਾਈ ਦੇਵੇਗਾ:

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

    > 💁 ਤੁਹਾਨੂੰ `threshold` ਨੂੰ ਆਪਣੀਆਂ ਤਸਵੀਰਾਂ ਲਈ ਢੁਕਵੇਂ ਮੁੱਲ 'ਤੇ ਸੈੱਟ ਕਰਨ ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pa/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਸਟਾਕ ਕਾਊਂਟਰ ਪ੍ਰੋਗਰਾਮ ਸਫ਼ਲ ਰਿਹਾ!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
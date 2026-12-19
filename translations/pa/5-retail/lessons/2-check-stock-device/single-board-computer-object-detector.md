# ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਆਪਣਾ ਵਸਤੂ ਖੋਜਕ ਚਲਾਓ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਅਤੇ Raspberry Pi

ਤੁਹਾਡਾ ਵਸਤੂ ਖੋਜਕ ਪ੍ਰਕਾਸ਼ਿਤ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਤੁਹਾਡੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ।

## ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਪ੍ਰੋਜੈਕਟ ਦੀ ਨਕਲ ਕਰੋ

ਤੁਹਾਡੇ ਸਟਾਕ ਖੋਜਕ ਦਾ ਜ਼ਿਆਦਾਤਰ ਹਿੱਸਾ ਉਸ ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਵਰਗਾ ਹੀ ਹੈ ਜੋ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਬਣਾਇਆ ਸੀ।

### ਕੰਮ - ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਪ੍ਰੋਜੈਕਟ ਦੀ ਨਕਲ ਕਰੋ

1. ਇੱਕ ਫੋਲਡਰ ਬਣਾਓ ਜਿਸਦਾ ਨਾਮ `stock-counter` ਰੱਖੋ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ ਤਾਂ ਇਸਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ, ਨਹੀਂ ਤਾਂ ਆਪਣੇ Raspberry Pi ਉੱਤੇ ਬਣਾਓ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਵਰਚੁਅਲ ਵਾਤਾਵਰਨ ਸੈੱਟ ਅੱਪ ਕਰਨਾ ਯਕੀਨੀ ਬਣਾਓ।

1. ਕੈਮਰੇ ਦਾ ਹਾਰਡਵੇਅਰ ਸੈੱਟ ਅੱਪ ਕਰੋ।

    * ਜੇ ਤੁਸੀਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਹਾਨੂੰ PiCamera ਲਗਾਉਣਾ ਪਵੇਗਾ। ਤੁਸੀਂ ਕੈਮਰੇ ਨੂੰ ਇੱਕ ਥਾਂ ਉੱਤੇ ਟਿਕਾਉਣਾ ਵੀ ਚਾਹੋਗੇ, ਉਦਾਹਰਨ ਲਈ, ਕੇਬਲ ਨੂੰ ਕਿਸੇ ਡੱਬੇ ਜਾਂ ਕੈਨ ਉੱਤੇ ਲਟਕਾ ਕੇ, ਜਾਂ ਦੋ-ਪਾਸੀ ਟੇਪ ਨਾਲ ਕੈਮਰੇ ਨੂੰ ਡੱਬੇ ਉੱਤੇ ਲਗਾ ਕੇ।
    * ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਹਾਨੂੰ CounterFit ਅਤੇ CounterFit PyCamera shim ਇੰਸਟਾਲ ਕਰਨੇ ਪੈਣਗੇ। ਜੇ ਤੁਸੀਂ ਸਥਿਰ ਤਸਵੀਰਾਂ ਵਰਤਣੀਆਂ ਹਨ, ਤਾਂ ਕੁਝ ਅਜਿਹੀਆਂ ਤਸਵੀਰਾਂ ਖਿੱਚੋ ਜੋ ਤੁਹਾਡੇ ਵਸਤੂ ਖੋਜਕ ਨੇ ਹਾਲੇ ਨਹੀਂ ਵੇਖੀਆਂ। ਜੇ ਤੁਸੀਂ ਆਪਣਾ ਵੈਬਕੈਮ ਵਰਤਣਾ ਹੈ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਇਹ ਇਸ ਤਰ੍ਹਾਂ ਰੱਖਿਆ ਹੋਵੇ ਕਿ ਇਹ ਉਸ ਸਟਾਕ ਨੂੰ ਦੇਖ ਸਕੇ ਜਿਸਦੀ ਤੁਸੀਂ ਪਛਾਣ ਕਰ ਰਹੇ ਹੋ।

1. ਇਨ੍ਹਾਂ ਕਦਮਾਂ ਨੂੰ ਦੁਹਰਾਓ [ਨਿਰਮਾਣ ਪ੍ਰੋਜੈਕਟ ਦੇ ਪਾਠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ਕੈਮਰੇ ਤੋਂ ਤਸਵੀਰਾਂ ਲੈਣ ਲਈ।

1. ਇਨ੍ਹਾਂ ਕਦਮਾਂ ਨੂੰ ਦੁਹਰਾਓ [ਨਿਰਮਾਣ ਪ੍ਰੋਜੈਕਟ ਦੇ ਪਾਠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਨੂੰ ਚਲਾਉਣ ਲਈ। ਇਸ ਕੋਡ ਦਾ ਜ਼ਿਆਦਾਤਰ ਹਿੱਸਾ ਵਸਤੂਆਂ ਦੀ ਪਛਾਣ ਕਰਨ ਲਈ ਦੁਬਾਰਾ ਵਰਤਿਆ ਜਾਵੇਗਾ।

## ਕੋਡ ਨੂੰ ਵਰਗੀਕਰਤਾ ਤੋਂ ਚਿੱਤਰ ਖੋਜਕ ਵਿੱਚ ਬਦਲੋ

ਤਸਵੀਰਾਂ ਦਾ ਵਰਗੀਕਰਨ ਕਰਨ ਲਈ ਵਰਤਿਆ ਕੋਡ, ਵਸਤੂਆਂ ਦੀ ਪਛਾਣ ਕਰਨ ਵਾਲੇ ਕੋਡ ਨਾਲ ਬਹੁਤ ਮਿਲਦਾ-ਜੁਲਦਾ ਹੈ। ਮੁੱਖ ਫ਼ਰਕ Custom Vision SDK ਉੱਤੇ ਕਾਲ ਕੀਤੇ ਗਏ ਢੰਗ ਅਤੇ ਕਾਲ ਦੇ ਨਤੀਜਿਆਂ ਵਿੱਚ ਹੈ।

### ਕੰਮ - ਕੋਡ ਨੂੰ ਵਰਗੀਕਰਤਾ ਤੋਂ ਚਿੱਤਰ ਖੋਜਕ ਵਿੱਚ ਬਦਲੋ

1. ਕੋਡ ਦੀਆਂ ਉਹ ਤਿੰਨ ਲਾਈਨਾਂ ਮਿਟਾਓ ਜੋ ਤਸਵੀਰ ਦਾ ਵਰਗੀਕਰਨ ਕਰਦੀਆਂ ਹਨ ਅਤੇ ਭਵਿੱਖਬਾਣੀਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰਦੀਆਂ ਹਨ:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ਇਹ ਤਿੰਨ ਲਾਈਨਾਂ ਹਟਾਓ।

1. ਤਸਵੀਰ ਵਿੱਚ ਵਸਤੂਆਂ ਦੀ ਪਛਾਣ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ਇਹ ਕੋਡ `detect_image` ਵਸਤੂ ਖੋਜਕ ਚਲਾਉਣ ਲਈ ਪ੍ਰਿਡਿਕਟਰ ਉੱਤੇ ਢੰਗ ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ ਇੱਕ ਹੱਦ ਤੋਂ ਵੱਧ ਸੰਭਾਵਨਾ ਵਾਲੀਆਂ ਸਾਰੀਆਂ ਭਵਿੱਖਬਾਣੀਆਂ ਇਕੱਠੀਆਂ ਕਰਦਾ ਹੈ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਕੰਸੋਲ ਉੱਤੇ ਛਾਪਦਾ ਹੈ।

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. ਇਹ ਕੋਡ ਚਲਾਓ। ਇਹ ਇੱਕ ਤਸਵੀਰ ਲਵੇਗਾ, ਇਸਨੂੰ ਵਸਤੂ ਖੋਜਕ ਕੋਲ ਭੇਜੇਗਾ ਅਤੇ ਖੋਜੀਆਂ ਗਈਆਂ ਵਸਤੂਆਂ ਛਾਪੇਗਾ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ CounterFit ਵਿੱਚ ਢੁੱਕਵੀਂ ਤਸਵੀਰ ਸੈੱਟ ਕੀਤੀ ਹੋਵੇ ਜਾਂ ਤੁਹਾਡਾ ਵੈਬਕੈਮ ਚੁਣਿਆ ਹੋਵੇ। ਜੇ ਤੁਸੀਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ ਕੈਮਰਾ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਪਈਆਂ ਵਸਤੂਆਂ ਵੱਲ ਹੋਵੇ।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 ਤੁਹਾਨੂੰ `threshold` ਨੂੰ ਆਪਣੀਆਂ ਤਸਵੀਰਾਂ ਲਈ ਢੁੱਕਵੇਂ ਮੁੱਲ ਉੱਤੇ ਸੈੱਟ ਕਰਨ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pa/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ: [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ਜਾਂ [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ ਸਟਾਕ ਗਿਣਤੀ ਪ੍ਰੋਗਰਾਮ ਸਫ਼ਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
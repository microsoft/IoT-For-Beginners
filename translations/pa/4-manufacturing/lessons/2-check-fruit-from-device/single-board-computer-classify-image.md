# ਇੱਕ ਚਿੱਤਰ ਦਾ ਵਰਗੀਕਰਨ ਕਰੋ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਅਤੇ Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਕੈਮਰੇ ਨਾਲ ਕੈਪਚਰ ਕੀਤੇ ਚਿੱਤਰ ਨੂੰ ਵਰਗੀਕਰਨ ਲਈ Custom Vision ਸੇਵਾ ਨੂੰ ਭੇਜੋਗੇ।

## Custom Vision ਨੂੰ ਚਿੱਤਰ ਭੇਜੋ

Custom Vision ਸੇਵਾ ਵਿੱਚ ਇੱਕ Python SDK ਹੈ ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਚਿੱਤਰਾਂ ਦਾ ਵਰਗੀਕਰਨ ਕਰਨ ਲਈ ਕਰ ਸਕਦੇ ਹੋ।

### ਕੰਮ - Custom Vision ਨੂੰ ਚਿੱਤਰ ਭੇਜੋ

1. ਖੋਲ੍ਹੋ `fruit-quality-detector` ਫੋਲਡਰ ਨੂੰ VS Code ਵਿੱਚ। ਜੇਕਰ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਟਰਮੀਨਲ ਵਿੱਚ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਚੱਲ ਰਿਹਾ ਹੈ।

1. Custom Vision ਨੂੰ ਚਿੱਤਰ ਭੇਜਣ ਲਈ Python SDK ਇੱਕ Pip ਪੈਕੇਜ ਵਜੋਂ ਉਪਲਬਧ ਹੈ। ਇਸਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. ਫਾਈਲ ਦੇ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤੇ import ਸਟੇਟਮੈਂਟ ਸ਼ਾਮਲ ਕਰੋ `app.py` ਫਾਈਲ:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    ਇਸ ਨਾਲ Custom Vision ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੇ ਕੁਝ ਮੋਡੀਊਲ ਉਪਲਬਧ ਹੁੰਦੇ ਹਨ—ਇੱਕ prediction key ਨਾਲ ਪ੍ਰਮਾਣਿਤ ਕਰਨ ਲਈ, ਅਤੇ ਦੂਜਾ prediction client ਕਲਾਸ ਮੁਹੱਈਆ ਕਰਨ ਲਈ ਜੋ Custom Vision ਨੂੰ ਕਾਲ ਕਰ ਸਕਦੀ ਹੈ।

1. ਫਾਈਲ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    ਦੀ ਥਾਂ `<prediction_url>` ਉਹ URL ਵਰਤੋ ਜੋ ਤੁਸੀਂ ਇਸ ਤੋਂ ਕਾਪੀ ਕੀਤਾ ਸੀ *Prediction URL* ਡਾਇਲਾਗ ਤੋਂ। ਇਸ ਦੀ ਥਾਂ `<prediction key>` ਉਹ prediction key ਵਰਤੋ ਜੋ ਤੁਸੀਂ ਉਸੇ ਡਾਇਲਾਗ ਤੋਂ ਕਾਪੀ ਕੀਤੀ ਸੀ।

1. Custom Vision ਵੱਲੋਂ ਦਿੱਤਾ ਗਿਆ prediction URL *Prediction URL* ਡਾਇਲਾਗ ਨੂੰ ਸਿੱਧਾ REST endpoint ਕਾਲ ਕਰਨ ਲਈ ਵਰਤਣ ਵਾਸਤੇ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ। Python SDK ਇਸ URL ਦੇ ਹਿੱਸਿਆਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਥਾਵਾਂ 'ਤੇ ਵਰਤਦੀ ਹੈ। ਇਸ URL ਨੂੰ ਲੋੜੀਂਦੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    ਇਹ URL ਨੂੰ ਵੰਡਦਾ ਹੈ ਅਤੇ `https://<location>.api.cognitive.microsoft.com`ਦਾ endpoint, project ID ਅਤੇ ਪ੍ਰਕਾਸ਼ਿਤ iteration ਦਾ ਨਾਮ ਕੱਢਦਾ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ prediction ਕਰਨ ਲਈ ਇੱਕ predictor ਆਬਜੈਕਟ ਬਣਾਓ:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    ਇਹ `prediction_credentials` prediction key ਨੂੰ ਲਪੇਟਦਾ ਹੈ। ਫਿਰ ਇਨ੍ਹਾਂ ਦੀ ਵਰਤੋਂ endpoint ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਨ ਵਾਲਾ prediction client ਆਬਜੈਕਟ ਬਣਾਉਣ ਲਈ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਚਿੱਤਰ ਨੂੰ custom vision ਨੂੰ ਭੇਜੋ:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    ਇਹ ਚਿੱਤਰ ਨੂੰ ਮੁੜ ਸ਼ੁਰੂਆਤ 'ਤੇ ਲਿਆਉਂਦਾ ਹੈ, ਫਿਰ ਇਸਨੂੰ prediction client ਨੂੰ ਭੇਜਦਾ ਹੈ।

1. ਅੰਤ ਵਿੱਚ, ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ ਨਤੀਜੇ ਦਿਖਾਓ:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ਇਹ ਵਾਪਸ ਮਿਲੀਆਂ ਸਾਰੀਆਂ predictions ਉੱਤੇ ਲੂਪ ਚਲਾਏਗਾ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਟਰਮੀਨਲ ਵਿੱਚ ਦਿਖਾਏਗਾ। ਵਾਪਸ ਮਿਲੀਆਂ probabilities 0-1 ਤੱਕ ਦੇ floating point ਅੰਕ ਹਨ; 0 ਦਾ ਮਤਲਬ ਟੈਗ ਨਾਲ ਮੇਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ 0% ਹੈ, ਅਤੇ 1 ਦਾ ਮਤਲਬ 100% ਹੈ।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. ਆਪਣਾ ਕੋਡ ਚਲਾਓ। ਕੈਮਰਾ ਕੁਝ ਫਲਾਂ ਵੱਲ ਰੱਖੋ, ਜਾਂ ਫਲਾਂ ਵਾਲੇ ਉਚਿਤ ਚਿੱਤਰ-ਸੈੱਟ ਵੱਲ, ਜਾਂ ਜੇਕਰ ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਵਰਤ ਰਹੇ ਹੋ ਤਾਂ ਆਪਣੇ ਵੈਬਕੈਮ ਵਿੱਚ ਦਿਸਦੇ ਫਲਾਂ ਵੱਲ। ਤੁਹਾਨੂੰ ਕੰਸੋਲ ਵਿੱਚ ਇਹ ਆਉਟਪੁੱਟ ਦਿਖੇਗੀ:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    ਤੁਸੀਂ ਲਏ ਗਏ ਚਿੱਤਰ ਅਤੇ ਇਹ ਮੁੱਲ Custom Vision ਦੇ **Predictions** ਟੈਬ ਵਿੱਚ ਦੇਖ ਸਕੋਗੇ।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/pa/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ਜਾਂ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਫਲਾਂ ਦੀ ਗੁਣਵੱਤਾ ਦਾ ਵਰਗੀਕਰਨ ਕਰਨ ਵਾਲਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
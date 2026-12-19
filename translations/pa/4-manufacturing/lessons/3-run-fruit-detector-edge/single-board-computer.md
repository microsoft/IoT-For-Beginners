# IoT Edge-ਅਧਾਰਿਤ ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਚਿੱਤਰ ਦਾ ਵਰਗੀਕਰਨ ਕਰੋ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਅਤੇ Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ IoT Edge ਡਿਵਾਈਸ 'ਤੇ ਚੱਲ ਰਹੇ ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰੋਗੇ।

## IoT Edge ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰੋ

IoT ਡਿਵਾਈਸ ਨੂੰ IoT Edge ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਮੁੜ-ਨਿਰਦੇਸ਼ਿਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦਾ URL ਹੈ `http://<IP address or name>/image`, ਦੀ ਥਾਂ `<IP address or name>` IoT Edge ਚਲਾ ਰਹੇ ਕੰਪਿਊਟਰ ਦੇ IP ਪਤੇ ਜਾਂ ਹੋਸਟ ਨਾਮ ਨਾਲ।

Custom Vision ਲਈ Python ਲਾਇਬ੍ਰੇਰੀ ਸਿਰਫ਼ ਕਲਾਉਡ 'ਤੇ ਹੋਸਟ ਕੀਤੇ ਮਾਡਲਾਂ ਨਾਲ ਕੰਮ ਕਰਦੀ ਹੈ, IoT Edge 'ਤੇ ਹੋਸਟ ਕੀਤੇ ਮਾਡਲਾਂ ਨਾਲ ਨਹੀਂ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਵਰਗੀਕਰਤਾ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ REST API ਦੀ ਵਰਤੋਂ ਕਰਨੀ ਪਵੇਗੀ।

### ਕੰਮ - IoT Edge ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰੋ

1. ਖੋਲ੍ਹੋ `fruit-quality-detector` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਸਰਗਰਮ ਹੈ।

1. ਖੋਲ੍ਹੋ `app.py` ਫ਼ਾਈਲ, ਅਤੇ ਇਹਨਾਂ ਤੋਂ import ਸਟੇਟਮੈਂਟਾਂ ਹਟਾਓ `azure.cognitiveservices.vision.customvision.prediction` ਅਤੇ `msrest.authentication`.

1. ਫ਼ਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ ਹੇਠਾਂ ਦਿੱਤਾ import ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    import requests
    ```

1. ਚਿੱਤਰ ਨੂੰ ਫ਼ਾਈਲ ਵਿੱਚ ਸੇਵ ਕਰਨ ਤੋਂ ਬਾਅਦ ਵਾਲਾ ਸਾਰਾ ਕੋਡ ਮਿਟਾਓ, ਇੱਥੋਂ `image_file.write(image.read())` ਫ਼ਾਈਲ ਦੇ ਅੰਤ ਤੱਕ।

1. ਫ਼ਾਈਲ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    ਬਦਲੋ `<URL>` ਆਪਣੇ ਵਰਗੀਕਰਤਾ ਦੇ URL ਨਾਲ।

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. ਕੈਮਰੇ ਨੂੰ ਕੁਝ ਫਲਾਂ ਜਾਂ ਢੁਕਵੇਂ ਚਿੱਤਰਾਂ ਵੱਲ ਕਰਕੇ ਆਪਣਾ ਕੋਡ ਚਲਾਓ; ਜਾਂ ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੇ ਵੈਬਕੈਮ 'ਤੇ ਫਲ ਦਿਖਾਈ ਦੇ ਰਹੇ ਹੋਣ। ਤੁਹਾਨੂੰ ਕੰਸੋਲ ਵਿੱਚ ਇਹ ਆਉਟਪੁੱਟ ਦਿਖਾਈ ਦੇਵੇਗੀ:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ਜਾਂ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਫਲਾਂ ਦੀ ਗੁਣਵੱਤਾ ਵਰਗੀਕਰਣ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# IoT Edge ಆಧಾರಿತ ಚಿತ್ರ ವರ್ಗೀಕರಣಕಾರಕವನ್ನು ಬಳಸಿ ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಿ - ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, IoT Edge ಸಾಧನದಲ್ಲಿ ಚಾಲನೆಯಲ್ಲಿರುವ ಚಿತ್ರ ವರ್ಗೀಕರಣಕಾರಕವನ್ನು ನೀವು ಬಳಸುತ್ತೀರಿ.

## IoT Edge ವರ್ಗೀಕರಣಕಾರಕವನ್ನು ಬಳಸಿ

IoT ಸಾಧನವನ್ನು IoT Edge ಚಿತ್ರ ವರ್ಗೀಕರಣಕಾರಕವನ್ನು ಬಳಸುವಂತೆ ಮರುನಿರ್ದೇಶಿಸಬಹುದು. ಚಿತ್ರ ವರ್ಗೀಕರಣಕಾರಕದ URL `http://<IP address or name>/image`ಅನ್ನು ಬದಲಿಸಿ `<IP address or name>` IoT Edge ಚಾಲನೆಯಲ್ಲಿರುವ ಕಂಪ್ಯೂಟರ್‌ನ IP ವಿಳಾಸ ಅಥವಾ ಹೋಸ್ಟ್ ಹೆಸರಿನಿಂದ.

Custom Vision ಗಾಗಿ Python ಲೈಬ್ರರಿ ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಹೋಸ್ಟ್ ಮಾಡಲಾದ ಮಾದರಿಗಳೊಂದಿಗೆ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ; IoT Edge ನಲ್ಲಿ ಹೋಸ್ಟ್ ಮಾಡಲಾದ ಮಾದರಿಗಳೊಂದಿಗೆ ಅಲ್ಲ. ಆದ್ದರಿಂದ ವರ್ಗೀಕರಣಕಾರಕವನ್ನು ಕರೆಯಲು ನೀವು REST API ಬಳಸಬೇಕಾಗುತ್ತದೆ.

### ಕಾರ್ಯ - IoT Edge ವರ್ಗೀಕರಣಕಾರಕವನ್ನು ಬಳಸಿ

1. ತೆರೆಯಿರಿ `fruit-quality-detector` VS Code ನಲ್ಲಿನ ಪ್ರಾಜೆಕ್ಟ್ ಈಗಾಗಲೇ ತೆರೆದಿಲ್ಲದಿದ್ದರೆ ಅದನ್ನು ತೆರೆಯಿರಿ. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ವರ್ಚುವಲ್ ಪರಿಸರ ಸಕ್ರಿಯಗೊಂಡಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ತೆರೆಯಿರಿ `app.py` ಫೈಲ್, ಮತ್ತು ಈ ಕೆಳಗಿನವುಗಳಿಂದ ಆಮದು ಸೂಚನೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ `azure.cognitiveservices.vision.customvision.prediction` ಮತ್ತು `msrest.authentication`.

1. ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಈ ಕೆಳಗಿನ ಆಮದನ್ನು ಸೇರಿಸಿ:

    ```python
    import requests
    ```

1. ಚಿತ್ರವನ್ನು ಫೈಲ್‌ಗೆ ಉಳಿಸಿದ ನಂತರದ ಎಲ್ಲಾ ಕೋಡ್ ಅನ್ನು ಅಳಿಸಿ, `image_file.write(image.read())` ರಿಂದ ಫೈಲ್‌ನ ಕೊನೆಯವರೆಗೆ.

1. ಫೈಲ್‌ನ ಕೊನೆಯಲ್ಲಿ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಇದನ್ನು ಬದಲಿಸಿ `<URL>` ನಿಮ್ಮ ವರ್ಗೀಕರಣಕಾರಕದ URL ನಿಂದ.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. ನಿಮ್ಮ ಕ್ಯಾಮೆರಾವನ್ನು ಕೆಲವು ಹಣ್ಣುಗಳ ಕಡೆಗೆ, ಸೂಕ್ತ ಚಿತ್ರ ಸಂಗ್ರಹದ ಕಡೆಗೆ, ಅಥವಾ ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಬಳಸುತ್ತಿದ್ದರೆ ವೆಬ್‌ಕ್ಯಾಮ್‌ನಲ್ಲಿ ಹಣ್ಣು ಕಾಣುವಂತೆ ಮಾಡಿ ನಿಮ್ಮ ಕೋಡ್ ಚಲಾಯಿಸಿ. ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಈ ಔಟ್‌ಪುಟ್ ಕಾಣಿಸುತ್ತದೆ:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ಅಥವಾ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಹಣ್ಣಿನ ಗುಣಮಟ್ಟ ವರ್ಗೀಕರಣ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಯಿತು!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
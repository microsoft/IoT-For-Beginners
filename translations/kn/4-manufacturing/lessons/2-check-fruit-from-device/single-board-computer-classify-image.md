# ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಿ - ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು Raspberry Pi

ಈ ಪಾಠದ ಈ ಭಾಗದಲ್ಲಿ, ಕ್ಯಾಮೆರಾದಿಂದ ಸೆರೆಹಿಡಿದ ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಲು ನೀವು ಅದನ್ನು Custom Vision ಸೇವೆಗೆ ಕಳುಹಿಸುತ್ತೀರಿ.

## Custom Vision ಗೆ ಚಿತ್ರಗಳನ್ನು ಕಳುಹಿಸಿ

ಚಿತ್ರಗಳನ್ನು ವರ್ಗೀಕರಿಸಲು ನೀವು ಬಳಸಬಹುದಾದ Python SDK ಅನ್ನು Custom Vision ಸೇವೆ ಒದಗಿಸುತ್ತದೆ.

### ಕಾರ್ಯ - Custom Vision ಗೆ ಚಿತ್ರಗಳನ್ನು ಕಳುಹಿಸಿ

1. VS Code‌ನಲ್ಲಿ `fruit-quality-detector` ಫೋಲ್ಡರ್ ಅನ್ನು ತೆರೆಯಿರಿ. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ವರ್ಚುವಲ್ ಪರಿಸರ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. Custom Vision ಗೆ ಚಿತ್ರಗಳನ್ನು ಕಳುಹಿಸಲು ಬೇಕಾದ Python SDK Pip ಪ್ಯಾಕೇಜ್ ಆಗಿ ಲಭ್ಯವಿದೆ. ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ ಅದನ್ನು ಸ್ಥಾಪಿಸಿ:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. ಕೆಳಗಿನ import ಹೇಳಿಕೆಗಳನ್ನು `app.py` ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸೇರಿಸಿ:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    ಇದು Custom Vision ಲೈಬ್ರರಿಗಳಿಂದ ಕೆಲವು ಮಾಡ್ಯೂಲ್‌ಗಳನ್ನು ತರುತ್ತದೆ; ಅವುಗಳಲ್ಲಿ ಒಂದು ಪ್ರಿಡಿಕ್ಷನ್ ಕೀಯನ್ನು ಬಳಸಿ ದೃಢೀಕರಿಸಲು ಮತ್ತು ಮತ್ತೊಂದು Custom Vision ಅನ್ನು ಕರೆಯಬಹುದಾದ ಪ್ರಿಡಿಕ್ಷನ್ ಕ್ಲೈಂಟ್ ವರ್ಗವನ್ನು ಒದಗಿಸಲು.

1. ಫೈಲ್‌ನ ಕೊನೆಯಲ್ಲಿ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    ಬದಲಾಯಿಸಿ `<prediction_url>` ಈ ಪಾಠದಲ್ಲಿ ಮೊದಲು ನೀವು ನಕಲಿಸಿದ URL ನೊಂದಿಗೆ *ಪ್ರಿಡಿಕ್ಷನ್ URL* ಸಂವಾದದಲ್ಲಿರುವುದನ್ನು ಬದಲಾಯಿಸಿ. ಅದೇ ಸಂವಾದದಿಂದ ನೀವು ನಕಲಿಸಿದ ಪ್ರಿಡಿಕ್ಷನ್ ಕೀಯಿಂದ `<prediction key>` ಅನ್ನು ಬದಲಾಯಿಸಿ.

1. ಒದಗಿಸಿದ ಪ್ರಿಡಿಕ್ಷನ್ URL *ಪ್ರಿಡಿಕ್ಷನ್ URL* ಸಂವಾದದಲ್ಲಿರುವ URL ಅನ್ನು REST ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಲು ಬಳಸುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ. Python SDK URL‌ನ ಭಾಗಗಳನ್ನು ಬೇರೆ ಬೇರೆ ಸ್ಥಳಗಳಲ್ಲಿ ಬಳಸುತ್ತದೆ. ಈ URL ಅನ್ನು ಅಗತ್ಯವಿರುವ ಭಾಗಗಳಾಗಿ ವಿಭಜಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    ಇದು URL ಅನ್ನು ವಿಭಜಿಸಿ, ಇದರ ಎಂಡ್‌ಪಾಯಿಂಟ್ ಅನ್ನು ಹೊರತೆಗೆಯುತ್ತದೆ: `https://<location>.api.cognitive.microsoft.com`, ಪ್ರಾಜೆಕ್ಟ್ ID ಮತ್ತು ಪ್ರಕಟಿತ ಪುನರಾವರ್ತನೆಯ ಹೆಸರನ್ನು.

1. ಪ್ರಿಡಿಕ್ಷನ್ ಮಾಡಲು ಪ್ರಿಡಿಕ್ಟರ್ ಆಬ್ಜೆಕ್ಟ್ ರಚಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಬಳಸಿ:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    ಈ `prediction_credentials` ಪ್ರಿಡಿಕ್ಷನ್ ಕೀಯನ್ನು ಸುತ್ತುವರಿಯುತ್ತದೆ. ನಂತರ ಇವುಗಳನ್ನು ಬಳಸಿ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗೆ ಸಂಪರ್ಕಗೊಂಡಿರುವ ಪ್ರಿಡಿಕ್ಷನ್ ಕ್ಲೈಂಟ್ ಆಬ್ಜೆಕ್ಟ್ ರಚಿಸಲಾಗುತ್ತದೆ.

1. ಕೆಳಗಿನ ಕೋಡ್ ಬಳಸಿ ಚಿತ್ರವನ್ನು Custom Vision ಗೆ ಕಳುಹಿಸಿ:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    ಇದು ಚಿತ್ರವನ್ನು ಮತ್ತೆ ಅದರ ಆರಂಭಕ್ಕೆ ಹಿಂದಿರುಗಿಸಿ, ನಂತರ ಅದನ್ನು ಪ್ರಿಡಿಕ್ಷನ್ ಕ್ಲೈಂಟ್‌ಗೆ ಕಳುಹಿಸುತ್ತದೆ.

1. ಕೊನೆಯದಾಗಿ, ಕೆಳಗಿನ ಕೋಡ್ ಬಳಸಿ ಫಲಿತಾಂಶಗಳನ್ನು ತೋರಿಸಿ:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ಇದು ಹಿಂತಿರುಗಿಸಲಾದ ಎಲ್ಲಾ ಪ್ರಿಡಿಕ್ಷನ್‌ಗಳ ಮೂಲಕ ಲೂಪ್ ಮಾಡಿ ಅವುಗಳನ್ನು ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ತೋರಿಸುತ್ತದೆ. ಹಿಂತಿರುಗಿಸಲಾದ ಸಂಭವನೀಯತೆಗಳು 0-1 ನಡುವಿನ ಫ್ಲೋಟಿಂಗ್ ಪಾಯಿಂಟ್ ಸಂಖ್ಯೆಗಳಾಗಿವೆ. 0 ಎಂದರೆ ಟ್ಯಾಗ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಸಾಧ್ಯತೆ 0%, ಮತ್ತು 1 ಎಂದರೆ 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. ಕೆಲವು ಹಣ್ಣುಗಳತ್ತ ಅಥವಾ ಸೂಕ್ತ ಚಿತ್ರಗಳತ್ತ ಕ್ಯಾಮೆರಾವನ್ನು ತೋರಿಸಿ ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಿ. ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಬಳಸುತ್ತಿದ್ದರೆ, ವೆಬ್‌ಕ್ಯಾಮ್‌ನಲ್ಲಿ ಕಾಣುವ ಹಣ್ಣುಗಳತ್ತ ತೋರಿಸಿ. ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಈ ಔಟ್‌ಪುಟ್ ಕಾಣಿಸುತ್ತದೆ:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    ತೆಗೆದ ಚಿತ್ರವನ್ನೂ ಈ ಮೌಲ್ಯಗಳನ್ನೂ Custom Vision‌ನ **ಪ್ರಿಡಿಕ್ಷನ್ಸ್** ಟ್ಯಾಬ್‌ನಲ್ಲಿ ನೋಡಬಹುದು.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/kn/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> ಈ ಕೋಡ್ ಅನ್ನು [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ಅಥವಾ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಹಣ್ಣಿನ ಗುಣಮಟ್ಟ ವರ್ಗೀಕರಣ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# ನಿಮ್ಮ IoT ಸಾಧನದಿಂದ ನಿಮ್ಮ ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್‌ಗೆ ಕರೆ ಮಾಡಿ - ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು Raspberry Pi

ನಿಮ್ಮ ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್ ಅನ್ನು ಪ್ರಕಟಿಸಿದ ನಂತರ, ಅದನ್ನು ನಿಮ್ಮ IoT ಸಾಧನದಿಂದ ಬಳಸಬಹುದು.

## ಇಮೇಜ್ ಕ್ಲಾಸಿಫೈಯರ್ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ನಕಲಿಸಿ

ನಿಮ್ಮ ಸ್ಟಾಕ್ ಡಿಟೆಕ್ಟರ್‌ನ ಹೆಚ್ಚಿನ ಭಾಗವು ಹಿಂದಿನ ಪಾಠದಲ್ಲಿ ನೀವು ರಚಿಸಿದ ಇಮೇಜ್ ಕ್ಲಾಸಿಫೈಯರ್‌ನಂತೆಯೇ ಇರುತ್ತದೆ.

### ಕಾರ್ಯ - ಇಮೇಜ್ ಕ್ಲಾಸಿಫೈಯರ್ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ನಕಲಿಸಿ

1. ಎಂಬ ಹೆಸರಿನ ಫೋಲ್ಡರ್ ರಚಿಸಿ `stock-counter` ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ, ಇಲ್ಲದಿದ್ದರೆ ನಿಮ್ಮ Raspberry Pi ಯಲ್ಲಿ. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ವರ್ಚುವಲ್ ಪರಿಸರವನ್ನು ಹೊಂದಿಸಿದ್ದೀರಿ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ಕ್ಯಾಮೆರಾ ಹಾರ್ಡ್‌ವೇರ್ ಅನ್ನು ಹೊಂದಿಸಿ.

    * ನೀವು Raspberry Pi ಬಳಸುತ್ತಿದ್ದರೆ PiCamera ಅನ್ನು ಅಳವಡಿಸಬೇಕಾಗುತ್ತದೆ. ಕ್ಯಾಮೆರಾವನ್ನು ಒಂದೇ ಸ್ಥಾನದಲ್ಲಿ ಇರಿಸಲು ಕೂಡ ನೀವು ಬಯಸಬಹುದು. ಉದಾಹರಣೆಗೆ, ಕೇಬಲ್ ಅನ್ನು ಒಂದು ಪೆಟ್ಟಿಗೆ ಅಥವಾ ಡಬ್ಬದ ಮೇಲೆ ನೇತುಹಾಕುವ ಮೂಲಕ ಅಥವಾ ಎರಡು ಬದಿಯ ಟೇಪ್ ಬಳಸಿ ಕ್ಯಾಮೆರಾವನ್ನು ಪೆಟ್ಟಿಗೆಗೆ ಅಂಟಿಸುವ ಮೂಲಕ.
    * ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ CounterFit ಮತ್ತು CounterFit PyCamera shim ಅನ್ನು ಸ್ಥಾಪಿಸಬೇಕಾಗುತ್ತದೆ. ನೀವು ಸ್ಥಿರ ಚಿತ್ರಗಳನ್ನು ಬಳಸಲು ಉದ್ದೇಶಿಸಿದ್ದರೆ, ನಿಮ್ಮ ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್ ಇನ್ನೂ ನೋಡದ ಕೆಲವು ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ. ನಿಮ್ಮ ವೆಬ್‌ಕ್ಯಾಮ್ ಬಳಸಲು ಉದ್ದೇಶಿಸಿದ್ದರೆ, ನೀವು ಪತ್ತೆ ಮಾಡುತ್ತಿರುವ ಸ್ಟಾಕ್ ಅನ್ನು ನೋಡಲು ಸಾಧ್ಯವಾಗುವಂತೆ ಅದನ್ನು ಇರಿಸಿ.

1. ಇದರಿಂದ ಹಂತಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ [ಉತ್ಪಾದನಾ ಪ್ರಾಜೆಕ್ಟ್‌ನ ಪಾಠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ಕ್ಯಾಮೆರಾದಿಂದ ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿಯಲು.

1. ಇದರಿಂದ ಹಂತಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ [ಉತ್ಪಾದನಾ ಪ್ರಾಜೆಕ್ಟ್‌ನ ಪಾಠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ಇಮೇಜ್ ಕ್ಲಾಸಿಫೈಯರ್‌ಗೆ ಕರೆ ಮಾಡಲು. ಈ ಕೋಡ್‌ನ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ಆಬ್ಜೆಕ್ಟ್‌ಗಳನ್ನು ಪತ್ತೆ ಮಾಡಲು ಮರುಬಳಕೆ ಮಾಡಲಾಗುತ್ತದೆ.

## ಕ್ಲಾಸಿಫೈಯರ್‌ನಿಂದ ಇಮೇಜ್ ಡಿಟೆಕ್ಟರ್‌ಗೆ ಕೋಡ್ ಅನ್ನು ಬದಲಾಯಿಸಿ

ಚಿತ್ರಗಳನ್ನು ವರ್ಗೀಕರಿಸಲು ನೀವು ಬಳಸಿದ ಕೋಡ್, ಆಬ್ಜೆಕ್ಟ್‌ಗಳನ್ನು ಪತ್ತೆ ಮಾಡುವ ಕೋಡ್‌ಗೆ ಬಹಳ ಹೋಲುತ್ತದೆ. Custom Vision SDK ನಲ್ಲಿ ಕರೆಯುವ ವಿಧಾನ ಮತ್ತು ಆ ಕರೆಯ ಫಲಿತಾಂಶಗಳೇ ಮುಖ್ಯ ವ್ಯತ್ಯಾಸ.

### ಕಾರ್ಯ - ಕ್ಲಾಸಿಫೈಯರ್‌ನಿಂದ ಇಮೇಜ್ ಡಿಟೆಕ್ಟರ್‌ಗೆ ಕೋಡ್ ಅನ್ನು ಬದಲಾಯಿಸಿ

1. ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಿ ಮುನ್ಸೂಚನೆಗಳನ್ನು ಸಂಸ್ಕರಿಸುವ ಈ ಮೂರು ಸಾಲುಗಳ ಕೋಡ್ ಅನ್ನು ಅಳಿಸಿ:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ಈ ಮೂರು ಸಾಲುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.

1. ಚಿತ್ರದಲ್ಲಿನ ಆಬ್ಜೆಕ್ಟ್‌ಗಳನ್ನು ಪತ್ತೆ ಮಾಡಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ಈ ಕೋಡ್ ಕರೆ ಮಾಡುತ್ತದೆ `detect_image` ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್ ಅನ್ನು ಚಲಾಯಿಸಲು ಪ್ರಿಡಿಕ್ಟರ್‌ನಲ್ಲಿನ ವಿಧಾನವನ್ನು. ನಂತರ ಅದು ನಿಗದಿತ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿನ ಸಂಭವನೀಯತೆ ಹೊಂದಿರುವ ಎಲ್ಲಾ ಮುನ್ಸೂಚನೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ, ಅವುಗಳನ್ನು ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಮುದ್ರಿಸುತ್ತದೆ.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. ಈ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಿದಾಗ ಅದು ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿದು, ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್‌ಗೆ ಕಳುಹಿಸಿ, ಪತ್ತೆಯಾದ ಆಬ್ಜೆಕ್ಟ್‌ಗಳನ್ನು ಮುದ್ರಿಸುತ್ತದೆ. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, CounterFit ನಲ್ಲಿ ಸೂಕ್ತವಾದ ಚಿತ್ರವನ್ನು ಹೊಂದಿಸಿದ್ದೀರಿ ಅಥವಾ ನಮ್ಮ ವೆಬ್‌ಕ್ಯಾಮ್ ಆಯ್ಕೆಯಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ನೀವು Raspberry Pi ಬಳಸುತ್ತಿದ್ದರೆ, ನಿಮ್ಮ ಕ್ಯಾಮೆರಾ ಶೆಲ್ಫ್‌ನಲ್ಲಿರುವ ಆಬ್ಜೆಕ್ಟ್‌ಗಳ ಕಡೆಗೆ ತಿರುಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > ನೀವು ಹೊಂದಿಸಬೇಕಾಗಬಹುದು `threshold` ನಿಮ್ಮ ಚಿತ್ರಗಳಿಗೆ ಸೂಕ್ತವಾದ ಮೌಲ್ಯಕ್ಕೆ.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/kn/custom-vision-stock-prediction.942266ab1bcca341.webp)

> ಈ ಕೋಡ್ ನಿಮಗೆ ಇಲ್ಲಿ ಸಿಗುತ್ತದೆ [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ಅಥವಾ [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಸ್ಟಾಕ್ ಎಣಿಕೆ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
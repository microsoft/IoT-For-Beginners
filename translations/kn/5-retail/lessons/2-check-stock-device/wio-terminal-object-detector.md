# ನಿಮ್ಮ IoT ಸಾಧನದಿಂದ ನಿಮ್ಮ ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್‌ಗೆ ಕರೆ ಮಾಡಿ - Wio Terminal

ನಿಮ್ಮ ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್ ಅನ್ನು ಪ್ರಕಟಿಸಿದ ನಂತರ, ಅದನ್ನು ನಿಮ್ಮ IoT ಸಾಧನದಿಂದ ಬಳಸಬಹುದು.

## ಚಿತ್ರ ವರ್ಗೀಕರಣ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ನಕಲಿಸಿ

ನಿಮ್ಮ ಸ್ಟಾಕ್ ಡಿಟೆಕ್ಟರ್‌ನ ಬಹುಪಾಲು, ಹಿಂದಿನ ಪಾಠವೊಂದರಲ್ಲಿ ನೀವು ರಚಿಸಿದ ಚಿತ್ರ ವರ್ಗೀಕರಣದಂತೆಯೇ ಇರುತ್ತದೆ.

### ಕಾರ್ಯ - ಚಿತ್ರ ವರ್ಗೀಕರಣ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ನಕಲಿಸಿ

1. ಇದರಲ್ಲಿ ನೀಡಿರುವ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ, ನಿಮ್ಮ ArduCam ಅನ್ನು ನಿಮ್ಮ Wio Terminal ಗೆ ಸಂಪರ್ಕಿಸಿ [ತಯಾರಿಕಾ ಪ್ರಾಜೆಕ್ಟ್‌ನ ಪಾಠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    ಕ್ಯಾಮೆರಾವನ್ನು ಒಂದೇ ಸ್ಥಾನದಲ್ಲಿ ಸ್ಥಿರಗೊಳಿಸುವುದನ್ನೂ ನೀವು ಪರಿಗಣಿಸಬಹುದು. ಉದಾಹರಣೆಗೆ, ಕೇಬಲ್ ಅನ್ನು ಬಾಕ್ಸ್ ಅಥವಾ ಡಬ್ಬದ ಮೇಲೆ ನೇತುಹಾಕಿ, ಅಥವಾ ಎರಡು ಬದಿಯ ಟೇಪ್‌ನಿಂದ ಕ್ಯಾಮೆರಾವನ್ನು ಬಾಕ್ಸ್‌ಗೆ ಅಂಟಿಸಿ.

1. PlatformIO ಬಳಸಿ ಹೊಸ Wio Terminal ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ. ಈ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಈ ಹೆಸರಿಡಿ `stock-counter`.

1. ಇದರಲ್ಲಿ ನೀಡಿರುವ ಹಂತಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ [ತಯಾರಿಕಾ ಪ್ರಾಜೆಕ್ಟ್‌ನ ಪಾಠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ಕ್ಯಾಮೆರಾದಿಂದ ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿಯಲು.

1. ಇದರಲ್ಲಿ ನೀಡಿರುವ ಹಂತಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ [ತಯಾರಿಕಾ ಪ್ರಾಜೆಕ್ಟ್‌ನ ಪಾಠ 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ಚಿತ್ರ ವರ್ಗೀಕರಣಕ್ಕೆ ಕರೆ ಮಾಡಲು. ಈ ಕೋಡ್‌ನ ಬಹುಪಾಲನ್ನು ಆಬ್ಜೆಕ್ಟ್‌ಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಮರುಬಳಕೆ ಮಾಡಲಾಗುತ್ತದೆ.

## ವರ್ಗೀಕರಣದಿಂದ ಚಿತ್ರ ಪತ್ತೆಹಚ್ಚುವಿಕೆಗೆ ಕೋಡ್ ಬದಲಾಯಿಸಿ

ಚಿತ್ರಗಳನ್ನು ವರ್ಗೀಕರಿಸಲು ನೀವು ಬಳಸಿದ ಕೋಡ್, ಆಬ್ಜೆಕ್ಟ್‌ಗಳನ್ನು ಪತ್ತೆಹಚ್ಚುವ ಕೋಡ್‌ಗೆ ಹೋಲುತ್ತದೆ. ಮುಖ್ಯ ವ್ಯತ್ಯಾಸವೆಂದರೆ Custom Vision ನಿಂದ ಪಡೆದ URL ಮತ್ತು ಕರೆಗೆ ದೊರೆಯುವ ಫಲಿತಾಂಶಗಳು.

### ಕಾರ್ಯ - ವರ್ಗೀಕರಣದಿಂದ ಚಿತ್ರ ಪತ್ತೆಹಚ್ಚುವಿಕೆಗೆ ಕೋಡ್ ಬದಲಾಯಿಸಿ

1. ಕೆಳಗಿನ include ನಿರ್ದೇಶನವನ್ನು ಇದರ ಮೇಲ್ಭಾಗಕ್ಕೆ ಸೇರಿಸಿ `main.cpp` ಫೈಲ್:

    ```cpp
    #include <vector>
    ```

1. ಇದನ್ನು ಮರುಹೆಸರಿಸಿ `classifyImage` ಫಂಕ್ಷನ್‌ಗೆ `detectStock`ಫಂಕ್ಷನ್‌ನ ಹೆಸರು ಮತ್ತು ಅದರ ಕರೆಯನ್ನೂ ಎರಡನ್ನೂ `buttonPressed` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ.

1. ಇದರ ಮೇಲೆ `detectStock` ಫಂಕ್ಷನ್, ಕಡಿಮೆ ಸಂಭವನೀಯತೆ ಹೊಂದಿರುವ ಪತ್ತೆಗಳನ್ನು ಹೊರಗಿಡಲು ಒಂದು ಮಿತಿಯನ್ನು ಘೋಷಿಸಿ:

    ```cpp
    const float threshold = 0.3f;
    ```

    ಪ್ರತಿ ಟ್ಯಾಗ್‌ಗೆ ಕೇವಲ ಒಂದು ಫಲಿತಾಂಶವನ್ನು ಮಾತ್ರ ನೀಡುವ ಚಿತ್ರ ವರ್ಗೀಕರಣಕ್ಕಿಂತ ಭಿನ್ನವಾಗಿ, ಆಬ್ಜೆಕ್ಟ್ ಡಿಟೆಕ್ಟರ್ ಹಲವು ಫಲಿತಾಂಶಗಳನ್ನು ನೀಡುತ್ತದೆ. ಆದ್ದರಿಂದ ಕಡಿಮೆ ಸಂಭವನೀಯತೆ ಹೊಂದಿರುವ ಫಲಿತಾಂಶಗಳನ್ನು ಹೊರಗಿಡಬೇಕು.

1. ಇದರ ಮೇಲೆ `detectStock` ಫಂಕ್ಷನ್, ಮುನ್ಸೂಚನೆಗಳನ್ನು ಸಂಸ್ಕರಿಸಲು ಒಂದು ಫಂಕ್ಷನ್ ಘೋಷಿಸಿ:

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

    ಇದು ಮುನ್ಸೂಚನೆಗಳ ಪಟ್ಟಿಯನ್ನು ತೆಗೆದುಕೊಂಡು, ಅವುಗಳನ್ನು ಸರಣಿ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಮುದ್ರಿಸುತ್ತದೆ.

1. ನಲ್ಲಿ `detectStock` ಫಂಕ್ಷನ್, ಇದರ ವಿಷಯವನ್ನು ಬದಲಾಯಿಸಿ `for` ಮುನ್ಸೂಚನೆಗಳ ಮೂಲಕ ಲೂಪ್ ಮಾಡುವ ಲೂಪ್‌ಗೆ ಈ ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ:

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

    ಇದು ಮುನ್ಸೂಚನೆಗಳ ಮೂಲಕ ಲೂಪ್ ಮಾಡಿ, ಸಂಭವನೀಯತೆಯನ್ನು ಮಿತಿಯೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ. ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿನ ಸಂಭವನೀಯತೆ ಹೊಂದಿರುವ ಎಲ್ಲಾ ಮುನ್ಸೂಚನೆಗಳನ್ನು ಒಂದು `list` ಗೆ ಸೇರಿಸಿ, ನಂತರ ಅದನ್ನು `processPredictions` ಫಂಕ್ಷನ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

1. ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ರನ್ ಮಾಡಿ. ಕ್ಯಾಮೆರಾವನ್ನು ಶೆಲ್ಫ್‌ನಲ್ಲಿರುವ ಆಬ್ಜೆಕ್ಟ್‌ಗಳತ್ತ ತೋರಿಸಿ, C ಬಟನ್ ಒತ್ತಿ. ಸರಣಿ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಈ ಔಟ್‌ಪುಟ್ ಕಾಣಿಸುತ್ತದೆ:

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

    > 💁 ನೀವು ಇದನ್ನು ಹೊಂದಿಸಬೇಕಾಗಬಹುದು `threshold` ನಿಮ್ಮ ಚಿತ್ರಗಳಿಗೆ ಸೂಕ್ತವಾದ ಮೌಲ್ಯಕ್ಕೆ.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/kn/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಸ್ಟಾಕ್ ಕೌಂಟರ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
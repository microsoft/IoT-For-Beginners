# உங்கள் IoT சாதனத்திலிருந்து உங்கள் பொருள் கண்டறிபானை அழைக்கவும் - Wio Terminal

உங்கள் பொருள் கண்டறிபான் வெளியிடப்பட்டதும், அதை உங்கள் IoT சாதனத்திலிருந்து பயன்படுத்தலாம்.

## பட வகைப்படுத்தி திட்டத்தை நகலெடுக்கவும்

உங்கள் சரக்கு கண்டறிபானின் பெரும்பகுதி, முந்தைய பாடத்தில் நீங்கள் உருவாக்கிய பட வகைப்படுத்தியைப் போன்றதே.

### பணி - பட வகைப்படுத்தி திட்டத்தை நகலெடுக்கவும்

1. உற்பத்தித் திட்டத்தின் [பாடம் 2-இல் உள்ள படிகளைப் பின்பற்றி, உங்கள் ArduCam-ஐ Wio Terminal-உடன் இணைக்கவும்](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    கேமராவை ஒரே இடத்தில் நிலையாக வைக்கவும் விரும்பலாம்; உதாரணமாக, அதன் கேபிளை ஒரு பெட்டி அல்லது டப்பாவின் மீது தொங்கவிடலாம், அல்லது இருபக்க ஒட்டுநாடாவால் கேமராவை ஒரு பெட்டியில் பொருத்தலாம்.

1. PlatformIO-வைப் பயன்படுத்தி முற்றிலும் புதிய Wio Terminal திட்டத்தை உருவாக்கவும். இந்தத் திட்டத்திற்கு `stock-counter`.

1. உற்பத்தித் திட்டத்தின் [பாடம் 2-இல் உள்ள படிகளைப்](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) கேமராவிலிருந்து படங்களைப் பிடிக்க

1. உற்பத்தித் திட்டத்தின் [பாடம் 2-இல் உள்ள படிகளைப்](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) பட வகைப்படுத்தியை அழைக்க மீண்டும் செய்யவும். இந்தக் குறியீட்டின் பெரும்பகுதி பொருட்களைக் கண்டறிய மீண்டும் பயன்படுத்தப்படும்.

## வகைப்படுத்திக் குறியீட்டை படக் கண்டறிதல் குறியீடாக மாற்றவும்

படங்களை வகைப்படுத்த நீங்கள் பயன்படுத்திய குறியீடு, பொருட்களைக் கண்டறியும் குறியீட்டைப் போலவே உள்ளது. முக்கிய வேறுபாடு, Custom Vision-இலிருந்து பெற்ற அழைப்பு URL மற்றும் அந்த அழைப்பின் முடிவுகள் ஆகியவையே.

### பணி - வகைப்படுத்திக் குறியீட்டை படக் கண்டறிதல் குறியீடாக மாற்றவும்

1. பின்வரும் include கட்டளையை `main.cpp` கோப்பின் மேல்பகுதியில் சேர்க்கவும்:

    ```cpp
    #include <vector>
    ```

1. மறுபெயரிடவும் `classifyImage` செயல்பாட்டை `detectStock`என்று மாற்றவும்; செயல்பாட்டின் பெயரையும், `buttonPressed` செயல்பாட்டில் உள்ள அழைப்பையும் மாற்றவும்.

1. இதற்கு மேலே `detectStock` செயல்பாட்டை, குறைந்த நிகழ்தகவு கொண்ட கண்டறிதல்களை வடிகட்ட ஒரு வரம்பை அறிவிக்கவும்:

    ```cpp
    const float threshold = 0.3f;
    ```

    ஒவ்வொரு குறிச்சொல்லுக்கும் ஒரு முடிவை மட்டுமே வழங்கும் பட வகைப்படுத்தியைப் போலல்லாமல், பொருள் கண்டறிபான் பல முடிவுகளை வழங்கும். எனவே, குறைந்த நிகழ்தகவு கொண்ட முடிவுகள் வடிகட்டப்பட வேண்டும்.

1. இதற்கு மேலே `detectStock` செயல்பாட்டை, கணிப்புகளைச் செயலாக்கும் ஒரு செயல்பாடாக அறிவிக்கவும்:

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

    இது கணிப்புகளின் பட்டியலைப் பெற்று அவற்றை வரிசை மானிட்டரில் அச்சிடும்.

1. செயல்பாட்டில், `detectStock` செயல்பாட்டின் உள்ளடக்கத்தைப் பின்வருவனவற்றால் மாற்றவும்: `for` கணிப்புகள் வழியாகச் சுழலும் வளையத்தை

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

    இது கணிப்புகள் வழியாகச் சுழன்று, அவற்றின் நிகழ்தகவை வரம்புடன் ஒப்பிடுகிறது. வரம்பைவிட அதிக நிகழ்தகவு கொண்ட எல்லா கணிப்புகளும் ஒரு `list` இல் சேர்க்கப்பட்டு, `processPredictions` செயல்பாட்டுக்கு அனுப்பப்படும்.

1. உங்கள் குறியீட்டைப் பதிவேற்றி இயக்கவும். கேமராவை ஒரு அலமாரியில் உள்ள பொருட்களை நோக்கிச் சுட்டி, C பொத்தானை அழுத்தவும். வரிசை மானிட்டரில் வெளியீட்டைக் காண்பீர்கள்:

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

    > 💁 நீங்கள் `threshold` உங்கள் படங்களுக்கு ஏற்ற மதிப்பாக மாற்ற வேண்டியிருக்கலாம்.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ta/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 இந்தக் குறியீட்டை [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் சரக்குக் கணக்கீட்டுத் திட்டம் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
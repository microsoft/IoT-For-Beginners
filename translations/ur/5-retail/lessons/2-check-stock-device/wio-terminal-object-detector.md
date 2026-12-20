# اپنے IoT آلے سے آبجیکٹ ڈیٹیکٹر کو کال کریں - Wio Terminal

آبجیکٹ ڈیٹیکٹر شائع ہونے کے بعد، اسے آپ کے IoT آلے سے استعمال کیا جا سکتا ہے۔

## تصویری درجہ بند کنندہ کا پروجیکٹ کاپی کریں

آپ کے اسٹاک ڈیٹیکٹر کا زیادہ تر حصہ اسی تصویری درجہ بند کنندہ جیسا ہے جسے آپ نے پچھلے سبق میں بنایا تھا۔

### کام — تصویری درجہ بند کنندہ کا پروجیکٹ کاپی کریں

1. سبق کے مراحل پر عمل کرتے ہوئے، اپنے ArduCam کو Wio Terminal سے جوڑیں [مینوفیکچرنگ پروجیکٹ کا سبق 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    آپ کیمرے کو ایک ہی جگہ پر بھی لگا سکتے ہیں، مثلاً کیبل کو کسی ڈبے یا کین پر لٹکا کر، یا دو طرفہ ٹیپ سے کیمرے کو کسی ڈبے پر چپکا کر۔

1. PlatformIO استعمال کرتے ہوئے ایک بالکل نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام رکھیں `stock-counter`.

1. ان مراحل کو دہرائیں [مینوفیکچرنگ پروجیکٹ کا سبق 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) کیمرے سے تصاویر لینے کے لیے۔

1. ان مراحل کو دہرائیں [مینوفیکچرنگ پروجیکٹ کا سبق 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) تصویری درجہ بند کنندہ کو کال کرنے کے لیے۔ اس کوڈ کا زیادہ تر حصہ آبجیکٹس کی شناخت کے لیے دوبارہ استعمال کیا جائے گا۔

## کوڈ کو درجہ بند کنندہ سے تصویری ڈیٹیکٹر میں تبدیل کریں

تصاویر کی درجہ بندی کے لیے استعمال ہونے والا کوڈ، آبجیکٹس کی شناخت کے کوڈ سے بہت ملتا جلتا ہے۔ بنیادی فرق وہ URL ہے جسے کال کیا جاتا ہے اور جو آپ نے Custom Vision سے حاصل کیا تھا، اور کال کے نتائج ہیں۔

### کام — کوڈ کو درجہ بند کنندہ سے تصویری ڈیٹیکٹر میں تبدیل کریں

1. درج ذیل include directive کو `main.cpp` فائل کے شروع میں شامل کریں:

    ```cpp
    #include <vector>
    ```

1. کا نام تبدیل کریں `classifyImage` فنکشن کا نام یہ رکھیں `detectStock`، فنکشن کے نام اور `buttonPressed` فنکشن میں اس کی کال، دونوں کا۔

1. کے اوپر `detectStock` فنکشن، کم امکان والی شناختوں کو خارج کرنے کے لیے ایک حد مقرر کریں:

    ```cpp
    const float threshold = 0.3f;
    ```

    تصویری درجہ بند کنندہ کے برعکس، جو ہر ٹیگ کے لیے صرف ایک نتیجہ دیتا ہے، آبجیکٹ ڈیٹیکٹر متعدد نتائج دے گا، اس لیے کم امکان والے نتائج کو خارج کرنا ضروری ہے۔

1. کے اوپر `detectStock` فنکشن، پیش گوئیوں پر کارروائی کرنے کے لیے ایک فنکشن بنائیں:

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

    یہ پیش گوئیوں کی فہرست لیتا ہے اور انہیں سیریل مانیٹر پر پرنٹ کرتا ہے۔

1. میں `detectStock` فنکشن، `for` لوپ کے اس حصے کو جو پیش گوئیوں پر چکر لگاتا ہے، درج ذیل سے بدل دیں:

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

    یہ پیش گوئیوں پر چکر لگاتا ہے اور امکان کا حد سے موازنہ کرتا ہے۔ جن پیش گوئیوں کا امکان حد سے زیادہ ہو، انہیں ایک `list` میں شامل کر کے `processPredictions` فنکشن کو بھیج دیا جاتا ہے۔

1. اپنا کوڈ اپ لوڈ کر کے چلائیں۔ کیمرے کا رخ شیلف پر موجود آبجیکٹس کی طرف کریں اور C بٹن دبائیں۔ آپ کو سیریل مانیٹر میں یہ آؤٹ پٹ نظر آئے گا:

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

    > 💁 ممکن ہے آپ کو `threshold` کو اپنی تصاویر کے لیے مناسب قدر پر سیٹ کرنا پڑے۔

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ur/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 آپ یہ کوڈ [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا اسٹاک کاؤنٹر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
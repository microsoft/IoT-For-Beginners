# GPS ڈیٹا ڈی کوڈ کریں - Wio Terminal

سبق کے اس حصے میں، آپ Wio Terminal کے ذریعے GPS سینسر سے پڑھے گئے NMEA پیغامات کو ڈی کوڈ کریں گے اور عرض بلد اور طول بلد نکالیں گے۔

## GPS ڈیٹا ڈی کوڈ کریں

جب خام NMEA ڈیٹا سیریل پورٹ سے پڑھ لیا جائے، تو اسے اوپن سورس NMEA لائبریری استعمال کرکے ڈی کوڈ کیا جا سکتا ہے۔

### کام - GPS ڈیٹا ڈی کوڈ کریں

آلے کو GPS ڈیٹا ڈی کوڈ کرنے کے لیے پروگرام کریں۔

1. کھولیں `gps-sensor` ایپ پروجیکٹ، اگر یہ پہلے سے کھلا نہ ہو

1. کے لیے لائبریری کا انحصار شامل کریں [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) لائبریری کو پروجیکٹ کی `platformio.ini` فائل میں۔ اس لائبریری میں NMEA ڈیٹا ڈی کوڈ کرنے کا کوڈ موجود ہے۔

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. میں `main.cpp`، TinyGPSPlus لائبریری کے لیے include directive شامل کریں:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. کے اعلان کے نیچے `Serial3`، NMEA جملوں پر کارروائی کے لیے TinyGPSPlus آبجیکٹ کا اعلان کریں:

    ```cpp
    TinyGPSPlus gps;
    ```

1. کے مواد کو درج ذیل سے تبدیل کریں: `printGPSData` فنکشن

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    یہ کوڈ UART سیریل پورٹ سے اگلا کریکٹر پڑھ کر `gps` NMEA ڈی کوڈر میں ڈالتا ہے۔ ہر کریکٹر کے بعد، یہ جانچتا ہے کہ آیا ڈی کوڈر نے ایک درست جملہ پڑھ لیا ہے، پھر یہ جانچتا ہے کہ آیا اس نے درست مقام پڑھا ہے۔ اگر مقام درست ہو، تو یہ اسے سیریل مانیٹر پر بھیجتا ہے، ساتھ ہی ان سیٹلائٹس کی تعداد بھی بھیجتا ہے جنہوں نے اس مقام کے تعین میں حصہ لیا تھا۔

1. کوڈ کو Wio Terminal پر بنائیں اور اپ لوڈ کریں۔

1. اپ لوڈ ہونے کے بعد، آپ سیریل مانیٹر کے ذریعے GPS مقام کا ڈیٹا دیکھ سکتے ہیں۔

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 آپ یہ کوڈ اس فولڈر میں تلاش کر سکتے ہیں: [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) فولڈر۔

😀 ڈیٹا ڈی کوڈ کرنے والا آپ کا GPS سینسر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
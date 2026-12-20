# درجۂ حرارت کی پیمائش - Wio Terminal

اس سبق کے اس حصے میں، آپ اپنے Wio Terminal میں درجۂ حرارت کا ایک سینسر شامل کریں گے اور اس سے درجۂ حرارت کی قدریں پڑھیں گے۔

## ہارڈویئر

Wio Terminal کو درجۂ حرارت کے سینسر کی ضرورت ہے۔

آپ جو سینسر استعمال کریں گے وہ ہے [DHT11 نمی اور درجۂ حرارت کا سینسر](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)، جس میں ایک پیکیج میں 2 سینسر شامل ہیں۔ یہ کافی مقبول ہے، اور بازار میں ایسے کئی سینسر دستیاب ہیں جو درجۂ حرارت، نمی اور بعض اوقات فضائی دباؤ بھی ناپتے ہیں۔ درجۂ حرارت والے سینسر کا جزو منفی درجۂ حرارت کے عددی سر ( (NTC) ) والا تھرمسٹر ہے، یعنی ایسا تھرمسٹر جس کی مزاحمت درجۂ حرارت بڑھنے پر کم ہو جاتی ہے۔

یہ ایک ڈیجیٹل سینسر ہے، اس لیے اس میں اندرونی ADC موجود ہے جو درجۂ حرارت اور نمی کا ڈیجیٹل سگنل بناتا ہے، جسے مائیکروکنٹرولر پڑھ سکتا ہے۔

### درجۂ حرارت کا سینسر جوڑیں

Grove درجۂ حرارت کے سینسر کو Wio Terminal کے ڈیجیٹل پورٹ سے جوڑا جا سکتا ہے۔

#### کام - درجۂ حرارت کا سینسر جوڑیں

درجۂ حرارت کا سینسر جوڑیں۔

![ایک Grove درجۂ حرارت کا سینسر](../../../../../translated_images/ur/grove-dht11.07f8eafceee17004.webp)

1. Grove کیبل کا ایک سرا نمی اور درجۂ حرارت کے سینسر کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی رخ سے لگے گا۔

1. Wio Terminal کو کمپیوٹر یا کسی دوسرے پاور سپلائی سے منقطع رکھ کر، Grove کیبل کا دوسرا سرا Wio Terminal کے دائیں طرف والے Grove ساکٹ میں لگائیں، جب آپ اسکرین کو دیکھ رہے ہوں۔ یہ پاور بٹن سے سب سے دور والا ساکٹ ہے۔

![دائیں طرف والے ساکٹ سے جڑا ہوا Grove درجۂ حرارت کا سینسر](../../../../../translated_images/ur/wio-temperature-sensor.2934928f38c7f79a.webp)

## درجۂ حرارت کے سینسر کو پروگرام کریں

اب Wio Terminal کو منسلک درجۂ حرارت کے سینسر کے استعمال کے لیے پروگرام کیا جا سکتا ہے۔

### کام: درجۂ حرارت کے سینسر کو پروگرام کریں

آلے کو پروگرام کریں۔

1. PlatformIO استعمال کرتے ہوئے بالکل نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام رکھیں `temperature-sensor`۔ `setup` فنکشن میں سیریل پورٹ ترتیب دینے کے لیے کوڈ شامل کریں۔

    > ⚠️ ضرورت پڑنے پر آپ [پروجیکٹ 1، سبق 1 میں PlatformIO پروجیکٹ بنانے کی ہدایات](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. پروجیکٹ کی `platformio.ini` فائل میں Seeed Grove نمی اور درجۂ حرارت سینسر لائبریری کی لائبریری ڈیپنڈنسی شامل کریں:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ ضرورت پڑنے پر آپ [پروجیکٹ 1، سبق 4 میں PlatformIO پروجیکٹ میں لائبریریاں شامل کرنے کی ہدایات](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. درج ذیل `#include` موجودہ `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    یہ کوڈ سینسر کے ساتھ تعامل کے لیے درکار فائلیں درآمد کرتا ہے۔ `DHT.h` ہیڈر فائل میں خود سینسر کا کوڈ ہے، اور `SPI.h` ہیڈر شامل کرنے سے سینسر کے ساتھ رابطے کے لیے درکار کوڈ ایپ کی کمپائلنگ کے وقت منسلک ہو جاتا ہے۔

1. سے پہلے`setup` فنکشن، DHT سینسر کا اعلان کریں:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    یہ `DHT` کلاس کی ایک مثال کا اعلان کرتا ہے، جو **ڈی**جیٹل **ایچ**یومیڈیٹی اور **ٹی**مپریچر `D0`سینسر کو کنٹرول کرتی ہے۔ یہ پورٹ *DHT11* سے منسلک ہے، جو Wio Terminal کا دائیں طرف والا Grove ساکٹ ہے۔ دوسرا پیرامیٹر کوڈ کو بتاتا ہے کہ کون سا سینسر استعمال ہو رہا ہے۔ آپ جو لائبریری استعمال کر رہے ہیں، وہ اس سینسر کی دوسری اقسام کو بھی سپورٹ کرتی ہے۔

1. فنکشن میں `setup` سیریل کنکشن قائم کرنے کے لیے کوڈ شامل کریں:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. فنکشن کے آخر میں، آخری `setup` کے بعد، DHT سینسر شروع کرنے کے لیے ایک کال شامل کریں: `delay`۔

    ```cpp
    dht.begin();
    ```

1. فنکشن میں `loop` سینسر کو کال کرنے اور درجۂ حرارت کو سیریل پورٹ پر پرنٹ کرنے کے لیے کوڈ شامل کریں:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    یہ کوڈ 2 فلوٹس کی ایک خالی ارے بناتا ہے، اور اسے `readTempAndHumidity` پر موجود `DHT` کو کال کرنے کے لیے بھیجتا ہے۔ یہ کال ارے میں 2 قدریں بھرتی ہے - نمی ارے کے 0ویں خانے میں جاتی ہے (یاد رکھیں کہ C++ میں ارے کی گنتی 0 سے شروع ہوتی ہے، اس لیے 0واں خانہ ارے کا 'پہلا' خانہ ہوتا ہے)، اور درجۂ حرارت پہلے خانے میں جاتا ہے۔

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. کوڈ کو بلڈ کریں اور Wio Terminal پر اپ لوڈ کریں۔

    > ⚠️ ضرورت پڑنے پر آپ [پروجیکٹ 1، سبق 1 میں PlatformIO پروجیکٹ بنانے کی ہدایات](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. اپ لوڈ ہونے کے بعد، آپ سیریل مانیٹر استعمال کرتے ہوئے درجۂ حرارت دیکھ سکتے ہیں:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 یہ کوڈ آپ کو [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) فولڈر میں مل سکتا ہے۔

😀 آپ کا درجۂ حرارت سینسر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# GPS ڈیٹا پڑھیں - Wio Terminal

سبق کے اس حصے میں، آپ اپنے Wio Terminal میں GPS سینسر شامل کریں گے اور اس سے قدریں پڑھیں گے۔

## ہارڈویئر

Wio Terminal کے لیے GPS سینسر درکار ہے۔

آپ جو سینسر استعمال کریں گے وہ ہے [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)۔ یہ سینسر تیز اور درست لوکیشن حاصل کرنے کے لیے متعدد GPS سسٹمز سے منسلک ہو سکتا ہے۔ سینسر کے دو حصے ہیں: سینسر کے بنیادی الیکٹرانکس، اور ایک بیرونی اینٹینا جو سیٹلائٹس سے ریڈیو لہریں وصول کرنے کے لیے باریک تار سے منسلک ہے۔

یہ UART سینسر ہے، اس لیے GPS ڈیٹا UART کے ذریعے بھیجتا ہے۔

### GPS سینسر کو منسلک کریں

Grove GPS سینسر کو Wio Terminal سے منسلک کیا جا سکتا ہے۔

#### کام - GPS سینسر کو منسلک کریں

GPS سینسر کو منسلک کریں۔

![ایک Grove GPS سینسر](../../../../../translated_images/ur/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove کیبل کا ایک سرا GPS سینسر کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی رخ سے لگے گی۔

1. Wio Terminal کو کمپیوٹر یا بجلی کے کسی دوسرے ذریعے سے منقطع رکھ کر، Grove کیبل کا دوسرا سرا Wio Terminal کے بائیں جانب والے Grove ساکٹ میں لگائیں، جب آپ اسکرین کی طرف دیکھ رہے ہوں۔ یہ پاور بٹن کے سب سے قریب والا ساکٹ ہے۔

    ![بائیں جانب والے ساکٹ سے منسلک Grove GPS سینسر](../../../../../translated_images/ur/wio-gps-sensor.19fd52b81ce58095.webp)

1. GPS سینسر کو اس طرح رکھیں کہ اس کا منسلک اینٹینا آسمان کی طرف کھلا ہو، مثلاً کسی کھلی کھڑکی کے پاس یا باہر۔ اینٹینا کے راستے میں کوئی رکاوٹ نہ ہو تو زیادہ واضح سگنل حاصل کرنا آسان ہوتا ہے۔

1. اب آپ Wio Terminal کو اپنے کمپیوٹر سے منسلک کر سکتے ہیں۔

1. GPS سینسر میں دو LED ہیں: نیلی LED ڈیٹا بھیجتے وقت چمکتی ہے، اور سبز LED سیٹلائٹس سے ڈیٹا وصول کرتے وقت ہر سیکنڈ چمکتی ہے۔ Wio Terminal کو آن کرتے وقت یقینی بنائیں کہ نیلی LED چمک رہی ہو۔ چند منٹ بعد سبز LED چمکنے لگے گی؛ اگر ایسا نہ ہو تو اینٹینا کی جگہ تبدیل کرنے کی ضرورت ہو سکتی ہے۔

## GPS سینسر کو پروگرام کریں

اب Wio Terminal کو منسلک GPS سینسر استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - GPS سینسر کو پروگرام کریں

ڈیوائس کو پروگرام کریں۔

1. PlatformIO استعمال کرتے ہوئے بالکل نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام رکھیں `gps-sensor`۔ کوڈ شامل کریں `setup` فنکشن میں تاکہ سیریل پورٹ ترتیب دی جا سکے۔

1. درج ذیل include ہدایت کو `main.cpp` فائل کے شروع میں شامل کریں۔ اس سے ایک ہیڈر فائل شامل ہوتی ہے جس میں بائیں جانب والے Grove پورٹ کو UART کے لیے ترتیب دینے والے فنکشنز ہیں۔

    ```cpp
    #include <wiring_private.h>
    ```

1. اس کے نیچے، UART پورٹ سے سیریل پورٹ کنکشن ظاہر کرنے کے لیے کوڈ کی درج ذیل سطر شامل کریں:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. آپ کو کچھ اندرونی سگنل ہینڈلرز کو اس سیریل پورٹ پر بھیجنے کے لیے کوڈ شامل کرنا ہوگا۔ درج ذیل کوڈ، `Serial3` اعلان کے نیچے شامل کریں:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. اس فنکشن میں، جہاں `setup` پورٹ کو ترتیب دیا گیا ہے، UART سیریل پورٹ کو درج ذیل کوڈ سے ترتیب دیں: `Serial` اس کوڈ کے بعد،

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. فنکشن میں Grove پن کو سیریل پورٹ سے منسلک کرنے کے لیے درج ذیل کوڈ شامل کریں: `setup` GPS ڈیٹا کو سیریل مانیٹر پر بھیجنے کے لیے،

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. فنکشن سے پہلے درج ذیل فنکشن شامل کریں: `loop` فنکشن میں UART سیریل پورٹ سے پڑھنے اور آؤٹ پٹ کو سیریل مانیٹر پر دکھانے کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. فنکشن میں، `loop` UART سیریل پورٹ سے پڑھنے اور آؤٹ پٹ کو سیریل مانیٹر پر دکھانے کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    یہ کوڈ UART سیریل پورٹ سے ڈیٹا پڑھتا ہے۔ `readStringUntil` فنکشن اختتامی کریکٹر تک پڑھتا ہے، جو اس مثال میں نئی سطر ہے۔ اس طرح NMEA کا ایک مکمل جملہ پڑھا جائے گا (NMEA جملوں کا اختتام نئی سطر کے کریکٹر سے ہوتا ہے)۔ جب تک UART سیریل پورٹ سے ڈیٹا پڑھا جا سکتا ہے، اسے پڑھ کر `printGPSData` فنکشن کے ذریعے سیریل مانیٹر پر بھیجا جاتا ہے۔ جب مزید ڈیٹا پڑھنے کے لیے نہ ہو تو `loop` ایک سیکنڈ کی تاخیر کرتا ہے (1,000ms).

1. کوڈ بنائیں اور اسے Wio Terminal پر اپ لوڈ کریں۔

1. اپ لوڈ ہونے کے بعد، آپ سیریل مانیٹر کے ذریعے GPS ڈیٹا دیکھ سکتے ہیں۔

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 آپ کو یہ کوڈ [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) فولڈر میں مل سکتا ہے۔

😀 آپ کا GPS سینسر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
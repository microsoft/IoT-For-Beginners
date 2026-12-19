# ٹائمر سیٹ کریں - Wio Terminal

سبق کے اس حصے میں، آپ تقریر کو سمجھنے کے لیے اپنے سرورلیس کوڈ کو کال کریں گے، اور نتائج کی بنیاد پر اپنے Wio Terminal پر ٹائمر سیٹ کریں گے۔

## ٹائمر سیٹ کریں

اسپیچ ٹو ٹیکسٹ کال سے واپس آنے والا متن آپ کے سرورلیس کوڈ کو بھیجنا ہوگا تاکہ اسے LUIS کے ذریعے پروسیس کیا جا سکے اور ٹائمر کے لیے سیکنڈز کی تعداد حاصل ہو۔ سیکنڈز کی یہ تعداد ٹائمر سیٹ کرنے کے لیے استعمال کی جا سکتی ہے۔

Arduino میں مائیکروکنٹرولرز کو متعدد تھریڈز کی مقامی معاونت حاصل نہیں ہوتی، اس لیے ٹائمر کی کوئی معیاری کلاسیں نہیں ہیں جیسی آپ کو Python یا دوسری اعلیٰ سطح کی زبانوں میں کوڈنگ کرتے وقت مل سکتی ہیں۔ اس کے بجائے، آپ ایسی ٹائمر لائبریریاں استعمال کر سکتے ہیں جو گزرے ہوئے وقت کی پیمائش کرنے کے لیے `loop` فنکشن استعمال کرتی ہیں اور وقت پورا ہونے پر فنکشنز کو کال کرتی ہیں۔

### کام — متن کو سرورلیس فنکشن کو بھیجیں

1. کھولیں `smart-timer` پروجیکٹ کو VS Code میں، اگر یہ پہلے سے کھلا نہیں ہے۔

1. کھولیں `config.h` ہیڈر فائل اور اپنی فنکشن ایپ کا URL شامل کریں:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    تبدیل کریں `<URL>` اسے اپنی فنکشن ایپ کے URL سے، جو آپ نے پچھلے سبق کے آخری مرحلے میں حاصل کیا تھا، اور جو آپ کی مقامی مشین کے IP ایڈریس کی طرف اشارہ کرتا ہے جہاں فنکشن ایپ چل رہی ہے۔

1. میں ایک نئی فائل بنائیں `src` فولڈر میں جس کا نام `language_understanding.h`ہے۔ اسے ایک کلاس کی تعریف کے لیے استعمال کیا جائے گا جو پہچانی گئی تقریر کو آپ کی فنکشن ایپ کو بھیجے گی تاکہ اسے LUIS کے ذریعے سیکنڈز میں تبدیل کیا جا سکے۔

1. اس فائل کے آغاز میں درج ذیل شامل کریں:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    یہ کچھ درکار ہیڈر فائلیں شامل کرتا ہے۔

1. ایک کلاس متعین کریں جس کا نام `LanguageUnderstanding`ہو، اور اس کلاس کا ایک مثالی متغیر اعلان کریں:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. اپنی فنکشن ایپ کو کال کرنے کے لیے، آپ کو ایک WiFi کلائنٹ کا اعلان کرنا ہوگا۔ کلاس کے `private` سیکشن میں درج ذیل شامل کریں:

    ```cpp
    WiFiClient _client;
    ```

1. کے `public` سیکشن میں، ایک طریقہ متعین کریں جس کا نام `GetTimerDuration` ہو تاکہ فنکشن ایپ کو کال کیا جا سکے:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. کے `GetTimerDuration` طریقے میں، فنکشن ایپ کو بھیجے جانے والے JSON کی تیاری کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    یہ `GetTimerDuration` طریقے کو بھیجے گئے متن کو درج ذیل JSON میں تبدیل کرتا ہے:

    ```json
    {
        "text" : "<text>"
    }
    ```

    جہاں `<text>` فنکشن کو بھیجا گیا متن ہے۔

1. اس کے نیچے، فنکشن ایپ کو کال کرنے کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    یہ JSON باڈی بھیجتے ہوئے فنکشن ایپ کو POST درخواست بھیجتا ہے اور جوابی کوڈ حاصل کرتا ہے۔

1. اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    یہ کوڈ جوابی کوڈ چیک کرتا ہے۔ اگر یہ 200 (کامیابی)ہے، تو جواب کی باڈی سے ٹائمر کے لیے سیکنڈز کی تعداد حاصل کی جاتی ہے۔ بصورتِ دیگر، سیریل مانیٹر پر ایک خرابی بھیجی جاتی ہے اور سیکنڈز کی تعداد 0 پر سیٹ ہو جاتی ہے۔

1. HTTP کنکشن بند کرنے اور سیکنڈز کی تعداد واپس کرنے کے لیے اس طریقے کے آخر میں درج ذیل کوڈ شامل کریں:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. کی `main.cpp` فائل میں، یہ نیا ہیڈر شامل کریں:

    ```cpp
    #include "speech_to_text.h"
    ```

1. کے `processAudio` فنکشن کے آخر میں، ٹائمر کا دورانیہ حاصل کرنے کے لیے `GetTimerDuration` طریقہ کال کریں:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    یہ کال سے موصول ہونے والے متن کو `SpeechToText` کلاس کے ذریعے ٹائمر کے سیکنڈز کی تعداد میں تبدیل کرتا ہے۔

### کام — ٹائمر سیٹ کریں

سیکنڈز کی تعداد ٹائمر سیٹ کرنے کے لیے استعمال کی جا سکتی ہے۔

1. درج ذیل لائبریری انحصار کو `platformio.ini` فائل میں شامل کریں تاکہ ٹائمر سیٹ کرنے کے لیے ایک لائبریری شامل ہو جائے:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. اس لائبریری کے لیے include ہدایت `main.cpp` فائل میں شامل کریں:

    ```cpp
    #include <arduino-timer.h>
    ```

1. سے پہلے `processAudio` فنکشن میں، درج ذیل کوڈ شامل کریں:

    ```cpp
    auto timer = timer_create_default();
    ```

    یہ کوڈ ایک ٹائمر کا اعلان کرتا ہے جس کا نام `timer`.

1. ہے۔ اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    یہ `say` فنکشن آخرکار متن کو تقریر میں تبدیل کرے گا، لیکن فی الحال یہ صرف بھیجے گئے متن کو سیریل مانیٹر پر لکھے گا۔

1. کے `say` فنکشن کے نیچے، درج ذیل کوڈ شامل کریں:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    یہ ایک کال بیک فنکشن ہے جسے ٹائمر کی میعاد ختم ہونے پر کال کیا جائے گا۔ اسے ایک پیغام دیا جاتا ہے جو ٹائمر کی میعاد ختم ہونے پر کہا جائے گا۔ ٹائمر بار بار چل سکتے ہیں، اور اسے اس کال بیک کی واپسی کی قدر سے کنٹرول کیا جا سکتا ہے — یہ واپس کرتا ہے `false`، تاکہ ٹائمر کو دوبارہ نہ چلنے کی ہدایت دی جا سکے۔

1. کے `processAudio` فنکشن کے آخر میں درج ذیل کوڈ شامل کریں:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    یہ کوڈ سیکنڈز کی کل تعداد چیک کرتا ہے، اور اگر یہ 0 ہو تو فنکشن کال سے واپس آ جاتا ہے تاکہ کوئی ٹائمر سیٹ نہ ہو۔ پھر یہ سیکنڈز کی کل تعداد کو منٹوں اور سیکنڈز میں تبدیل کرتا ہے۔

1. اس کوڈ کے نیچے، ٹائمر شروع ہونے پر کہنے کے لیے پیغام بنانے کی خاطر درج ذیل شامل کریں:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. اس کے نیچے، ٹائمر کی میعاد ختم ہونے پر کہنے کے لیے پیغام بنانے کا ایسا ہی کوڈ شامل کریں:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. اس کے بعد، ٹائمر شروع ہونے کا پیغام کہیں:

    ```cpp
    say(begin_message);
    ```

1. اس فنکشن کے آخر میں، ٹائمر شروع کریں:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    یہ ٹائمر کو متحرک کرتا ہے۔ ٹائمر ملی سیکنڈز میں سیٹ ہوتا ہے، اس لیے سیکنڈز کی کل تعداد کو 1,000 سے ضرب دے کر ملی سیکنڈز میں تبدیل کیا جاتا ہے۔ `timerExpired` فنکشن کو کال بیک کے طور پر دیا جاتا ہے، اور `end_message` کو کال بیک کو بھیجے جانے والے آرگیومنٹ کے طور پر دیا جاتا ہے۔ یہ کال بیک صرف `void *` آرگیومنٹس لیتا ہے، اس لیے اسٹرنگ کو مناسب شکل میں تبدیل کیا جاتا ہے۔

1. آخر میں، ٹائمر کو *ٹِک*, کرنا ہوگا، اور یہ کام `loop` فنکشن میں ہوتا ہے۔ `loop` فنکشن کے آخر میں درج ذیل کوڈ شامل کریں:

    ```cpp
    timer.tick();
    ```

1. اس کوڈ کو بنائیں، اپنے Wio Terminal پر اپ لوڈ کریں، اور سیریل مانیٹر کے ذریعے آزمائیں۔ جب آپ سیریل مانیٹر میں `Ready` دیکھیں تو C بٹن دبائیں (جو بائیں جانب ہے اور پاور سوئچ کے سب سے قریب ہے)، اور بولیں۔ 4 سیکنڈ کی آڈیو ریکارڈ کی جائے گی، متن میں تبدیل ہوگی، پھر آپ کی فنکشن ایپ کو بھیجی جائے گی، اور ایک ٹائمر سیٹ ہو جائے گا۔ یقینی بنائیں کہ آپ کی فنکشن ایپ مقامی طور پر چل رہی ہے۔

    آپ دیکھیں گے کہ ٹائمر کب شروع ہوتا ہے اور کب ختم ہوتا ہے۔

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) فولڈر۔

😀 آپ کا ٹائمر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
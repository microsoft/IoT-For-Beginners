# اپنی نائٹ لائٹ کو انٹرنیٹ پر کنٹرول کریں - Wio Terminal

IoT ڈیوائس کو اس کے ساتھ رابطے کے لیے کوڈ کرنا ضروری ہے *test.mosquitto.org* MQTT کا استعمال کرتے ہوئے لائٹ سینسر کی ریڈنگ والی ٹیلی میٹری کی قدریں بھیجنے اور LED کو کنٹرول کرنے کے لیے کمانڈز وصول کرنے کے لیے۔

سبق کے اس حصے میں، آپ اپنے Wio Terminal کو MQTT بروکر سے منسلک کریں گے۔

## WiFi اور MQTT کی Arduino لائبریریاں انسٹال کریں

MQTT بروکر کے ساتھ رابطے کے لیے، آپ کو Wio Terminal میں WiFi چپ استعمال کرنے اور MQTT کے ساتھ رابطہ کرنے کی خاطر کچھ Arduino لائبریریاں انسٹال کرنا ہوں گی۔ Arduino ڈیوائسز کے لیے تیار کرتے وقت، آپ وسیع پیمانے پر ایسی لائبریریاں استعمال کر سکتے ہیں جن میں اوپن سورس کوڈ شامل ہوتا ہے اور جو بہت سی صلاحیتیں فراہم کرتی ہیں۔ Seeed، Wio Terminal کے لیے ایسی لائبریریاں شائع کرتا ہے جو اسے WiFi کے ذریعے رابطہ کرنے کی سہولت دیتی ہیں۔ دیگر ڈویلپرز نے MQTT بروکرز سے رابطے کے لیے لائبریریاں شائع کی ہیں، اور آپ انہیں اپنی ڈیوائس کے ساتھ استعمال کریں گے۔

یہ لائبریریاں سورس کوڈ کی صورت میں فراہم کی جاتی ہیں، جسے PlatformIO میں خودکار طور پر درآمد کیا جا سکتا ہے اور آپ کی ڈیوائس کے لیے کمپائل کیا جا سکتا ہے۔ اس طرح Arduino لائبریریاں Arduino فریم ورک کی معاونت کرنے والی کسی بھی ڈیوائس پر کام کریں گی، بشرطیکہ اس لائبریری کو درکار مخصوص ہارڈویئر ڈیوائس میں موجود ہو۔ کچھ لائبریریاں، مثلاً Seeed کی WiFi لائبریریاں، مخصوص ہارڈویئر کے لیے ہوتی ہیں۔

لائبریریاں عمومی طور پر انسٹال کی جا سکتی ہیں اور ضرورت پڑنے پر کمپائل کی جا سکتی ہیں، یا کسی مخصوص پروجیکٹ میں انسٹال کی جا سکتی ہیں۔ اس اسائنمنٹ کے لیے لائبریریاں پروجیکٹ میں انسٹال کی جائیں گی۔

✅ آپ لائبریریوں کے انتظام اور انہیں تلاش کرنے اور انسٹال کرنے کے طریقے کے بارے میں مزید معلومات یہاں حاصل کر سکتے ہیں: [PlatformIO کی لائبریریوں کی دستاویزات](https://docs.platformio.org/en/latest/librarymanager/index.html).

### کام - WiFi اور MQTT کی Arduino لائبریریاں انسٹال کریں

Arduino لائبریریاں انسٹال کریں۔

1. VS Code میں نائٹ لائٹ پروجیکٹ کھولیں۔

1. درج ذیل کو آخر میں شامل کریں `platformio.ini` فائل:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    اس سے Seeed کی WiFi لائبریریاں درآمد ہوتی ہیں۔ `@ <number>` سِنٹیکس لائبریری کے مخصوص ورژن نمبر کی نشاندہی کرتا ہے۔

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. درج ذیل کو شامل کریں `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    اس سے [PubSubClient](https://github.com/knolleary/pubsubclient)درآمد ہوتا ہے، جو Arduino کا MQTT کلائنٹ ہے

## WiFi سے منسلک ہوں

اب Wio Terminal کو WiFi سے منسلک کیا جا سکتا ہے۔

### کام - WiFi سے منسلک ہوں

Wio Terminal کو WiFi سے منسلک کریں۔

1. ایک نئی فائل بنائیں `src` فولڈر میں، جس کا نام `config.h`ہے۔ یہ کام `src` فولڈر، یا اس کے اندر موجود `main.cpp` فائل منتخب کر کے، اور ایکسپلورر سے **نئی فائل** کا بٹن منتخب کر کے کیا جا سکتا ہے۔ یہ بٹن صرف اسی وقت ظاہر ہوتا ہے جب کرسر ایکسپلورر پر ہو۔

    ![نئی فائل کا بٹن](../../../../../translated_images/ur/vscode-new-file-button.182702340fe6723c.webp)

1. اپنے WiFi کی اسناد کے مستقل متغیرات متعین کرنے کے لیے اس فائل میں درج ذیل کوڈ شامل کریں:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    کی جگہ `<SSID>` اپنے WiFi کا SSID لکھیں۔ `<PASSWORD>` کی جگہ اپنے WiFi کا پاس ورڈ لکھیں۔

1. کھولیں `main.cpp` فائل

1. درج ذیل `#include` ہدایات فائل کے شروع میں شامل کریں:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    اس میں ان لائبریریوں کی ہیڈر فائلیں شامل ہیں جو آپ نے پہلے شامل کی تھیں، نیز کنفیگ ہیڈر فائل بھی۔ یہ ہیڈر فائلیں PlatformIO کو بتاتی ہیں کہ لائبریریوں کا کوڈ شامل کیا جائے۔ ان ہیڈر فائلوں کو واضح طور پر شامل کیے بغیر، کچھ کوڈ کمپائل نہیں ہوگا اور آپ کو کمپائلر کی غلطیاں ملیں گی۔

1. درج ذیل کوڈ اس سے اوپر شامل کریں `setup` فنکشن:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    یہ کوڈ اس وقت تک چلتا رہتا ہے جب تک ڈیوائس WiFi سے منسلک نہیں ہو جاتی، اور کنفیگ ہیڈر فائل سے SSID اور پاس ورڈ استعمال کر کے رابطہ کرنے کی کوشش کرتا ہے۔

1. اس فنکشن کو کال کرنے کے لیے ایک کال شامل کریں `setup` فنکشن کے آخر میں، پنز کو کنفیگر کرنے کے بعد۔

    ```cpp
    connectWiFi();
    ```

1. یہ کوڈ اپنی ڈیوائس پر اپ لوڈ کر کے دیکھیں کہ WiFi کنکشن کام کر رہا ہے۔ آپ کو سیریل مانیٹر میں یہ نظر آنا چاہیے۔

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT سے منسلک ہوں

Wio Terminal کے WiFi سے منسلک ہو جانے کے بعد، اسے MQTT بروکر سے منسلک کیا جا سکتا ہے۔

### کام - MQTT سے منسلک ہوں

MQTT بروکر سے منسلک ہوں۔

1. درج ذیل کوڈ آخر میں شامل کریں `config.h` MQTT بروکر کے کنکشن کی تفصیلات متعین کرنے کے لیے فائل:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    کی جگہ `<ID>` ایک منفرد ID لکھیں، جسے اس ڈیوائس کلائنٹ کے نام اور بعد میں اس ڈیوائس کے شائع کردہ اور سبسکرائب کردہ موضوعات کے لیے استعمال کیا جائے گا۔ *test.mosquitto.org* بروکر عوامی ہے اور بہت سے لوگ اسے استعمال کرتے ہیں، جن میں اس اسائنمنٹ پر کام کرنے والے دوسرے طلبہ بھی شامل ہیں۔ منفرد MQTT کلائنٹ نام اور موضوعات کے نام رکھنے سے یہ یقینی ہوتا ہے کہ آپ کا کوڈ کسی اور کے کوڈ سے متصادم نہیں ہوگا۔ اس اسائنمنٹ میں بعد میں سرور کوڈ بناتے وقت بھی آپ کو اس ID کی ضرورت ہوگی۔

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. کھولیں `main.cpp` فائل، اور درج ذیل کوڈ اس کے نیچے شامل کریں `connectWiFi` فنکشن اور اس سے اوپر `setup` فنکشن:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    یہ کوڈ Wio Terminal کی WiFi لائبریریوں سے WiFi کلائنٹ بناتا ہے اور اسے MQTT کلائنٹ بنانے کے لیے استعمال کرتا ہے۔

1. اس کوڈ کے نیچے، درج ذیل شامل کریں:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    یہ فنکشن MQTT بروکر سے کنکشن کی جانچ کرتا ہے اور اگر کنکشن موجود نہ ہو تو دوبارہ منسلک ہوتا ہے۔ جب تک کنکشن نہ ہو، یہ مسلسل چلتا رہتا ہے اور کنفیگ ہیڈر فائل میں متعین منفرد کلائنٹ نام استعمال کرتے ہوئے رابطہ کرنے کی کوشش کرتا ہے۔

    If the connection fails, it retries after 5 seconds.

1. درج ذیل کوڈ اس کے نیچے شامل کریں `reconnectMQTTClient` فنکشن:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    یہ کوڈ کلائنٹ کے لیے MQTT بروکر متعین کرتا ہے، اور پیغام موصول ہونے پر چلنے والا کال بیک بھی ترتیب دیتا ہے۔ اس کے بعد یہ بروکر سے منسلک ہونے کی کوشش کرتا ہے۔

1. کال کریں `createMQTTClient` فنکشن کو `setup` فنکشن میں، WiFi کے منسلک ہونے کے بعد۔

1. پورے `loop` فنکشن کی جگہ درج ذیل شامل کریں:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    یہ کوڈ پہلے MQTT بروکر سے دوبارہ منسلک ہوتا ہے۔ یہ کنکشن آسانی سے ٹوٹ سکتے ہیں، اس لیے باقاعدگی سے جانچنا اور ضرورت پڑنے پر دوبارہ منسلک ہونا مفید ہے۔ اس کے بعد یہ MQTT کلائنٹ پر `loop` طریقہ کال کرتا ہے تاکہ سبسکرائب کیے گئے موضوع پر آنے والے پیغامات پر کارروائی کی جا سکے۔ یہ ایپ سنگل تھریڈڈ ہے، اس لیے پس منظر کے تھریڈ پر پیغامات موصول نہیں ہو سکتے؛ لہٰذا نیٹ ورک کنکشن پر انتظار کرتے ہوئے پیغامات پر کارروائی کرنے کے لیے مین تھریڈ میں وقت مختص کرنا ضروری ہے۔

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. کوڈ اپنے Wio Terminal پر اپ لوڈ کریں اور سیریل مانیٹر میں دیکھیں کہ ڈیوائس WiFi اور MQTT سے منسلک ہو رہی ہے۔

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) فولڈر۔

😀 آپ نے اپنی ڈیوائس کو کامیابی سے MQTT بروکر سے منسلک کر لیا ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
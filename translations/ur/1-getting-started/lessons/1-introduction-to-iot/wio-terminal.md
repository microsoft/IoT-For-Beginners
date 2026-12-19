# Wio Terminal

یہ [Seeed Studios کا Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ایک Arduino سے مطابقت رکھنے والا مائیکروکنٹرولر ہے، جس میں WiFi اور کچھ سینسرز اور ایکچویٹرز شامل ہیں، نیز مزید سینسرز اور ایکچویٹرز شامل کرنے کے لیے پورٹس بھی ہیں، جو ایک ہارڈویئر ایکو سسٹم استعمال کرتے ہیں جسے [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios کا ایک Wio Terminal](../../../../../translated_images/ur/wio-terminal.b8299ee16587db9a.webp)

## سیٹ اپ

اپنا Wio Terminal استعمال کرنے کے لیے، آپ کو اپنے کمپیوٹر پر کچھ مفت سافٹ ویئر انسٹال کرنا ہوگا۔ WiFi سے منسلک ہونے سے پہلے آپ کو Wio Terminal کا فرم ویئر بھی اپ ڈیٹ کرنا ہوگا۔

### کام - سیٹ اپ

درکار سافٹ ویئر انسٹال کریں اور فرم ویئر اپ ڈیٹ کریں۔

1. Visual Studio Code انسٹال کریں (VS Code). یہ وہ ایڈیٹر ہے جسے آپ اپنے ڈیوائس کا کوڈ C/C++ میں لکھنے کے لیے استعمال کریں گے۔ ہدایات کے لیے [VS Code کی دستاویزات](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) دیکھیں کہ VS Code کیسے انسٹال کریں۔

    > 💁 Arduino کی ڈیولپمنٹ کے لیے ایک اور مقبول IDE، [Arduino IDE](https://www.arduino.cc/en/software)ہے۔ اگر آپ اس ٹول سے پہلے ہی واقف ہیں، تو آپ اسے VS Code اور PlatformIO کے بجائے استعمال کر سکتے ہیں، لیکن اسباق میں VS Code استعمال کرنے کی ہدایات دی جائیں گی۔

1. VS Code PlatformIO ایکسٹینشن انسٹال کریں۔ یہ VS Code کی ایک ایکسٹینشن ہے جو مائیکروکنٹرولرز کو C/C++ میں پروگرام کرنے کی سہولت دیتی ہے۔ ہدایات کے لیے [PlatformIO ایکسٹینشن کی دستاویزات](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) دیکھیں کہ یہ ایکسٹینشن VS Code میں کیسے انسٹال کریں۔ اس ایکسٹینشن کو C اور C++ کوڈ کے ساتھ کام کرنے کے لیے Microsoft C/C++ ایکسٹینشن درکار ہے، اور C/C++ ایکسٹینشن PlatformIO انسٹال کرتے وقت خودکار طور پر انسٹال ہو جاتی ہے۔

1. اپنے Wio Terminal کو کمپیوٹر سے منسلک کریں۔ Wio Terminal کے نچلے حصے میں USB-C پورٹ ہے، جسے آپ کے کمپیوٹر کے USB پورٹ سے منسلک کرنا ہوگا۔ Wio Terminal کے ساتھ USB-C سے USB-A کیبل آتی ہے، لیکن اگر آپ کے کمپیوٹر میں صرف USB-C پورٹس ہیں تو آپ کو USB-C کیبل یا USB-A سے USB-C اڈاپٹر درکار ہوگا۔

1. میں دی گئی ہدایات پر عمل کریں [Wio Terminal Wiki WiFi Overview کی دستاویزات](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) تاکہ اپنا Wio Terminal سیٹ اپ کر کے فرم ویئر اپ ڈیٹ کر سکیں۔

## ہیلو ورلڈ

نئی پروگرامنگ زبان یا ٹیکنالوجی شروع کرتے وقت روایتی طور پر ایک 'Hello World' ایپلیکیشن بنائی جاتی ہے — ایک چھوٹی سی ایپلیکیشن جو کچھ اس طرح کا متن دکھاتی ہے `"Hello World"` تاکہ ظاہر ہو کہ تمام ٹولز درست طور پر ترتیب دیے گئے ہیں۔

Wio Terminal کے لیے Hello World ایپ یقینی بنائے گی کہ آپ نے Visual Studio Code کو PlatformIO کے ساتھ درست طور پر انسٹال کیا ہے اور اسے مائیکروکنٹرولر کی ڈیولپمنٹ کے لیے سیٹ اپ کیا ہے۔

### PlatformIO پروجیکٹ بنائیں

پہلا قدم Wio Terminal کے لیے ترتیب شدہ PlatformIO استعمال کرتے ہوئے نیا پروجیکٹ بنانا ہے۔

#### کام - PlatformIO پروجیکٹ بنائیں

PlatformIO پروجیکٹ بنائیں۔

1. Wio Terminal کو اپنے کمپیوٹر سے منسلک کریں

1. VS Code کھولیں

1. PlatformIO کا آئیکن سائیڈ مینو بار میں ہوگا:

    ![PlatformIO مینو کا اختیار](../../../../../translated_images/ur/vscode-platformio-menu.297be26b9733e5c4.webp)

    اس مینو آئٹم کو منتخب کریں، پھر منتخب کریں *PIO Home -> کھولیں*

    ![PlatformIO کھولنے کا اختیار](../../../../../translated_images/ur/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. خوش آمدید اسکرین سے **+ New Project** بٹن منتخب کریں

    ![نیا پروجیکٹ بٹن](../../../../../translated_images/ur/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. میں پروجیکٹ ترتیب دیں *Project Wizard*:

    1. اپنے پروجیکٹ کا نام رکھیں `nightlight`

    1. کے *Board* ڈراپ ڈاؤن میں، `WIO` بورڈز فلٹر کرنے کے لیے درج کریں، اور منتخب کریں *Seeeduino Wio Terminal*

    1. کو *Framework* ہی رہنے دیں *Arduino*

    1. یا تو *Use default location* چیک باکس کو نشان زد رہنے دیں، یا اس کا نشان ہٹا کر اپنے پروجیکٹ کے لیے مقام منتخب کریں

    1. منتخب کریں **Finish** بٹن

    ![مکمل شدہ پروجیکٹ وزرڈ](../../../../../translated_images/ur/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO، Wio Terminal کے لیے کوڈ کمپائل کرنے کے لیے درکار اجزا ڈاؤن لوڈ کرے گا اور آپ کا پروجیکٹ بنائے گا۔ اس میں چند منٹ لگ سکتے ہیں۔

### PlatformIO پروجیکٹ کا جائزہ لیں

VS Code ایکسپلورر میں PlatformIO وزرڈ کی بنائی ہوئی کئی فائلیں اور فولڈرز دکھائی دیں گے۔

#### فولڈرز

* `.pio` - اس فولڈر میں PlatformIO کو درکار عارضی ڈیٹا، مثلاً لائبریریاں یا کمپائل شدہ کوڈ، ہوتا ہے۔ حذف ہونے پر یہ خودکار طور پر دوبارہ بن جاتا ہے، اور اگر آپ GitHub جیسی سائٹس پر اپنا پروجیکٹ شیئر کر رہے ہوں تو اسے سورس کوڈ کنٹرول میں شامل کرنے کی ضرورت نہیں۔
* `.vscode` - اس فولڈر میں PlatformIO اور VS Code کے زیرِ استعمال کنفیگریشن ہوتی ہے۔ حذف ہونے پر یہ خودکار طور پر دوبارہ بن جاتا ہے، اور اگر آپ GitHub جیسی سائٹس پر اپنا پروجیکٹ شیئر کر رہے ہوں تو اسے سورس کوڈ کنٹرول میں شامل کرنے کی ضرورت نہیں۔
* `include` - یہ فولڈر آپ کے کوڈ میں اضافی لائبریریاں شامل کرتے وقت درکار بیرونی ہیڈر فائلوں کے لیے ہے۔ ان اسباق میں آپ یہ فولڈر استعمال نہیں کریں گے۔
* `lib` - یہ فولڈر ان بیرونی لائبریریوں کے لیے ہے جنہیں آپ اپنے کوڈ سے کال کرنا چاہتے ہیں۔ ان اسباق میں آپ یہ فولڈر استعمال نہیں کریں گے۔
* `src` - اس فولڈر میں آپ کی ایپلیکیشن کا مرکزی سورس کوڈ ہوتا ہے۔ ابتدا میں، اس میں ایک ہی فائل ہوگی - `main.cpp`.
* `test` - یہ فولڈر آپ کے کوڈ کے کسی بھی یونٹ ٹیسٹ کے لیے ہے

#### فائلیں

* `main.cpp` - یہ فائل `src` فولڈر میں آپ کی ایپلیکیشن کا انٹری پوائنٹ رکھتی ہے۔ اس فائل کو کھولیں، اس میں درج ذیل کوڈ ہوگا:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    ڈیوائس شروع ہونے پر، Arduino فریم ورک `setup` فنکشن کو ایک بار چلائے گا، پھر `loop` فنکشن کو بار بار چلائے گا، یہاں تک کہ ڈیوائس بند کر دی جائے۔

* `.gitignore` - یہ فائل ان فائلوں اور ڈائریکٹریوں کی فہرست دیتی ہے جنہیں آپ کے کوڈ کو git سورس کوڈ کنٹرول میں شامل کرتے وقت نظرانداز کرنا چاہیے، مثلاً GitHub پر ریپوزٹری اپ لوڈ کرتے وقت۔

* `platformio.ini` - اس فائل میں آپ کے ڈیوائس اور ایپ کی کنفیگریشن ہے۔ اس فائل کو کھولیں، اس میں درج ذیل کوڈ ہوگا:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    یہ `[env:seeed_wio_terminal]` سیکشن میں Wio Terminal کی کنفیگریشن ہے۔ آپ متعدد `env` سیکشن رکھ سکتے ہیں تاکہ آپ کا کوڈ متعدد بورڈز کے لیے کمپائل ہو سکے۔

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal کے استعمال کردہ ہارڈویئر کی وضاحت کرتا ہے (ATSAMD51 پر مبنی مائیکروکنٹرولر)
  * `board = seeed_wio_terminal` مائیکروکنٹرولر بورڈ کی قسم متعین کرتا ہے (Wio Terminal)
  * `framework = arduino` یہ بتاتا ہے کہ یہ پروجیکٹ Arduino فریم ورک استعمال کر رہا ہے۔

### Hello World ایپ لکھیں

اب آپ Hello World ایپ لکھنے کے لیے تیار ہیں۔

#### کام - Hello World ایپ لکھیں

Hello World ایپ لکھیں۔

1. کھولیں `main.cpp` فائل کو VS Code میں

1. کوڈ کو بدل کر درج ذیل کے مطابق کریں:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    یہ `setup` فنکشن سیریل پورٹ سے کنکشن شروع کرتا ہے — اس صورت میں، USB پورٹ جو Wio Terminal کو آپ کے کمپیوٹر سے منسلک کرنے کے لیے استعمال ہوتا ہے۔ پیرامیٹر `9600` ہے [بوڈ ریٹ](https://wikipedia.org/wiki/Symbol_rate) (جسے سمبل ریٹ بھی کہا جاتا ہے)، یا وہ رفتار جس سے سیریل پورٹ پر ڈیٹا بٹس فی سیکنڈ میں بھیجا جائے گا۔ اس ترتیب کا مطلب ہے کہ ہر سیکنڈ میں 9,600 بِٹس (0 اور 1) کا ڈیٹا بھیجا جاتا ہے۔ اس کے بعد یہ سیریل پورٹ کے تیار ہونے کا انتظار کرتا ہے۔

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. اپنے Wio Terminal کو اپ لوڈ موڈ میں رکھیں۔ جب بھی آپ ڈیوائس پر نیا کوڈ اپ لوڈ کریں، آپ کو یہ کرنا ہوگا:

    1. پاور سوئچ کو تیزی سے دو بار نیچے کریں — ہر بار یہ خود واپس آن کی حالت میں آجائے گا۔

    1. USB پورٹ کے دائیں جانب نیلی اسٹیٹس LED دیکھیں۔ اسے دھڑکنا چاہیے۔
    
    [![ایک ویڈیو جس میں دکھایا گیا ہے کہ Wio Terminal کو اپ لوڈ موڈ میں کیسے رکھا جائے](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    یہ طریقہ دکھانے والی ویڈیو دیکھنے کے لیے اوپر دی گئی تصویر پر کلک کریں۔

1. کوڈ کو Wio Terminal پر بنائیں اور اپ لوڈ کریں

    1. VS Code کمانڈ پیلیٹ کھولیں

    1. اپ لوڈ کا اختیار تلاش کرنے کے لیے `PlatformIO Upload` لکھیں، اور منتخب کریں *PlatformIO: Upload*

        ![کمانڈ پیلیٹ میں PlatformIO اپ لوڈ کا اختیار](../../../../../translated_images/ur/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        اپ لوڈ کرنے سے پہلے، اگر ضرورت ہو تو PlatformIO خودکار طور پر کوڈ بنائے گا۔

    1. کوڈ کمپائل ہو کر Wio Terminal پر اپ لوڈ ہو جائے گا

        > 💁 اگر آپ macOS استعمال کر رہے ہیں، تو *DISK NOT EJECTED PROPERLY* کے بارے میں ایک اطلاع ظاہر ہوگی۔ ایسا اس لیے ہوتا ہے کہ فلیشنگ کے عمل کے دوران Wio Terminal ایک ڈرائیو کے طور پر ماؤنٹ ہوتا ہے، اور کمپائل شدہ کوڈ ڈیوائس پر لکھے جانے پر اس کا کنکشن منقطع ہو جاتا ہے۔ آپ اس اطلاع کو نظرانداز کر سکتے ہیں۔

    ⚠️ اگر آپ کو اپ لوڈ پورٹ دستیاب نہ ہونے کی خرابی ملے، تو پہلے یقینی بنائیں کہ Wio Terminal آپ کے کمپیوٹر سے منسلک اور اسکرین کے بائیں جانب والے سوئچ سے آن ہے، اور اپ لوڈ موڈ میں ہے۔ نیچے سبز روشنی جلنی چاہیے اور نیلی روشنی دھڑک رہی ہونی چاہیے۔ اگر پھر بھی خرابی آئے، تو Wio Terminal کو زبردستی اپ لوڈ موڈ میں ڈالنے اور دوبارہ اپ لوڈ کرنے کے لیے آن/آف سوئچ کو تیزی سے یکے بعد دیگرے دو بار نیچے کریں۔

PlatformIO میں Serial Monitor موجود ہے جو Wio Terminal سے USB کیبل کے ذریعے بھیجے جانے والے ڈیٹا کی نگرانی کر سکتا ہے۔ اس سے آپ کو `Serial.println("Hello World");` کمانڈ کے ذریعے بھیجے گئے ڈیٹا کی نگرانی کرنے کی سہولت ملتی ہے۔

1. VS Code کمانڈ پیلیٹ کھولیں

1. Serial Monitor کا اختیار تلاش کرنے کے لیے `PlatformIO Serial` لکھیں، اور منتخب کریں *PlatformIO: Serial Monitor*

    ![کمانڈ پیلیٹ میں PlatformIO Serial Monitor کا اختیار](../../../../../translated_images/ur/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    ایک نیا ٹرمینل کھلے گا، اور سیریل پورٹ پر بھیجا جانے والا ڈیٹا اس ٹرمینل میں مسلسل دکھایا جائے گا:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` ہر 5 سیکنڈ بعد سیریل مانیٹر پر پرنٹ ہوگا۔

> 💁 آپ یہ کوڈ اس میں تلاش کر سکتے ہیں [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) فولڈر۔

😀 آپ کا 'Hello World' پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
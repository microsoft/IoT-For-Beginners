# التقاط صورة - Wio Terminal

في هذا الجزء من الدرس، ستضيف كاميرا إلى Wio Terminal وتلتقط الصور بها.

## الأجهزة

يحتاج Wio Terminal إلى كاميرا.

الكاميرا التي ستستخدمها هي [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). وهي كاميرا بدقة 2 ميغابكسل تعتمد على مستشعر الصور OV2640. وتتواصل عبر واجهة SPI لالتقاط الصور، وتستخدم I<sup>2</sup>C لتهيئة المستشعر.

## توصيل الكاميرا

لا تحتوي ArduCam على مقبس Grove، بل تتصل بناقلي SPI وI<sup>2</sup>C عبر دبابيس GPIO في Wio Terminal.

### مهمة - توصيل الكاميرا

صِل الكاميرا.

![مستشعر ArduCam](../../../../../translated_images/ar/arducam.20e4e4cbb2682965.webp)

1. يجب توصيل الدبابيس الموجودة أسفل ArduCam بدبابيس GPIO في Wio Terminal. لتسهيل العثور على الدبابيس المناسبة، ألصق ملصق دبابيس GPIO المرفق مع Wio Terminal حول الدبابيس:

    ![Wio Terminal مع ملصق دبابيس GPIO](../../../../../translated_images/ar/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. استخدم أسلاك توصيل لإجراء التوصيلات التالية:

    | دبوس ArduCAM | دبوس Wio Terminal | الوصف                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | تحديد شريحة SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | خرج وحدة تحكم SPI، دخل الجهاز الطرفي |
    | MISO        | 21 (SPI_MISO)    | دخل وحدة تحكم SPI، خرج الجهاز الطرفي |
    | SCK         | 23 (SPI_SCLK)    | ساعة SPI التسلسلية                        |
    | GND         | 6 (GND)          | الأرضي - 0V                             |
    | VCC         | 4 (5V)           | مصدر طاقة 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C البيانات التسلسلية              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C ساعة تسلسلية             |

    ![Wio Terminal موصول بـ ArduCam باستخدام أسلاك توصيل](../../../../../translated_images/ar/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    يوفر التوصيلان GND وVCC مصدر طاقة بجهد 5V إلى ArduCam. فهي تعمل بجهد 5V، على عكس مستشعرات Grove التي تعمل بجهد 3V. تأتي هذه الطاقة مباشرةً من وصلة USB-C التي تزود الجهاز بالطاقة.

    > 💁 تستخدم تسميات الدبابيس على ArduCam وأسماء دبابيس Wio Terminal المستخدمة في التعليمات البرمجية تسمية قديمة لاتصال SPI. ستستخدم التعليمات في هذا الدرس التسمية الجديدة، باستثناء المواضع التي تُستخدم فيها أسماء الدبابيس في التعليمات البرمجية.

1. يمكنك الآن توصيل Wio Terminal بالكمبيوتر.

## برمجة الجهاز للاتصال بالكاميرا

يمكن الآن برمجة Wio Terminal لاستخدام كاميرا ArduCAM المتصلة به.

### مهمة - برمجة الجهاز للاتصال بالكاميرا

1. أنشئ مشروع Wio Terminal جديدًا تمامًا باستخدام PlatformIO. سمِّ هذا المشروع `fruit-quality-detector`. أضف التعليمات البرمجية في `setup` الدالة لتهيئة المنفذ التسلسلي.

1. أضف التعليمات البرمجية للاتصال بشبكة WiFi، وضع بيانات اعتماد شبكة WiFi في ملف اسمه `config.h`. لا تنسَ إضافة المكتبات المطلوبة إلى الملف `platformio.ini` .

1. مكتبة ArduCam غير متاحة كمكتبة Arduino يمكن تثبيتها من الملف `platformio.ini` . بل يجب تثبيتها من المصدر عبر صفحة GitHub الخاصة بهم. ويمكنك الحصول عليها بإحدى الطريقتين التاليتين:

    * استنسخ المستودع من [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * انتقل إلى المستودع على GitHub عبر [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ونزّل التعليمات البرمجية كملف zip من زر **Code** .

1. تحتاج فقط إلى مجلد `ArduCAM` من هذه التعليمات البرمجية. انسخ المجلد بأكمله إلى مجلد `lib` في مشروعك.

    > ⚠️ يجب نسخ المجلد بأكمله، بحيث تكون التعليمات البرمجية في `lib/ArduCam`. لا تنسخ محتويات مجلد `ArduCam` إلى مجلد `lib` فحسب، بل انسخ المجلد بأكمله.

1. تعمل تعليمات مكتبة ArduCam البرمجية مع أنواع متعددة من الكاميرات. يُضبط نوع الكاميرا التي تريد استخدامها باستخدام خيارات المترجم، وهذا يحافظ على أصغر حجم ممكن للمكتبة المُنشأة بإزالة التعليمات البرمجية الخاصة بالكاميرات التي لا تستخدمها. لتهيئة المكتبة لكاميرا OV2640، أضف ما يلي إلى نهاية الملف `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    يُعيّن هذا خيارَي مترجم:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. أضف ملف ترويسة إلى مجلد `src` واسمه `camera.h`. سيحتوي هذا الملف على تعليمات برمجية للتواصل مع الكاميرا. أضف التعليمات البرمجية التالية إلى هذا الملف:

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    هذه تعليمات برمجية منخفضة المستوى تهيئ الكاميرا باستخدام مكتبات ArduCam، وتستخرج الصور عند الحاجة عبر ناقل SPI. هذه التعليمات البرمجية خاصة جدًا بـ ArduCam، لذا لا داعي للقلق بشأن طريقة عملها في هذه المرحلة.

1. في الملف `main.cpp`، أضف التعليمات البرمجية التالية أسفل عبارات `include` الأخرى لتضمين هذا الملف الجديد وإنشاء مثيل من فئة الكاميرا:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    يُنشئ هذا `Camera` لحفظ الصور بصيغة JPEG بدقة 640 × 480. وعلى الرغم من دعم دقات أعلى (تصل إلى 3280x2464)، فإن مصنف الصور يعمل على صور أصغر بكثير (227x227) لذا لا حاجة إلى التقاط صور أكبر وإرسالها.

1. أضف التعليمات البرمجية التالية أسفل ذلك لتعريف دالة لإعداد الكاميرا:

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    تبدأ هذه `setupCamera` الدالة بتهيئة دبوس تحديد شريحة SPI (`PIN_SPI_SS`) على مستوى مرتفع، مما يجعل Wio Terminal وحدة تحكم SPI. ثم تبدأ ناقلي I<sup>2</sup>C وSPI. وأخيرًا، تهيئ فئة الكاميرا التي تضبط إعدادات مستشعر الكاميرا وتتأكد من توصيل كل شيء بشكل صحيح.

1. استدعِ هذه الدالة في نهاية الدالة `setup` :

    ```cpp
    setupCamera();
    ```

1. أنشئ هذه التعليمات البرمجية وارفعها، ثم تحقق من المخرجات في شاشة المراقبة التسلسلية. إذا رأيت `Error setting up the camera!` ، فتحقق من الأسلاك للتأكد من أن جميع الكابلات تصل بين الدبابيس الصحيحة على ArduCam ودبابيس GPIO الصحيحة على Wio Terminal، وأن جميع أسلاك التوصيل مثبتة بإحكام.

## التقاط صورة

يمكن الآن برمجة Wio Terminal لالتقاط صورة عند الضغط على زر.

### مهمة - التقاط صورة

1. تُشغّل المتحكمات الدقيقة التعليمات البرمجية باستمرار، لذا ليس من السهل بدء إجراء مثل التقاط صورة دون الاستجابة لمستشعر. يحتوي Wio Terminal على أزرار، لذا يمكن إعداد الكاميرا لتعمل عند الضغط على أحدها. أضف التعليمات البرمجية التالية إلى نهاية الدالة `setup` لتهيئة الزر C (وهو أحد الأزرار الثلاثة في الأعلى، والأقرب إلى مفتاح الطاقة).

    ![الزر C في الأعلى، الأقرب إلى مفتاح الطاقة](../../../../../translated_images/ar/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    إن وضع `INPUT_PULLUP` يعكس قيمة الدخل بشكل أساسي. فعلى سبيل المثال، يرسل الزر عادةً إشارة منخفضة عند عدم الضغط عليه، وإشارة مرتفعة عند الضغط عليه. وعند ضبطه على `INPUT_PULLUP`، يرسل إشارة مرتفعة عند عدم الضغط عليه، وإشارة منخفضة عند الضغط عليه.

1. أضف دالة فارغة للاستجابة للضغط على الزر قبل الدالة `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. استدعِ هذه الدالة في `loop` الطريقة عند الضغط على الزر:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    يتحقق هذا المفتاح مما إذا كان الزر مضغوطًا. إذا كان مضغوطًا، تُستدعى الدالة `buttonPressed` ، وتتوقف الحلقة لمدة ثانيتين. يتيح ذلك وقتًا لتحرير الزر حتى لا يُسجّل الضغط المطوّل مرتين.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. أضف التعليمات البرمجية التالية إلى الدالة `buttonPressed` :

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    تبدأ هذه التعليمات البرمجية التقاط الصورة بواسطة استدعاء `startCapture`. لا تعمل أجهزة الكاميرا بإرجاع البيانات عند طلبها؛ بل ترسل إليها تعليمات لبدء الالتقاط، فتعمل الكاميرا في الخلفية لالتقاط الصورة وتحويلها إلى JPEG وتخزينها في مخزن مؤقت محلي داخل الكاميرا نفسها. ثم يتحقق الاستدعاء `captureReady` مما إذا كان التقاط الصورة قد اكتمل.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. أنشئ هذه التعليمات البرمجية وارفعها، ثم تحقق من المخرجات في شاشة المراقبة التسلسلية. في كل مرة تضغط فيها على الزر C، ستُلتقط صورة وسترى حجم الصورة يُرسل إلى شاشة المراقبة التسلسلية.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    تختلف أحجام الصور. إذ تُضغط بصيغة JPEG، ويعتمد حجم ملف JPEG لدقة معينة على محتوى الصورة.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 لقد نجحت في التقاط الصور باستخدام Wio Terminal.

## اختياري - التحقق من صور الكاميرا باستخدام بطاقة SD

أسهل طريقة لعرض الصور التي التقطتها الكاميرا هي كتابتها على بطاقة SD في Wio Terminal، ثم عرضها على الكمبيوتر. نفّذ هذه الخطوة إذا كانت لديك بطاقة microSD إضافية ومقبس بطاقة microSD في الكمبيوتر، أو محول.

يدعم Wio Terminal بطاقات microSD التي تصل سعتها إلى 16GB فقط. إذا كانت لديك بطاقة SD أكبر، فلن تعمل.

### مهمة - التحقق من صور الكاميرا باستخدام بطاقة SD

1. هيّئ بطاقة microSD بنظام FAT32 أو exFAT باستخدام التطبيق المناسب على الكمبيوتر (مثل Disk Utility على macOS، أو مستكشف الملفات على Windows، أو أدوات سطر الأوامر على Linux)

1. أدخل بطاقة microSD في المقبس الموجود أسفل مفتاح الطاقة مباشرةً. تأكد من إدخالها بالكامل حتى تسمع طقطقة وتستقر في مكانها. قد تحتاج إلى دفعها باستخدام ظفر أو أداة رفيعة.

1. أضف عبارات التضمين التالية في أعلى الملف `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. أضف الدالة التالية قبل الدالة `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    يهيئ هذا بطاقة SD باستخدام ناقل SPI.

1. استدعِ هذه الدالة من الدالة `setup` :

    ```cpp
    setupSDCard();
    ```

1. أضف التعليمات البرمجية التالية فوق الدالة `buttonPressed` :

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    يعرّف هذا متغيرًا عامًا لعدد الملفات. يُستخدم هذا العدد في أسماء ملفات الصور، بحيث يمكن التقاط صور متعددة بأسماء ملفات متزايدة، مثل `1.jpg`, `2.jpg` وهكذا.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. استدعِ الدالة `saveToSDCard` من الدالة `buttonPressed` . يجب أن يكون الاستدعاء **قبل** حذف المخزن المؤقت:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. أنشئ هذه التعليمات البرمجية وارفعها، ثم تحقق من المخرجات في شاشة المراقبة التسلسلية. في كل مرة تضغط فيها على الزر C، ستُلتقط صورة وتُحفظ على بطاقة SD.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. أوقف تشغيل بطاقة microSD وأخرجها بدفعها قليلًا إلى الداخل ثم تحريرها، فستنبثق إلى الخارج. قد تحتاج إلى استخدام أداة رفيعة لذلك. أدخل بطاقة microSD في الكمبيوتر لعرض الصور.

    ![صورة موزة التقطتها ArduCam](../../../../../translated_images/ar/banana-arducam.be1b32d4267a8194.webp)

    > 💁 قد تحتاج الكاميرا إلى التقاط بضع صور حتى يضبط توازن اللون الأبيض نفسه. ستلاحظ ذلك من ألوان الصور الملتقطة؛ فقد تبدو ألوان الصور الأولى غير طبيعية. يمكنك دائمًا معالجة ذلك بتغيير التعليمات البرمجية لالتقاط بضع صور تُتجاهل في الدالة `setup` .ಶ

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
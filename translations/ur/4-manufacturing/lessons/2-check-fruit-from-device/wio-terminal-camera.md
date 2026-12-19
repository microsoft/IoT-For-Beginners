# تصویر کھینچیں - Wio Terminal

اس سبق کے اس حصے میں، آپ اپنے Wio Terminal کے ساتھ ایک کیمرا جوڑیں گے اور اس سے تصاویر کھینچیں گے۔

## ہارڈویئر

Wio Terminal کے لیے ایک کیمرا درکار ہے۔

آپ جو کیمرا استعمال کریں گے وہ ہے [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)۔ یہ OV2640 امیج سینسر پر مبنی 2 میگا پکسل کیمرا ہے۔ یہ تصاویر کھینچنے کے لیے SPI انٹرفیس کے ذریعے رابطہ کرتا ہے، اور سینسر کو ترتیب دینے کے لیے I<sup>2</sup>C استعمال کرتا ہے۔

## کیمرا جوڑیں

ArduCam میں Grove ساکٹ نہیں ہے؛ اس کے بجائے یہ Wio Terminal کے GPIO پنوں کے ذریعے SPI اور I<sup>2</sup>C بسوں دونوں سے جڑتا ہے۔

### کام - کیمرا جوڑیں

کیمرا جوڑیں۔

![ArduCam سینسر](../../../../../translated_images/ur/arducam.20e4e4cbb2682965.webp)

1. ArduCam کی بنیاد پر موجود پنوں کو Wio Terminal کے GPIO پنوں سے جوڑنا ضروری ہے۔ درست پن تلاش کرنا آسان بنانے کے لیے، Wio Terminal کے ساتھ آنے والا GPIO پن اسٹیکر پنوں کے گرد لگائیں:

    ![GPIO پن اسٹیکر لگا ہوا Wio Terminal](../../../../../translated_images/ur/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. جمپر تاروں کا استعمال کرتے ہوئے، درج ذیل کنکشن بنائیں:

    | ArduCAM پن | Wio Terminal پن | تفصیل                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI چِپ سلیکٹ                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI کنٹرولر آؤٹ پٹ، پیریفرل اِن پٹ |
    | MISO        | 21 (SPI_MISO)    | SPI کنٹرولر اِن پٹ، پیریفرل آؤٹ پٹ |
    | SCK         | 23 (SPI_SCLK)    | SPI سیریل کلاک                        |
    | GND         | 6 (GND)          | گراؤنڈ - 0V                             |
    | VCC         | 4 (5V)           | 5V بجلی کی فراہمی                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C سیریل ڈیٹا              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C سیریل کلاک             |

    ![جمپر تاروں کے ذریعے ArduCam سے جڑا ہوا Wio Terminal](../../../../../translated_images/ur/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND اور VCC کنکشنز ArduCam کو 5V بجلی فراہم کرتے ہیں۔ یہ 5V پر چلتا ہے، Grove سینسرز کی طرح 3V پر نہیں۔ یہ بجلی براہِ راست USB-C کنکشن سے آتی ہے جو آلے کو بجلی فراہم کرتا ہے۔

    > 💁 SPI کنکشن کے لیے، ArduCam پر پنوں کے لیبل اور کوڈ میں استعمال ہونے والے Wio Terminal پنوں کے نام اب بھی پرانے ناموں کے طریقے پر ہیں۔ اس سبق میں ہدایات کے لیے نیا ناموں کا طریقہ استعمال کیا جائے گا، سوائے ان جگہوں کے جہاں پنوں کے نام کوڈ میں استعمال ہوئے ہیں۔

1. اب آپ Wio Terminal کو اپنے کمپیوٹر سے جوڑ سکتے ہیں۔

## کیمرا سے جڑنے کے لیے آلے کو پروگرام کریں

اب Wio Terminal کو منسلک ArduCAM کیمرا استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - کیمرا سے جڑنے کے لیے آلے کو پروگرام کریں

1. PlatformIO استعمال کرتے ہوئے بالکل نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام رکھیں `fruit-quality-detector`. سیریل پورٹ ترتیب دینے کے لیے `setup` فنکشن میں کوڈ شامل کریں۔

1. WiFi سے جڑنے کے لیے کوڈ شامل کریں، اور اپنی WiFi کی اسناد `config.h`نام کی فائل میں رکھیں۔ مطلوبہ لائبریریاں `platformio.ini` فائل میں شامل کرنا نہ بھولیں۔

1. ArduCam لائبریری Arduino لائبریری کے طور پر دستیاب نہیں ہے جسے `platformio.ini` فائل سے انسٹال کیا جا سکے۔ اس کے بجائے اسے ان کے GitHub صفحے سے سورس کوڈ کے طور پر انسٹال کرنا ہوگا۔ آپ اسے ان میں سے کسی ایک طریقے سے حاصل کر سکتے ہیں:

    * ریپو کو یہاں سے کلون کریں [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * یا GitHub پر ریپو کے اس پتے پر جائیں [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) اور **Code** بٹن سے کوڈ کو زِپ فائل کی صورت میں ڈاؤن لوڈ کریں

1. آپ کو اس کوڈ میں سے صرف `ArduCAM` فولڈر درکار ہے۔ پورا فولڈر اپنے پروجیکٹ کے `lib` فولڈر میں کاپی کریں۔

    > ⚠️ پورا فولڈر کاپی کرنا ضروری ہے، تاکہ کوڈ `lib/ArduCam`میں ہو۔ صرف `ArduCam` فولڈر کے اندر موجود مواد کو `lib` فولڈر میں کاپی نہ کریں؛ پورا فولڈر کاپی کریں۔

1. ArduCam لائبریری کا کوڈ کیمروں کی متعدد اقسام کے لیے کام کرتا ہے۔ آپ جس قسم کا کیمرا استعمال کرنا چاہتے ہیں، اسے کمپائلر فلیگز کے ذریعے ترتیب دیا جاتا ہے۔ اس سے غیر استعمال شدہ کیمروں کا کوڈ ہٹا کر بنائی گئی لائبریری کو جتنا ممکن ہو چھوٹا رکھا جاتا ہے۔ OV2640 کیمرے کے لیے لائبریری ترتیب دینے کی خاطر، درج ذیل کو `platformio.ini` فائل کے آخر میں شامل کریں:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    اس سے 2 کمپائلر فلیگز سیٹ ہوتے ہیں:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. ایک ہیڈر فائل `src` فولڈر میں شامل کریں جس کا نام `camera.h`ہو۔ اس میں کیمرے سے رابطے کا کوڈ ہوگا۔ اس فائل میں درج ذیل کوڈ شامل کریں:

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

    یہ نچلی سطح کا کوڈ ہے جو ArduCam لائبریریوں کے ذریعے کیمرے کو ترتیب دیتا ہے، اور ضرورت پڑنے پر SPI بس کے ذریعے تصاویر حاصل کرتا ہے۔ یہ کوڈ خاص طور پر ArduCam کے لیے ہے، اس لیے فی الحال آپ کو اس کے کام کرنے کی فکر کرنے کی ضرورت نہیں۔

1. میں `main.cpp`، دوسری `include` ہدایات کے نیچے درج ذیل کوڈ شامل کریں تاکہ یہ نئی فائل شامل ہو اور کیمرا کلاس کا ایک نمونہ بنایا جائے:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    یہ ایک `Camera` بناتا ہے جو تصاویر کو 640 بائی 480 کی ریزولوشن پر JPEG کے طور پر محفوظ کرتا ہے۔ اگرچہ اس سے زیادہ ریزولوشنز بھی دستیاب ہیں (3280x2464 تک)، امیج کلاسیفائر اس سے کہیں چھوٹی تصاویر پر کام کرتا ہے (227x227) اس لیے بڑی تصاویر کھینچنے اور بھیجنے کی ضرورت نہیں۔

1. کیمرا ترتیب دینے کے لیے فنکشن متعین کرنے کی خاطر اس کے نیچے درج ذیل کوڈ شامل کریں:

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

    یہ `setupCamera` فنکشن پہلے SPI چِپ سلیکٹ پن کو ترتیب دیتا ہے (`PIN_SPI_SS`) ہائی پر، جس سے Wio Terminal SPI کنٹرولر بن جاتا ہے۔ پھر یہ I<sup>2</sup>C اور SPI بسیں شروع کرتا ہے۔ آخر میں، یہ کیمرا کلاس کو شروع کرتا ہے جو کیمرے کے سینسر کی ترتیبات ترتیب دیتی ہے اور اس بات کو یقینی بناتی ہے کہ تمام کنکشن درست ہیں۔

1. اس فنکشن کو `setup` فنکشن کے آخر میں کال کریں:

    ```cpp
    setupCamera();
    ```

1. اس کوڈ کو بنائیں اور اپ لوڈ کریں، پھر سیریل مانیٹر کا آؤٹ پٹ دیکھیں۔ اگر آپ کو `Error setting up the camera!` نظر آئے، تو وائرنگ چیک کریں تاکہ یہ یقینی ہو کہ تمام تاریں ArduCam کے درست پنوں کو Wio Terminal کے درست GPIO پنوں سے جوڑ رہی ہیں، اور تمام جمپر تاریں اپنی جگہ ٹھیک سے لگی ہوئی ہیں۔

## تصویر کھینچیں

اب Wio Terminal کو بٹن دبانے پر تصویر کھینچنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - تصویر کھینچیں

1. مائیکروکنٹرولرز آپ کا کوڈ مسلسل چلاتے ہیں، اس لیے کسی سینسر کے ردِعمل کے بغیر تصویر کھینچنے جیسے کام کو شروع کرنا آسان نہیں۔ Wio Terminal میں بٹن موجود ہیں، لہٰذا کیمرے کو ان میں سے کسی ایک بٹن سے چلنے کے لیے ترتیب دیا جا سکتا ہے۔ C بٹن ترتیب دینے کے لیے درج ذیل کوڈ `setup` فنکشن کے آخر میں شامل کریں (اوپر موجود تین بٹنوں میں سے ایک، جو پاور سوئچ کے سب سے قریب ہے).

    ![اوپر پاور سوئچ کے قریب موجود C بٹن](../../../../../translated_images/ur/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    کا موڈ `INPUT_PULLUP` بنیادی طور پر اِن پٹ کو الٹ دیتا ہے۔ مثال کے طور پر، عام طور پر بٹن دبایا نہ ہو تو کم سگنل بھیجتا ہے، اور دبانے پر زیادہ سگنل۔ جب اسے `INPUT_PULLUP`پر سیٹ کیا جائے، تو یہ دبایا نہ ہونے پر زیادہ سگنل اور دبانے پر کم سگنل بھیجتے ہیں۔

1. بٹن دبانے کے جواب میں چلنے والا ایک خالی فنکشن، `loop` فنکشن سے پہلے شامل کریں:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. اس فنکشن کو `loop` میتھڈ میں اس وقت کال کریں جب بٹن دبایا جائے:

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

    یہ کوڈ چیک کرتا ہے کہ آیا بٹن دبایا گیا ہے۔ اگر دبایا گیا ہو تو `buttonPressed` فنکشن کال ہوتا ہے اور لوپ 2 سیکنڈ کے لیے رُک جاتا ہے۔ اس سے بٹن چھوڑنے کا وقت ملتا ہے، تاکہ دیر تک دبانے کو دو بار درج نہ کیا جائے۔

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. درج ذیل کوڈ `buttonPressed` فنکشن میں شامل کریں:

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

    یہ کوڈ `startCapture`کو کال کرکے کیمرے سے تصویر لینا شروع کرتا ہے۔ کیمرے کا ہارڈویئر درخواست کرنے پر ڈیٹا واپس نہیں کرتا؛ اس کے بجائے آپ تصویر لینا شروع کرنے کی ہدایت بھیجتے ہیں، اور کیمرا پس منظر میں تصویر لیتا، اسے JPEG میں تبدیل کرتا اور خود کیمرے کے مقامی بفر میں محفوظ کرتا ہے۔ `captureReady` کال پھر چیک کرتی ہے کہ تصویر لینا مکمل ہوا ہے یا نہیں۔

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. اس کوڈ کو بنائیں اور اپ لوڈ کریں، پھر سیریل مانیٹر کا آؤٹ پٹ دیکھیں۔ ہر بار C بٹن دبانے پر ایک تصویر کھینچی جائے گی اور آپ کو سیریل مانیٹر میں بھیجے گئے تصویر کے سائز کی اطلاع نظر آئے گی۔

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    مختلف تصاویر کے سائز مختلف ہوں گے۔ انہیں JPEG کے طور پر کمپریس کیا جاتا ہے، اور کسی خاص ریزولوشن والی JPEG فائل کا سائز اس بات پر منحصر ہوتا ہے کہ تصویر میں کیا ہے۔

> 💁 یہ کوڈ آپ کو [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) فولڈر میں ملے گا۔

😀 آپ نے کامیابی سے اپنے Wio Terminal کے ذریعے تصاویر کھینچ لی ہیں۔

## اختیاری - SD کارڈ کے ذریعے کیمرے کی تصاویر کی تصدیق کریں

کیمرے سے کھینچی گئی تصاویر دیکھنے کا سب سے آسان طریقہ یہ ہے کہ انہیں Wio Terminal کے SD کارڈ پر لکھیں اور پھر کمپیوٹر پر دیکھیں۔ یہ مرحلہ تب کریں اگر آپ کے پاس اضافی microSD کارڈ اور کمپیوٹر میں microSD کارڈ سلاٹ یا اڈاپٹر موجود ہو۔

Wio Terminal صرف 16GB تک کے microSD کارڈز کو سپورٹ کرتا ہے۔ اس سے بڑا SD کارڈ کام نہیں کرے گا۔

### کام - SD کارڈ کے ذریعے کیمرے کی تصاویر کی تصدیق کریں

1. اپنے کمپیوٹر پر متعلقہ ایپلیکیشنز استعمال کرتے ہوئے microSD کارڈ کو FAT32 یا exFAT کے طور پر فارمیٹ کریں (macOS پر Disk Utility، Windows پر File Explorer، یا Linux میں کمانڈ لائن ٹولز استعمال کریں)

1. microSD کارڈ کو پاور سوئچ کے بالکل نیچے موجود سلاٹ میں ڈالیں۔ اسے کلک کی آواز آنے اور اپنی جگہ قائم رہنے تک پورا اندر دھکیلیں؛ اس کے لیے ناخن یا کسی باریک آلے سے دبانا پڑ سکتا ہے۔

1. درج ذیل include ہدایات `main.cpp` فائل کے اوپر شامل کریں:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. درج ذیل فنکشن `setup` فنکشن سے پہلے شامل کریں:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    یہ SPI بس کے ذریعے SD کارڈ کو ترتیب دیتا ہے۔

1. اسے `setup` فنکشن سے کال کریں:

    ```cpp
    setupSDCard();
    ```

1. درج ذیل کوڈ `buttonPressed` فنکشن کے اوپر شامل کریں:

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

    یہ فائلوں کی گنتی کے لیے ایک عالمی متغیر متعین کرتا ہے۔ اسے تصاویر کی فائلوں کے ناموں کے لیے استعمال کیا جاتا ہے تاکہ بڑھتے ہوئے فائل ناموں کے ساتھ متعدد تصاویر کھینچی جا سکیں - `1.jpg`, `2.jpg` اور اسی طرح آگے۔

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. کال `saveToSDCard` فنکشن کو `buttonPressed` فنکشن سے۔ یہ کال **سے پہلے** بفر حذف کیا جائے:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. اس کوڈ کو بنائیں اور اپ لوڈ کریں، پھر سیریل مانیٹر کا آؤٹ پٹ دیکھیں۔ ہر بار C بٹن دبانے پر ایک تصویر کھینچی جائے گی اور SD کارڈ میں محفوظ ہوگی۔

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

1. microSD کارڈ کی بجلی بند کریں، پھر اسے تھوڑا اندر دبا کر چھوڑیں تاکہ وہ باہر نکل آئے۔ ایسا کرنے کے لیے کسی باریک آلے کی ضرورت پڑ سکتی ہے۔ تصاویر دیکھنے کے لیے microSD کارڈ کو اپنے کمپیوٹر میں لگائیں۔

    ![ArduCam سے کھینچی گئی کیلے کی تصویر](../../../../../translated_images/ur/banana-arducam.be1b32d4267a8194.webp)

    > 💁 کیمرے کے وائٹ بیلنس کو خود درست ہونے میں چند تصاویر لگ سکتی ہیں۔ کھینچی گئی تصاویر کے رنگ سے آپ کو اس کا اندازہ ہوگا؛ ابتدائی چند تصاویر کے رنگ درست نہ لگیں۔ آپ `setup` فنکشن میں ایسی چند تصاویر کھینچنے کے لیے کوڈ تبدیل کرکے، جنہیں نظرانداز کیا جائے، اس مسئلے سے بچ سکتے ہیں۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# تصویر کھینچیں - Wio Terminal

اس سبق کے اس حصے میں، آپ اپنے Wio Terminal میں ایک کیمرہ لگائیں گے اور اس سے تصاویر کھینچیں گے۔

## ہارڈویئر

Wio Terminal کے لیے ایک کیمرے کی ضرورت ہے۔

آپ جو کیمرہ استعمال کریں گے وہ [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)ہے۔ یہ OV2640 امیج سینسر پر مبنی 2 میگا پکسل کیمرہ ہے۔ یہ تصاویر کھینچنے کے لیے SPI انٹرفیس کے ذریعے رابطہ کرتا ہے، اور سینسر کو ترتیب دینے کے لیے I<sup>2</sup>C استعمال کرتا ہے۔

## کیمرہ جوڑیں

ArduCam میں Grove ساکٹ نہیں ہے، بلکہ یہ Wio Terminal کے GPIO پنوں کے ذریعے SPI اور I<sup>2</sup>C بسوں سے جڑتا ہے۔

### کام - کیمرہ جوڑیں

کیمرہ جوڑیں۔

![ArduCam سینسر](../../../../../translated_images/ur/arducam.20e4e4cbb2682965.webp)

1. ArduCam کی بنیاد پر موجود پنوں کو Wio Terminal کے GPIO پنوں سے جوڑنا ضروری ہے۔ درست پن تلاش کرنا آسان بنانے کے لیے، Wio Terminal کے ساتھ آنے والا GPIO پن اسٹیکر پنوں کے گرد لگائیں:

    ![GPIO پن اسٹیکر لگا ہوا Wio Terminal](../../../../../translated_images/ur/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. جمپر تاروں کا استعمال کرتے ہوئے، درج ذیل کنکشن بنائیں:

    | ArduCAM پن | Wio Terminal پن | تفصیل                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI چپ سلیکٹ                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI کنٹرولر آؤٹ پٹ، پیریفرل اِن پٹ |
    | MISO        | 21 (SPI_MISO)    | SPI کنٹرولر اِن پٹ، پیریفرل آؤٹ پٹ |
    | SCK         | 23 (SPI_SCLK)    | SPI سیریل کلاک                        |
    | GND         | 6 (GND)          | گراؤنڈ - 0V                             |
    | VCC         | 4 (5V)           | 5V پاور سپلائی                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C سیریل ڈیٹا              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C سیریل کلاک             |

    ![جمپر تاروں کے ذریعے ArduCam سے جڑا ہوا Wio Terminal](../../../../../translated_images/ur/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND اور VCC کنکشن ArduCam کو 5V پاور سپلائی فراہم کرتے ہیں۔ یہ 5V پر چلتا ہے، Grove سینسرز کی طرح 3V پر نہیں۔ یہ بجلی براہِ راست USB-C کنکشن سے آتی ہے جو ڈیوائس کو پاور فراہم کرتا ہے۔

    > 💁 SPI کنکشن کے لیے، ArduCam پر پنوں کے لیبل اور کوڈ میں استعمال ہونے والے Wio Terminal پنوں کے نام اب بھی پرانے نام رکھنے کے طریقے پر مبنی ہیں۔ اس سبق میں ہدایات کے لیے نئے نام استعمال ہوں گے، سوائے ان جگہوں کے جہاں کوڈ میں پنوں کے نام استعمال کیے گئے ہیں۔

1. اب آپ Wio Terminal کو اپنے کمپیوٹر سے جوڑ سکتے ہیں۔

## کیمرے سے جڑنے کے لیے ڈیوائس کو پروگرام کریں

اب Wio Terminal کو منسلک ArduCAM کیمرہ استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - کیمرے سے جڑنے کے لیے ڈیوائس کو پروگرام کریں

1. PlatformIO کا استعمال کرتے ہوئے بالکل نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام `fruit-quality-detector`رکھیں۔ `setup` سیریل پورٹ ترتیب دینے کے لیے فنکشن میں کوڈ شامل کریں۔

1. WiFi سے جڑنے کے لیے کوڈ شامل کریں، اور اپنی WiFi اسناد `config.h`نام کی فائل میں رکھیں۔ مطلوبہ لائبریریاں `platformio.ini` فائل میں شامل کرنا نہ بھولیں۔

1. ArduCam لائبریری Arduino لائبریری کے طور پر دستیاب نہیں ہے جسے `platformio.ini` فائل سے انسٹال کیا جا سکے۔ اس کے بجائے اسے ان کے GitHub صفحے سے سورس کوڈ کے ذریعے انسٹال کرنا ہوگا۔ آپ اسے ان میں سے کسی ایک طریقے سے حاصل کر سکتے ہیں:

    * ریپو کو یہاں سے کلون کرکے [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * یا GitHub پر ریپو کے صفحے پر جا کر [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) اور **Code** بٹن سے کوڈ کو ZIP فائل کے طور پر ڈاؤن لوڈ کرکے

1. آپ کو اس کوڈ میں سے صرف `ArduCAM` فولڈر درکار ہے۔ پورا فولڈر اپنے پروجیکٹ کے `lib` فولڈر میں کاپی کریں۔

    > ⚠️ پورا فولڈر کاپی کرنا ضروری ہے، تاکہ کوڈ `lib/ArduCam`میں موجود ہو۔ صرف `ArduCam` فولڈر کے مواد کو `lib` فولڈر میں کاپی نہ کریں، بلکہ پورا فولڈر کاپی کریں۔

1. ArduCam لائبریری کا کوڈ کئی اقسام کے کیمروں کے لیے کام کرتا ہے۔ آپ جس قسم کا کیمرہ استعمال کرنا چاہتے ہیں اسے کمپائلر فلیگز کے ذریعے ترتیب دیا جاتا ہے - اس طرح ان کیمروں کا کوڈ ہٹا کر بنائی جانے والی لائبریری کو ممکنہ حد تک چھوٹا رکھا جاتا ہے جنہیں آپ استعمال نہیں کر رہے۔ لائبریری کو OV2640 کیمرے کے لیے ترتیب دینے کے لیے، `platformio.ini` فائل کے آخر میں درج ذیل شامل کریں:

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

    یہ نچلی سطح کا کوڈ ہے جو ArduCam لائبریریوں کے ذریعے کیمرے کو ترتیب دیتا ہے، اور ضرورت پڑنے پر SPI بس کے ذریعے تصاویر حاصل کرتا ہے۔ یہ کوڈ خاص طور پر ArduCam کے لیے ہے، اس لیے اس مرحلے پر آپ کو اس کے کام کرنے کے طریقے کے بارے میں فکر کرنے کی ضرورت نہیں۔

1. میں `main.cpp`، نئی فائل کو شامل کرنے اور کیمرہ کلاس کی ایک مثال بنانے کے لیے، دیگر `include` اسٹیٹمنٹس کے نیچے درج ذیل کوڈ شامل کریں:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    یہ ایک `Camera` بناتا ہے جو 640 بائی 480 ریزولوشن پر تصاویر کو JPEG کے طور پر محفوظ کرتا ہے۔ اگرچہ زیادہ ریزولوشنز بھی معاون ہیں (3280x2464 تک)، امیج کلاسیفائر اس سے بہت چھوٹی تصاویر پر کام کرتا ہے (227x227) لہٰذا بڑی تصاویر کھینچنے اور بھیجنے کی ضرورت نہیں ہے۔

1. کیمرہ ترتیب دینے کے لیے فنکشن متعین کرنے کی خاطر اس کے نیچے درج ذیل کوڈ شامل کریں:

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

    یہ `setupCamera` فنکشن SPI چپ سلیکٹ پن کو ترتیب دینے سے شروع ہوتا ہے (`PIN_SPI_SS`) بطور ہائی، جس سے Wio Terminal SPI کنٹرولر بن جاتا ہے۔ پھر یہ I<sup>2</sup>C اور SPI بسیں شروع کرتا ہے۔ آخر میں یہ کیمرہ کلاس کو شروع کرتا ہے، جو کیمرے کے سینسر کی ترتیبات مرتب کرتی ہے اور یقینی بناتی ہے کہ تمام کنکشن درست ہیں۔

1. اس فنکشن کو `setup` فنکشن کے آخر میں کال کریں:

    ```cpp
    setupCamera();
    ```

1. اس کوڈ کو بنائیں اور اپ لوڈ کریں، اور سیریل مانیٹر کا آؤٹ پٹ دیکھیں۔ اگر آپ کو `Error setting up the camera!` نظر آئے، تو وائرنگ چیک کریں تاکہ یقین ہو کہ تمام تاریں ArduCam کے درست پنوں کو Wio Terminal کے درست GPIO پنوں سے جوڑ رہی ہیں، اور تمام جمپر تاریں اپنی جگہ ٹھیک سے لگی ہوئی ہیں۔

## تصویر کھینچیں

اب Wio Terminal کو بٹن دبانے پر تصویر کھینچنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - تصویر کھینچیں

1. مائیکرو کنٹرولرز آپ کا کوڈ مسلسل چلاتے رہتے ہیں، اس لیے کسی سینسر سے ردعمل لیے بغیر تصویر کھینچنے جیسی کارروائی شروع کرنا آسان نہیں ہوتا۔ Wio Terminal میں بٹن موجود ہیں، لہٰذا کیمرے کو ان میں سے کسی ایک بٹن سے فعال کیا جا سکتا ہے۔ C بٹن کو ترتیب دینے کے لیے `setup` فنکشن کے آخر میں درج ذیل کوڈ شامل کریں (اوپر موجود تین بٹنوں میں سے ایک، جو پاور سوئچ کے سب سے قریب ہے).

    ![اوپر پاور سوئچ کے قریب موجود C بٹن](../../../../../translated_images/ur/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    کا موڈ `INPUT_PULLUP` بنیادی طور پر اِن پٹ کو الٹ دیتا ہے۔ مثال کے طور پر، عام طور پر بٹن نہ دبانے پر کم سگنل اور دبانے پر زیادہ سگنل بھیجتا ہے۔ جب اسے `INPUT_PULLUP`پر سیٹ کیا جائے تو بٹن نہ دبانے پر زیادہ سگنل اور دبانے پر کم سگنل بھیجتا ہے۔

1. بٹن دبانے پر ردعمل دینے کے لیے، `loop` فنکشن سے پہلے ایک خالی فنکشن شامل کریں:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. بٹن دبائے جانے پر، `loop` میتھڈ میں اس فنکشن کو کال کریں:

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

    یہ کلید چیک کرتی ہے کہ آیا بٹن دبایا گیا ہے۔ اگر بٹن دبایا گیا ہو تو `buttonPressed` فنکشن کال ہوتا ہے اور لوپ 2 سیکنڈ کے لیے تاخیر کرتا ہے۔ اس سے بٹن چھوڑنے کا وقت ملتا ہے تاکہ دیر تک دبانے کو دو بار شمار نہ کیا جائے۔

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

    یہ کوڈ `startCapture`کو کال کرکے کیمرے سے تصویر کھینچنا شروع کرتا ہے۔ کیمرے کا ہارڈویئر ایسا نہیں کرتا کہ آپ کے ڈیٹا مانگنے پر اسے واپس کر دے؛ اس کے بجائے آپ تصویر کھینچنا شروع کرنے کی ہدایت دیتے ہیں، اور کیمرہ پس منظر میں کام کرتے ہوئے تصویر کھینچتا، اسے JPEG میں تبدیل کرتا اور خود کیمرے کے مقامی بفر میں محفوظ کرتا ہے۔ پھر `captureReady` کال یہ چیک کرتی ہے کہ تصویر کھینچنے کا عمل مکمل ہوا ہے یا نہیں۔

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. اس کوڈ کو بنائیں اور اپ لوڈ کریں، اور سیریل مانیٹر پر آؤٹ پٹ دیکھیں۔ ہر بار C بٹن دبانے پر ایک تصویر کھینچی جائے گی اور آپ سیریل مانیٹر پر بھیجے گئے تصویر کے سائز کو دیکھیں گے۔

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    مختلف تصاویر کے سائز مختلف ہوں گے۔ انہیں JPEG کے طور پر کمپریس کیا جاتا ہے، اور کسی مخصوص ریزولوشن والی JPEG فائل کا سائز اس بات پر منحصر ہوتا ہے کہ تصویر میں کیا ہے۔

> 💁 آپ یہ کوڈ [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ نے اپنے Wio Terminal سے کامیابی کے ساتھ تصاویر کھینچ لی ہیں۔

## اختیاری - SD کارڈ کے ذریعے کیمرے کی تصاویر کی تصدیق کریں

کیمرے سے کھینچی گئی تصاویر دیکھنے کا سب سے آسان طریقہ یہ ہے کہ انہیں Wio Terminal کے SD کارڈ پر لکھیں اور پھر اپنے کمپیوٹر پر دیکھیں۔ اگر آپ کے پاس اضافی microSD کارڈ اور کمپیوٹر میں microSD کارڈ ساکٹ یا اڈاپٹر موجود ہے تو یہ مرحلہ مکمل کریں۔

Wio Terminal صرف 16GB تک کے microSD کارڈز کو معاونت دیتا ہے۔ اس سے بڑا SD کارڈ کام نہیں کرے گا۔

### کام - SD کارڈ کے ذریعے کیمرے کی تصاویر کی تصدیق کریں

1. اپنے کمپیوٹر پر متعلقہ ایپلی کیشنز کے ذریعے microSD کارڈ کو FAT32 یا exFAT کے طور پر فارمیٹ کریں (macOS پر Disk Utility، Windows پر File Explorer، یا Linux پر کمانڈ لائن ٹولز استعمال کریں)

1. microSD کارڈ کو پاور سوئچ کے بالکل نیچے موجود ساکٹ میں لگائیں۔ یقینی بنائیں کہ اسے کلک کی آواز آنے اور اپنی جگہ رکنے تک پورا اندر دھکیلا گیا ہے؛ اسے دھکیلنے کے لیے آپ کو ناخن یا کسی پتلے اوزار کی ضرورت پڑ سکتی ہے۔

1. درج ذیل include اسٹیٹمنٹس `main.cpp` فائل کے شروع میں شامل کریں:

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

1. درج ذیل کوڈ `buttonPressed` فنکشن سے پہلے شامل کریں:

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

    یہ فائلوں کی تعداد کے لیے ایک عالمی متغیر متعین کرتا ہے۔ اسے تصویر کی فائلوں کے ناموں کے لیے استعمال کیا جاتا ہے تاکہ بڑھتے ہوئے فائل ناموں کے ساتھ متعدد تصاویر کھینچی جا سکیں - `1.jpg`, `2.jpg` اور اسی طرح آگے۔

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. ، `saveToSDCard` فنکشن سے کال کریں۔ یہ کال `buttonPressed` فنکشن سے کی جانی چاہیے۔ اسے **اس سے پہلے** کہ بفر حذف کیا جائے:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. اس کوڈ کو بنائیں اور اپ لوڈ کریں، اور سیریل مانیٹر پر آؤٹ پٹ دیکھیں۔ ہر بار C بٹن دبانے پر ایک تصویر کھینچی جائے گی اور SD کارڈ پر محفوظ ہوگی۔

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

1. microSD کارڈ کی بجلی بند کریں اور اسے ذرا اندر دھکیل کر چھوڑتے ہوئے نکالیں؛ یہ باہر آ جائے گا۔ ایسا کرنے کے لیے آپ کو کسی پتلے اوزار کی ضرورت پڑ سکتی ہے۔ تصاویر دیکھنے کے لیے microSD کارڈ اپنے کمپیوٹر میں لگائیں۔

    ![ArduCam سے کھینچی گئی کیلے کی تصویر](../../../../../translated_images/ur/banana-arducam.be1b32d4267a8194.webp)

    > 💁 کیمرے کے وائٹ بیلنس کو درست ہونے میں چند تصاویر لگ سکتی ہیں۔ کھینچی گئی تصاویر کے رنگ سے آپ یہ محسوس کر سکیں گے؛ ابتدائی چند تصاویر کے رنگ درست نہیں لگ سکتے۔ آپ ہمیشہ `setup` فنکشن میں کوڈ تبدیل کرکے چند ایسی تصاویر کھینچ سکتے ہیں جنہیں نظرانداز کر دیا جائے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# گرفتن تصویر - Wio Terminal

در این بخش از درس، دوربینی به Wio Terminal خود اضافه می‌کنید و با آن تصویر می‌گیرید.

## سخت‌افزار

برای Wio Terminal به یک دوربین نیاز است.

دوربینی که استفاده خواهید کرد، [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)است. این دوربین ۲ مگاپیکسلی بر پایهٔ حسگر تصویر OV2640 است. برای گرفتن تصویر از رابط SPI ارتباط برقرار می‌کند و از I<sup>2</sup>C برای پیکربندی حسگر استفاده می‌کند.

## اتصال دوربین

ArduCam درگاه Grove ندارد و در عوض به گذرگاه‌های SPI و I<sup>2</sup>C از طریق پایه‌های GPIO در Wio Terminal متصل می‌شود.

### تمرین - اتصال دوربین

دوربین را وصل کنید.

![حسگر ArduCam](../../../../../translated_images/fa/arducam.20e4e4cbb2682965.webp)

1. پایه‌های زیر ArduCam باید به پایه‌های GPIO در Wio Terminal متصل شوند. برای آسان‌تر پیدا کردن پایه‌های درست، برچسب پایه‌های GPIO همراه Wio Terminal را دور پایه‌ها بچسبانید:

    ![Wio Terminal با برچسب پایه‌های GPIO](../../../../../translated_images/fa/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. با استفاده از سیم‌های جامپر، اتصالات زیر را برقرار کنید:

    | پایهٔ ArduCAM | پایهٔ Wio Terminal | توضیحات                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | انتخاب تراشهٔ SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | خروجی کنترل‌کنندهٔ SPI، ورودی تجهیزات جانبی |
    | MISO        | 21 (SPI_MISO)    | ورودی کنترل‌کنندهٔ SPI، خروجی تجهیزات جانبی |
    | SCK         | 23 (SPI_SCLK)    | ساعت سریال SPI                        |
    | GND         | 6 (GND)          | زمین - ۰ ولت                             |
    | VCC         | 4 (5V)           | منبع تغذیهٔ 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C دادهٔ سریال              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C ساعت سریال             |

    ![Wio Terminal متصل به ArduCam با سیم‌های جامپر](../../../../../translated_images/fa/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    اتصالات GND و VCC برق 5V را برای ArduCam فراهم می‌کنند. این دوربین با برق 5V کار می‌کند، برخلاف حسگرهای Grove که با 3V کار می‌کنند. این برق مستقیماً از اتصال USB-C تأمین‌کنندهٔ برق دستگاه می‌آید.

    > 💁 برای اتصال SPI، برچسب پایه‌های ArduCam و نام‌های پایهٔ Wio Terminal که در کد استفاده می‌شوند، همچنان از شیوهٔ نام‌گذاری قدیمی استفاده می‌کنند. در دستورهای این درس از شیوهٔ نام‌گذاری جدید استفاده می‌شود، مگر در جاهایی که نام پایه‌ها در کد آمده است.

1. اکنون می‌توانید Wio Terminal را به رایانه‌تان وصل کنید.

## برنامه‌ریزی دستگاه برای اتصال به دوربین

اکنون می‌توان Wio Terminal را برای استفاده از دوربین ArduCAM متصل‌شده برنامه‌ریزی کرد.

### تمرین - برنامه‌ریزی دستگاه برای اتصال به دوربین

1. با استفاده از PlatformIO یک پروژهٔ جدید Wio Terminal ایجاد کنید. نام این پروژه را بگذارید `fruit-quality-detector`. کدی را در `setup` تابع اضافه کنید تا درگاه سریال پیکربندی شود.

1. کدی برای اتصال به WiFi اضافه کنید و اطلاعات ورود به WiFi خود را در فایلی با نام `config.h`قرار دهید. فراموش نکنید کتابخانه‌های لازم را به فایل `platformio.ini` اضافه کنید.

1. کتابخانهٔ ArduCam به‌صورت کتابخانهٔ Arduino که از طریق فایل `platformio.ini` قابل نصب باشد در دسترس نیست. در عوض باید آن را از کد منبع در صفحهٔ GitHub آن‌ها نصب کنید. می‌توانید این کار را به یکی از روش‌های زیر انجام دهید:

    * کلون کردن مخزن از [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * رفتن به مخزن در GitHub در نشانی [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) و دریافت کد به‌صورت فایل zip از دکمهٔ **Code** است

1. فقط به پوشهٔ `ArduCAM` این کد نیاز دارید. کل پوشه را در پوشهٔ `lib` پروژه‌تان کپی کنید.

    > ⚠️ باید کل پوشه کپی شود تا کد در مسیر `lib/ArduCam`قرار بگیرد. فقط محتویات پوشهٔ `ArduCam` را در پوشهٔ `lib` کپی نکنید؛ کل پوشه را کپی کنید.

1. کد کتابخانهٔ ArduCam با انواع مختلف دوربین کار می‌کند. نوع دوربین موردنظر شما با استفاده از پرچم‌های کامپایلر پیکربندی می‌شود؛ این کار با حذف کد دوربین‌هایی که استفاده نمی‌کنید، کتابخانهٔ ساخته‌شده را تا حد ممکن کوچک نگه می‌دارد. برای پیکربندی کتابخانه جهت استفاده از دوربین OV2640، موارد زیر را به انتهای فایل `platformio.ini` اضافه کنید:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    این کار دو پرچم کامپایلر را تنظیم می‌کند:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. یک فایل سرآیند در پوشهٔ `src` با نام `camera.h`ایجاد کنید. این فایل کدی را در بر می‌گیرد که با دوربین ارتباط برقرار می‌کند. کد زیر را به این فایل اضافه کنید:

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

    این کد سطح‌پایین، دوربین را با استفاده از کتابخانه‌های ArduCam پیکربندی می‌کند و در صورت نیاز، تصاویر را از طریق گذرگاه SPI استخراج می‌کند. این کد مخصوص ArduCam است، بنابراین فعلاً لازم نیست نگران نحوهٔ کارکرد آن باشید.

1. در فایل `main.cpp`، کد زیر را بعد از دستورهای دیگر `include` قرار دهید تا این فایل جدید وارد شود و نمونه‌ای از کلاس دوربین ایجاد شود:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    این کد یک `Camera` ایجاد می‌کند که تصاویر را به‌صورت JPEG با وضوح 640 در 480 ذخیره می‌کند. با اینکه وضوح‌های بالاتر نیز پشتیبانی می‌شوند، (تا 3280x2464)، دسته‌بند تصویر با تصاویر بسیار کوچک‌تری کار می‌کند (227x227) پس نیازی به گرفتن و ارسال تصاویر بزرگ‌تر نیست.

1. کد زیر را بعد از این بخش اضافه کنید تا تابعی برای راه‌اندازی دوربین تعریف شود:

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

    این تابع `setupCamera` با تنظیم پایهٔ انتخاب تراشهٔ SPI (`PIN_SPI_SS`) روی سطح بالا آغاز می‌شود و Wio Terminal را به کنترل‌کنندهٔ SPI تبدیل می‌کند. سپس گذرگاه‌های I<sup>2</sup>C و SPI را راه‌اندازی می‌کند. در پایان، کلاس دوربین را مقداردهی اولیه می‌کند تا تنظیمات حسگر دوربین پیکربندی شوند و از درست وصل بودن همه‌چیز اطمینان حاصل شود.

1. این تابع را در انتهای تابع `setup` فراخوانی کنید:

    ```cpp
    setupCamera();
    ```

1. این کد را بسازید و بارگذاری کنید و خروجی نمایشگر سریال را بررسی کنید. اگر می‌بینید `Error setting up the camera!` سیم‌کشی را بررسی کنید تا مطمئن شوید همهٔ کابل‌ها پایه‌های درست ArduCam را به پایه‌های GPIO درست در Wio Terminal وصل کرده‌اند و همهٔ سیم‌های جامپر محکم در جای خود قرار گرفته‌اند.

## گرفتن تصویر

اکنون می‌توان Wio Terminal را طوری برنامه‌ریزی کرد که با فشردن یک دکمه تصویر بگیرد.

### تمرین - گرفتن تصویر

1. میکروکنترلرها کد شما را پیوسته اجرا می‌کنند، بنابراین بدون واکنش به حسگری، راه‌اندازی کاری مثل گرفتن عکس آسان نیست. Wio Terminal دکمه دارد، پس می‌توان دوربین را طوری تنظیم کرد که با یکی از دکمه‌ها فعال شود. کد زیر را به انتهای تابع `setup` اضافه کنید تا دکمهٔ C پیکربندی شود (یکی از سه دکمهٔ بالایی؛ دکمه‌ای که به کلید روشن‌وخاموش نزدیک‌تر است).

    ![دکمهٔ C در بالا، نزدیک‌ترین دکمه به کلید روشن‌وخاموش](../../../../../translated_images/fa/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    حالت `INPUT_PULLUP` در اصل ورودی را معکوس می‌کند. برای مثال، معمولاً یک دکمه وقتی فشرده نیست سیگنال پایین و وقتی فشرده است سیگنال بالا می‌فرستد. وقتی روی `INPUT_PULLUP`تنظیم شود، دکمه‌ها وقتی فشرده نیستند سیگنال بالا و وقتی فشرده‌اند سیگنال پایین می‌فرستند.

1. برای واکنش به فشردن دکمه، پیش از تابع `loop` یک تابع خالی اضافه کنید:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. این تابع را در متد `loop` هنگام فشردن دکمه فراخوانی کنید:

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

    این کد بررسی می‌کند که آیا دکمه فشرده شده است یا نه. اگر فشرده شده باشد، تابع `buttonPressed` فراخوانی می‌شود و حلقه به مدت ۲ ثانیه مکث می‌کند. این زمان برای رها کردن دکمه است تا فشردن طولانی دو بار ثبت نشود.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. کد زیر را به تابع `buttonPressed` اضافه کنید:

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

    این کد با فراخوانی `startCapture`گرفتن تصویر با دوربین را آغاز می‌کند. سخت‌افزار دوربین با برگرداندن داده‌ها هنگام درخواست شما کار نمی‌کند؛ در عوض، دستوری برای آغاز تصویربرداری می‌فرستید و دوربین در پس‌زمینه تصویر را می‌گیرد، آن را به JPEG تبدیل می‌کند و در بافر محلی خود ذخیره می‌کند. سپس فراخوانی `captureReady` بررسی می‌کند که آیا تصویربرداری تمام شده است یا نه.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. این کد را بسازید و بارگذاری کنید و خروجی نمایشگر سریال را بررسی کنید. هر بار که دکمهٔ C را فشار می‌دهید، تصویری گرفته می‌شود و اندازهٔ تصویر را که به نمایشگر سریال فرستاده شده است می‌بینید.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    اندازهٔ تصاویر مختلف با هم فرق می‌کند. تصاویر به‌صورت JPEG فشرده می‌شوند و اندازهٔ فایل JPEG برای یک وضوح معین به محتوای تصویر بستگی دارد.

> 💁 این کد را می‌توانید در پوشهٔ [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) پیدا کنید.

😀 با موفقیت با Wio Terminal خود تصویر گرفته‌اید.

## اختیاری - بررسی تصاویر دوربین با استفاده از کارت SD

ساده‌ترین راه برای دیدن تصاویری که دوربین گرفته است، نوشتن آن‌ها روی کارت SD در Wio Terminal و سپس مشاهدهٔ آن‌ها در رایانه است. اگر یک کارت microSD اضافی و درگاه کارت microSD در رایانه‌تان یا یک مبدل دارید، این مرحله را انجام دهید.

Wio Terminal فقط از کارت‌های microSD با ظرفیت حداکثر 16GB پشتیبانی می‌کند. اگر کارت SD بزرگ‌تری دارید، کار نخواهد کرد.

### تمرین - بررسی تصاویر دوربین با استفاده از کارت SD

1. با استفاده از برنامهٔ مناسب در رایانه‌تان، کارت microSD را با قالب FAT32 یا exFAT فرمت کنید (Disk Utility در macOS، File Explorer در Windows یا ابزارهای خط فرمان در Linux)

1. کارت microSD را در درگاهی که درست زیر کلید روشن‌وخاموش است وارد کنید. مطمئن شوید آن را تا انتها فشار می‌دهید تا صدای کلیک بدهد و در جای خود بماند؛ شاید لازم باشد آن را با ناخن یا ابزار باریکی فشار دهید.

1. دستورهای include زیر را در ابتدای فایل `main.cpp` اضافه کنید:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. تابع زیر را پیش از تابع `setup` اضافه کنید:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    این کد کارت SD را با استفاده از گذرگاه SPI پیکربندی می‌کند.

1. این تابع را از تابع `setup` فراخوانی کنید:

    ```cpp
    setupSDCard();
    ```

1. کد زیر را بالای تابع `buttonPressed` اضافه کنید:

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

    این کد یک متغیر سراسری برای شمارندهٔ فایل تعریف می‌کند. این متغیر برای نام‌گذاری فایل‌های تصویر استفاده می‌شود تا بتوان چندین تصویر را با نام‌های افزایشی ثبت کرد - `1.jpg`, `2.jpg` و به همین ترتیب.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. تابع `saveToSDCard` را از تابع `buttonPressed` فراخوانی کنید. این فراخوانی باید **پیش از** حذف بافر انجام شود:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. این کد را بسازید و بارگذاری کنید و خروجی نمایشگر سریال را بررسی کنید. هر بار که دکمهٔ C را فشار می‌دهید، تصویری گرفته و روی کارت SD ذخیره می‌شود.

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

1. کارت microSD را خاموش کنید و با کمی فشار دادن و رها کردن آن را بیرون بیاورید؛ کارت به بیرون می‌جهد. شاید برای این کار لازم باشد از ابزار باریکی استفاده کنید. کارت microSD را برای دیدن تصاویر به رایانه‌تان وصل کنید.

    ![تصویر یک موز که با ArduCam گرفته شده است](../../../../../translated_images/fa/banana-arducam.be1b32d4267a8194.webp)

    > 💁 ممکن است چند تصویر طول بکشد تا تراز سفیدی دوربین تنظیم شود. این موضوع را از روی رنگ تصاویر گرفته‌شده متوجه می‌شوید؛ ممکن است رنگ چند تصویر اول درست نباشد. همیشه می‌توانید با تغییر کد و گرفتن چند تصویر که در تابع `setup` نادیده گرفته می‌شوند، این مشکل را دور بزنید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
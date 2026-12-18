# একটি ছবি ধারণ করুন - Wio Terminal

এই পাঠের এই অংশে, আপনি আপনার Wio Terminal-এ একটি ক্যামেরা যোগ করবেন এবং সেটি দিয়ে ছবি ধারণ করবেন।

## হার্ডওয়্যার

Wio Terminal-এর জন্য একটি ক্যামেরা প্রয়োজন।

আপনি যে ক্যামেরাটি ব্যবহার করবেন, সেটি হলো [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)। এটি OV2640 ইমেজ সেন্সরের ওপর ভিত্তি করে তৈরি ২ মেগাপিক্সেলের ক্যামেরা। ছবি ধারণের জন্য এটি SPI ইন্টারফেসের মাধ্যমে যোগাযোগ করে এবং সেন্সর কনফিগার করতে I<sup>2</sup>C ব্যবহার করে।

## ক্যামেরা সংযুক্ত করুন

ArduCam-এ Grove সকেট নেই; এর পরিবর্তে এটি Wio Terminal-এর GPIO পিনের মাধ্যমে SPI এবং I<sup>2</sup>C বাস—দুটির সঙ্গেই সংযুক্ত হয়।

### কাজ - ক্যামেরা সংযুক্ত করুন

ক্যামেরাটি সংযুক্ত করুন।

![একটি ArduCam সেন্সর](../../../../../translated_images/bn/arducam.20e4e4cbb2682965.webp)

1. ArduCam-এর নিচের পিনগুলো Wio Terminal-এর GPIO পিনের সঙ্গে সংযুক্ত করতে হবে। সঠিক পিনগুলো সহজে খুঁজে পেতে, Wio Terminal-এর সঙ্গে থাকা GPIO পিনের স্টিকারটি পিনগুলোর চারপাশে লাগান:

    ![GPIO পিনের স্টিকার লাগানো Wio Terminal](../../../../../translated_images/bn/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. জাম্পার তার ব্যবহার করে নিচের সংযোগগুলো তৈরি করুন:

    | ArduCAM পিন | Wio Terminal পিন | বিবরণ                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI চিপ সিলেক্ট                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI কন্ট্রোলার আউটপুট, পেরিফেরাল ইনপুট |
    | MISO        | 21 (SPI_MISO)    | SPI কন্ট্রোলার ইনপুট, পেরিফেরাল আউটপুট |
    | SCK         | 23 (SPI_SCLK)    | SPI সিরিয়াল ক্লক                        |
    | GND         | 6 (GND)          | গ্রাউন্ড - 0V                             |
    | VCC         | 4 (5V)           | 5V পাওয়ার সাপ্লাই                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C সিরিয়াল ডেটা              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C সিরিয়াল ক্লক             |

    ![জাম্পার তার দিয়ে ArduCam-এর সঙ্গে সংযুক্ত Wio Terminal](../../../../../translated_images/bn/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND এবং VCC সংযোগগুলো ArduCam-কে 5V পাওয়ার সাপ্লাই দেয়। Grove সেন্সরগুলো 3V-এ চললেও এটি 5V-এ চলে। ডিভাইসটিকে পাওয়ার দেওয়া USB-C সংযোগ থেকে সরাসরি এই বিদ্যুৎ আসে।

    > 💁 SPI সংযোগের ক্ষেত্রে, ArduCam-এর পিনের লেবেল এবং কোডে ব্যবহৃত Wio Terminal-এর পিনের নাম—দুটিতেই পুরোনো নামকরণ রীতি ব্যবহার করা হয়েছে। পিনের নাম কোডে ব্যবহৃত না হলে, এই পাঠের নির্দেশনায় নতুন নামকরণ রীতি ব্যবহার করা হবে।

1. এখন আপনি Wio Terminal-কে আপনার কম্পিউটারের সঙ্গে সংযুক্ত করতে পারেন।

## ক্যামেরার সঙ্গে সংযোগ স্থাপনের জন্য ডিভাইসটি প্রোগ্রাম করুন

সংযুক্ত ArduCAM ক্যামেরা ব্যবহার করার জন্য এখন Wio Terminal-কে প্রোগ্রাম করা যাবে।

### কাজ - ক্যামেরার সঙ্গে সংযোগ স্থাপনের জন্য ডিভাইসটি প্রোগ্রাম করুন

1. PlatformIO ব্যবহার করে একেবারে নতুন একটি Wio Terminal প্রকল্প তৈরি করুন। প্রকল্পটির নাম দিন `fruit-quality-detector`। `setup` ফাংশনে সিরিয়াল পোর্ট কনফিগার করার কোড যোগ করুন।

1. WiFi-তে সংযোগ স্থাপনের কোড যোগ করুন। আপনার WiFi পরিচয়পত্র `config.h`নামক একটি ফাইলে রাখুন। প্রয়োজনীয় লাইব্রেরিগুলো `platformio.ini` ফাইলে যোগ করতে ভুলবেন না।

1. ArduCam লাইব্রেরিটি `platformio.ini` ফাইল থেকে ইনস্টল করার মতো Arduino লাইব্রেরি হিসেবে পাওয়া যায় না। এর পরিবর্তে GitHub পৃষ্ঠা থেকে সোর্স কোড ব্যবহার করে এটি ইনস্টল করতে হবে। নিচের যেকোনো একটি উপায়ে এটি সংগ্রহ করতে পারেন:

    * এখান থেকে রিপোজিটরিটি ক্লোন করে [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * GitHub-এ রিপোজিটরিতে গিয়ে [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) এবং **Code** বোতাম থেকে কোডটি ZIP ফাইল হিসেবে ডাউনলোড করে

1. আপনার শুধু `ArduCAM` ফোল্ডারটি দরকার। পুরো ফোল্ডারটি আপনার প্রকল্পের `lib` ফোল্ডারে কপি করুন।

    > ⚠️ পুরো ফোল্ডারটি কপি করতে হবে, যাতে কোডটি থাকে `lib/ArduCam`। শুধু `ArduCam` ফোল্ডারের বিষয়বস্তু `lib` ফোল্ডারে কপি করবেন না; সম্পূর্ণ ফোল্ডারটিই কপি করুন।

1. ArduCam লাইব্রেরির কোড একাধিক ধরনের ক্যামেরার জন্য কাজ করে। আপনি যে ধরনের ক্যামেরা ব্যবহার করতে চান, তা কম্পাইলার ফ্ল্যাগ ব্যবহার করে কনফিগার করা হয়—এতে ব্যবহার না করা ক্যামেরাগুলোর কোড বাদ দিয়ে তৈরি করা লাইব্রেরিটি যতটা সম্ভব ছোট রাখা যায়। OV2640 ক্যামেরার জন্য লাইব্রেরি কনফিগার করতে, `platformio.ini` ফাইলের শেষে নিচেরটি যোগ করুন:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    এতে ২টি কম্পাইলার ফ্ল্যাগ সেট করা হয়:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. একটি হেডার ফাইল `src` ফোল্ডারে তৈরি করুন, যার নাম `camera.h`। এতে ক্যামেরার সঙ্গে যোগাযোগের কোড থাকবে। এই ফাইলে নিচের কোড যোগ করুন:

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

    এটি নিম্ন-স্তরের কোড, যা ArduCam লাইব্রেরি ব্যবহার করে ক্যামেরা কনফিগার করে এবং প্রয়োজন হলে SPI বাস ব্যবহার করে ছবি সংগ্রহ করে। এই কোডটি ArduCam-এর জন্যই নির্দিষ্ট, তাই এই পর্যায়ে এটি কীভাবে কাজ করে তা নিয়ে ভাবার দরকার নেই।

1. এ `main.cpp`অন্য `include` স্টেটমেন্টগুলোর নিচে নতুন ফাইলটি যুক্ত করতে এবং ক্যামেরা ক্লাসের একটি ইনস্ট্যান্স তৈরি করতে নিচের কোড যোগ করুন:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    এটি একটি `Camera` তৈরি করে, যা 640 বাই 480 রেজোলিউশনে JPEG হিসেবে ছবি সংরক্ষণ করে। যদিও এর চেয়ে বেশি রেজোলিউশন সমর্থিত— (সর্বোচ্চ 3280x2464)—তবে ইমেজ ক্লাসিফায়ার অনেক ছোট (227x227) আকারের ছবিতে কাজ করে, তাই এর চেয়ে বড় ছবি ধারণ ও পাঠানোর প্রয়োজন নেই।

1. ক্যামেরা সেটআপ করার ফাংশন নির্ধারণ করতে এর নিচে নিম্নলিখিত কোড যোগ করুন:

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

    এই `setupCamera` ফাংশনটি প্রথমে SPI চিপ সিলেক্ট পিনটি কনফিগার করে (`PIN_SPI_SS`) হাই হিসেবে, ফলে Wio Terminal SPI কন্ট্রোলার হয়। এরপর এটি I<sup>2</sup>C এবং SPI বাস চালু করে। সবশেষে এটি ক্যামেরা ক্লাস শুরু করে, যা ক্যামেরা সেন্সরের সেটিংস কনফিগার করে এবং সবকিছু সঠিকভাবে সংযুক্ত আছে কি না নিশ্চিত করে।

1. এই ফাংশনটি `setup` ফাংশনের শেষে কল করুন:

    ```cpp
    setupCamera();
    ```

1. এই কোডটি বিল্ড ও আপলোড করুন এবং সিরিয়াল মনিটরের আউটপুট পরীক্ষা করুন। যদি আপনি `Error setting up the camera!` দেখতে পান, তাহলে তারের সংযোগ পরীক্ষা করে নিশ্চিত করুন যে ArduCam-এর প্রতিটি তার Wio Terminal-এর সঠিক GPIO পিনের সঙ্গে যুক্ত এবং সব জাম্পার তার ঠিকমতো বসানো আছে।

## একটি ছবি ধারণ করুন

এখন Wio Terminal-কে এমনভাবে প্রোগ্রাম করা যাবে, যাতে বোতাম চাপলে একটি ছবি ধারণ করা হয়।

### কাজ - একটি ছবি ধারণ করুন

1. মাইক্রোকন্ট্রোলার আপনার কোড ক্রমাগত চালায়, তাই সেন্সরের প্রতিক্রিয়া ছাড়া ছবি তোলার মতো কোনো কাজ শুরু করানো সহজ নয়। Wio Terminal-এ বোতাম আছে, তাই বোতামগুলোর একটি দিয়ে ক্যামেরা চালু করার ব্যবস্থা করা যায়। `setup` C বোতামটি কনফিগার করতে ফাংশনের শেষে নিচের কোড যোগ করুন (উপরের তিনটি বোতামের একটি, পাওয়ার সুইচের সবচেয়ে কাছেরটি).

    ![উপরে পাওয়ার সুইচের সবচেয়ে কাছের C বোতাম](../../../../../translated_images/bn/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    এর মোড `INPUT_PULLUP` মূলত ইনপুটকে উল্টে দেয়। উদাহরণস্বরূপ, সাধারণত বোতাম চাপা না থাকলে এটি লো সংকেত পাঠায়, আর চাপলে হাই সংকেত পাঠায়। যখন সেট করা হয় `INPUT_PULLUP`, তখন চাপা না থাকলে এটি হাই সংকেত পাঠায় এবং চাপলে লো সংকেত পাঠায়।

1. ফাংশনের আগে বোতাম চাপার প্রতিক্রিয়ায় কাজ করবে এমন একটি খালি ফাংশন যোগ করুন `loop` ফাংশন:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. বোতাম চাপলে `loop` মেথডে এই ফাংশনটি কল করুন:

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

    এই কীটি পরীক্ষা করে দেখে বোতাম চাপা হয়েছে কি না। চাপা হয়ে থাকলে `buttonPressed` ফাংশনটি কল করা হয় এবং লুপটি ২ সেকেন্ডের জন্য থামে। এতে বোতামটি ছেড়ে দেওয়ার সময় পাওয়া যায়, ফলে দীর্ঘক্ষণ চেপে রাখাকে দুবার চাপ হিসেবে গণ্য করা হয় না।

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. নিচের কোডটি `buttonPressed` ফাংশনে যোগ করুন:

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

    এই কোডটি কল করে ক্যামেরায় ছবি ধারণ শুরু করে `startCapture`। ক্যামেরার হার্ডওয়্যার অনুরোধ করার সঙ্গে সঙ্গে ডেটা ফেরত দেয় না; এর পরিবর্তে, ছবি ধারণ শুরু করার নির্দেশ পাঠানো হয়। ক্যামেরা তখন পটভূমিতে ছবি ধারণ করে, সেটিকে JPEG-এ রূপান্তর করে এবং ক্যামেরার ভেতরের একটি স্থানীয় বাফারে সংরক্ষণ করে। `captureReady` কলটি এরপর পরীক্ষা করে দেখে ছবি ধারণ শেষ হয়েছে কি না।

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. এই কোডটি বিল্ড ও আপলোড করুন এবং সিরিয়াল মনিটরের আউটপুট পরীক্ষা করুন। প্রতিবার C বোতাম চাপলে একটি ছবি ধারণ করা হবে এবং সিরিয়াল মনিটরে পাঠানো ছবির আকার দেখতে পাবেন।

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    বিভিন্ন ছবির আকার ভিন্ন হবে। ছবিগুলো JPEG হিসেবে সংকুচিত হয়, এবং নির্দিষ্ট রেজোলিউশনের JPEG ফাইলের আকার ছবিতে কী আছে তার ওপর নির্ভর করে।

> 💁 এই কোডটি আপনি খুঁজে পাবেন [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) ফোল্ডারে।

😀 আপনি সফলভাবে Wio Terminal দিয়ে ছবি ধারণ করেছেন।

## ঐচ্ছিক - SD কার্ড ব্যবহার করে ক্যামেরার ছবিগুলো যাচাই করুন

ক্যামেরায় ধারণ করা ছবিগুলো দেখার সবচেয়ে সহজ উপায় হলো সেগুলো Wio Terminal-এর SD কার্ডে লেখা, তারপর কম্পিউটারে দেখা। আপনার কাছে অতিরিক্ত একটি microSD কার্ড এবং কম্পিউটারে microSD কার্ডের স্লট অথবা অ্যাডাপ্টার থাকলে এই ধাপটি করুন।

Wio Terminal সর্বোচ্চ 16GB আকারের microSD কার্ড সমর্থন করে। এর চেয়ে বড় SD কার্ড থাকলে সেটি কাজ করবে না।

### কাজ - SD কার্ড ব্যবহার করে ক্যামেরার ছবিগুলো যাচাই করুন

1. আপনার কম্পিউটারের উপযুক্ত অ্যাপ্লিকেশন ব্যবহার করে microSD কার্ডটিকে FAT32 বা exFAT হিসেবে ফরম্যাট করুন (macOS-এ Disk Utility, Windows-এ File Explorer, অথবা Linux-এ কমান্ড-লাইন টুল ব্যবহার করুন)

1. পাওয়ার সুইচের ঠিক নিচের স্লটে microSD কার্ডটি ঢোকান। ক্লিক শব্দ হওয়া এবং কার্ডটি জায়গায় আটকে থাকা পর্যন্ত পুরোটা ঢুকেছে কি না নিশ্চিত করুন। এটি ঠেলে ঢোকাতে নখ বা সরু কোনো সরঞ্জাম ব্যবহার করতে হতে পারে।

1. এর একেবারে ওপরে নিচের include স্টেটমেন্টগুলো যোগ করুন `main.cpp` ফাইল:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. এর আগে নিচের ফাংশনটি যোগ করুন `setup` ফাংশন:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    এটি SPI বাস ব্যবহার করে SD কার্ড কনফিগার করে।

1. এটি `setup` ফাংশন থেকে কল করুন:

    ```cpp
    setupSDCard();
    ```

1. এর ওপরে নিচের কোড যোগ করুন `buttonPressed` ফাংশন:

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

    এটি ফাইলের সংখ্যার জন্য একটি গ্লোবাল ভেরিয়েবল নির্ধারণ করে। একাধিক ছবি ধারণের সময় ক্রমানুসারে বাড়তে থাকা ফাইলের নাম তৈরিতে এটি ব্যবহৃত হয়— `1.jpg`, `2.jpg` এবং এভাবেই চলতে থাকে।

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. ফাংশনটি কল করুন `saveToSDCard` ফাংশন থেকে। কলটি `buttonPressed` হওয়া উচিত **আগে** বাফারটি মুছে ফেলার:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. এই কোডটি বিল্ড ও আপলোড করুন এবং সিরিয়াল মনিটরের আউটপুট পরীক্ষা করুন। প্রতিবার C বোতাম চাপলে একটি ছবি ধারণ করে SD কার্ডে সংরক্ষণ করা হবে।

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

1. microSD কার্ডের পাওয়ার বন্ধ করুন, তারপর কার্ডটিকে সামান্য ঠেলে ছেড়ে দিয়ে বের করুন; এটি বাইরে বেরিয়ে আসবে। এ কাজের জন্য সরু কোনো সরঞ্জাম ব্যবহার করতে হতে পারে। ছবিগুলো দেখতে microSD কার্ডটি কম্পিউটারে লাগান।

    ![ArduCam দিয়ে ধারণ করা একটি কলার ছবি](../../../../../translated_images/bn/banana-arducam.be1b32d4267a8194.webp)

    > 💁 ক্যামেরার হোয়াইট ব্যালান্স ঠিক হতে কয়েকটি ছবি লাগতে পারে। ধারণ করা ছবির রং দেখে আপনি এটি বুঝতে পারবেন; প্রথম কয়েকটি ছবির রং ঠিকঠাক নাও লাগতে পারে। `setup` ফাংশনে উপেক্ষা করা হবে এমন কয়েকটি ছবি ধারণ করার জন্য কোড পরিবর্তন করে আপনি সহজেই এর সমাধান করতে পারেন।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
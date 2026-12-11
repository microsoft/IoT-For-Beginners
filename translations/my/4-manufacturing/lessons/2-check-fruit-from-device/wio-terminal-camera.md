# ပုံတစ်ပုံ ရိုက်ကူးရန် - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် Wio Terminal ထဲသို့ ကင်မရာတစ်လုံး ထည့်သွင်းပြီး ၎င်းဖြင့် ပုံများ ရိုက်ကူးပါမည်။

## ဟာ့ဒ်ဝဲ

Wio Terminal အတွက် ကင်မရာတစ်လုံး လိုအပ်သည်။

သင်အသုံးပြုမည့် ကင်မရာမှာ [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)ဖြစ်သည်။ ၎င်းသည် OV2640 ရုပ်ပုံအာရုံခံကိရိယာကို အခြေခံထားသော 2 megapixel ကင်မရာဖြစ်သည်။ ပုံများရိုက်ကူးရန် SPI interface မှတစ်ဆင့် ဆက်သွယ်ပြီး အာရုံခံကိရိယာကို သတ်မှတ်ရန် I<sup>2</sup>C ကို အသုံးပြုသည်။

## ကင်မရာကို ချိတ်ဆက်ပါ

ArduCam တွင် Grove socket မပါဘဲ Wio Terminal ပေါ်ရှိ GPIO pin များမှတစ်ဆင့် SPI နှင့် I<sup>2</sup>C ဘတ်စ်နှစ်ခုစလုံးသို့ ချိတ်ဆက်ရသည်။

### လုပ်ဆောင်ရန် - ကင်မရာကို ချိတ်ဆက်ပါ

ကင်မရာကို ချိတ်ဆက်ပါ။

![ArduCam အာရုံခံကိရိယာ](../../../../../translated_images/my/arducam.20e4e4cbb2682965.webp)

1. ArduCam ၏ အောက်ခြေရှိ pin များကို Wio Terminal ရှိ GPIO pin များနှင့် ချိတ်ဆက်ရမည်။ မှန်ကန်သော pin များကို ရှာဖွေရလွယ်ကူစေရန် Wio Terminal နှင့်အတူပါလာသော GPIO pin စတစ်ကာကို pin များပတ်လည်တွင် ကပ်ပါ။

    ![GPIO pin စတစ်ကာကပ်ထားသော Wio Terminal](../../../../../translated_images/my/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. jumper wire များကို အသုံးပြုပြီး အောက်ပါအတိုင်း ချိတ်ဆက်ပါ။

    | ArduCAM pin | Wio Terminal pin | ဖော်ပြချက်                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI ချစ်ပ်ရွေးချယ်မှု                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI Controller အထွက်၊ Peripheral အဝင် |
    | MISO        | 21 (SPI_MISO)    | SPI Controller အဝင်၊ Peripheral အထွက် |
    | SCK         | 23 (SPI_SCLK)    | SPI Serial နာရီ                        |
    | GND         | 6 (GND)          | မြေချိတ်ဆက်မှု - 0V                             |
    | VCC         | 4 (5V)           | 5V ပါဝါထောက်ပံ့မှု                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Serial ဒေတာ              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Serial နာရီ             |

    ![jumper wire များဖြင့် ArduCam နှင့် ချိတ်ဆက်ထားသော Wio Terminal](../../../../../translated_images/my/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND နှင့် VCC ချိတ်ဆက်မှုများက ArduCam အတွက် 5V ပါဝါထောက်ပံ့ပေးသည်။ ၎င်းသည် 5V ဖြင့် အလုပ်လုပ်ပြီး 3V ဖြင့် အလုပ်လုပ်သော Grove အာရုံခံကိရိယာများနှင့် မတူပါ။ ဤပါဝါသည် စက်ပစ္စည်းကို ပါဝါပေးသော USB-C ချိတ်ဆက်မှုမှ တိုက်ရိုက်ရရှိသည်။

    > 💁 SPI ချိတ်ဆက်မှုအတွက် ArduCam ပေါ်ရှိ pin အမည်များနှင့် ကုဒ်တွင်သုံးသော Wio Terminal pin အမည်များသည် ယခင်အမည်ပေးစနစ်ကို ဆက်လက်အသုံးပြုထားသည်။ ဤသင်ခန်းစာပါ ညွှန်ကြားချက်များတွင် ကုဒ်အတွင်း pin အမည်များကို အသုံးပြုသည့်အခါမှလွဲ၍ အမည်ပေးစနစ်အသစ်ကို အသုံးပြုမည်။

1. ယခု Wio Terminal ကို သင့်ကွန်ပျူတာနှင့် ချိတ်ဆက်နိုင်ပါပြီ။

## ကင်မရာနှင့် ချိတ်ဆက်ရန် စက်ပစ္စည်းကို ပရိုဂရမ်ရေးပါ

ယခု Wio Terminal ကို ချိတ်ဆက်ထားသော ArduCAM ကင်မရာကို အသုံးပြုရန် ပရိုဂရမ်ရေးနိုင်ပါပြီ။

### လုပ်ဆောင်ရန် - ကင်မရာနှင့် ချိတ်ဆက်ရန် စက်ပစ္စည်းကို ပရိုဂရမ်ရေးပါ

1. PlatformIO ကို အသုံးပြုပြီး Wio Terminal ပရောဂျက်အသစ်တစ်ခု ဖန်တီးပါ။ ဤပရောဂျက်ကို `fruit-quality-detector`ဟု အမည်ပေးပါ။ `setup` serial port ကို သတ်မှတ်ရန် function တွင် ကုဒ်ထည့်ပါ။

1. WiFi သို့ ချိတ်ဆက်ရန် ကုဒ်ထည့်ပြီး သင်၏ WiFi အထောက်အထားများကို အမည်ပေးထားသော ဖိုင်ထဲတွင် ထည့်ပါ `config.h`။ လိုအပ်သော library များကို `platformio.ini` ဖိုင်ထဲသို့ ထည့်ရန် မမေ့ပါနှင့်။

1. ArduCam library ကို `platformio.ini` ဖိုင်မှ ထည့်သွင်းနိုင်သော Arduino library အဖြစ် မရရှိနိုင်ပါ။ ၎င်းအစား GitHub စာမျက်နှာမှ source code ကို ရယူပြီး ထည့်သွင်းရမည်။ အောက်ပါနည်းလမ်းများထဲမှ တစ်ခုကို အသုံးပြု၍ ရယူနိုင်သည်။

    * repo ကို clone လုပ်ခြင်းဖြင့် [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * GitHub ရှိ repo သို့ သွားပါ [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ထို့နောက် **Code** ခလုတ်မှတစ်ဆင့် ကုဒ်ကို zip ဖိုင်အဖြစ် ဒေါင်းလုဒ်လုပ်ပါ။

1. ဤကုဒ်ထဲမှ `ArduCAM` ဖိုင်တွဲကိုသာ လိုအပ်သည်။ ဖိုင်တွဲတစ်ခုလုံးကို သင့်ပရောဂျက်ရှိ `lib` ဖိုင်တွဲထဲသို့ ကူးယူပါ။

    > ⚠️ ဖိုင်တွဲတစ်ခုလုံးကို ကူးယူရမည်ဖြစ်ပြီး ကုဒ်သည် `lib/ArduCam`ထဲတွင် ရှိနေရမည်။ `ArduCam` ဖိုင်တွဲ၏ အတွင်းရှိအရာများကိုသာ `lib` ဖိုင်တွဲထဲသို့ ကူးမထည့်ပါနှင့်၊ ဖိုင်တွဲတစ်ခုလုံးကို ကူးယူပါ။

1. ArduCam library ကုဒ်သည် ကင်မရာအမျိုးအစားများစွာအတွက် အလုပ်လုပ်သည်။ သင်အသုံးပြုလိုသော ကင်မရာအမျိုးအစားကို compiler flag များဖြင့် သတ်မှတ်သည်။ ယင်းနည်းဖြင့် သင်အသုံးမပြုသော ကင်မရာများအတွက် ကုဒ်ကို ဖယ်ရှားပြီး တည်ဆောက်ထားသော library ကို အတတ်နိုင်ဆုံး သေးငယ်စေသည်။ OV2640 ကင်မရာအတွက် library ကို သတ်မှတ်ရန် `platformio.ini` ဖိုင်၏အဆုံးတွင် အောက်ပါအရာများကို ထည့်ပါ။

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    ဤနည်းဖြင့် compiler flag 2 ခုကို သတ်မှတ်သည်။

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. ခေါင်းစီးဖိုင်တစ်ခုကို `src` ဖိုင်တွဲထဲသို့ ထည့်ပြီး အမည်ပေးပါ `camera.h`။ ဤဖိုင်တွင် ကင်မရာနှင့် ဆက်သွယ်ရန် ကုဒ်ပါဝင်မည်။ အောက်ပါကုဒ်ကို ဤဖိုင်ထဲသို့ ထည့်ပါ။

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

    ဤသည် ArduCam library များကို အသုံးပြု၍ ကင်မရာကို သတ်မှတ်ပေးပြီး လိုအပ်သည့်အခါ SPI ဘတ်စ်ကို အသုံးပြု၍ ပုံများကို ရယူပေးသည့် အဆင့်နိမ့်ကုဒ်ဖြစ်သည်။ ဤကုဒ်သည် ArduCam အတွက် သီးသန့်ဖြစ်သောကြောင့် ယခုအဆင့်တွင် ၎င်းမည်သို့အလုပ်လုပ်သည်ကို စိုးရိမ်စရာမလိုပါ။

1. တွင် `main.cpp`အခြား `include` ဖော်ပြချက်များအောက်တွင် အောက်ပါကုဒ်ကို ထည့်၍ ဤဖိုင်အသစ်ကို ထည့်သွင်းပြီး ကင်မရာ class ၏ instance တစ်ခုကို ဖန်တီးပါ။

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    ဤနည်းဖြင့် `Camera` ပုံများကို 640 × 480 resolution ဖြင့် JPEG အဖြစ် သိမ်းဆည်းပေးသည့် (ကို ဖန်တီးသည်။ ပိုမိုမြင့်မားသော resolution များကိုလည်း ပံ့ပိုးပေးသော်လည်း)3280x2464 အထိ (ရုပ်ပုံခွဲခြားသတ်မှတ်စနစ်သည် ပိုမိုသေးငယ်သောပုံများဖြစ်သည့်) 227x227 ကိုသာ အသုံးပြုသောကြောင့် ပိုကြီးသောပုံများကို ရိုက်ကူးပြီး ပေးပို့ရန် မလိုအပ်ပါ။

1. ကင်မရာကို စတင်သတ်မှတ်ရန် function တစ်ခုကို သတ်မှတ်ပေးသည့် အောက်ပါကုဒ်ကို ၎င်းအောက်တွင် ထည့်ပါ။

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

    ဤ `setupCamera` function သည် SPI ချစ်ပ်ရွေးချယ်သည့် pin-ийг (`PIN_SPI_SS`) high болгож သတ်မှတ်ခြင်းဖြင့် စတင်ပြီး Wio Terminal ကို SPI controller အဖြစ် သတ်မှတ်သည်။ ထို့နောက် I<sup>2</sup>C နှင့် SPI ဘတ်စ်များကို စတင်သည်။ နောက်ဆုံးတွင် ကင်မရာအာရုံခံကိရိယာ ဆက်တင်များကို သတ်မှတ်ပေးပြီး အရာအားလုံး မှန်ကန်စွာ ချိတ်ဆက်ထားကြောင်း သေချာစေသည့် ကင်မရာ class ကို စတင်လုပ်ဆောင်စေသည်။

1. ဤ function ကို `setup` function ၏အဆုံးတွင် ခေါ်ပါ။

    ```cpp
    setupCamera();
    ```

1. ဤကုဒ်ကို တည်ဆောက်ပြီး စက်ထဲသို့ တင်ကာ serial monitor မှ ထွက်လာသောရလဒ်ကို စစ်ဆေးပါ။ အောက်ပါစာသားကို တွေ့ပါက `Error setting up the camera!` ArduCam ရှိ မှန်ကန်သော pin များကို Wio Terminal ရှိ မှန်ကန်သော GPIO pin များနှင့် ကြိုးအားလုံး ချိတ်ဆက်ထားကြောင်း၊ jumper ကြိုးများအားလုံး သေချာတပ်ဆင်ထားကြောင်း ဝါယာကြိုးချိတ်ဆက်မှုများကို စစ်ဆေးပါ။

## ပုံတစ်ပုံ ရိုက်ကူးပါ

ယခု Wio Terminal ကို ခလုတ်တစ်ခုနှိပ်သောအခါ ပုံတစ်ပုံရိုက်ကူးရန် ပရိုဂရမ်ရေးနိုင်ပါပြီ။

### လုပ်ဆောင်ရန် - ပုံတစ်ပုံ ရိုက်ကူးပါ

1. Microcontroller များသည် သင့်ကုဒ်ကို အဆက်မပြတ် လုပ်ဆောင်နေသောကြောင့် အာရုံခံကိရိယာတစ်ခုကို တုံ့ပြန်ခြင်းမရှိဘဲ ဓာတ်ပုံရိုက်ခြင်းကဲ့သို့ လုပ်ဆောင်မှုကို စတင်ရန် မလွယ်ကူပါ။ Wio Terminal တွင် ခလုတ်များပါရှိသောကြောင့် ခလုတ်တစ်ခုကို နှိပ်သည့်အခါ ကင်မရာအလုပ်လုပ်စေရန် သတ်မှတ်နိုင်သည်။ `setup` C ခလုတ်ကို သတ်မှတ်ရန် function ၏အဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ (အပေါ်ဘက်ရှိ ခလုတ်သုံးခုထဲမှ ပါဝါခလုတ်နှင့် အနီးဆုံးခလုတ်).

    ![အပေါ်ဘက်ရှိ ပါဝါခလုတ်နှင့် အနီးဆုံး C ခလုတ်](../../../../../translated_images/my/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    ၏ mode သည် `INPUT_PULLUP` input တစ်ခုကို အခြေခံအားဖြင့် ပြောင်းပြန်လုပ်ပေးသည်။ ဥပမာအားဖြင့် ပုံမှန်အားဖြင့် ခလုတ်တစ်ခုသည် မနှိပ်ထားချိန်တွင် low signal ပေးပြီး နှိပ်ထားချိန်တွင် high signal ပေးမည်။ `INPUT_PULLUP`ဟု သတ်မှတ်ထားပါက မနှိပ်ထားချိန်တွင် high signal ပေးပြီး နှိပ်ထားချိန်တွင် low signal ပေးမည်။

1. ခလုတ်နှိပ်မှုကို တုံ့ပြန်ရန် ဗလာ function တစ်ခုကို `loop` function မတိုင်မီ ထည့်ပါ။

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. ဤ function ကို `loop` ခလုတ်နှိပ်ထားသည့်အခါ method ထဲတွင် ခေါ်ပါ။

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

    ဤ key သည် ခလုတ်နှိပ်ထားခြင်း ရှိမရှိ စစ်ဆေးသည်။ ခလုတ်နှိပ်ထားပါက `buttonPressed` function ကို ခေါ်ပြီး loop ကို 2 စက္ကန့်ကြာ ရပ်ထားသည်။ ၎င်းသည် ခလုတ်ကို လွှတ်ရန် အချိန်ပေးပြီး အကြာကြီးနှိပ်ထားခြင်းကို နှစ်ကြိမ်မှတ်တမ်းမတင်စေရန် ဖြစ်သည်။

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. အောက်ပါကုဒ်ကို `buttonPressed` function ထဲသို့ ထည့်ပါ။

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

    ဤကုဒ်သည် `startCapture`ကို ခေါ်၍ ကင်မရာရိုက်ကူးမှုကို စတင်စေသည်။ ကင်မရာဟာ့ဒ်ဝဲသည် တောင်းဆိုသည့်အခါ ဒေတာကို ပြန်ပေးသည့်ပုံစံဖြင့် အလုပ်မလုပ်ပါ။ ၎င်းအစား ရိုက်ကူးမှုစတင်ရန် ညွှန်ကြားချက်ပေးရပြီး ကင်မရာသည် နောက်ကွယ်တွင် အလုပ်လုပ်ကာ ပုံကို ရိုက်ကူး၍ JPEG အဖြစ် ပြောင်းလဲကာ ကင်မရာကိုယ်တိုင်ရှိ local buffer ထဲတွင် သိမ်းဆည်းသည်။ `captureReady` ခေါ်ဆိုမှုသည် ပုံရိုက်ကူးမှုပြီးဆုံးပြီလား စစ်ဆေးသည်။

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. ဤကုဒ်ကို တည်ဆောက်ပြီး စက်ထဲသို့ တင်ကာ serial monitor ရှိ ထွက်လာသောရလဒ်ကို စစ်ဆေးပါ။ C ခလုတ်ကို နှိပ်တိုင်း ပုံတစ်ပုံ ရိုက်ကူးမည်ဖြစ်ပြီး serial monitor ထဲတွင် ပုံအရွယ်အစားကို တွေ့ရပါမည်။

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    ပုံတစ်ပုံနှင့်တစ်ပုံ အရွယ်အစား မတူနိုင်ပါ။ ၎င်းတို့ကို JPEG အဖြစ် ချုံ့ထားပြီး သတ်မှတ်ထားသော resolution ရှိ JPEG ဖိုင်၏ အရွယ်အစားသည် ပုံထဲတွင် ပါဝင်သည့်အရာများအပေါ် မူတည်သည်။

> 💁 ဤကုဒ်ကို [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) ဖိုင်တွဲထဲတွင် တွေ့နိုင်သည်။

😀 သင်သည် Wio Terminal ဖြင့် ပုံများကို အောင်မြင်စွာ ရိုက်ကူးနိုင်ခဲ့ပါပြီ။

## ရွေးချယ်နိုင်သည် - SD ကတ်ဖြင့် ကင်မရာပုံများကို စစ်ဆေးပါ

ကင်မရာရိုက်ကူးထားသော ပုံများကို ကြည့်ရှုရန် အလွယ်ဆုံးနည်းမှာ ၎င်းတို့ကို Wio Terminal ရှိ SD ကတ်ထဲသို့ ရေးသွင်းပြီးနောက် ကွန်ပျူတာပေါ်တွင် ကြည့်ရှုခြင်းဖြစ်သည်။ အပို microSD ကတ်တစ်ခုနှင့် ကွန်ပျူတာတွင် microSD ကတ်အပေါက် သို့မဟုတ် adapter ရှိပါက ဤအဆင့်ကို လုပ်ဆောင်ပါ။

Wio Terminal သည် 16GB အထိရှိသော microSD ကတ်များကိုသာ ပံ့ပိုးသည်။ ပိုကြီးသော SD ကတ်ရှိပါက အလုပ်လုပ်မည်မဟုတ်ပါ။

### လုပ်ဆောင်ရန် - SD ကတ်ဖြင့် ကင်မရာပုံများကို စစ်ဆေးပါ

1. သင့်ကွန်ပျူတာရှိ သက်ဆိုင်ရာ application များကို အသုံးပြု၍ microSD ကတ်ကို FAT32 သို့မဟုတ် exFAT အဖြစ် format လုပ်ပါ (macOS တွင် Disk Utility၊ Windows တွင် File Explorer သို့မဟုတ် Linux တွင် command line tool များကို အသုံးပြုပါ)

1. microSD ကတ်ကို ပါဝါခလုတ်အောက်ရှိ အပေါက်ထဲသို့ ထည့်ပါ။ အဆုံးထိဝင်ပြီး ကလစ်သံကြားကာ နေရာတကျတည်နေသည်အထိ ထည့်ထားပါ။ လက်သည်း သို့မဟုတ် ပါးလွှာသောကိရိယာဖြင့် တွန်းထည့်ရန် လိုနိုင်သည်။

1. အောက်ပါ include ကြေညာချက်များကို `main.cpp` ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ။

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. အောက်ပါ function ကို `setup` function မတိုင်မီ ထည့်ပါ။

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    ဤနည်းဖြင့် SPI ဘတ်စ်ကို အသုံးပြုပြီး SD ကတ်ကို သတ်မှတ်ပေးသည်။

1. ဤအရာကို `setup` function မှ ခေါ်ပါ။

    ```cpp
    setupSDCard();
    ```

1. အောက်ပါကုဒ်ကို `buttonPressed` function ၏ အပေါ်တွင် ထည့်ပါ။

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

    ဤနည်းဖြင့် ဖိုင်အရေအတွက်ကို သိမ်းဆည်းမည့် global variable တစ်ခုကို သတ်မှတ်သည်။ ၎င်းကို ပုံဖိုင်အမည်များအတွက် အသုံးပြုပြီး ဖိုင်အမည်များကို တိုးမြှင့်သတ်မှတ်ကာ ပုံများစွာ ရိုက်ကူးနိုင်စေသည် - `1.jpg`, `2.jpg` စသည်ဖြင့်။

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. function ကို `saveToSDCard` function မှ ခေါ်ပါ။ ခေါ်ဆိုမှုကို `buttonPressed` ပြုလုပ်သင့်သည်။ **ကြားခံကို** ဖျက်မပစ်မီ

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. ဤကုဒ်ကို တည်ဆောက်ပြီး စက်ထဲသို့ တင်ကာ serial monitor ရှိ ထွက်လာသောရလဒ်ကို စစ်ဆေးပါ။ C ခလုတ်ကို နှိပ်တိုင်း ပုံတစ်ပုံ ရိုက်ကူးပြီး SD ကတ်ထဲတွင် သိမ်းဆည်းမည်။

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

1. microSD ကတ်ကို ပါဝါပိတ်ပြီး အနည်းငယ်တွန်းကာ လွှတ်လိုက်ခြင်းဖြင့် ထုတ်ပါ၊ ကတ်သည် အပြင်သို့ ထွက်လာမည်။ ဤသို့လုပ်ရန် ပါးလွှာသောကိရိယာတစ်ခု လိုနိုင်သည်။ ပုံများကို ကြည့်ရှုရန် microSD ကတ်ကို ကွန်ပျူတာထဲသို့ ထည့်ပါ။

    ![ArduCam ဖြင့် ရိုက်ကူးထားသော ငှက်ပျောသီးပုံ](../../../../../translated_images/my/banana-arducam.be1b32d4267a8194.webp)

    > 💁 ကင်မရာ၏ white balance ကို ချိန်ညှိရန် ပုံအနည်းငယ် ရိုက်ကူးရနိုင်သည်။ ရိုက်ကူးထားသော ပုံများ၏ အရောင်ကို ကြည့်ခြင်းဖြင့် သတိပြုမိနိုင်ပြီး ပထမပုံအနည်းငယ်၏ အရောင်သည် မမှန်သကဲ့သို့ ဖြစ်နိုင်သည်။ `setup` function ထဲတွင် လျစ်လျူရှုမည့် ပုံအနည်းငယ်ကို ရိုက်ကူးရန် ကုဒ်ကို ပြောင်းလဲခြင်းဖြင့် အမြဲတမ်း ဖြေရှင်းနိုင်သည်။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
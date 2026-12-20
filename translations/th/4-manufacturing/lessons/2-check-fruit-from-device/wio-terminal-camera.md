# ถ่ายภาพ - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะเพิ่มกล้องให้กับ Wio Terminal แล้วถ่ายภาพด้วยกล้อง

## ฮาร์ดแวร์

Wio Terminal จำเป็นต้องใช้กล้อง

กล้องที่คุณจะใช้คือ [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)เป็นกล้องความละเอียด 2 เมกะพิกเซลที่ใช้เซ็นเซอร์ภาพ OV2640 กล้องสื่อสารผ่านอินเทอร์เฟซ SPI เพื่อถ่ายภาพ และใช้ I<sup>2</sup>C เพื่อกำหนดค่าเซ็นเซอร์

## เชื่อมต่อกล้อง

ArduCam ไม่มีช่องเสียบ Grove แต่เชื่อมต่อกับทั้งบัส SPI และ I<sup>2</sup>C ผ่านขา GPIO บน Wio Terminal

### งาน - เชื่อมต่อกล้อง

เชื่อมต่อกล้อง

![เซ็นเซอร์ ArduCam](../../../../../translated_images/th/arducam.20e4e4cbb2682965.webp)

1. ต้องเชื่อมต่อขาที่ฐานของ ArduCam เข้ากับขา GPIO บน Wio Terminal เพื่อให้หาขาที่ถูกต้องได้ง่ายขึ้น ให้ติดสติกเกอร์ขา GPIO ที่มาพร้อมกับ Wio Terminal ไว้รอบขาเหล่านั้น:

    ![Wio Terminal ที่ติดสติกเกอร์ขา GPIO](../../../../../translated_images/th/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. ใช้สายจัมเปอร์เชื่อมต่อตามรายการต่อไปนี้:

    | ขา ArduCAM | ขา Wio Terminal | คำอธิบาย                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | เลือกชิป SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | เอาต์พุตของตัวควบคุม SPI, อินพุตของอุปกรณ์ต่อพ่วง |
    | MISO        | 21 (SPI_MISO)    | อินพุตของตัวควบคุม SPI, เอาต์พุตของอุปกรณ์ต่อพ่วง |
    | SCK         | 23 (SPI_SCLK)    | สัญญาณนาฬิกาอนุกรม SPI                        |
    | GND         | 6 (GND)          | กราวด์ - 0V                             |
    | VCC         | 4 (5V)           | แหล่งจ่ายไฟ 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C ข้อมูลอนุกรม              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C สัญญาณนาฬิกาอนุกรม             |

    ![Wio Terminal ที่เชื่อมต่อกับ ArduCam ด้วยสายจัมเปอร์](../../../../../translated_images/th/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    การเชื่อมต่อ GND และ VCC จ่ายไฟ 5V ให้กับ ArduCam โดยทำงานที่ 5V ซึ่งต่างจากเซ็นเซอร์ Grove ที่ทำงานที่ 3V แหล่งจ่ายไฟนี้มาจากการเชื่อมต่อ USB-C ที่จ่ายไฟให้กับอุปกรณ์โดยตรง

    > 💁 สำหรับการเชื่อมต่อ SPI ป้ายชื่อขาบน ArduCam และชื่อขา Wio Terminal ที่ใช้ในโค้ดยังคงใช้รูปแบบการตั้งชื่อแบบเก่า คำแนะนำในบทเรียนนี้จะใช้รูปแบบการตั้งชื่อใหม่ ยกเว้นกรณีที่ใช้ชื่อขาในโค้ด

1. ตอนนี้คุณสามารถเชื่อมต่อ Wio Terminal กับคอมพิวเตอร์ได้แล้ว

## เขียนโปรแกรมให้อุปกรณ์เชื่อมต่อกับกล้อง

ตอนนี้สามารถเขียนโปรแกรมให้ Wio Terminal ใช้กล้อง ArduCAM ที่เชื่อมต่ออยู่ได้แล้ว

### งาน - เขียนโปรแกรมให้อุปกรณ์เชื่อมต่อกับกล้อง

1. สร้างโปรเจกต์ Wio Terminal ใหม่โดยใช้ PlatformIO ตั้งชื่อโปรเจกต์นี้ว่า `fruit-quality-detector`. เพิ่มโค้ดในฟังก์ชัน `setup` เพื่อกำหนดค่าพอร์ตอนุกรม

1. เพิ่มโค้ดเพื่อเชื่อมต่อกับ WiFi โดยใส่ข้อมูลรับรอง WiFi ของคุณไว้ในไฟล์ชื่อ `config.h`. อย่าลืมเพิ่มไลบรารีที่จำเป็นลงในไฟล์ `platformio.ini` ด้วย

1. ไลบรารี ArduCam ไม่มีให้ติดตั้งเป็นไลบรารี Arduino จากไฟล์ `platformio.ini` แต่ต้องติดตั้งจากซอร์สโค้ดในหน้า GitHub ของไลบรารี คุณดาวน์โหลดได้โดยทำอย่างใดอย่างหนึ่งต่อไปนี้:

    * โคลน repo จาก [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * ไปที่ repo บน GitHub ที่ [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) แล้วดาวน์โหลดโค้ดเป็นไฟล์ zip จากปุ่ม **Code** ได้

1. คุณต้องใช้เพียงโฟลเดอร์ `ArduCAM` จากโค้ดนี้ คัดลอกทั้งโฟลเดอร์ไปยังโฟลเดอร์ `lib` ในโปรเจกต์ของคุณ

    > ⚠️ ต้องคัดลอกทั้งโฟลเดอร์ เพื่อให้โค้ดอยู่ใน `lib/ArduCam`อย่าคัดลอกเฉพาะเนื้อหาในโฟลเดอร์ `ArduCam` ไปยังโฟลเดอร์ `lib` แต่ให้คัดลอกทั้งโฟลเดอร์ไปไว้

1. โค้ดไลบรารี ArduCam ใช้ได้กับกล้องหลายประเภท คุณสามารถกำหนดประเภทกล้องที่ต้องการใช้ด้วยแฟล็กของคอมไพเลอร์ ซึ่งจะทำให้ไลบรารีที่สร้างมีขนาดเล็กที่สุดเท่าที่จะเป็นไปได้ โดยนำโค้ดสำหรับกล้องที่ไม่ได้ใช้ออก หากต้องการกำหนดค่าไลบรารีสำหรับกล้อง OV2640 ให้เพิ่มข้อความต่อไปนี้ที่ท้ายไฟล์ `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    ข้อความนี้กำหนดแฟล็กของคอมไพเลอร์ 2 รายการ:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. เพิ่มไฟล์ส่วนหัวลงในโฟลเดอร์ `src` ชื่อ `camera.h`ไฟล์นี้จะมีโค้ดสำหรับสื่อสารกับกล้อง เพิ่มโค้ดต่อไปนี้ลงในไฟล์:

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

    นี่คือโค้ดระดับต่ำที่กำหนดค่ากล้องโดยใช้ไลบรารี ArduCam และดึงภาพเมื่อต้องการผ่านบัส SPI โค้ดนี้ออกแบบมาเฉพาะสำหรับ ArduCam ดังนั้นในขั้นนี้คุณยังไม่ต้องกังวลว่าโค้ดทำงานอย่างไร

1. ในไฟล์ `main.cpp`ให้เพิ่มโค้ดต่อไปนี้ใต้คำสั่ง `include` อื่น ๆ เพื่อรวมไฟล์ใหม่นี้และสร้างอินสแตนซ์ของคลาสกล้อง:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    คำสั่งนี้สร้าง `Camera` สำหรับบันทึกภาพเป็น JPEG ที่ความละเอียด 640 x 480 แม้ว่าจะรองรับความละเอียดสูงกว่า (สูงสุด 3280x2464)แต่ตัวจำแนกภาพทำงานกับภาพที่มีขนาดเล็กกว่ามาก (227x227) ดังนั้นจึงไม่จำเป็นต้องถ่ายและส่งภาพขนาดใหญ่กว่า

1. เพิ่มโค้ดต่อไปนี้ด้านล่างเพื่อกำหนดฟังก์ชันสำหรับตั้งค่ากล้อง:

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

    ฟังก์ชันนี้ `setupCamera` เริ่มต้นด้วยการกำหนดค่าขาเลือกชิป SPI (`PIN_SPI_SS`) ให้เป็นสถานะสูง เพื่อกำหนดให้ Wio Terminal เป็นตัวควบคุม SPI จากนั้นจะเริ่มต้นบัส I<sup>2</sup>C และ SPI สุดท้ายจะเริ่มต้นคลาสกล้อง ซึ่งจะกำหนดการตั้งค่าเซ็นเซอร์กล้องและตรวจสอบให้แน่ใจว่าการเชื่อมต่อทั้งหมดถูกต้อง

1. เรียกใช้ฟังก์ชันนี้ที่ท้ายฟังก์ชัน `setup` :

    ```cpp
    setupCamera();
    ```

1. สร้างและอัปโหลดโค้ดนี้ แล้วตรวจสอบผลลัพธ์จากมอนิเตอร์อนุกรม หากเห็นข้อความ `Error setting up the camera!` ให้ตรวจสอบการเดินสายว่าเชื่อมต่อสายทั้งหมดเข้ากับขา ArduCam และขา GPIO บน Wio Terminal ที่ถูกต้องหรือไม่ รวมทั้งตรวจดูว่าสายจัมเปอร์เสียบแน่นดีแล้ว

## ถ่ายภาพ

ตอนนี้สามารถเขียนโปรแกรมให้ Wio Terminal ถ่ายภาพเมื่อกดปุ่มได้แล้ว

### งาน - ถ่ายภาพ

1. ไมโครคอนโทรลเลอร์จะรันโค้ดของคุณอย่างต่อเนื่อง จึงเรียกใช้สิ่งต่าง ๆ เช่น การถ่ายภาพได้ไม่ง่ายนักหากไม่มีการตอบสนองต่อเซ็นเซอร์ Wio Terminal มีปุ่ม จึงตั้งค่าให้กล้องทำงานเมื่อกดปุ่มใดปุ่มหนึ่งได้ เพิ่มโค้ดต่อไปนี้ที่ท้ายฟังก์ชัน `setup` เพื่อกำหนดค่าปุ่ม C (ซึ่งเป็นหนึ่งในสามปุ่มด้านบน โดยอยู่ใกล้สวิตช์เปิดปิดมากที่สุด).

    ![ปุ่ม C ด้านบนซึ่งอยู่ใกล้สวิตช์เปิดปิดมากที่สุด](../../../../../translated_images/th/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    โหมด `INPUT_PULLUP` จะกลับค่าของอินพุต ตัวอย่างเช่น โดยปกติปุ่มจะส่งสัญญาณต่ำเมื่อไม่ได้กด และส่งสัญญาณสูงเมื่อกด เมื่อตั้งค่าเป็น `INPUT_PULLUP`ปุ่มจะส่งสัญญาณสูงเมื่อไม่ได้กด และส่งสัญญาณต่ำเมื่อกด

1. เพิ่มฟังก์ชันว่างเพื่อจัดการการกดปุ่มไว้ก่อนฟังก์ชัน `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. เรียกใช้ฟังก์ชันนี้ในเมธอด `loop` เมื่อกดปุ่ม:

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

    คีย์นี้ใช้ตรวจสอบว่ามีการกดปุ่มหรือไม่ หากกดปุ่ม จะเรียกใช้ฟังก์ชัน `buttonPressed` และหน่วงการทำงานของลูปไว้ 2 วินาที เพื่อให้มีเวลาปล่อยปุ่มและป้องกันไม่ให้การกดค้างถูกนับซ้ำสองครั้ง

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. เพิ่มโค้ดต่อไปนี้ลงในฟังก์ชัน `buttonPressed` :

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

    โค้ดนี้เริ่มการถ่ายภาพโดยเรียกใช้ `startCapture`. ฮาร์ดแวร์กล้องไม่ได้ทำงานโดยส่งข้อมูลกลับมาเมื่อคุณร้องขอ แต่คุณจะส่งคำสั่งเพื่อเริ่มถ่ายภาพ จากนั้นกล้องจะทำงานเบื้องหลังเพื่อถ่ายภาพ แปลงเป็น JPEG และจัดเก็บไว้ในบัฟเฟอร์ภายในกล้องเอง ส่วนคำสั่ง `captureReady` จะตรวจสอบว่าการถ่ายภาพเสร็จสิ้นแล้วหรือไม่

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. สร้างและอัปโหลดโค้ดนี้ แล้วตรวจสอบผลลัพธ์บนมอนิเตอร์อนุกรม ทุกครั้งที่กดปุ่ม C กล้องจะถ่ายภาพ และคุณจะเห็นขนาดภาพที่ส่งไปยังมอนิเตอร์อนุกรม

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    ภาพแต่ละภาพมีขนาดต่างกัน ภาพจะถูกบีบอัดเป็น JPEG และขนาดไฟล์ JPEG ที่ความละเอียดหนึ่ง ๆ ขึ้นอยู่กับเนื้อหาภายในภาพ

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 คุณถ่ายภาพด้วย Wio Terminal สำเร็จแล้ว

## ไม่บังคับ - ตรวจสอบภาพจากกล้องโดยใช้การ์ด SD

วิธีที่ง่ายที่สุดในการดูภาพที่ถ่ายด้วยกล้องคือบันทึกภาพลงในการ์ด SD ใน Wio Terminal แล้วเปิดดูบนคอมพิวเตอร์ ทำขั้นตอนนี้หากคุณมีการ์ด microSD สำรองและคอมพิวเตอร์มีช่องเสียบการ์ด microSD หรือมีอะแดปเตอร์

Wio Terminal รองรับการ์ด microSD ที่มีความจุสูงสุด 16GB เท่านั้น หากการ์ด SD ของคุณมีความจุมากกว่านี้ จะใช้งานไม่ได้

### งาน - ตรวจสอบภาพจากกล้องโดยใช้การ์ด SD

1. ฟอร์แมตการ์ด microSD เป็น FAT32 หรือ exFAT โดยใช้แอปพลิเคชันที่เหมาะสมบนคอมพิวเตอร์ของคุณ (Disk Utility บน macOS, File Explorer บน Windows หรือเครื่องมือบรรทัดคำสั่งบน Linux)

1. ใส่การ์ด microSD ลงในช่องเสียบที่อยู่ใต้สวิตช์เปิดปิด ตรวจสอบให้แน่ใจว่าเสียบเข้าไปจนสุดจนได้ยินเสียงคลิกและล็อกเข้าที่ คุณอาจต้องใช้นิ้วหรือเครื่องมือบาง ๆ กดเข้าไป

1. เพิ่มคำสั่ง include ต่อไปนี้ที่ด้านบนของไฟล์ `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. เพิ่มฟังก์ชันต่อไปนี้ไว้ก่อนฟังก์ชัน `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    การตั้งค่านี้กำหนดค่าการ์ด SD โดยใช้บัส SPI

1. เรียกใช้ฟังก์ชันนี้จากฟังก์ชัน `setup` :

    ```cpp
    setupSDCard();
    ```

1. เพิ่มโค้ดต่อไปนี้ไว้เหนือฟังก์ชัน `buttonPressed` :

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

    โค้ดนี้กำหนดตัวแปรส่วนกลางสำหรับนับจำนวนไฟล์ โดยใช้สร้างชื่อไฟล์ภาพ เพื่อให้ถ่ายภาพได้หลายภาพโดยเพิ่มตัวเลขในชื่อไฟล์ขึ้นเรื่อย ๆ เช่น `1.jpg`, `2.jpg` และต่อไปเรื่อย ๆ

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. เรียกใช้ฟังก์ชัน `saveToSDCard` จากฟังก์ชัน `buttonPressed` คำสั่งเรียกใช้ควรอยู่ **ก่อนที่** บัฟเฟอร์จะถูกลบ:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. สร้างและอัปโหลดโค้ดนี้ แล้วตรวจสอบผลลัพธ์บนมอนิเตอร์อนุกรม ทุกครั้งที่กดปุ่ม C กล้องจะถ่ายภาพและบันทึกลงในการ์ด SD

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

1. ปิดอุปกรณ์ ถอดการ์ด microSD โดยกดเข้าไปเล็กน้อยแล้วปล่อย การ์ดจะเด้งออกมา คุณอาจต้องใช้เครื่องมือบาง ๆ ช่วย จากนั้นเสียบการ์ด microSD เข้ากับคอมพิวเตอร์เพื่อดูภาพ

    ![ภาพกล้วยที่ถ่ายด้วย ArduCam](../../../../../translated_images/th/banana-arducam.be1b32d4267a8194.webp)

    > 💁 กล้องอาจต้องถ่ายภาพสองสามภาพก่อนที่สมดุลแสงขาวจะปรับได้เหมาะสม คุณสังเกตได้จากสีของภาพที่ถ่าย โดยภาพแรก ๆ อาจมีสีเพี้ยน คุณแก้ปัญหานี้ได้โดยปรับโค้ดให้ถ่ายภาพสองสามภาพที่ไม่ต้องนำไปใช้ในฟังก์ชัน `setup` ได้เสมอ

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
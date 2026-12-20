# ថតរូបភាព - Wio Terminal

ក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងបន្ថែមកាមេរ៉ាទៅ Wio Terminal របស់អ្នក ហើយថតរូបភាពពីវា។

## ផ្នែករឹង

Wio Terminal ត្រូវការកាមេរ៉ាមួយ។

កាមេរ៉ាដែលអ្នកនឹងប្រើគឺ [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). វាជាកាមេរ៉ាទំហំ 2 មេហ្គាភិចសែល ដែលផ្អែកលើឧបករណ៍ចាប់រូបភាព OV2640។ វាទាក់ទងគ្នាតាមចំណុចប្រទាក់ SPI ដើម្បីថតរូបភាព ហើយប្រើ I<sup>2</sup>C ដើម្បីកំណត់រចនាសម្ព័ន្ធឧបករណ៍ចាប់សញ្ញា។

## ភ្ជាប់កាមេរ៉ា

ArduCam មិនមានរន្ធ Grove ទេ ផ្ទុយទៅវិញវាភ្ជាប់ទៅកាន់បាស SPI និង I<sup>2</sup>C ទាំងពីរ តាមរយៈម្ជុល GPIO នៅលើ Wio Terminal។

### កិច្ចការ - ភ្ជាប់កាមេរ៉ា

ភ្ជាប់កាមេរ៉ា។

![ឧបករណ៍ចាប់សញ្ញា ArduCam](../../../../../translated_images/km/arducam.20e4e4cbb2682965.webp)

1. ម្ជុលនៅផ្នែកខាងក្រោមរបស់ ArduCam ត្រូវភ្ជាប់ទៅនឹងម្ជុល GPIO នៅលើ Wio Terminal។ ដើម្បីងាយស្រួលរកម្ជុលត្រឹមត្រូវ សូមបិទស្ទីគ័រម្ជុល GPIO ដែលមានមកជាមួយ Wio Terminal ជុំវិញម្ជុល៖

    ![Wio Terminal ដែលមានស្ទីគ័រម្ជុល GPIO បិទនៅលើ](../../../../../translated_images/km/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. ប្រើខ្សែ jumper ដើម្បីធ្វើការតភ្ជាប់ដូចខាងក្រោម៖

    | ម្ជុល ArduCAM | ម្ជុល Wio Terminal | ការពិពណ៌នា                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | ជ្រើសរើសឈីប SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | ទិន្នផលឧបករណ៍បញ្ជា SPI, បញ្ចូលឧបករណ៍បន្ទាប់បន្សំ |
    | MISO        | 21 (SPI_MISO)    | បញ្ចូលឧបករណ៍បញ្ជា SPI, ទិន្នផលឧបករណ៍បន្ទាប់បន្សំ |
    | SCK         | 23 (SPI_SCLK)    | នាឡិកាសៀរៀល SPI                        |
    | GND         | 6 (GND)          | ដី - 0V                             |
    | VCC         | 4 (5V)           | ការផ្គត់ផ្គង់ថាមពល 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C ទិន្នន័យសៀរៀល              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C នាឡិកាសៀរៀល             |

    ![Wio Terminal ដែលបានភ្ជាប់ទៅ ArduCam ដោយប្រើខ្សែ jumper](../../../../../translated_images/km/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    ការតភ្ជាប់ GND និង VCC ផ្គត់ផ្គង់ថាមពល 5V ទៅ ArduCam។ វាដំណើរការនៅ 5V ខុសពីឧបករណ៍ចាប់សញ្ញា Grove ដែលដំណើរការនៅ 3V។ ថាមពលនេះមកដោយផ្ទាល់ពីការតភ្ជាប់ USB-C ដែលផ្គត់ផ្គង់ថាមពលដល់ឧបករណ៍។

    > 💁 សម្រាប់ការតភ្ជាប់ SPI ស្លាកម្ជុលនៅលើ ArduCam និងឈ្មោះម្ជុល Wio Terminal ដែលប្រើក្នុងកូដ នៅតែប្រើរបៀបដាក់ឈ្មោះចាស់។ សេចក្តីណែនាំក្នុងមេរៀននេះនឹងប្រើរបៀបដាក់ឈ្មោះថ្មី លើកលែងតែករណីប្រើឈ្មោះម្ជុលក្នុងកូដ។

1. ឥឡូវនេះ អ្នកអាចភ្ជាប់ Wio Terminal ទៅកុំព្យូទ័ររបស់អ្នកបាន។

## សរសេរកម្មវិធីឧបករណ៍ដើម្បីភ្ជាប់ទៅកាមេរ៉ា

ឥឡូវនេះ អាចសរសេរកម្មវិធីឱ្យ Wio Terminal ប្រើកាមេរ៉ា ArduCAM ដែលបានភ្ជាប់។

### កិច្ចការ - សរសេរកម្មវិធីឧបករណ៍ដើម្បីភ្ជាប់ទៅកាមេរ៉ា

1. បង្កើតគម្រោង Wio Terminal ថ្មីស្រឡាងដោយប្រើ PlatformIO។ ដាក់ឈ្មោះគម្រោងនេះថា `fruit-quality-detector`. បន្ថែមកូដក្នុង `setup` អនុគមន៍ ដើម្បីកំណត់រចនាសម្ព័ន្ធច្រកសៀរៀល។

1. បន្ថែមកូដដើម្បីភ្ជាប់ទៅ WiFi ដោយដាក់ព័ត៌មានសម្ងាត់ WiFi របស់អ្នកក្នុងឯកសារមួយដែលមានឈ្មោះថា `config.h`. កុំភ្លេចបន្ថែមបណ្ណាល័យដែលត្រូវការទៅក្នុងឯកសារ `platformio.ini` ។

1. បណ្ណាល័យ ArduCam មិនមានជាបណ្ណាល័យ Arduino ដែលអាចដំឡើងពីឯកសារ `platformio.ini` ទេ។ ផ្ទុយទៅវិញ អ្នកត្រូវដំឡើងវាពីកូដប្រភពនៅលើទំព័រ GitHub របស់ពួកគេ។ អ្នកអាចទទួលបានវាតាមវិធីណាមួយដូចខាងក្រោម៖

    * ក្លូនឃ្លាំងកូដពី [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * ចូលទៅកាន់ឃ្លាំងកូដនៅលើ GitHub តាមរយៈ [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ហើយទាញយកកូដជាឯកសារ zip ពីប៊ូតុង **Code** ។

1. អ្នកត្រូវការតែថត `ArduCAM` ប៉ុណ្ណោះពីកូដនេះ។ ចម្លងថតទាំងមូលទៅក្នុងថត `lib` នៅក្នុងគម្រោងរបស់អ្នក។

    > ⚠️ ត្រូវចម្លងថតទាំងមូល ដើម្បីឱ្យកូដស្ថិតនៅក្នុង `lib/ArduCam`។ កុំចម្លងតែខ្លឹមសារនៅក្នុងថត `ArduCam` ទៅក្នុងថត `lib` ទេ គឺត្រូវចម្លងថតទាំងមូល។

1. កូដបណ្ណាល័យ ArduCam ដំណើរការជាមួយកាមេរ៉ាច្រើនប្រភេទ។ ប្រភេទកាមេរ៉ាដែលអ្នកចង់ប្រើ ត្រូវបានកំណត់ដោយប្រើទង់ compiler។ វាជួយរក្សាបណ្ណាល័យដែលបានបង្កើតឱ្យមានទំហំតូចតាមដែលអាចធ្វើទៅបាន ដោយដកកូដសម្រាប់កាមេរ៉ាដែលអ្នកមិនប្រើចេញ។ ដើម្បីកំណត់រចនាសម្ព័ន្ធបណ្ណាល័យសម្រាប់កាមេរ៉ា OV2640 សូមបន្ថែមខាងក្រោមទៅចុងឯកសារ `platformio.ini` ៖

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    វាកំណត់ទង់ compiler ចំនួន 2៖

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. បន្ថែមឯកសារ header មួយទៅក្នុងថត `src` ដែលមានឈ្មោះថា `camera.h`។ ឯកសារនេះនឹងផ្ទុកកូដសម្រាប់ទាក់ទងជាមួយកាមេរ៉ា។ បន្ថែមកូដខាងក្រោមទៅក្នុងឯកសារនេះ៖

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

    នេះជាកូដកម្រិតទាបដែលកំណត់រចនាសម្ព័ន្ធកាមេរ៉ាដោយប្រើបណ្ណាល័យ ArduCam និងទាញយករូបភាពនៅពេលចាំបាច់តាមរយៈបាស SPI។ កូដនេះមានលក្ខណៈជាក់លាក់ខ្លាំងសម្រាប់ ArduCam ដូច្នេះនៅដំណាក់កាលនេះ អ្នកមិនចាំបាច់បារម្ភពីរបៀបដែលវាដំណើរការទេ។

1. នៅក្នុង `main.cpp`បន្ថែមកូដខាងក្រោមនៅពីក្រោមសេចក្តីថ្លែងការណ៍ `include` ផ្សេងទៀត ដើម្បីបញ្ចូលឯកសារថ្មីនេះ និងបង្កើត instance នៃថ្នាក់កាមេរ៉ា៖

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    វាបង្កើត `Camera` ដែលរក្សាទុករូបភាពជា JPEG ក្នុងកម្រិតភាពច្បាស់ 640 គុណ 480។ ទោះបីជាវាគាំទ្រកម្រិតភាពច្បាស់ខ្ពស់ជាងនេះក៏ដោយ (រហូតដល់ 3280x2464)ក៏ដោយ កម្មវិធីចាត់ថ្នាក់រូបភាពដំណើរការលើរូបភាពតូចជាងច្រើន (227x227) ដូច្នេះមិនចាំបាច់ថត និងផ្ញើរូបភាពធំជាងនេះទេ។

1. បន្ថែមកូដខាងក្រោមនេះ ដើម្បីកំណត់អនុគមន៍សម្រាប់រៀបចំកាមេរ៉ា៖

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

    អនុគមន៍នេះ `setupCamera` ចាប់ផ្ដើមដោយកំណត់រចនាសម្ព័ន្ធម្ជុលជ្រើសរើសឈីប SPI (`PIN_SPI_SS`) ឱ្យមានសញ្ញាខ្ពស់ ដោយកំណត់ Wio Terminal ជាឧបករណ៍បញ្ជា SPI។ បន្ទាប់មកវាចាប់ផ្ដើមបាស I<sup>2</sup>C និង SPI។ ចុងក្រោយ វាចាប់ផ្ដើមថ្នាក់កាមេរ៉ា ដែលកំណត់រចនាសម្ព័ន្ធការកំណត់ឧបករណ៍ចាប់សញ្ញាកាមេរ៉ា និងធានាថាអ្វីៗទាំងអស់ត្រូវបានតភ្ជាប់ត្រឹមត្រូវ។

1. ហៅអនុគមន៍នេះនៅចុងបញ្ចប់នៃអនុគមន៍ `setup` ៖

    ```cpp
    setupCamera();
    ```

1. បង្កើត និងផ្ទុកកូដនេះឡើង ហើយពិនិត្យលទ្ធផលពីម៉ូនីទ័រសៀរៀល។ ប្រសិនបើអ្នកឃើញ `Error setting up the camera!` បន្ទាប់មកពិនិត្យខ្សែភ្លើង ដើម្បីធានាថាខ្សែទាំងអស់ភ្ជាប់ពីម្ជុលត្រឹមត្រូវនៅលើ ArduCam ទៅម្ជុល GPIO ត្រឹមត្រូវនៅលើ Wio Terminal ហើយខ្សែ jumper ទាំងអស់ត្រូវបានដោតជាប់ត្រឹមត្រូវ។

## ថតរូបភាព

ឥឡូវនេះ អាចសរសេរកម្មវិធីឱ្យ Wio Terminal ថតរូបភាពនៅពេលចុចប៊ូតុង។

### កិច្ចការ - ថតរូបភាព

1. មីក្រូកុងត្រូល័រដំណើរការកូដរបស់អ្នកជាបន្តបន្ទាប់ ដូច្នេះមិនងាយបញ្ជាឱ្យធ្វើអ្វីមួយ ដូចជាថតរូបភាព ដោយមិនឆ្លើយតបនឹងឧបករណ៍ចាប់សញ្ញាទេ។ Wio Terminal មានប៊ូតុង ដូច្នេះអាចកំណត់កាមេរ៉ាឱ្យថតដោយប៊ូតុងណាមួយបាន។ បន្ថែមកូដខាងក្រោមទៅចុងបញ្ចប់នៃអនុគមន៍ `setup` ដើម្បីកំណត់រចនាសម្ព័ន្ធប៊ូតុង C (ដែលជាប៊ូតុងមួយក្នុងចំណោមប៊ូតុងទាំងបីនៅផ្នែកខាងលើ និងជាប៊ូតុងដែលនៅជិតបំផុតនឹងកុងតាក់ថាមពល).

    ![ប៊ូតុង C នៅផ្នែកខាងលើដែលនៅជិតបំផុតនឹងកុងតាក់ថាមពល](../../../../../translated_images/km/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    របៀបនៃ `INPUT_PULLUP` ជាទូទៅ គឺបញ្ច្រាសសញ្ញាបញ្ចូល។ ឧទាហរណ៍ ជាធម្មតាប៊ូតុងនឹងផ្ញើសញ្ញាទាបនៅពេលមិនបានចុច ហើយសញ្ញាខ្ពស់នៅពេលបានចុច។ នៅពេលកំណត់ជា `INPUT_PULLUP`វានឹងផ្ញើសញ្ញាខ្ពស់នៅពេលមិនបានចុច ហើយសញ្ញាទាបនៅពេលបានចុច។

1. បន្ថែមអនុគមន៍ទទេមួយ ដើម្បីឆ្លើយតបនឹងការចុចប៊ូតុង នៅមុនអនុគមន៍ `loop` ៖

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. ហៅអនុគមន៍នេះក្នុងវិធីសាស្ត្រ `loop` នៅពេលចុចប៊ូតុង៖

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

    កូដនេះពិនិត្យមើលថាតើបានចុចប៊ូតុងឬអត់។ ប្រសិនបើបានចុច អនុគមន៍ `buttonPressed` នឹងត្រូវបានហៅ ហើយរង្វិលជុំនឹងផ្អាករយៈពេល 2 វិនាទី។ វាជួយទុកពេលឱ្យលែងប៊ូតុង ដើម្បីកុំឱ្យការចុចយូរមួយត្រូវបានចាត់ទុកថាជាការចុចពីរដង។

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. បន្ថែមកូដខាងក្រោមទៅក្នុងអនុគមន៍ `buttonPressed` ៖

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

    កូដនេះចាប់ផ្ដើមការថតរូបភាពដោយហៅ `startCapture`។ ផ្នែករឹងរបស់កាមេរ៉ាមិនដំណើរការដោយត្រឡប់ទិន្នន័យភ្លាមៗនៅពេលអ្នកស្នើសុំទេ។ ផ្ទុយទៅវិញ អ្នកផ្ញើសេចក្តីណែនាំឱ្យចាប់ផ្ដើមថត ហើយកាមេរ៉ានឹងដំណើរការនៅផ្ទៃខាងក្រោយ ដើម្បីថតរូបភាព បម្លែងវាទៅជា JPEG និងរក្សាទុកវាក្នុងបណ្ដោះអាសន្ននៅក្នុងកាមេរ៉ាផ្ទាល់។ ការហៅ `captureReady` បន្ទាប់មកពិនិត្យមើលថាតើការថតរូបភាពបានបញ្ចប់ហើយឬនៅ។

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. បង្កើត និងផ្ទុកកូដនេះឡើង ហើយពិនិត្យលទ្ធផលនៅលើម៉ូនីទ័រសៀរៀល។ រាល់ពេលអ្នកចុចប៊ូតុង C រូបភាពមួយនឹងត្រូវបានថត ហើយអ្នកនឹងឃើញទំហំរូបភាពដែលបានផ្ញើទៅម៉ូនីទ័រសៀរៀល។

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    រូបភាពផ្សេងៗគ្នានឹងមានទំហំខុសៗគ្នា។ ពួកវាត្រូវបានបង្ហាប់ជា JPEG ហើយទំហំឯកសារ JPEG សម្រាប់កម្រិតភាពច្បាស់ណាមួយ អាស្រ័យលើខ្លឹមសារនៅក្នុងរូបភាព។

> 💁 អ្នកអាចរកកូដនេះនៅក្នុងថត [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) ។

😀 អ្នកបានថតរូបភាពដោយជោគជ័យជាមួយ Wio Terminal របស់អ្នក។

## ជាជម្រើស - ផ្ទៀងផ្ទាត់រូបភាពពីកាមេរ៉ាដោយប្រើកាត SD

វិធីងាយបំផុតដើម្បីមើលរូបភាពដែលកាមេរ៉ាបានថត គឺសរសេររូបភាពទៅកាត SD នៅក្នុង Wio Terminal ហើយបន្ទាប់មកមើលវានៅលើកុំព្យូទ័ររបស់អ្នក។ អនុវត្តជំហាននេះ ប្រសិនបើអ្នកមានកាត microSD ទំនេរ និងរន្ធដោតកាត microSD នៅក្នុងកុំព្យូទ័រ ឬមានអាដាប់ទ័រ។

Wio Terminal គាំទ្រតែកាត microSD ដែលមានទំហំរហូតដល់ 16GB ប៉ុណ្ណោះ។ ប្រសិនបើអ្នកមានកាត SD ធំជាងនេះ វានឹងមិនដំណើរការទេ។

### កិច្ចការ - ផ្ទៀងផ្ទាត់រូបភាពពីកាមេរ៉ាដោយប្រើកាត SD

1. ធ្វើទ្រង់ទ្រាយកាត microSD ជា FAT32 ឬ exFAT ដោយប្រើកម្មវិធីសមស្របនៅលើកុំព្យូទ័ររបស់អ្នក (Disk Utility នៅលើ macOS, File Explorer នៅលើ Windows ឬឧបករណ៍បន្ទាត់ពាក្យបញ្ជានៅលើ Linux)

1. បញ្ចូលកាត microSD ទៅក្នុងរន្ធនៅខាងក្រោមកុងតាក់ថាមពល។ រុញវាចូលឱ្យដល់ទីតាំង រហូតដល់ឮសំឡេងចុច ហើយវានៅជាប់នឹងកន្លែង។ អ្នកប្រហែលជាត្រូវរុញវាដោយក្រចក ឬឧបករណ៍ស្តើង។

1. បន្ថែមសេចក្តីថ្លែងការណ៍ include ខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារ `main.cpp` ៖

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. បន្ថែមអនុគមន៍ខាងក្រោមនៅមុនអនុគមន៍ `setup` ៖

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    វាកំណត់រចនាសម្ព័ន្ធកាត SD ដោយប្រើបាស SPI។

1. ហៅវាពីអនុគមន៍ `setup` ៖

    ```cpp
    setupSDCard();
    ```

1. បន្ថែមកូដខាងក្រោមនៅពីលើអនុគមន៍ `buttonPressed` ៖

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

    វាកំណត់អថេរសកលសម្រាប់ចំនួនឯកសារ។ វាត្រូវបានប្រើសម្រាប់ឈ្មោះឯកសាររូបភាព ដើម្បីឱ្យអាចថតរូបភាពច្រើនសន្លឹក ដោយដាក់ឈ្មោះឯកសារជាលេខរៀងបន្តបន្ទាប់ - `1.jpg`, `2.jpg` ជាបន្តបន្ទាប់។

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. ហៅអនុគមន៍ `saveToSDCard` ពីអនុគមន៍ `buttonPressed` ។ ការហៅនេះគួរតែធ្វើ **មុនពេល** លុបបណ្ដោះអាសន្ន៖

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. បង្កើត និងផ្ទុកកូដនេះឡើង ហើយពិនិត្យលទ្ធផលនៅលើម៉ូនីទ័រសៀរៀល។ រាល់ពេលអ្នកចុចប៊ូតុង C រូបភាពមួយនឹងត្រូវបានថត និងរក្សាទុកទៅកាត SD។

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

1. បិទថាមពលកាត microSD ហើយដកវាចេញដោយរុញចូលបន្តិច រួចលែងវា នោះវានឹងលោតចេញមក។ អ្នកប្រហែលជាត្រូវប្រើឧបករណ៍ស្តើងដើម្បីធ្វើដូច្នេះ។ ដោតកាត microSD ទៅក្នុងកុំព្យូទ័ររបស់អ្នក ដើម្បីមើលរូបភាព។

    ![រូបចេកមួយដែលថតដោយប្រើ ArduCam](../../../../../translated_images/km/banana-arducam.be1b32d4267a8194.webp)

    > 💁 វាអាចត្រូវការរូបភាពពីរបីសន្លឹក ទើបតុល្យភាពពណ៌សរបស់កាមេរ៉ាកែតម្រូវបានត្រឹមត្រូវ។ អ្នកនឹងសម្គាល់ឃើញបញ្ហានេះតាមពណ៌រូបភាពដែលបានថត។ រូបភាពដំបូងៗអាចមានពណ៌មិនត្រឹមត្រូវ។ អ្នកអាចដោះស្រាយបញ្ហានេះបាន ដោយកែប្រែកូដឱ្យថតរូបភាពពីរបីសន្លឹកដែលមិនយកមកប្រើក្នុងអនុគមន៍ `setup` ។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
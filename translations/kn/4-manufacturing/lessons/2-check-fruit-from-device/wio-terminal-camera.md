# ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Wio Terminal ಗೆ ಕ್ಯಾಮೆರಾವನ್ನು ಸೇರಿಸಿ, ಅದರಿಂದ ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿಯುತ್ತೀರಿ.

## ಹಾರ್ಡ್‌ವೇರ್

Wio Terminal ಗೆ ಕ್ಯಾಮೆರಾ ಬೇಕಾಗುತ್ತದೆ.

ನೀವು ಬಳಸುವ ಕ್ಯಾಮೆರಾ [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)ಆಗಿದೆ. ಇದು OV2640 ಇಮೇಜ್ ಸೆನ್ಸರ್ ಆಧಾರಿತ 2 ಮೆಗಾಪಿಕ್ಸೆಲ್ ಕ್ಯಾಮೆರಾ. ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿಯಲು ಇದು SPI ಇಂಟರ್‌ಫೇಸ್ ಮೂಲಕ ಸಂವಹನ ನಡೆಸುತ್ತದೆ ಮತ್ತು ಸೆನ್ಸರ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಲು I<sup>2</sup>C ಅನ್ನು ಬಳಸುತ್ತದೆ.

## ಕ್ಯಾಮೆರಾವನ್ನು ಸಂಪರ್ಕಿಸಿ

ArduCam ನಲ್ಲಿ Grove ಸಾಕೆಟ್ ಇಲ್ಲ. ಬದಲಿಗೆ, ಇದು Wio Terminal ನ GPIO ಪಿನ್‌ಗಳ ಮೂಲಕ SPI ಮತ್ತು I<sup>2</sup>C ಬಸ್‌ಗಳಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.

### ಕಾರ್ಯ - ಕ್ಯಾಮೆರಾವನ್ನು ಸಂಪರ್ಕಿಸಿ

ಕ್ಯಾಮೆರಾವನ್ನು ಸಂಪರ್ಕಿಸಿ.

![ArduCam ಸೆನ್ಸರ್](../../../../../translated_images/kn/arducam.20e4e4cbb2682965.webp)

1. ArduCam ನ ಕೆಳಭಾಗದಲ್ಲಿರುವ ಪಿನ್‌ಗಳನ್ನು Wio Terminal ನ GPIO ಪಿನ್‌ಗಳಿಗೆ ಸಂಪರ್ಕಿಸಬೇಕು. ಸರಿಯಾದ ಪಿನ್‌ಗಳನ್ನು ಸುಲಭವಾಗಿ ಗುರುತಿಸಲು, Wio Terminal ಜೊತೆಗೆ ಬರುವ GPIO ಪಿನ್ ಸ್ಟಿಕ್ಕರ್ ಅನ್ನು ಪಿನ್‌ಗಳ ಸುತ್ತಲೂ ಅಂಟಿಸಿ:

    ![GPIO ಪಿನ್ ಸ್ಟಿಕ್ಕರ್ ಅಂಟಿಸಿರುವ Wio Terminal](../../../../../translated_images/kn/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. ಜಂಪರ್ ವೈರ್‌ಗಳನ್ನು ಬಳಸಿ, ಈ ಕೆಳಗಿನ ಸಂಪರ್ಕಗಳನ್ನು ಮಾಡಿ:

    | ArduCAM ಪಿನ್ | Wio Terminal ಪಿನ್ | ವಿವರಣೆ                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI ಚಿಪ್ ಆಯ್ಕೆ                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI ನಿಯಂತ್ರಕ ಔಟ್‌ಪುಟ್, ಪೆರಿಫೆರಲ್ ಇನ್‌ಪುಟ್ |
    | MISO        | 21 (SPI_MISO)    | SPI ನಿಯಂತ್ರಕ ಇನ್‌ಪುಟ್, ಪೆರಿಫೆರಲ್ ಔಟ್‌ಪುಟ್ |
    | SCK         | 23 (SPI_SCLK)    | SPI ಸರಣಿ ಗಡಿಯಾರ                        |
    | GND         | 6 (GND)          | ಗ್ರೌಂಡ್ - 0V                             |
    | VCC         | 4 (5V)           | 5V ವಿದ್ಯುತ್ ಪೂರೈಕೆ                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C ಸರಣಿ ಡೇಟಾ              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C ಸರಣಿ ಗಡಿಯಾರ             |

    ![ಜಂಪರ್ ವೈರ್‌ಗಳ ಮೂಲಕ ArduCam ಗೆ ಸಂಪರ್ಕಿಸಿದ Wio Terminal](../../../../../translated_images/kn/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND ಮತ್ತು VCC ಸಂಪರ್ಕಗಳು ArduCam ಗೆ 5V ವಿದ್ಯುತ್ ಪೂರೈಕೆಯನ್ನು ಒದಗಿಸುತ್ತವೆ. ಇದು 5V ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ; 3V ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವ Grove ಸೆನ್ಸರ್‌ಗಳಂತಲ್ಲ. ಸಾಧನಕ್ಕೆ ವಿದ್ಯುತ್ ಒದಗಿಸುವ USB-C ಸಂಪರ್ಕದಿಂದಲೇ ಈ ವಿದ್ಯುತ್ ಬರುತ್ತದೆ.

    > 💁 SPI ಸಂಪರ್ಕಕ್ಕಾಗಿ, ArduCam ನ ಪಿನ್ ಲೇಬಲ್‌ಗಳು ಮತ್ತು ಕೋಡ್‌ನಲ್ಲಿ ಬಳಸುವ Wio Terminal ಪಿನ್ ಹೆಸರುಗಳು ಇನ್ನೂ ಹಳೆಯ ಹೆಸರಿಡುವ ಪದ್ಧತಿಯನ್ನೇ ಬಳಸುತ್ತವೆ. ಕೋಡ್‌ನಲ್ಲಿ ಪಿನ್ ಹೆಸರುಗಳನ್ನು ಬಳಸಿದ ಸಂದರ್ಭಗಳನ್ನು ಹೊರತುಪಡಿಸಿ, ಈ ಪಾಠದಲ್ಲಿನ ಸೂಚನೆಗಳು ಹೊಸ ಹೆಸರಿಡುವ ಪದ್ಧತಿಯನ್ನು ಬಳಸುತ್ತವೆ.

1. ಈಗ ನೀವು Wio Terminal ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಸಂಪರ್ಕಿಸಬಹುದು.

## ಕ್ಯಾಮೆರಾಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧನವನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಿ

ಈಗ ಸಂಪರ್ಕಿಸಿರುವ ArduCAM ಕ್ಯಾಮೆರಾವನ್ನು ಬಳಸುವಂತೆ Wio Terminal ಅನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಬಹುದು.

### ಕಾರ್ಯ - ಕ್ಯಾಮೆರಾಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧನವನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಿ

1. PlatformIO ಬಳಸಿ ಸಂಪೂರ್ಣ ಹೊಸ Wio Terminal ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ. ಈ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಹೆಸರಿಡಿ `fruit-quality-detector`. `setup` ಸೀರಿಯಲ್ ಪೋರ್ಟ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಲು ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಕೋಡ್ ಸೇರಿಸಿ.

1. WiFi ಗೆ ಸಂಪರ್ಕಿಸಲು ಕೋಡ್ ಸೇರಿಸಿ. ನಿಮ್ಮ WiFi ರುಜುವಾತುಗಳನ್ನು ಹೆಸರಿನ ಫೈಲ್‌ನಲ್ಲಿ ಇರಿಸಿ `config.h`. ಅಗತ್ಯವಿರುವ ಲೈಬ್ರರಿಗಳನ್ನು `platformio.ini` ಫೈಲ್‌ಗೆ ಸೇರಿಸಲು ಮರೆಯಬೇಡಿ.

1. ArduCam ಲೈಬ್ರರಿಯು `platformio.ini` ಫೈಲ್‌ನಿಂದ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬಹುದಾದ Arduino ಲೈಬ್ರರಿಯಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ಬದಲಿಗೆ, ಅದನ್ನು ಅವರ GitHub ಪುಟದಿಂದ ಸೋರ್ಸ್ ರೂಪದಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಕು. ಇದನ್ನು ಈ ಎರಡರಲ್ಲಿ ಒಂದರ ಮೂಲಕ ಪಡೆಯಬಹುದು:

    * ಇದರಿಂದ ರೆಪೊವನ್ನು ಕ್ಲೋನ್ ಮಾಡುವುದು [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * ಅಥವಾ GitHub ನಲ್ಲಿರುವ ರೆಪೊಗೆ ಹೋಗಿ [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ಮತ್ತು **Code** ಬಟನ್‌ನಿಂದ ಕೋಡ್ ಅನ್ನು ZIP ಆಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡುವುದು

1. ನಿಮಗೆ ಈ `ArduCAM` ಫೋಲ್ಡರ್ ಮಾತ್ರ ಬೇಕು. ಈ ಸಂಪೂರ್ಣ ಫೋಲ್ಡರ್ ಅನ್ನು ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್‌ನ `lib` ಫೋಲ್ಡರ್‌ಗೆ ನಕಲಿಸಿ.

    > ⚠️ ಸಂಪೂರ್ಣ ಫೋಲ್ಡರ್ ಅನ್ನು ನಕಲಿಸಬೇಕು; ಆಗ ಕೋಡ್ `lib/ArduCam`ನಲ್ಲಿ ಇರುತ್ತದೆ. ಕೇವಲ `ArduCam` ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ ವಿಷಯಗಳನ್ನು `lib` ಫೋಲ್ಡರ್‌ಗೆ ನಕಲಿಸಬೇಡಿ; ಸಂಪೂರ್ಣ ಫೋಲ್ಡರ್ ಅನ್ನು ನಕಲಿಸಿ.

1. ArduCam ಲೈಬ್ರರಿ ಕೋಡ್ ಹಲವು ಬಗೆಯ ಕ್ಯಾಮೆರಾಗಳಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ನೀವು ಬಳಸಲು ಬಯಸುವ ಕ್ಯಾಮೆರಾ ಪ್ರಕಾರವನ್ನು ಕಂಪೈಲರ್ ಫ್ಲ್ಯಾಗ್‌ಗಳ ಮೂಲಕ ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾಗುತ್ತದೆ. ನೀವು ಬಳಸದ ಕ್ಯಾಮೆರಾಗಳ ಕೋಡ್ ತೆಗೆದುಹಾಕುವ ಮೂಲಕ ನಿರ್ಮಿಸಲಾದ ಲೈಬ್ರರಿಯನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು ಚಿಕ್ಕದಾಗಿಡಲು ಇದು ಸಹಾಯ ಮಾಡುತ್ತದೆ. OV2640 ಕ್ಯಾಮೆರಾಗಾಗಿ ಲೈಬ್ರರಿಯನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಲು, `platformio.ini` ಫೈಲ್‌ನ ಕೊನೆಯಲ್ಲಿ ಈ ಕೆಳಗಿನವುಗಳನ್ನು ಸೇರಿಸಿ:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    ಇದು 2 ಕಂಪೈಲರ್ ಫ್ಲ್ಯಾಗ್‌ಗಳನ್ನು ಹೊಂದಿಸುತ್ತದೆ:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. ಇದರಲ್ಲಿ ಹೆಡರ್ ಫೈಲ್ ಸೇರಿಸಿ `src` ಎಂಬ ಹೆಸರಿನ `camera.h`ಫೋಲ್ಡರ್. ಇದರಲ್ಲಿ ಕ್ಯಾಮೆರಾದೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸುವ ಕೋಡ್ ಇರುತ್ತದೆ. ಈ ಫೈಲ್‌ಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಇದು ArduCam ಲೈಬ್ರರಿಗಳನ್ನು ಬಳಸಿಕೊಂಡು ಕ್ಯಾಮೆರಾವನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುವ, ಮತ್ತು ಅಗತ್ಯವಿದ್ದಾಗ SPI ಬಸ್ ಮೂಲಕ ಚಿತ್ರಗಳನ್ನು ಪಡೆದುಕೊಳ್ಳುವ ಕೆಳಮಟ್ಟದ ಕೋಡ್ ಆಗಿದೆ. ಈ ಕೋಡ್ ArduCam ಗೆ ಮಾತ್ರ ನಿರ್ದಿಷ್ಟವಾಗಿದೆ, ಆದ್ದರಿಂದ ಈ ಹಂತದಲ್ಲಿ ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂಬುದರ ಬಗ್ಗೆ ಚಿಂತಿಸಬೇಕಾಗಿಲ್ಲ.

1. ನಲ್ಲಿ `main.cpp`ಈ ಹೊಸ ಫೈಲ್ ಅನ್ನು ಸೇರಿಸಲು ಮತ್ತು ಕ್ಯಾಮೆರಾ ಕ್ಲಾಸ್‌ನ ಇನ್‌ಸ್ಟಾನ್ಸ್ ರಚಿಸಲು, ಇತರ `include` ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳ ಕೆಳಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    ಇದು `Camera` ಚಿತ್ರಗಳನ್ನು 640 x 480 ರೆಸಲ್ಯೂಶನ್‌ನ JPEG ರೂಪದಲ್ಲಿ ಉಳಿಸುವಂತೆ ರಚಿಸುತ್ತದೆ. ಹೆಚ್ಚಿನ ರೆಸಲ್ಯೂಶನ್‌ಗಳಿಗೂ ಬೆಂಬಲವಿದೆ (3280x2464 ವರೆಗೆ), ಆದರೆ ಚಿತ್ರ ವರ್ಗೀಕರಣವು ಇದಕ್ಕಿಂತ ತುಂಬಾ ಚಿಕ್ಕ ಚಿತ್ರಗಳಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ (227x227) ಆದ್ದರಿಂದ ದೊಡ್ಡ ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿದು ಕಳುಹಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.

1. ಕ್ಯಾಮೆರಾವನ್ನು ಹೊಂದಿಸುವ ಫಂಕ್ಷನ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ಇದರ ಕೆಳಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ `setupCamera` ಫಂಕ್ಷನ್ ಮೊದಲು SPI ಚಿಪ್ ಆಯ್ಕೆ ಪಿನ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುತ್ತದೆ (`PIN_SPI_SS`) ಹೈ ಆಗಿ; ಇದರಿಂದ Wio Terminal SPI ನಿಯಂತ್ರಕವಾಗುತ್ತದೆ. ನಂತರ ಅದು I<sup>2</sup>C ಮತ್ತು SPI ಬಸ್‌ಗಳನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತದೆ. ಕೊನೆಗೆ, ಕ್ಯಾಮೆರಾ ಸೆನ್ಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುವ ಮತ್ತು ಎಲ್ಲವೂ ಸರಿಯಾಗಿ ಜೋಡಣೆಯಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸುವ ಕ್ಯಾಮೆರಾ ಕ್ಲಾಸ್ ಅನ್ನು ಆರಂಭಿಸುತ್ತದೆ.

1. ಈ ಫಂಕ್ಷನ್ ಅನ್ನು `setup` ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ ಕರೆ ಮಾಡಿ:

    ```cpp
    setupCamera();
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು ನಿರ್ಮಿಸಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಮತ್ತು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನ ಔಟ್‌ಪುಟ್ ಪರಿಶೀಲಿಸಿ. ನಿಮಗೆ `Error setting up the camera!` ಕಾಣಿಸಿದರೆ, ArduCam ನ ಸರಿಯಾದ ಪಿನ್‌ಗಳನ್ನು Wio Terminal ನ ಸರಿಯಾದ GPIO ಪಿನ್‌ಗಳಿಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆಯೇ ಮತ್ತು ಎಲ್ಲ ಜಂಪರ್ ಕೇಬಲ್‌ಗಳು ಸರಿಯಾಗಿ ಜೋಡಣೆಯಾಗಿವೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಲು ವೈರ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.

## ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ

ಈಗ ಬಟನ್ ಒತ್ತಿದಾಗ ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯುವಂತೆ Wio Terminal ಅನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಬಹುದು.

### ಕಾರ್ಯ - ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ

1. ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ನಿರಂತರವಾಗಿ ಚಲಾಯಿಸುತ್ತವೆ. ಆದ್ದರಿಂದ ಸೆನ್ಸರ್‌ಗೆ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡದೆ ಫೋಟೋ ತೆಗೆಯುವಂತಹ ಕಾರ್ಯವನ್ನು ಪ್ರಾರಂಭಿಸುವುದು ಸುಲಭವಲ್ಲ. Wio Terminal ನಲ್ಲಿ ಬಟನ್‌ಗಳಿವೆ, ಹಾಗಾಗಿ ಬಟನ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಒತ್ತಿದಾಗ ಕ್ಯಾಮೆರಾ ಕಾರ್ಯನಿರ್ವಹಿಸುವಂತೆ ಹೊಂದಿಸಬಹುದು. C ಬಟನ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `setup` ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ (ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ ಮೂರು ಬಟನ್‌ಗಳಲ್ಲಿ, ಪವರ್ ಸ್ವಿಚ್‌ಗೆ ಅತ್ಯಂತ ಹತ್ತಿರವಿರುವ ಬಟನ್).

    ![ಪವರ್ ಸ್ವಿಚ್‌ಗೆ ಅತ್ಯಂತ ಹತ್ತಿರವಿರುವ ಮೇಲಿನ C ಬಟನ್](../../../../../translated_images/kn/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    ನ ಮೋಡ್ `INPUT_PULLUP` ಇನ್‌ಪುಟ್ ಅನ್ನು ಮೂಲತಃ ತಲೆಕೆಳಗಾಗಿಸುತ್ತದೆ. ಉದಾಹರಣೆಗೆ, ಸಾಮಾನ್ಯವಾಗಿ ಬಟನ್ ಒತ್ತದೇ ಇರುವಾಗ ಕಡಿಮೆ ಸಿಗ್ನಲ್ ಮತ್ತು ಒತ್ತಿದಾಗ ಹೆಚ್ಚು ಸಿಗ್ನಲ್ ಕಳುಹಿಸುತ್ತದೆ. ಇದನ್ನು `INPUT_PULLUP`ಗೆ ಹೊಂದಿಸಿದಾಗ, ಒತ್ತದೇ ಇರುವಾಗ ಹೆಚ್ಚು ಸಿಗ್ನಲ್ ಮತ್ತು ಒತ್ತಿದಾಗ ಕಡಿಮೆ ಸಿಗ್ನಲ್ ಕಳುಹಿಸುತ್ತದೆ.

1. ಬಟನ್ ಒತ್ತಿದಾಗ ಪ್ರತಿಕ್ರಿಯಿಸಲು ಖಾಲಿ ಫಂಕ್ಷನ್ ಅನ್ನು `loop` ಫಂಕ್ಷನ್‌ಗೆ ಮೊದಲು ಸೇರಿಸಿ:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. ಬಟನ್ ಒತ್ತಿದಾಗ ಈ ಫಂಕ್ಷನ್ ಅನ್ನು `loop` ಮೆಥಡ್‌ನಲ್ಲಿ ಕರೆ ಮಾಡಿ:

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

    ಈ ಕೀ ಬಟನ್ ಒತ್ತಲಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಒತ್ತಿದ್ದರೆ, `buttonPressed` ಫಂಕ್ಷನ್ ಕರೆಯಲ್ಪಡುತ್ತದೆ ಮತ್ತು ಲೂಪ್ 2 ಸೆಕೆಂಡುಗಳ ಕಾಲ ವಿರಾಮಗೊಳ್ಳುತ್ತದೆ. ಬಟನ್ ಅನ್ನು ಬಿಡಲು ಸಮಯ ನೀಡುವುದರಿಂದ, ದೀರ್ಘವಾಗಿ ಒತ್ತಿದುದನ್ನು ಎರಡು ಬಾರಿ ದಾಖಲಿಸುವುದನ್ನು ಇದು ತಡೆಯುತ್ತದೆ.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. ಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ `buttonPressed` ಫಂಕ್ಷನ್:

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

    ಈ ಕೋಡ್ `startCapture`ಅನ್ನು ಕರೆದು ಕ್ಯಾಮೆರಾ ಸೆರೆಹಿಡಿಯುವಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತದೆ. ಕ್ಯಾಮೆರಾ ಹಾರ್ಡ್‌ವೇರ್, ಡೇಟಾವನ್ನು ಕೇಳಿದಾಗ ಹಿಂದಿರುಗಿಸುವ ರೀತಿಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ. ಬದಲಿಗೆ, ಸೆರೆಹಿಡಿಯುವಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸೂಚನೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ; ಕ್ಯಾಮೆರಾ ಹಿನ್ನೆಲೆಯಲ್ಲೇ ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿದು, JPEG ಆಗಿ ಪರಿವರ್ತಿಸಿ, ಕ್ಯಾಮೆರಾದಲ್ಲಿರುವ ಸ್ಥಳೀಯ ಬಫರ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ. ನಂತರ `captureReady` ಕರೆ ಚಿತ್ರ ಸೆರೆಹಿಡಿಯುವಿಕೆ ಪೂರ್ಣಗೊಂಡಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತದೆ.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. ಈ ಕೋಡ್ ಅನ್ನು ನಿರ್ಮಿಸಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಮತ್ತು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನ ಔಟ್‌ಪುಟ್ ಪರಿಶೀಲಿಸಿ. ನೀವು C ಬಟನ್ ಒತ್ತಿದಾಗಲೆಲ್ಲ ಚಿತ್ರ ಸೆರೆಹಿಡಿಯಲ್ಪಡುತ್ತದೆ ಮತ್ತು ಚಿತ್ರ ಗಾತ್ರವನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ಗೆ ಕಳುಹಿಸಿರುವುದನ್ನು ನೋಡಬಹುದು.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    ವಿಭಿನ್ನ ಚಿತ್ರಗಳ ಗಾತ್ರಗಳು ವಿಭಿನ್ನವಾಗಿರುತ್ತವೆ. ಅವುಗಳನ್ನು JPEG ಆಗಿ ಸಂಕುಚಿತಗೊಳಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ನಿರ್ದಿಷ್ಟ ರೆಸಲ್ಯೂಶನ್‌ನ JPEG ಫೈಲ್ ಗಾತ್ರವು ಚಿತ್ರದಲ್ಲಿರುವ ವಿಷಯವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ Wio Terminal ಬಳಸಿ ಚಿತ್ರಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೆರೆಹಿಡಿದಿದ್ದೀರಿ.

## ಐಚ್ಛಿಕ - SD ಕಾರ್ಡ್ ಬಳಸಿ ಕ್ಯಾಮೆರಾ ಚಿತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ

ಕ್ಯಾಮೆರಾದಿಂದ ಸೆರೆಹಿಡಿದ ಚಿತ್ರಗಳನ್ನು ನೋಡುವ ಅತ್ಯಂತ ಸುಲಭವಾದ ಮಾರ್ಗವೆಂದರೆ ಅವುಗಳನ್ನು Wio Terminal ನ SD ಕಾರ್ಡ್‌ಗೆ ಬರೆಯುವುದು, ನಂತರ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ನೋಡುವುದು. ನಿಮ್ಮ ಬಳಿ ಹೆಚ್ಚುವರಿ microSD ಕಾರ್ಡ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ microSD ಕಾರ್ಡ್ ಸ್ಲಾಟ್ ಅಥವಾ ಅಡಾಪ್ಟರ್ ಇದ್ದರೆ ಈ ಹಂತವನ್ನು ಮಾಡಿ.

Wio Terminal ಗರಿಷ್ಠ 16GB ಸಾಮರ್ಥ್ಯದ microSD ಕಾರ್ಡ್‌ಗಳನ್ನು ಮಾತ್ರ ಬೆಂಬಲಿಸುತ್ತದೆ. ಅದಕ್ಕಿಂತ ದೊಡ್ಡ SD ಕಾರ್ಡ್ ಇದ್ದರೆ ಅದು ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.

### ಕಾರ್ಯ - SD ಕಾರ್ಡ್ ಬಳಸಿ ಕ್ಯಾಮೆರಾ ಚಿತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ

1. ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿರುವ ಸೂಕ್ತ ಅಪ್ಲಿಕೇಶನ್‌ಗಳನ್ನು ಬಳಸಿ microSD ಕಾರ್ಡ್ ಅನ್ನು FAT32 ಅಥವಾ exFAT ಆಗಿ ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಿ (macOS ನಲ್ಲಿ Disk Utility, Windows ನಲ್ಲಿ File Explorer, ಅಥವಾ Linux ನಲ್ಲಿ ಕಮಾಂಡ್ ಲೈನ್ ಸಾಧನಗಳನ್ನು ಬಳಸಿ)

1. ಪವರ್ ಸ್ವಿಚ್‌ನ ಸ್ವಲ್ಪ ಕೆಳಗಿರುವ ಸ್ಲಾಟ್‌ಗೆ microSD ಕಾರ್ಡ್ ಸೇರಿಸಿ. ಅದು ಕ್ಲಿಕ್ ಆಗಿ ಸ್ಥಳದಲ್ಲಿ ಉಳಿಯುವವರೆಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಒಳಗೆ ಹೋಗಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಅದನ್ನು ಒತ್ತಲು ಬೆರಳಿನ ಉಗುರು ಅಥವಾ ತೆಳುವಾದ ಸಾಧನ ಬೇಕಾಗಬಹುದು.

1. ನ ಈ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಈ ಕೆಳಗಿನ include ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳನ್ನು ಸೇರಿಸಿ `main.cpp` ಫೈಲ್:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. ಗೆ ಮೊದಲು ಈ ಕೆಳಗಿನ ಫಂಕ್ಷನ್ ಸೇರಿಸಿ `setup` ಫಂಕ್ಷನ್:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    ಇದು SPI ಬಸ್ ಬಳಸಿ SD ಕಾರ್ಡ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುತ್ತದೆ.

1. ಇದನ್ನು `setup` ಫಂಕ್ಷನ್‌ನಿಂದ ಕರೆ ಮಾಡಿ:

    ```cpp
    setupSDCard();
    ```

1. ಗೆ ಮೊದಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ `buttonPressed` ಫಂಕ್ಷನ್:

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

    ಇದು ಫೈಲ್ ಎಣಿಕೆಗಾಗಿ ಜಾಗತಿಕ ವೇರಿಯಬಲ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ಹೆಚ್ಚುತ್ತಿರುವ ಫೈಲ್ ಹೆಸರುಗಳನ್ನು ಬಳಸಿ ಹಲವು ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿಯಲು, ಚಿತ್ರ ಫೈಲ್ ಹೆಸರುಗಳಲ್ಲಿ ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ - `1.jpg`, `2.jpg` ಹೀಗೆ ಮುಂದುವರಿಯುತ್ತದೆ.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. ಫಂಕ್ಷನ್ ಅನ್ನು `saveToSDCard` ಫಂಕ್ಷನ್‌ನಿಂದ ಕರೆ ಮಾಡಿ. ಈ ಕರೆಯನ್ನು `buttonPressed` ಬಫರ್ ಅಳಿಸುವ ಮೊದಲು **ಮಾಡಬೇಕು** :

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು ನಿರ್ಮಿಸಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಮತ್ತು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನ ಔಟ್‌ಪುಟ್ ಪರಿಶೀಲಿಸಿ. ನೀವು C ಬಟನ್ ಒತ್ತಿದಾಗಲೆಲ್ಲ ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿದು SD ಕಾರ್ಡ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ.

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

1. microSD ಕಾರ್ಡ್‌ನ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ. ಅದನ್ನು ಸ್ವಲ್ಪ ಒಳಕ್ಕೆ ಒತ್ತಿ ಬಿಡುವುದರಿಂದ ಹೊರಗೆ ಬರುತ್ತದೆ; ತೆಳುವಾದ ಸಾಧನ ಬಳಸಬೇಕಾಗಬಹುದು. ಚಿತ್ರಗಳನ್ನು ನೋಡಲು microSD ಕಾರ್ಡ್ ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಜೋಡಿಸಿ.

    ![ArduCam ಬಳಸಿ ಸೆರೆಹಿಡಿದ ಬಾಳೆಹಣ್ಣಿನ ಚಿತ್ರ](../../../../../translated_images/kn/banana-arducam.be1b32d4267a8194.webp)

    > 💁 ಕ್ಯಾಮೆರಾದ ಬಿಳಿ ಸಮತೋಲನ ಹೊಂದಿಕೊಳ್ಳಲು ಕೆಲವು ಚಿತ್ರಗಳು ಬೇಕಾಗಬಹುದು. ಸೆರೆಹಿಡಿದ ಚಿತ್ರಗಳ ಬಣ್ಣವನ್ನು ನೋಡಿ ಇದನ್ನು ಗಮನಿಸಬಹುದು; ಮೊದಲ ಕೆಲವು ಚಿತ್ರಗಳ ಬಣ್ಣ ಸರಿಯಾಗಿಲ್ಲದಿರಬಹುದು. ಇದನ್ನು ಸರಿಪಡಿಸಲು, `setup` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ನಿರ್ಲಕ್ಷಿಸಲಾಗುವ ಕೆಲವು ಚಿತ್ರಗಳನ್ನು ಸೆರೆಹಿಡಿಯುವಂತೆ ಕೋಡ್ ಅನ್ನು ಬದಲಾಯಿಸಬಹುದು.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# ਇੱਕ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਨਾਲ ਕੈਮਰਾ ਜੋੜੋਗੇ ਅਤੇ ਇਸ ਤੋਂ ਤਸਵੀਰਾਂ ਕੈਪਚਰ ਕਰੋਗੇ।

## ਹਾਰਡਵੇਅਰ

Wio Terminal ਲਈ ਇੱਕ ਕੈਮਰੇ ਦੀ ਲੋੜ ਹੈ।

ਤੁਸੀਂ ਜੋ ਕੈਮਰਾ ਵਰਤੋਗੇ, ਉਹ ਹੈ [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)। ਇਹ OV2640 ਇਮੇਜ ਸੈਂਸਰ ’ਤੇ ਆਧਾਰਿਤ 2 ਮੈਗਾਪਿਕਸਲ ਦਾ ਕੈਮਰਾ ਹੈ। ਇਹ ਤਸਵੀਰਾਂ ਕੈਪਚਰ ਕਰਨ ਲਈ SPI ਇੰਟਰਫੇਸ ਰਾਹੀਂ ਸੰਚਾਰ ਕਰਦਾ ਹੈ ਅਤੇ ਸੈਂਸਰ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰਨ ਲਈ I<sup>2</sup>C ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ।

## ਕੈਮਰਾ ਜੋੜੋ

ArduCam ਵਿੱਚ Grove ਸਾਕਟ ਨਹੀਂ ਹੈ; ਇਸ ਦੀ ਬਜਾਏ ਇਹ Wio Terminal ਦੇ GPIO ਪਿੰਨਾਂ ਰਾਹੀਂ SPI ਅਤੇ I<sup>2</sup>C ਬੱਸਾਂ ਦੋਵਾਂ ਨਾਲ ਜੁੜਦਾ ਹੈ।

### ਕੰਮ - ਕੈਮਰਾ ਜੋੜੋ

ਕੈਮਰਾ ਜੋੜੋ।

![ਇੱਕ ArduCam ਸੈਂਸਰ](../../../../../translated_images/pa/arducam.20e4e4cbb2682965.webp)

1. ArduCam ਦੇ ਹੇਠਲੇ ਹਿੱਸੇ ਵਾਲੇ ਪਿੰਨਾਂ ਨੂੰ Wio Terminal ਦੇ GPIO ਪਿੰਨਾਂ ਨਾਲ ਜੋੜਨ ਦੀ ਲੋੜ ਹੈ। ਸਹੀ ਪਿੰਨ ਲੱਭਣਾ ਸੌਖਾ ਬਣਾਉਣ ਲਈ, Wio Terminal ਨਾਲ ਆਉਣ ਵਾਲਾ GPIO ਪਿੰਨ ਸਟਿੱਕਰ ਪਿੰਨਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਲਗਾਓ:

    ![GPIO ਪਿੰਨ ਸਟਿੱਕਰ ਲੱਗਿਆ ਹੋਇਆ Wio Terminal](../../../../../translated_images/pa/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. ਜੰਪਰ ਤਾਰਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ, ਹੇਠਾਂ ਦਿੱਤੇ ਕਨੈਕਸ਼ਨ ਬਣਾਓ:

    | ArduCAM ਪਿੰਨ | Wio Terminal ਪਿੰਨ | ਵੇਰਵਾ                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI ਚਿੱਪ ਚੋਣ                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI ਕੰਟਰੋਲਰ ਆਉਟਪੁੱਟ, ਪੈਰੀਫ਼ਰਲ ਇਨਪੁੱਟ |
    | MISO        | 21 (SPI_MISO)    | SPI ਕੰਟਰੋਲਰ ਇਨਪੁੱਟ, ਪੈਰੀਫ਼ਰਲ ਆਉਟਪੁੱਟ |
    | SCK         | 23 (SPI_SCLK)    | SPI ਸੀਰੀਅਲ ਕਲਾਕ                        |
    | GND         | 6 (GND)          | ਗਰਾਊਂਡ - 0V                             |
    | VCC         | 4 (5V)           | 5V ਬਿਜਲੀ ਸਪਲਾਈ                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C ਸੀਰੀਅਲ ਡਾਟਾ              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C ਸੀਰੀਅਲ ਕਲਾਕ             |

    ![ਜੰਪਰ ਤਾਰਾਂ ਨਾਲ ArduCam ਨਾਲ ਜੁੜਿਆ Wio Terminal](../../../../../translated_images/pa/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND ਅਤੇ VCC ਕਨੈਕਸ਼ਨ ArduCam ਨੂੰ 5V ਬਿਜਲੀ ਸਪਲਾਈ ਦਿੰਦੇ ਹਨ। ਇਹ 5V ’ਤੇ ਚੱਲਦਾ ਹੈ, ਜਦਕਿ Grove ਸੈਂਸਰ 3V ’ਤੇ ਚੱਲਦੇ ਹਨ। ਇਹ ਬਿਜਲੀ ਡਿਵਾਈਸ ਨੂੰ ਪਾਵਰ ਦੇਣ ਵਾਲੇ USB-C ਕਨੈਕਸ਼ਨ ਤੋਂ ਸਿੱਧੀ ਮਿਲਦੀ ਹੈ।

    > 💁 SPI ਕਨੈਕਸ਼ਨ ਲਈ, ArduCam ਦੇ ਪਿੰਨ ਲੇਬਲ ਅਤੇ ਕੋਡ ਵਿੱਚ ਵਰਤੇ Wio Terminal ਪਿੰਨ ਨਾਂ ਹਾਲੇ ਵੀ ਪੁਰਾਣੀ ਨਾਮਕਰਨ ਪ੍ਰਣਾਲੀ ਵਰਤਦੇ ਹਨ। ਇਸ ਪਾਠ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵਿੱਚ ਨਵੀਂ ਨਾਮਕਰਨ ਪ੍ਰਣਾਲੀ ਵਰਤੀ ਜਾਵੇਗੀ, ਸਿਵਾਏ ਉਹਨਾਂ ਥਾਵਾਂ ਦੇ ਜਿੱਥੇ ਕੋਡ ਵਿੱਚ ਪਿੰਨਾਂ ਦੇ ਨਾਂ ਵਰਤੇ ਗਏ ਹਨ।

1. ਹੁਣ ਤੁਸੀਂ Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਨਾਲ ਜੋੜ ਸਕਦੇ ਹੋ।

## ਕੈਮਰੇ ਨਾਲ ਜੁੜਨ ਲਈ ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ Wio Terminal ਨੂੰ ਜੁੜੇ ਹੋਏ ArduCAM ਕੈਮਰੇ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - ਕੈਮਰੇ ਨਾਲ ਜੁੜਨ ਲਈ ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

1. PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਨਵਾਂ Wio Terminal ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ। ਇਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਂ ਰੱਖੋ `fruit-quality-detector`। `setup` ਫੰਕਸ਼ਨ ਵਿੱਚ ਸੀਰੀਅਲ ਪੋਰਟ ਕੌਂਫਿਗਰ ਕਰਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ।

1. WiFi ਨਾਲ ਜੁੜਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ; ਆਪਣੇ WiFi ਪ੍ਰਮਾਣ ਪੱਤਰਾਂ ਨੂੰ ਨਾਮ ਵਾਲੀ ਇੱਕ ਫਾਈਲ ਵਿੱਚ ਰੱਖੋ `config.h`। ਲੋੜੀਂਦੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਨੂੰ `platformio.ini` ਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰਨਾ ਨਾ ਭੁੱਲੋ।

1. ArduCam ਲਾਇਬ੍ਰੇਰੀ Arduino ਲਾਇਬ੍ਰੇਰੀ ਵਜੋਂ ਉਪਲਬਧ ਨਹੀਂ ਹੈ, ਜਿਸ ਨੂੰ `platformio.ini` ਫਾਈਲ ਤੋਂ ਇੰਸਟਾਲ ਕੀਤਾ ਜਾ ਸਕੇ। ਇਸ ਦੀ ਬਜਾਏ, ਇਸਨੂੰ ਉਹਨਾਂ ਦੇ GitHub ਪੰਨੇ ਤੋਂ ਸਰੋਤ ਕੋਡ ਰਾਹੀਂ ਇੰਸਟਾਲ ਕਰਨਾ ਪਵੇਗਾ। ਤੁਸੀਂ ਇਸਨੂੰ ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਤਰੀਕੇ ਨਾਲ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦੇ ਹੋ:

    * ਇਸ ਥਾਂ ਤੋਂ ਰਿਪੋਜ਼ਟਰੀ ਕਲੋਨ ਕਰਕੇ [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * ਜਾਂ GitHub ’ਤੇ ਇਸ ਥਾਂ ਰਿਪੋਜ਼ਟਰੀ ’ਤੇ ਜਾ ਕੇ [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ਅਤੇ **Code** ਬਟਨ ਤੋਂ ਕੋਡ ਨੂੰ ਜ਼ਿਪ ਫਾਈਲ ਵਜੋਂ ਡਾਊਨਲੋਡ ਕਰਕੇ

1. ਤੁਹਾਨੂੰ ਇਸ ਕੋਡ ਵਿੱਚੋਂ ਸਿਰਫ਼ `ArduCAM` ਫੋਲਡਰ ਦੀ ਲੋੜ ਹੈ। ਪੂਰਾ ਫੋਲਡਰ ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਦੇ `lib` ਫੋਲਡਰ ਵਿੱਚ ਕਾਪੀ ਕਰੋ।

    > ⚠️ ਪੂਰਾ ਫੋਲਡਰ ਕਾਪੀ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ, ਤਾਂ ਜੋ ਕੋਡ `lib/ArduCam`ਵਿੱਚ ਹੋਵੇ। ਸਿਰਫ਼ `ArduCam` ਫੋਲਡਰ ਦੀ ਸਮੱਗਰੀ ਨੂੰ `lib` ਫੋਲਡਰ ਵਿੱਚ ਕਾਪੀ ਨਾ ਕਰੋ; ਪੂਰਾ ਫੋਲਡਰ ਕਾਪੀ ਕਰੋ।

1. ArduCam ਲਾਇਬ੍ਰੇਰੀ ਦਾ ਕੋਡ ਕਈ ਕਿਸਮਾਂ ਦੇ ਕੈਮਰਿਆਂ ਨਾਲ ਕੰਮ ਕਰਦਾ ਹੈ। ਤੁਸੀਂ ਕਿਹੜੀ ਕਿਸਮ ਦਾ ਕੈਮਰਾ ਵਰਤਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਇਹ ਕੰਪਾਈਲਰ ਫਲੈਗਾਂ ਰਾਹੀਂ ਕੌਂਫਿਗਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ — ਇਸ ਨਾਲ ਉਹਨਾਂ ਕੈਮਰਿਆਂ ਦਾ ਕੋਡ ਹਟਾ ਕੇ ਬਣਾਈ ਗਈ ਲਾਇਬ੍ਰੇਰੀ ਨੂੰ ਜਿੰਨਾ ਹੋ ਸਕੇ ਛੋਟਾ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਦੀ ਤੁਸੀਂ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਰਹੇ। OV2640 ਕੈਮਰੇ ਲਈ ਲਾਇਬ੍ਰੇਰੀ ਕੌਂਫਿਗਰ ਕਰਨ ਵਾਸਤੇ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `platformio.ini` ਫਾਈਲ ਦੇ ਅੰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    ਇਸ ਨਾਲ 2 ਕੰਪਾਈਲਰ ਫਲੈਗ ਸੈੱਟ ਹੁੰਦੇ ਹਨ:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. ਫੋਲਡਰ ਵਿੱਚ ਇੱਕ ਹੈਡਰ ਫਾਈਲ ਸ਼ਾਮਲ ਕਰੋ, ਜਿਸਦਾ ਨਾਂ `src` ਰੱਖੋ। `camera.h`ਇਸ ਵਿੱਚ ਕੈਮਰੇ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਵਾਲਾ ਕੋਡ ਹੋਵੇਗਾ। ਇਸ ਫਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਹੇਠਲੇ ਪੱਧਰ ਦਾ ਕੋਡ ਹੈ, ਜੋ ArduCam ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੈਮਰੇ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰਦਾ ਹੈ ਅਤੇ ਲੋੜ ਪੈਣ ’ਤੇ SPI ਬੱਸ ਰਾਹੀਂ ਤਸਵੀਰਾਂ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ। ਇਹ ਕੋਡ ਖ਼ਾਸ ਤੌਰ ’ਤੇ ArduCam ਲਈ ਹੈ, ਇਸ ਲਈ ਇਸ ਵੇਲੇ ਤੁਹਾਨੂੰ ਇਹ ਸਮਝਣ ਦੀ ਲੋੜ ਨਹੀਂ ਕਿ ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ।

1. ਵਿੱਚ `main.cpp`ਹੋਰ `include` ਸਟੇਟਮੈਂਟਾਂ ਦੇ ਹੇਠਾਂ ਨਵੀਂ ਫਾਈਲ ਸ਼ਾਮਲ ਕਰਨ ਅਤੇ ਕੈਮਰਾ ਕਲਾਸ ਦੀ ਇੱਕ ਇੰਸਟੈਂਸ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    ਇਸ ਨਾਲ ਇੱਕ `Camera` ਬਣਦਾ ਹੈ, ਜੋ 640 ਗੁਣਾ 480 ਰੈਜ਼ੋਲਿਊਸ਼ਨ ’ਤੇ ਤਸਵੀਰਾਂ ਨੂੰ JPEG ਵਜੋਂ ਸੇਵ ਕਰਦਾ ਹੈ। ਭਾਵੇਂ ਇਸ ਤੋਂ ਵੱਧ ਰੈਜ਼ੋਲਿਊਸ਼ਨ ਵੀ ਸਮਰਥਿਤ ਹਨ (3280x2464 ਤੱਕ)ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਇਸ ਤੋਂ ਕਾਫ਼ੀ ਛੋਟੀਆਂ ਤਸਵੀਰਾਂ ’ਤੇ ਕੰਮ ਕਰਦਾ ਹੈ (227x227) ਇਸ ਲਈ ਵੱਡੀਆਂ ਤਸਵੀਰਾਂ ਕੈਪਚਰ ਕਰਕੇ ਭੇਜਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

1. ਕੈਮਰਾ ਸੈੱਟ ਅੱਪ ਕਰਨ ਲਈ ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਵਾਸਤੇ ਇਸ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ `setupCamera` ਫੰਕਸ਼ਨ ਸਭ ਤੋਂ ਪਹਿਲਾਂ SPI ਚਿੱਪ ਚੋਣ ਪਿੰਨ ਨੂੰ (`PIN_SPI_SS`) ਹਾਈ ’ਤੇ ਕੌਂਫਿਗਰ ਕਰਦਾ ਹੈ, ਜਿਸ ਨਾਲ Wio Terminal SPI ਕੰਟਰੋਲਰ ਬਣ ਜਾਂਦਾ ਹੈ। ਫਿਰ ਇਹ I<sup>2</sup>C ਅਤੇ SPI ਬੱਸਾਂ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ। ਅੰਤ ਵਿੱਚ, ਇਹ ਕੈਮਰਾ ਕਲਾਸ ਨੂੰ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ, ਜੋ ਕੈਮਰਾ ਸੈਂਸਰ ਦੀਆਂ ਸੈਟਿੰਗਾਂ ਕੌਂਫਿਗਰ ਕਰਦੀ ਹੈ ਅਤੇ ਇਹ ਯਕੀਨੀ ਬਣਾਉਂਦੀ ਹੈ ਕਿ ਸਭ ਕੁਝ ਸਹੀ ਤਰ੍ਹਾਂ ਜੁੜਿਆ ਹੋਇਆ ਹੈ।

1. ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ `setup` ਕਾਲ ਕਰੋ:

    ```cpp
    setupCamera();
    ```

1. ਇਸ ਕੋਡ ਨੂੰ ਬਣਾਓ ਅਤੇ ਅੱਪਲੋਡ ਕਰੋ, ਫਿਰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਦਾ ਆਉਟਪੁੱਟ ਵੇਖੋ। ਜੇ ਤੁਹਾਨੂੰ `Error setting up the camera!` ਦਿਖਾਈ ਦੇਵੇ, ਤਾਂ ਵਾਇਰਿੰਗ ਜਾਂਚੋ ਅਤੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਸਾਰੀਆਂ ਤਾਰਾਂ ArduCam ਦੇ ਸਹੀ ਪਿੰਨਾਂ ਨੂੰ Wio Terminal ਦੇ ਸਹੀ GPIO ਪਿੰਨਾਂ ਨਾਲ ਜੋੜ ਰਹੀਆਂ ਹਨ ਅਤੇ ਸਾਰੀਆਂ ਜੰਪਰ ਤਾਰਾਂ ਠੀਕ ਤਰ੍ਹਾਂ ਲੱਗੀਆਂ ਹੋਈਆਂ ਹਨ।

## ਇੱਕ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰੋ

ਹੁਣ Wio Terminal ਨੂੰ ਬਟਨ ਦਬਾਉਣ ’ਤੇ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - ਇੱਕ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰੋ

1. ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਲਗਾਤਾਰ ਚਲਾਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਕਿਸੇ ਸੈਂਸਰ ’ਤੇ ਪ੍ਰਤੀਕਿਰਿਆ ਕੀਤੇ ਬਿਨਾਂ ਤਸਵੀਰ ਲੈਣ ਵਰਗੀ ਕਾਰਵਾਈ ਸ਼ੁਰੂ ਕਰਨਾ ਆਸਾਨ ਨਹੀਂ ਹੁੰਦਾ। Wio Terminal ਵਿੱਚ ਬਟਨ ਹਨ, ਇਸ ਲਈ ਕੈਮਰੇ ਨੂੰ ਕਿਸੇ ਇੱਕ ਬਟਨ ਰਾਹੀਂ ਚਾਲੂ ਕਰਨ ਲਈ ਸੈੱਟ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। `setup` C ਬਟਨ ਕੌਂਫਿਗਰ ਕਰਨ ਲਈ ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ (ਉੱਪਰਲੇ ਤਿੰਨ ਬਟਨਾਂ ਵਿੱਚੋਂ ਇੱਕ, ਜੋ ਪਾਵਰ ਸਵਿੱਚ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ).

    ![ਉੱਪਰਲਾ C ਬਟਨ, ਜੋ ਪਾਵਰ ਸਵਿੱਚ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ](../../../../../translated_images/pa/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    ਦਾ ਮੋਡ `INPUT_PULLUP` ਅਸਲ ਵਿੱਚ ਇਨਪੁੱਟ ਨੂੰ ਉਲਟਾ ਦਿੰਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਆਮ ਤੌਰ ’ਤੇ ਬਟਨ ਨਾ ਦਬਾਇਆ ਹੋਵੇ ਤਾਂ ਘੱਟ ਸਿਗਨਲ ਅਤੇ ਦਬਾਇਆ ਹੋਵੇ ਤਾਂ ਉੱਚ ਸਿਗਨਲ ਭੇਜਦਾ ਹੈ। ਜਦੋਂ ਇਸਨੂੰ `INPUT_PULLUP`’ਤੇ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਬਟਨ ਨਾ ਦਬਾਇਆ ਹੋਵੇ ਤਾਂ ਉੱਚ ਸਿਗਨਲ ਅਤੇ ਦਬਾਇਆ ਹੋਵੇ ਤਾਂ ਘੱਟ ਸਿਗਨਲ ਭੇਜਦੇ ਹਨ।

1. ਬਟਨ ਦਬਾਉਣ ’ਤੇ ਪ੍ਰਤੀਕਿਰਿਆ ਦੇਣ ਲਈ, `loop` ਫੰਕਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਖਾਲੀ ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. ਬਟਨ ਦਬਾਏ ਜਾਣ ’ਤੇ `loop` ਵਿਧੀ ਵਿੱਚ ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ ਕਾਲ ਕਰੋ:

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

    ਇਹ ਕੁੰਜੀ ਜਾਂਚਦੀ ਹੈ ਕਿ ਬਟਨ ਦਬਾਇਆ ਗਿਆ ਹੈ ਜਾਂ ਨਹੀਂ। ਜੇ ਦਬਾਇਆ ਗਿਆ ਹੋਵੇ, ਤਾਂ `buttonPressed` ਫੰਕਸ਼ਨ ਕਾਲ ਹੁੰਦਾ ਹੈ ਅਤੇ ਲੂਪ 2 ਸਕਿੰਟ ਲਈ ਰੁਕਦਾ ਹੈ। ਇਸ ਨਾਲ ਬਟਨ ਛੱਡਣ ਲਈ ਸਮਾਂ ਮਿਲਦਾ ਹੈ, ਤਾਂ ਜੋ ਲੰਮਾ ਦਬਾਉਣਾ ਦੋ ਵਾਰ ਦਰਜ ਨਾ ਹੋਵੇ।

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. ਫੰਕਸ਼ਨ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `buttonPressed` ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ `startCapture`ਨੂੰ ਕਾਲ ਕਰਕੇ ਕੈਮਰੇ ਵੱਲੋਂ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰਨਾ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ। ਕੈਮਰੇ ਦਾ ਹਾਰਡਵੇਅਰ ਡਾਟਾ ਮੰਗਣ ’ਤੇ ਵਾਪਸ ਨਹੀਂ ਕਰਦਾ। ਇਸ ਦੀ ਬਜਾਏ, ਤੁਸੀਂ ਕੈਪਚਰ ਸ਼ੁਰੂ ਕਰਨ ਦੀ ਹਦਾਇਤ ਭੇਜਦੇ ਹੋ ਅਤੇ ਕੈਮਰਾ ਪਿਛੋਕੜ ਵਿੱਚ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰਦਾ ਹੈ, ਇਸਨੂੰ JPEG ਵਿੱਚ ਬਦਲਦਾ ਹੈ ਅਤੇ ਕੈਮਰੇ ਦੇ ਆਪਣੇ ਲੋਕਲ ਬਫ਼ਰ ਵਿੱਚ ਸਟੋਰ ਕਰਦਾ ਹੈ। `captureReady` ਕਾਲ ਫਿਰ ਜਾਂਚਦੀ ਹੈ ਕਿ ਤਸਵੀਰ ਕੈਪਚਰ ਹੋ ਚੁੱਕੀ ਹੈ ਜਾਂ ਨਹੀਂ।

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. ਇਸ ਕੋਡ ਨੂੰ ਬਣਾਓ ਅਤੇ ਅੱਪਲੋਡ ਕਰੋ, ਫਿਰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਆਉਟਪੁੱਟ ਵੇਖੋ। ਹਰ ਵਾਰ ਜਦੋਂ ਤੁਸੀਂ C ਬਟਨ ਦਬਾਓਗੇ, ਇੱਕ ਤਸਵੀਰ ਕੈਪਚਰ ਹੋਵੇਗੀ ਅਤੇ ਤੁਹਾਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ’ਤੇ ਭੇਜਿਆ ਗਿਆ ਤਸਵੀਰ ਦਾ ਆਕਾਰ ਦਿਖਾਈ ਦੇਵੇਗਾ।

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    ਵੱਖ-ਵੱਖ ਤਸਵੀਰਾਂ ਦੇ ਆਕਾਰ ਵੱਖਰੇ ਹੋਣਗੇ। ਉਹ JPEG ਵਜੋਂ ਕੰਪ੍ਰੈੱਸ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਦਿੱਤੇ ਰੈਜ਼ੋਲਿਊਸ਼ਨ ਵਾਲੀ JPEG ਫਾਈਲ ਦਾ ਆਕਾਰ ਇਸ ਗੱਲ ’ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ ਕਿ ਤਸਵੀਰ ਵਿੱਚ ਕੀ ਹੈ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਨਾਲ ਤਸਵੀਰਾਂ ਸਫਲਤਾਪੂਰਵਕ ਕੈਪਚਰ ਕਰ ਲਈਆਂ ਹਨ।

## ਵਿਕਲਪਿਕ - SD ਕਾਰਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੈਮਰੇ ਦੀਆਂ ਤਸਵੀਰਾਂ ਦੀ ਜਾਂਚ ਕਰੋ

ਕੈਮਰੇ ਨਾਲ ਕੈਪਚਰ ਕੀਤੀਆਂ ਤਸਵੀਰਾਂ ਦੇਖਣ ਦਾ ਸਭ ਤੋਂ ਸੌਖਾ ਤਰੀਕਾ ਹੈ ਉਹਨਾਂ ਨੂੰ Wio Terminal ਦੇ SD ਕਾਰਡ ਵਿੱਚ ਲਿਖਣਾ ਅਤੇ ਫਿਰ ਆਪਣੇ ਕੰਪਿਊਟਰ ’ਤੇ ਦੇਖਣਾ। ਇਹ ਕਦਮ ਤਾਂ ਹੀ ਕਰੋ ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਵਾਧੂ microSD ਕਾਰਡ ਅਤੇ ਕੰਪਿਊਟਰ ਵਿੱਚ microSD ਕਾਰਡ ਸਾਕਟ ਜਾਂ ਅਡੈਪਟਰ ਹੋਵੇ।

Wio Terminal ਸਿਰਫ਼ 16GB ਤੱਕ ਦੇ microSD ਕਾਰਡਾਂ ਨੂੰ ਸਮਰਥਨ ਦਿੰਦਾ ਹੈ। ਜੇ ਤੁਹਾਡਾ SD ਕਾਰਡ ਇਸ ਤੋਂ ਵੱਡਾ ਹੈ, ਤਾਂ ਇਹ ਕੰਮ ਨਹੀਂ ਕਰੇਗਾ।

### ਕੰਮ - SD ਕਾਰਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੈਮਰੇ ਦੀਆਂ ਤਸਵੀਰਾਂ ਦੀ ਜਾਂਚ ਕਰੋ

1. ਆਪਣੇ ਕੰਪਿਊਟਰ ’ਤੇ ਸੰਬੰਧਿਤ ਐਪਲੀਕੇਸ਼ਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ microSD ਕਾਰਡ ਨੂੰ FAT32 ਜਾਂ exFAT ਵਜੋਂ ਫਾਰਮੈਟ ਕਰੋ (macOS ’ਤੇ Disk Utility, Windows ’ਤੇ File Explorer, ਜਾਂ Linux ਵਿੱਚ ਕਮਾਂਡ ਲਾਈਨ ਟੂਲ ਵਰਤੋ)

1. microSD ਕਾਰਡ ਨੂੰ ਪਾਵਰ ਸਵਿੱਚ ਦੇ ਬਿਲਕੁਲ ਹੇਠਾਂ ਦਿੱਤੇ ਸਾਕਟ ਵਿੱਚ ਪਾਓ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਇਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਅੰਦਰ ਜਾ ਕੇ ਕਲਿੱਕ ਦੀ ਆਵਾਜ਼ ਨਾਲ ਆਪਣੀ ਥਾਂ ’ਤੇ ਟਿਕ ਗਿਆ ਹੈ। ਇਸਨੂੰ ਧੱਕਣ ਲਈ ਤੁਹਾਨੂੰ ਨਹੁੰ ਜਾਂ ਪਤਲੇ ਔਜ਼ਾਰ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤੀਆਂ include ਸਟੇਟਮੈਂਟਾਂ ਨੂੰ `main.cpp` ਫਾਈਲ ਦੇ ਸਿਖਰ ’ਤੇ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਫੰਕਸ਼ਨ `setup` ਫੰਕਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    ਇਹ SPI ਬੱਸ ਦੀ ਵਰਤੋਂ ਕਰਕੇ SD ਕਾਰਡ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰਦਾ ਹੈ।

1. ਇਸਨੂੰ `setup` ਫੰਕਸ਼ਨ ਤੋਂ ਕਾਲ ਕਰੋ:

    ```cpp
    setupSDCard();
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `buttonPressed` ਫੰਕਸ਼ਨ ਤੋਂ ਉੱਪਰ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਫਾਈਲਾਂ ਦੀ ਗਿਣਤੀ ਲਈ ਇੱਕ ਗਲੋਬਲ ਵੇਰੀਏਬਲ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ। ਇਸਦੀ ਵਰਤੋਂ ਤਸਵੀਰਾਂ ਦੀਆਂ ਫਾਈਲਾਂ ਦੇ ਨਾਂ ਬਣਾਉਣ ਲਈ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਜੋ ਵਧਦੇ ਹੋਏ ਫਾਈਲ ਨਾਂਵਾਂ ਨਾਲ ਕਈ ਤਸਵੀਰਾਂ ਕੈਪਚਰ ਕੀਤੀਆਂ ਜਾ ਸਕਣ — `1.jpg`, `2.jpg` ਅਤੇ ਇਸੇ ਤਰ੍ਹਾਂ ਅੱਗੇ।

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. ਫੰਕਸ਼ਨ ਨੂੰ `saveToSDCard` ਫੰਕਸ਼ਨ ਤੋਂ ਕਾਲ ਕਰੋ। ਇਹ ਕਾਲ `buttonPressed` ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ **ਪਹਿਲਾਂ** ਕਿ ਬਫ਼ਰ ਮਿਟਾਇਆ ਜਾਵੇ:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. ਇਸ ਕੋਡ ਨੂੰ ਬਣਾਓ ਅਤੇ ਅੱਪਲੋਡ ਕਰੋ, ਫਿਰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਆਉਟਪੁੱਟ ਵੇਖੋ। ਹਰ ਵਾਰ ਜਦੋਂ ਤੁਸੀਂ C ਬਟਨ ਦਬਾਓਗੇ, ਇੱਕ ਤਸਵੀਰ ਕੈਪਚਰ ਹੋਵੇਗੀ ਅਤੇ SD ਕਾਰਡ ਵਿੱਚ ਸੇਵ ਕੀਤੀ ਜਾਵੇਗੀ।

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

1. microSD ਕਾਰਡ ਦੀ ਪਾਵਰ ਬੰਦ ਕਰੋ ਅਤੇ ਇਸਨੂੰ ਥੋੜ੍ਹਾ ਅੰਦਰ ਧੱਕ ਕੇ ਛੱਡੋ; ਇਹ ਬਾਹਰ ਨਿਕਲ ਆਵੇਗਾ। ਅਜਿਹਾ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ ਪਤਲੇ ਔਜ਼ਾਰ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ। ਤਸਵੀਰਾਂ ਦੇਖਣ ਲਈ microSD ਕਾਰਡ ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਵਿੱਚ ਲਗਾਓ।

    ![ArduCam ਨਾਲ ਕੈਪਚਰ ਕੀਤੀ ਕੇਲੇ ਦੀ ਤਸਵੀਰ](../../../../../translated_images/pa/banana-arducam.be1b32d4267a8194.webp)

    > 💁 ਕੈਮਰੇ ਦੇ ਵਾਈਟ ਬੈਲੈਂਸ ਨੂੰ ਆਪਣੇ ਆਪ ਠੀਕ ਕਰਨ ਵਿੱਚ ਕੁਝ ਤਸਵੀਰਾਂ ਲੱਗ ਸਕਦੀਆਂ ਹਨ। ਕੈਪਚਰ ਕੀਤੀਆਂ ਤਸਵੀਰਾਂ ਦੇ ਰੰਗ ਤੋਂ ਤੁਹਾਨੂੰ ਇਹ ਗੱਲ ਪਤਾ ਲੱਗੇਗੀ; ਸ਼ੁਰੂ ਦੀਆਂ ਕੁਝ ਤਸਵੀਰਾਂ ਦੇ ਰੰਗ ਠੀਕ ਨਾ ਲੱਗਣ। ਤੁਸੀਂ `setup` ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੋਡ ਬਦਲ ਕੇ ਕੁਝ ਤਸਵੀਰਾਂ ਕੈਪਚਰ ਕਰਵਾ ਸਕਦੇ ਹੋ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕੀਤਾ ਜਾਵੇ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
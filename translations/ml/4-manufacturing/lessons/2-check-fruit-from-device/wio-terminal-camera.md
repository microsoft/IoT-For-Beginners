# ഒരു ചിത്രം പകർത്തുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ Wio Terminal-ലേക്ക് ഒരു ക്യാമറ ചേർത്ത് അതുപയോഗിച്ച് ചിത്രങ്ങൾ പകർത്തും.

## ഹാർഡ്‌വെയർ

Wio Terminal-ന് ഒരു ക്യാമറ ആവശ്യമാണ്.

നിങ്ങൾ ഉപയോഗിക്കുന്ന ക്യാമറ [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)ആണ്. OV2640 ഇമേജ് സെൻസറിനെ അടിസ്ഥാനമാക്കിയുള്ള 2 മെഗാപിക്സൽ ക്യാമറയാണിത്. ചിത്രങ്ങൾ പകർത്താൻ ഇത് SPI ഇന്റർഫേസിലൂടെ ആശയവിനിമയം നടത്തുകയും സെൻസർ ക്രമീകരിക്കാൻ I<sup>2</sup>C ഉപയോഗിക്കുകയും ചെയ്യുന്നു.

## ക്യാമറ ബന്ധിപ്പിക്കുക

ArduCam-ൽ Grove സോക്കറ്റ് ഇല്ല. പകരം, Wio Terminal-ലെ GPIO പിന്നുകൾ വഴി SPI, I<sup>2</sup>C ബസുകളുമായി ഇത് ബന്ധിപ്പിക്കുന്നു.

### ചുമതല - ക്യാമറ ബന്ധിപ്പിക്കുക

ക്യാമറ ബന്ധിപ്പിക്കുക.

![ഒരു ArduCam സെൻസർ](../../../../../translated_images/ml/arducam.20e4e4cbb2682965.webp)

1. ArduCam-ന്റെ അടിഭാഗത്തുള്ള പിന്നുകൾ Wio Terminal-ലെ GPIO പിന്നുകളുമായി ബന്ധിപ്പിക്കണം. ശരിയായ പിന്നുകൾ കണ്ടെത്തുന്നത് എളുപ്പമാക്കാൻ, Wio Terminal-നൊപ്പം ലഭിക്കുന്ന GPIO പിൻ സ്റ്റിക്കർ പിന്നുകൾക്ക് ചുറ്റും ഒട്ടിക്കുക:

    ![GPIO പിൻ സ്റ്റിക്കർ ഒട്ടിച്ച Wio Terminal](../../../../../translated_images/ml/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. ജമ്പർ വയറുകൾ ഉപയോഗിച്ച് താഴെപ്പറയുന്ന കണക്ഷനുകൾ ഉണ്ടാക്കുക:

    | ArduCAM പിൻ | Wio Terminal പിൻ | വിവരണം                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI ചിപ്പ് സെലക്ട്                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI കൺട്രോളർ ഔട്ട്പുട്ട്, പെരിഫറൽ ഇൻപുട്ട് |
    | MISO        | 21 (SPI_MISO)    | SPI കൺട്രോളർ ഇൻപുട്ട്, പെരിഫറൽ ഔട്ട്പുട്ട് |
    | SCK         | 23 (SPI_SCLK)    | SPI സീരിയൽ ക്ലോക്ക്                        |
    | GND         | 6 (GND)          | ഗ്രൗണ്ട് - 0V                             |
    | VCC         | 4 (5V)           | 5V വൈദ്യുതി വിതരണം                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C സീരിയൽ ഡാറ്റ              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C സീരിയൽ ക്ലോക്ക്             |

    ![ജമ്പർ വയറുകൾ ഉപയോഗിച്ച് ArduCam-ലേക്ക് ബന്ധിപ്പിച്ച Wio Terminal](../../../../../translated_images/ml/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND, VCC കണക്ഷനുകൾ ArduCam-ന് 5V വൈദ്യുതി നൽകുന്നു. 3V-ൽ പ്രവർത്തിക്കുന്ന Grove സെൻസറുകളിൽ നിന്ന് വ്യത്യസ്തമായി, ഇത് 5V-ൽ പ്രവർത്തിക്കുന്നു. ഉപകരണത്തിന് വൈദ്യുതി നൽകുന്ന USB-C കണക്ഷനിൽ നിന്നാണ് ഈ വൈദ്യുതി നേരിട്ട് ലഭിക്കുന്നത്.

    > 💁 SPI കണക്ഷനായി, ArduCam-ലെ പിൻ ലേബലുകളും കോഡിൽ ഉപയോഗിക്കുന്ന Wio Terminal പിൻ പേരുകളും ഇപ്പോഴും പഴയ പേരിടൽ രീതിയാണ് പിന്തുടരുന്നത്. പിൻ പേരുകൾ കോഡിൽ ഉപയോഗിക്കുന്ന സന്ദർഭങ്ങളൊഴികെ, ഈ പാഠത്തിലെ നിർദ്ദേശങ്ങളിൽ പുതിയ പേരിടൽ രീതിയായിരിക്കും ഉപയോഗിക്കുക.

1. ഇപ്പോൾ Wio Terminal നിങ്ങളുടെ കമ്പ്യൂട്ടറുമായി ബന്ധിപ്പിക്കാം.

## ക്യാമറയുമായി ബന്ധിപ്പിക്കാൻ ഉപകരണം പ്രോഗ്രാം ചെയ്യുക

ഇപ്പോൾ ഘടിപ്പിച്ച ArduCAM ക്യാമറ ഉപയോഗിക്കുന്നതിന് Wio Terminal പ്രോഗ്രാം ചെയ്യാം.

### ചുമതല - ക്യാമറയുമായി ബന്ധിപ്പിക്കാൻ ഉപകരണം പ്രോഗ്രാം ചെയ്യുക

1. PlatformIO ഉപയോഗിച്ച് ഒരു പുതിയ Wio Terminal പ്രോജക്റ്റ് സൃഷ്ടിക്കുക. ഈ പ്രോജക്റ്റിന് `fruit-quality-detector`എന്ന് പേരിടുക. `setup` ഫംഗ്ഷനിൽ സീരിയൽ പോർട്ട് ക്രമീകരിക്കുന്നതിനുള്ള കോഡ് ചേർക്കുക.

1. WiFi-യിലേക്ക് കണക്റ്റ് ചെയ്യുന്നതിനുള്ള കോഡ് ചേർക്കുക. നിങ്ങളുടെ WiFi ക്രെഡൻഷ്യലുകൾ `config.h`എന്ന പേരുള്ള ഫയലിൽ ചേർക്കുക. ആവശ്യമായ ലൈബ്രറികൾ `platformio.ini` ഫയലിൽ ചേർക്കാൻ മറക്കരുത്.

1. ArduCam ലൈബ്രറി `platformio.ini` ഫയലിൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്യാവുന്ന Arduino ലൈബ്രറിയായി ലഭ്യമല്ല. പകരം, അവരുടെ GitHub പേജിൽ നിന്ന് സോഴ്‌സ് കോഡായി ഇൻസ്റ്റാൾ ചെയ്യണം. ഇത് ലഭിക്കാൻ ഇനിപ്പറയുന്നവയിൽ ഒന്ന് ചെയ്യാം:

    * റിപ്പോ ക്ലോൺ ചെയ്ത് [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * അല്ലെങ്കിൽ GitHub-ലെ റിപ്പോയിലേക്ക് പോയി [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) എന്നതിൽ നിന്ന് കോഡ് ZIP ഫയലായി ഡൗൺലോഡ് ചെയ്യുക. ഇത് **Code** ബട്ടൺ ഉപയോഗിച്ചാണ് ചെയ്യേണ്ടത്.

1. ഈ കോഡിൽ നിന്ന് `ArduCAM` ഫോൾഡർ മാത്രം മതി. ആ മുഴുവൻ ഫോൾഡറും നിങ്ങളുടെ പ്രോജക്റ്റിലെ `lib` ഫോൾഡറിലേക്ക് പകർത്തുക.

    > ⚠️ മുഴുവൻ ഫോൾഡറും പകർത്തണം. അപ്പോൾ കോഡ് `lib/ArduCam`എന്നിടത്തായിരിക്കും. `ArduCam` ഫോൾഡറിലെ ഉള്ളടക്കം മാത്രം `lib` ഫോൾഡറിലേക്ക് പകർത്തരുത്; പകരം മുഴുവൻ ഫോൾഡറും പകർത്തുക.

1. ArduCam ലൈബ്രറി കോഡ് പലതരം ക്യാമറകൾക്കായി പ്രവർത്തിക്കും. നിങ്ങൾ ഉപയോഗിക്കാൻ ആഗ്രഹിക്കുന്ന ക്യാമറയുടെ തരം കംപൈലർ ഫ്ലാഗുകൾ ഉപയോഗിച്ചാണ് ക്രമീകരിക്കുന്നത്. ഉപയോഗിക്കാത്ത ക്യാമറകൾക്കുള്ള കോഡ് നീക്കം ചെയ്യുന്നതിനാൽ, നിർമ്മിച്ച ലൈബ്രറി കഴിയുന്നത്ര ചെറുതായിരിക്കും. OV2640 ക്യാമറയ്ക്കായി ലൈബ്രറി ക്രമീകരിക്കാൻ, `platformio.ini` ഫയലിന്റെ അവസാനം താഴെപ്പറയുന്നവ ചേർക്കുക:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    ഇത് 2 കംപൈലർ ഫ്ലാഗുകൾ സജ്ജമാക്കുന്നു:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. ഒരു ഹെഡർ ഫയൽ `src` ഫോൾഡറിൽ ചേർത്ത് അതിന് `camera.h`എന്ന് പേരിടുക. ക്യാമറയുമായി ആശയവിനിമയം നടത്താനുള്ള കോഡ് ഇതിലുണ്ടാകും. ഈ ഫയലിൽ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    ArduCam ലൈബ്രറികൾ ഉപയോഗിച്ച് ക്യാമറ ക്രമീകരിക്കുകയും ആവശ്യമുള്ളപ്പോൾ SPI ബസ് വഴി ചിത്രങ്ങൾ എടുക്കുകയും ചെയ്യുന്ന ലോ-ലെവൽ കോഡാണിത്. ഈ കോഡ് ArduCam-ന് മാത്രമായി രൂപകൽപ്പന ചെയ്തതാണ്, അതിനാൽ ഇപ്പോൾ ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്നതിനെക്കുറിച്ച് വിഷമിക്കേണ്ടതില്ല.

1. ൽ, `main.cpp`മറ്റ് `include` സ്റ്റേറ്റ്‌മെന്റുകൾക്ക് താഴെ, ഈ പുതിയ ഫയൽ ഉൾപ്പെടുത്താനും ക്യാമറ ക്ലാസിന്റെ ഒരു ഇൻസ്റ്റൻസ് സൃഷ്ടിക്കാനുമുള്ള കോഡ് ചേർക്കുക:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    ഇത് `Camera` ചിത്രങ്ങൾ 640 × 480 റെസല്യൂഷനിൽ JPEG ഫയലുകളായി സംരക്ഷിക്കുന്ന ഒരു (പരമാവധി 3280x2464 വരെ)ഉയർന്ന റെസല്യൂഷനുകളും പിന്തുണയ്ക്കുന്നുണ്ടെങ്കിലും, ഇമേജ് ക്ലാസിഫയർ വളരെ ചെറിയ ചിത്രങ്ങളിലാണ് പ്രവർത്തിക്കുന്നത് (227x227) അതിനാൽ അതിലും വലിയ ചിത്രങ്ങൾ പകർത്തി അയയ്ക്കേണ്ടതില്ല.

1. ക്യാമറ സജ്ജീകരിക്കുന്ന ഒരു ഫംഗ്ഷൻ നിർവചിക്കാൻ, ഇതിന് താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    ഈ `setupCamera` ഫംഗ്ഷൻ ആദ്യം SPI ചിപ്പ് സെലക്ട് പിൻ (`PIN_SPI_SS`) ഹൈ ആയി ക്രമീകരിച്ച് Wio Terminal-നെ SPI കൺട്രോളറാക്കുന്നു. തുടർന്ന് I<sup>2</sup>C, SPI ബസുകൾ ആരംഭിക്കുന്നു. അവസാനം, ക്യാമറ സെൻസർ ക്രമീകരണങ്ങൾ സജ്ജമാക്കുകയും എല്ലാം ശരിയായി ബന്ധിപ്പിച്ചിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുകയും ചെയ്യുന്ന ക്യാമറ ക്ലാസ് ഇത് ആരംഭിക്കുന്നു.

1. ഈ ഫംഗ്ഷൻ `setup` ഫംഗ്ഷന്റെ അവസാനം വിളിക്കുക:

    ```cpp
    setupCamera();
    ```

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് അപ്‌ലോഡ് ചെയ്യുക; തുടർന്ന് സീരിയൽ മോണിറ്ററിലെ ഔട്ട്പുട്ട് പരിശോധിക്കുക. നിങ്ങൾക്ക് `Error setting up the camera!` എന്ന് കാണുന്നുണ്ടെങ്കിൽ, ArduCam-ലെ ശരിയായ പിന്നുകൾ Wio Terminal-ലെ ശരിയായ GPIO പിന്നുകളുമായി ബന്ധിപ്പിച്ചിട്ടുണ്ടെന്നും എല്ലാ ജമ്പർ കേബിളുകളും ശരിയായി ഘടിപ്പിച്ചിട്ടുണ്ടെന്നും ഉറപ്പാക്കാൻ വയറിംഗ് പരിശോധിക്കുക.

## ഒരു ചിത്രം പകർത്തുക

ഇപ്പോൾ ഒരു ബട്ടൺ അമർത്തുമ്പോൾ ചിത്രം പകർത്തുന്നതിനായി Wio Terminal പ്രോഗ്രാം ചെയ്യാം.

### ചുമതല - ഒരു ചിത്രം പകർത്തുക

1. മൈക്രോകൺട്രോളറുകൾ നിങ്ങളുടെ കോഡ് തുടർച്ചയായി പ്രവർത്തിപ്പിക്കുന്നതിനാൽ, ഒരു സെൻസറിനോട് പ്രതികരിക്കാതെ ഫോട്ടോ എടുക്കൽ പോലുള്ള പ്രവർത്തനം ആരംഭിക്കുക എളുപ്പമല്ല. Wio Terminal-ൽ ബട്ടണുകളുള്ളതിനാൽ, ബട്ടണുകളിലൊന്ന് അമർത്തുമ്പോൾ ക്യാമറ പ്രവർത്തിക്കുന്ന വിധത്തിൽ സജ്ജീകരിക്കാം. C ബട്ടൺ ക്രമീകരിക്കാൻ `setup` ഫംഗ്ഷന്റെ അവസാനം താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക (മുകളിലുള്ള മൂന്ന് ബട്ടണുകളിൽ, പവർ സ്വിച്ചിനോട് ഏറ്റവും അടുത്തുള്ള ബട്ടൺ).

    ![പവർ സ്വിച്ചിന് ഏറ്റവും അടുത്തുള്ള മുകളിലെ C ബട്ടൺ](../../../../../translated_images/ml/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    യുടെ മോഡ് `INPUT_PULLUP` ഒരു ഇൻപുട്ടിനെ അടിസ്ഥാനപരമായി വിപരീതമാക്കുന്നു. ഉദാഹരണത്തിന്, സാധാരണയായി ഒരു ബട്ടൺ അമർത്താത്തപ്പോൾ ലോ സിഗ്നലും അമർത്തുമ്പോൾ ഹൈ സിഗ്നലും അയയ്ക്കും. ഇത് `INPUT_PULLUP`ആയി സജ്ജമാക്കിയാൽ, അമർത്താത്തപ്പോൾ ഹൈ സിഗ്നലും അമർത്തുമ്പോൾ ലോ സിഗ്നലും അയയ്ക്കും.

1. ബട്ടൺ അമർത്തുന്നതിനോട് പ്രതികരിക്കുന്ന ഒരു ശൂന്യ ഫംഗ്ഷൻ `loop` ഫംഗ്ഷന് മുമ്പ് ചേർക്കുക:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. ബട്ടൺ അമർത്തുമ്പോൾ `loop` മെതഡിൽ ഈ ഫംഗ്ഷൻ വിളിക്കുക:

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

    ഈ കീ ബട്ടൺ അമർത്തിയിട്ടുണ്ടോ എന്ന് പരിശോധിക്കുന്നു. അമർത്തിയിട്ടുണ്ടെങ്കിൽ, `buttonPressed` ഫംഗ്ഷൻ വിളിക്കുകയും ലൂപ്പ് 2 സെക്കൻഡ് കാത്തിരിക്കുകയും ചെയ്യും. ബട്ടൺ വിട്ടയക്കാൻ സമയം നൽകുന്നതിനാണിത്; ഇതുവഴി ദീർഘനേരം അമർത്തുന്നത് രണ്ടുതവണയായി രേഖപ്പെടുത്തില്ല.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. താഴെപ്പറയുന്ന കോഡ് `buttonPressed` ഫംഗ്ഷനിൽ ചേർക്കുക:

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

    വിളിച്ച് ഈ കോഡ് ക്യാമറയിൽ ചിത്രമെടുക്കൽ ആരംഭിക്കുന്നു `startCapture`. ഡാറ്റ ആവശ്യപ്പെടുമ്പോൾ ക്യാമറ ഹാർഡ്‌വെയർ അത് തിരിച്ചുനൽകുന്ന രീതിയിലല്ല പ്രവർത്തിക്കുന്നത്. പകരം, ചിത്രമെടുക്കൽ ആരംഭിക്കാനുള്ള നിർദ്ദേശം അയയ്ക്കുന്നു; തുടർന്ന് ക്യാമറ പശ്ചാത്തലത്തിൽ ചിത്രം പകർത്തുകയും JPEG ആക്കി മാറ്റുകയും ക്യാമറയിലെത്തന്നെയുള്ള പ്രാദേശിക ബഫറിൽ സൂക്ഷിക്കുകയും ചെയ്യും. തുടർന്ന് `captureReady` വിളി ചിത്രമെടുക്കൽ പൂർത്തിയായോ എന്ന് പരിശോധിക്കുന്നു.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് അപ്‌ലോഡ് ചെയ്യുക; സീരിയൽ മോണിറ്ററിലെ ഔട്ട്പുട്ട് പരിശോധിക്കുക. C ബട്ടൺ അമർത്തുമ്പോഴെല്ലാം ഒരു ചിത്രം പകർത്തുകയും അതിന്റെ വലുപ്പം സീരിയൽ മോണിറ്ററിലേക്ക് അയയ്ക്കപ്പെടുകയും ചെയ്യും.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    ഓരോ ചിത്രത്തിന്റെയും വലുപ്പം വ്യത്യസ്തമായിരിക്കും. അവ JPEG ആയി കംപ്രസ് ചെയ്യപ്പെടുന്നു; ഒരു നിശ്ചിത റെസല്യൂഷനിലുള്ള JPEG ഫയലിന്റെ വലുപ്പം ചിത്രത്തിലുള്ള ഉള്ളടക്കത്തെ ആശ്രയിച്ചിരിക്കും.

> 💁 ഈ കോഡ് [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) ഫോൾഡറിൽ കണ്ടെത്താം.

😀 Wio Terminal ഉപയോഗിച്ച് നിങ്ങൾ വിജയകരമായി ചിത്രങ്ങൾ പകർത്തി.

## ഐച്ഛികം - SD കാർഡ് ഉപയോഗിച്ച് ക്യാമറ ചിത്രങ്ങൾ പരിശോധിക്കുക

ക്യാമറ പകർത്തിയ ചിത്രങ്ങൾ കാണാനുള്ള ഏറ്റവും എളുപ്പവഴി, അവ Wio Terminal-ലെ SD കാർഡിൽ എഴുതിയശേഷം കമ്പ്യൂട്ടറിൽ കാണുന്നതാണ്. നിങ്ങളുടെ കൈവശം ഉപയോഗിക്കാത്ത microSD കാർഡും കമ്പ്യൂട്ടറിൽ microSD കാർഡ് സ്ലോട്ടോ അഡാപ്റ്ററോ ഉണ്ടെങ്കിൽ ഈ ഘട്ടം ചെയ്യുക.

Wio Terminal പരമാവധി 16GB വലുപ്പമുള്ള microSD കാർഡുകളെ മാത്രമേ പിന്തുണയ്ക്കൂ. അതിലും വലിയ SD കാർഡ് ഉണ്ടെങ്കിൽ അത് പ്രവർത്തിക്കില്ല.

### ചുമതല - SD കാർഡ് ഉപയോഗിച്ച് ക്യാമറ ചിത്രങ്ങൾ പരിശോധിക്കുക

1. നിങ്ങളുടെ കമ്പ്യൂട്ടറിലെ അനുയോജ്യമായ ആപ്ലിക്കേഷനുകൾ ഉപയോഗിച്ച് microSD കാർഡ് FAT32 അല്ലെങ്കിൽ exFAT ആയി ഫോർമാറ്റ് ചെയ്യുക (macOS-ൽ Disk Utility, Windows-ൽ File Explorer, അല്ലെങ്കിൽ Linux-ൽ കമാൻഡ് ലൈൻ ടൂളുകൾ ഉപയോഗിക്കുക)

1. പവർ സ്വിച്ചിന് തൊട്ടുതാഴെയുള്ള സ്ലോട്ടിൽ microSD കാർഡ് ഇടുക. ക്ലിക്ക് ചെയ്ത് സ്ഥാനത്ത് ഉറച്ചുനിൽക്കുന്നതുവരെ മുഴുവനായി അകത്തേക്ക് കയറ്റുക. നഖമോ നേർത്ത ഉപകരണമോ ഉപയോഗിച്ച് അമർത്തേണ്ടിവന്നേക്കാം.

1. താഴെപ്പറയുന്ന include സ്റ്റേറ്റ്‌മെന്റുകൾ `main.cpp` ഫയലിന്റെ മുകളിൽ ചേർക്കുക:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. താഴെപ്പറയുന്ന ഫംഗ്ഷൻ `setup` ഫംഗ്ഷന് മുമ്പ് ചേർക്കുക:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    ഇത് SPI ബസ് ഉപയോഗിച്ച് SD കാർഡ് ക്രമീകരിക്കുന്നു.

1. ഇത് `setup` ഫംഗ്ഷനിൽ നിന്ന് വിളിക്കുക:

    ```cpp
    setupSDCard();
    ```

1. താഴെപ്പറയുന്ന കോഡ് `buttonPressed` ഫംഗ്ഷന് മുകളിൽ ചേർക്കുക:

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

    ഫയലുകളുടെ എണ്ണം സൂക്ഷിക്കുന്ന ഒരു ഗ്ലോബൽ വേരിയബിളാണ് ഇത് നിർവചിക്കുന്നത്. ഒന്നിലധികം ചിത്രങ്ങൾ പകർത്തുമ്പോൾ ഫയൽ പേരുകളിൽ ക്രമമായി എണ്ണം കൂട്ടാൻ ഇത് ഉപയോഗിക്കുന്നു - `1.jpg`, `2.jpg` അങ്ങനെ തുടരും.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. വിളിക്കുക `saveToSDCard` ഫംഗ്ഷനിൽ നിന്ന് `buttonPressed` ഫംഗ്ഷൻ. ഈ വിളി **മുമ്പ്** ബഫർ ഇല്ലാതാക്കണം:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് അപ്‌ലോഡ് ചെയ്യുക; സീരിയൽ മോണിറ്ററിലെ ഔട്ട്പുട്ട് പരിശോധിക്കുക. C ബട്ടൺ അമർത്തുമ്പോഴെല്ലാം ഒരു ചിത്രം പകർത്തി SD കാർഡിൽ സംരക്ഷിക്കും.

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

1. microSD കാർഡിന്റെ വൈദ്യുതി ഓഫ് ചെയ്ത്, കാർഡ് അല്പം അകത്തേക്ക് അമർത്തി വിട്ട് പുറത്തെടുക്കുക; അപ്പോൾ അത് പുറത്തേക്ക് തള്ളിവരും. ഇതിനായി നേർത്ത ഉപകരണം ഉപയോഗിക്കേണ്ടിവന്നേക്കാം. ചിത്രങ്ങൾ കാണാൻ microSD കാർഡ് കമ്പ്യൂട്ടറിൽ ഇടുക.

    ![ArduCam ഉപയോഗിച്ച് പകർത്തിയ വാഴപ്പഴത്തിന്റെ ചിത്രം](../../../../../translated_images/ml/banana-arducam.be1b32d4267a8194.webp)

    > 💁 ക്യാമറയുടെ വൈറ്റ് ബാലൻസ് ക്രമീകരിക്കാൻ ഏതാനും ചിത്രങ്ങൾ പകർത്തേണ്ടിവന്നേക്കാം. പകർത്തിയ ചിത്രങ്ങളുടെ നിറം നോക്കിയാൽ ഇത് മനസ്സിലാകും; ആദ്യത്തെ കുറച്ച് ചിത്രങ്ങളുടെ നിറം ശരിയായിരിക്കണമെന്നില്ല. ഇത് പരിഹരിക്കാൻ, `setup` ഫംഗ്ഷനിൽ അവഗണിക്കുന്ന ഏതാനും ചിത്രങ്ങൾ പകർത്താൻ കോഡ് മാറ്റാം.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
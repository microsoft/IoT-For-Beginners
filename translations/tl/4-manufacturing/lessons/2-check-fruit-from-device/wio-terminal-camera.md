# Kumuha ng larawan - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng camera sa iyong Wio Terminal at kukuha ka ng mga larawan gamit ito.

## Hardware

Nangangailangan ng camera ang Wio Terminal.

Ang gagamitin mong camera ay isang [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Isa itong 2-megapixel na camera na nakabatay sa image sensor na OV2640. Nakikipag-ugnayan ito sa pamamagitan ng SPI interface upang kumuha ng mga larawan, at gumagamit ng I<sup>2</sup>C upang i-configure ang sensor.

## Ikonekta ang camera

Walang Grove socket ang ArduCam; sa halip, kumokonekta ito sa mga SPI at I<sup>2</sup>C bus sa pamamagitan ng mga GPIO pin ng Wio Terminal.

### Gawain - ikonekta ang camera

Ikonekta ang camera.

![Isang ArduCam sensor](../../../../../translated_images/tl/arducam.20e4e4cbb2682965.webp)

1. Kailangang ikonekta ang mga pin sa ilalim ng ArduCam sa mga GPIO pin ng Wio Terminal. Para mas madaling mahanap ang mga tamang pin, ikabit sa paligid ng mga pin ang sticker ng GPIO pin na kasama ng Wio Terminal:

    ![Wio Terminal na may nakakabit na sticker ng GPIO pin](../../../../../translated_images/tl/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Gumamit ng mga jumper wire para gawin ang mga sumusunod na koneksyon:

    | Pin ng ArduCAM | Pin ng Wio Terminal | Paglalarawan                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Pagpili ng SPI chip                         |
    | MOSI        | 19 (SPI_MOSI)    | Output ng SPI controller, input ng peripheral |
    | MISO        | 21 (SPI_MISO)    | Input ng SPI controller, output ng peripheral |
    | SCK         | 23 (SPI_SCLK)    | Serial clock ng SPI                        |
    | GND         | 6 (GND)          | Ground - 0V                             |
    | VCC         | 4 (5V)           | Suplay ng kuryenteng 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C serial data              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C serial clock             |

    ![Wio Terminal na nakakonekta sa ArduCam gamit ang mga jumper wire](../../../../../translated_images/tl/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Nagbibigay ang mga koneksyon ng GND at VCC ng 5V na suplay ng kuryente sa ArduCam. Gumagana ito sa 5V, hindi tulad ng mga Grove sensor na gumagana sa 3V. Direktang nagmumula ang kuryenteng ito sa koneksyong USB-C na nagpapagana sa device.

    > 💁 Para sa koneksyong SPI, gumagamit pa rin ang mga label ng pin sa ArduCam at ang mga pangalan ng pin ng Wio Terminal na ginagamit sa code ng lumang kombensyon sa pagpapangalan. Gagamitin sa mga tagubilin sa araling ito ang bagong kombensyon sa pagpapangalan, maliban kapag ginagamit ang mga pangalan ng pin sa code.

1. Maaari mo nang ikonekta ang Wio Terminal sa iyong computer.

## I-program ang device para kumonekta sa camera

Maaari nang i-program ang Wio Terminal para gamitin ang nakakabit na ArduCAM camera.

### Gawain - i-program ang device para kumonekta sa camera

1. Gumawa ng bagong-bagong proyekto ng Wio Terminal gamit ang PlatformIO. Pangalanan ang proyektong ito `fruit-quality-detector`. Magdagdag ng code sa `setup` function para i-configure ang serial port.

1. Magdagdag ng code para kumonekta sa WiFi, at ilagay ang mga kredensyal mo sa WiFi sa isang file na pinangalanang `config.h`. Huwag kalimutang idagdag ang mga kinakailangang library sa `platformio.ini` file.

1. Hindi available ang ArduCam library bilang Arduino library na maaaring i-install mula sa `platformio.ini` file. Sa halip, kailangang i-install ito mula sa source sa GitHub page nila. Makukuha mo ito sa alinman sa mga paraang ito:

    * I-clone ang repo mula sa [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Pumunta sa repo sa GitHub sa [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) at i-download ang code bilang zip mula sa **Code** na button

1. Ang `ArduCAM` folder lang mula sa code na ito ang kailangan mo. Kopyahin ang buong folder papunta sa `lib` folder sa iyong proyekto.

    > ⚠️ Kailangang kopyahin ang buong folder, para mapunta ang code sa `lib/ArduCam`. Huwag kopyahin lang ang laman ng `ArduCam` folder papunta sa `lib` folder; kopyahin ang buong folder.

1. Gumagana ang code ng ArduCam library para sa iba’t ibang uri ng camera. Kino-configure ang uri ng camera na gusto mong gamitin sa pamamagitan ng mga compiler flag—dahil dito, nagiging kasingliit hangga’t maaari ang binuong library sa pamamagitan ng pag-aalis ng code para sa mga camera na hindi mo ginagamit. Para i-configure ang library para sa OV2640 camera, idagdag ang sumusunod sa dulo ng `platformio.ini` file:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Nagtatakda ito ng 2 compiler flag:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Magdagdag ng header file sa `src` folder na pinangalanang `camera.h`. Maglalaman ito ng code para makipag-ugnayan sa camera. Idagdag ang sumusunod na code sa file na ito:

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

    Mababang antas na code ito na nagko-configure sa camera gamit ang mga ArduCam library at kumukuha ng mga larawan kapag kinakailangan gamit ang SPI bus. Partikular ang code na ito sa ArduCam, kaya hindi mo kailangang alalahanin kung paano ito gumagana sa ngayon.

1. Sa `main.cpp`, idagdag ang sumusunod na code sa ilalim ng iba pang `include` statement para maisama ang bagong file na ito at makagawa ng instance ng camera class:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Lumilikha ito ng `Camera` na nagse-save ng mga larawan bilang JPEG na may resolusyong 640 by 480. Bagama’t sinusuportahan ang mas matataas na resolusyon (hanggang 3280x2464), gumagana ang image classifier sa mas maliliit na larawan (227x227) kaya hindi kailangang kumuha at magpadala ng mas malalaking larawan.

1. Idagdag sa ibaba nito ang sumusunod na code para magtakda ng function na magse-set up sa camera:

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

    Ang `setupCamera` function na ito ay nagsisimula sa pag-configure sa SPI chip select pin (`PIN_SPI_SS`) bilang high, kaya nagiging SPI controller ang Wio Terminal. Pagkatapos, sinisimulan nito ang mga I<sup>2</sup>C at SPI bus. Panghuli, sinisimulan nito ang camera class na nagko-configure sa mga setting ng camera sensor at tinitiyak na nakakabit nang tama ang lahat.

1. Tawagin ang function na ito sa dulo ng `setup` function:

    ```cpp
    setupCamera();
    ```

1. Buuin at i-upload ang code na ito, at tingnan ang output sa serial monitor. Kung makita mo ang `Error setting up the camera!` suriin ang pagkakakabit ng mga wire para matiyak na nakakonekta ang lahat ng cable sa tamang mga pin ng ArduCam at sa tamang mga GPIO pin ng Wio Terminal, at maayos ang pagkakakabit ng lahat ng jumper cable.

## Kumuha ng larawan

Maaari nang i-program ang Wio Terminal para kumuha ng larawan kapag pinindot ang isang button.

### Gawain - kumuha ng larawan

1. Patuloy na pinapatakbo ng mga microcontroller ang iyong code, kaya hindi madaling magpasimula ng isang bagay gaya ng pagkuha ng larawan nang hindi tumutugon sa isang sensor. May mga button ang Wio Terminal, kaya maaaring i-set up ang camera para mapagana ng isa sa mga button. Idagdag ang sumusunod na code sa dulo ng `setup` function para i-configure ang C button (isa sa tatlong button sa itaas, ang pinakamalapit sa power switch).

    ![Ang C button sa itaas na pinakamalapit sa power switch](../../../../../translated_images/tl/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Ang mode na `INPUT_PULLUP` ay karaniwang binabaligtad ang input. Halimbawa, karaniwang nagpapadala ang isang button ng low signal kapag hindi pinindot, at high signal kapag pinindot. Kapag nakatakda ito sa `INPUT_PULLUP`, high signal ang ipinapadala nito kapag hindi pinindot, at low signal kapag pinindot.

1. Magdagdag ng walang-lamang function para tumugon sa pagpindot sa button bago ang `loop` function:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Tawagin ang function na ito sa `loop` method kapag pinindot ang button:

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

    Sinusuri ng key na ito kung pinindot ang button. Kapag pinindot ito, tatawagin ang `buttonPressed` function, at maghihintay ang loop nang 2 segundo. Nagbibigay ito ng oras para bitawan ang button upang hindi maituring na dalawang pagpindot ang mahabang pagpindot.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Idagdag ang sumusunod na code sa `buttonPressed` function:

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

    Sinisimulan ng code na ito ang pagkuha ng larawan sa pamamagitan ng pagtawag sa `startCapture`. Hindi gumagana ang hardware ng camera sa pamamagitan ng pagbabalik ng data kapag hiniling mo ito. Sa halip, nagpapadala ka ng tagubilin para simulan ang pagkuha, at kumukuha ng larawan ang camera sa background, kino-convert ito sa JPEG at iniimbak sa lokal na buffer mismo sa camera. Sinusuri naman ng tawag na `captureReady` kung tapos na ang pagkuha ng larawan.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Buuin at i-upload ang code na ito, at tingnan ang output sa serial monitor. Sa tuwing pipindutin mo ang C button, kukuha ng larawan at makikita mo sa serial monitor ang laki ng larawan.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Magkakaiba ang laki ng mga larawan. Kino-compress ang mga ito bilang JPEG, at nakadepende sa nilalaman ng larawan ang laki ng JPEG file para sa isang partikular na resolusyon.

> 💁 Makikita mo ang code na ito sa folder na [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Matagumpay kang nakakuha ng mga larawan gamit ang Wio Terminal mo.

## Opsyonal - tiyakin ang mga larawan mula sa camera gamit ang SD card

Ang pinakamadaling paraan para makita ang mga larawang nakunan ng camera ay isulat ang mga ito sa SD card sa Wio Terminal at pagkatapos ay tingnan ang mga ito sa computer mo. Gawin ang hakbang na ito kung mayroon kang ekstrang microSD card at socket para sa microSD card sa computer mo, o kaya ay adapter.

Mga microSD card na hanggang 16GB lang ang sinusuportahan ng Wio Terminal. Kung mas malaki ang SD card mo, hindi ito gagana.

### Gawain - tiyakin ang mga larawan mula sa camera gamit ang SD card

1. I-format ang microSD card bilang FAT32 o exFAT gamit ang naaangkop na application sa computer mo (Disk Utility sa macOS, File Explorer sa Windows, o mga command-line tool sa Linux)

1. Ipasok ang microSD card sa socket sa ibaba mismo ng power switch. Itulak ito hanggang makarinig ka ng click at manatili ito sa puwesto. Maaaring kailanganin mong itulak ito gamit ang kuko o manipis na kasangkapan.

1. Idagdag ang sumusunod na include statement sa itaas ng `main.cpp` file:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Idagdag ang sumusunod na function bago ang `setup` function:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Kino-configure nito ang SD card gamit ang SPI bus.

1. Tawagin ito mula sa `setup` function:

    ```cpp
    setupSDCard();
    ```

1. Idagdag ang sumusunod na code sa itaas ng `buttonPressed` function:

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

    Nagtatakda ito ng global variable para sa bilang ng mga file. Ginagamit ito sa mga pangalan ng image file para makakuha ng maraming larawan na may sunod-sunod na pangalan ng file - `1.jpg`, `2.jpg` at iba pa.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Tawagin ang `saveToSDCard` function mula sa `buttonPressed` function. Dapat **bago** mabura ang buffer ang pagtawag dito:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Buuin at i-upload ang code na ito, at tingnan ang output sa serial monitor. Sa tuwing pipindutin mo ang C button, kukuha ng larawan at ise-save ito sa SD card.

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

1. I-off ang power ng microSD card at alisin ito sa pamamagitan ng bahagyang pagtulak at pagbitiw dito; lalabas ito. Maaaring kailanganin mong gumamit ng manipis na kasangkapan. Isaksak ang microSD card sa computer mo para makita ang mga larawan.

    ![Larawan ng saging na nakunan gamit ang ArduCam](../../../../../translated_images/tl/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Maaaring mangailangan ng ilang larawan bago makapag-adjust ang white balance ng camera. Mapapansin mo ito sa kulay ng mga nakuhang larawan; maaaring hindi tama ang kulay ng mga unang larawan. Maaari mo itong ayusin sa pamamagitan ng pagbabago sa code para kumuha ng ilang larawang hindi gagamitin sa `setup` function.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
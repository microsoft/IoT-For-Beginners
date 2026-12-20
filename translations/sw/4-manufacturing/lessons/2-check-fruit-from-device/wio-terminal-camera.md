# Piga picha - Wio Terminal

Katika sehemu hii ya somo, utaongeza kamera kwenye Wio Terminal yako na kupiga picha ukitumia kamera hiyo.

## Vifaa

Wio Terminal inahitaji kamera.

Kamera utakayotumia ni [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Hii ni kamera ya megapikseli 2 inayotumia kitambuzi cha picha cha OV2640. Huwasiliana kupitia kiolesura cha SPI ili kupiga picha, na hutumia I<sup>2</sup>C kusanidi kitambuzi.

## Unganisha kamera

ArduCam haina soketi ya Grove; badala yake huunganishwa kwenye mabasi ya SPI na I<sup>2</sup>C kupitia pini za GPIO za Wio Terminal.

### Kazi - unganisha kamera

Unganisha kamera.

![Kitambuzi cha ArduCam](../../../../../translated_images/sw/arducam.20e4e4cbb2682965.webp)

1. Pini zilizo chini ya ArduCam zinahitaji kuunganishwa na pini za GPIO za Wio Terminal. Ili iwe rahisi kupata pini sahihi, bandika kibandiko cha pini za GPIO kilichokuja na Wio Terminal kuzunguka pini hizo:

    ![Wio Terminal ikiwa na kibandiko cha pini za GPIO](../../../../../translated_images/sw/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Kwa kutumia waya za jumper, unganisha kama ifuatavyo:

    | Pini ya ArduCAM | Pini ya Wio Terminal | Maelezo                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Uteuzi wa Chip ya SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Matokeo ya Kidhibiti cha SPI, Ingizo la Kifaa Pembeni |
    | MISO        | 21 (SPI_MISO)    | Ingizo la Kidhibiti cha SPI, Matokeo ya Kifaa Pembeni |
    | SCK         | 23 (SPI_SCLK)    | Saa ya Mfululizo ya SPI                        |
    | GND         | 6 (GND)          | Ardhi - 0V                             |
    | VCC         | 4 (5V)           | Ugavi wa umeme wa 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Data ya Mfululizo              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Saa ya Mfululizo             |

    ![Wio Terminal imeunganishwa na ArduCam kwa kutumia waya za jumper](../../../../../translated_images/sw/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Miunganisho ya GND na VCC hutoa ugavi wa umeme wa 5V kwa ArduCam. Hufanya kazi kwa 5V, tofauti na vitambuzi vya Grove vinavyofanya kazi kwa 3V. Umeme huu hutoka moja kwa moja kwenye muunganisho wa USB-C unaowasha kifaa.

    > 💁 Kwa muunganisho wa SPI, lebo za pini kwenye ArduCam na majina ya pini za Wio Terminal yanayotumika kwenye msimbo bado hutumia mfumo wa zamani wa majina. Maelekezo katika somo hili yatatumia mfumo mpya wa majina, isipokuwa pale majina ya pini yanapotumika kwenye msimbo.

1. Sasa unaweza kuunganisha Wio Terminal kwenye kompyuta yako.

## Panga kifaa ili kiunganishwe na kamera

Sasa Wio Terminal inaweza kupangiwa kutumia kamera ya ArduCAM iliyounganishwa.

### Kazi - panga kifaa ili kiunganishwe na kamera

1. Unda mradi mpya kabisa wa Wio Terminal kwa kutumia PlatformIO. Upe mradi huu jina `fruit-quality-detector`. Ongeza msimbo kwenye `setup` kazi ili kusanidi mlango wa mfululizo.

1. Ongeza msimbo wa kuunganisha kwenye WiFi, ukiweka taarifa zako za kuingia kwenye WiFi katika faili inayoitwa `config.h`. Usisahau kuongeza maktaba zinazohitajika kwenye faili ya `platformio.ini` .

1. Maktaba ya ArduCam haipatikani kama maktaba ya Arduino inayoweza kusakinishwa kutoka kwenye faili ya `platformio.ini` . Badala yake, inahitaji kusakinishwa kutoka kwenye msimbo wake wa chanzo kwenye ukurasa wao wa GitHub. Unaweza kuipata kwa njia mojawapo kati ya hizi:

    * Klonisha hazina kutoka [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Nenda kwenye hazina kwenye GitHub kupitia [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) na upakue msimbo kama faili ya zip kwa kubofya kitufe cha **Code** .

1. Unahitaji tu folda ya `ArduCAM` kutoka kwenye msimbo huu. Nakili folda nzima ndani ya folda ya `lib` ya mradi wako.

    > ⚠️ Lazima unakili folda nzima, ili msimbo uwe ndani ya `lib/ArduCam`. Usinakili tu yaliyomo kwenye folda ya `ArduCam` ndani ya folda ya `lib` ; nakili folda nzima.

1. Msimbo wa maktaba ya ArduCam hufanya kazi na aina nyingi za kamera. Aina ya kamera unayotaka kutumia husanidiwa kwa kutumia alama za mkusanyaji - hii huifanya maktaba iliyojengwa iwe ndogo kadiri iwezekanavyo kwa kuondoa msimbo wa kamera ambazo hutumii. Ili kusanidi maktaba kwa kamera ya OV2640, ongeza yafuatayo mwishoni mwa faili ya `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Hii huweka alama 2 za mkusanyaji:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Ongeza faili ya kichwa kwenye folda ya `src` inayoitwa `camera.h`. Faili hii itakuwa na msimbo wa kuwasiliana na kamera. Ongeza msimbo ufuatao kwenye faili hii:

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

    Huu ni msimbo wa kiwango cha chini unaosanidi kamera kwa kutumia maktaba za ArduCam, na kutoa picha inapohitajika kwa kutumia basi la SPI. Msimbo huu ni mahususi sana kwa ArduCam, kwa hiyo huhitaji kuwa na wasiwasi kuhusu jinsi unavyofanya kazi kwa sasa.

1. Katika `main.cpp`, ongeza msimbo ufuatao chini ya kauli nyingine za `include` ili kujumuisha faili hii mpya na kuunda mfano wa darasa la kamera:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Hii huunda `Camera` inayohifadhi picha kama JPEG zenye ubora wa pikseli 640 kwa 480. Ingawa ubora wa juu zaidi unaauniwa (hadi 3280x2464), kitenganishi cha picha hufanya kazi kwa picha ndogo zaidi (227x227) kwa hiyo hakuna haja ya kupiga na kutuma picha kubwa zaidi.

1. Ongeza msimbo ufuatao chini ya huu ili kufafanua kazi ya kusanidi kamera:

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

    Kazi hii ya `setupCamera` huanza kwa kusanidi pini ya uteuzi wa chip ya SPI (`PIN_SPI_SS`) iwe ya juu, na kuifanya Wio Terminal kuwa kidhibiti cha SPI. Kisha huanzisha mabasi ya I<sup>2</sup>C na SPI. Hatimaye, huanzisha darasa la kamera linalosanidi mipangilio ya kitambuzi cha kamera na kuhakikisha kuwa kila kitu kimeunganishwa ipasavyo.

1. Iite kazi hii mwishoni mwa kazi ya `setup` :

    ```cpp
    setupCamera();
    ```

1. Jenga na pakia msimbo huu, kisha uangalie matokeo kwenye kifuatiliaji cha mfululizo. Ukiona `Error setting up the camera!` basi kagua nyaya ili kuhakikisha kuwa kila kebo imeunganisha pini sahihi kwenye ArduCam na pini sahihi za GPIO kwenye Wio Terminal, na kwamba nyaya zote za jumper zimechomekwa vizuri.

## Piga picha

Sasa Wio Terminal inaweza kupangiwa kupiga picha kitufe kinapobonyezwa.

### Kazi - piga picha

1. Vidhibiti vidogo huendesha msimbo wako mfululizo, kwa hiyo si rahisi kuanzisha jambo kama kupiga picha bila kuitikia kitambuzi. Wio Terminal ina vitufe, kwa hiyo kamera inaweza kusanidiwa ianzishwe na mojawapo ya vitufe. Ongeza msimbo ufuatao mwishoni mwa kazi ya `setup` ili kusanidi kitufe cha C (mojawapo ya vitufe vitatu vilivyo juu, kilicho karibu zaidi na swichi ya umeme).

    ![Kitufe cha C kilicho juu, karibu zaidi na swichi ya umeme](../../../../../translated_images/sw/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Hali ya `INPUT_PULLUP` hubadilisha kinyume cha ingizo. Kwa mfano, kwa kawaida kitufe hutuma ishara ya chini kisipobonyezwa na ishara ya juu kinapobonyezwa. Hali ikiwa `INPUT_PULLUP`, hutuma ishara ya juu kisipobonyezwa na ishara ya chini kinapobonyezwa.

1. Ongeza kazi tupu ya kuitikia kubonyezwa kwa kitufe kabla ya kazi ya `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Iite kazi hii katika mbinu ya `loop` kitufe kinapobonyezwa:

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

    Kibonyezo hiki hukagua kama kitufe kimebonyezwa. Ikiwa kimebonyezwa, kazi ya `buttonPressed` huitwa, na kitanzi husitishwa kwa sekunde 2. Hii hutoa muda wa kuachia kitufe ili kubonyeza kwa muda mrefu kusihesabiwe mara mbili.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Ongeza msimbo ufuatao kwenye kazi ya `buttonPressed` :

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

    Msimbo huu huanza kunasa picha kwa kuita `startCapture`. Vifaa vya kamera havifanyi kazi kwa kurudisha data unapoiomba; badala yake, unatuma agizo la kuanza kunasa, kisha kamera hufanya kazi chinichini ili kunasa picha, kuigeuza kuwa JPEG na kuihifadhi kwenye bafa ya ndani ya kamera yenyewe. Kisha wito wa `captureReady` hukagua kama kunasa picha kumekamilika.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Jenga na pakia msimbo huu, kisha uangalie matokeo kwenye kifuatiliaji cha mfululizo. Kila unapobonyeza kitufe cha C, picha itanaswa na utaona ukubwa wa picha ukitumwa kwenye kifuatiliaji cha mfululizo.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Picha tofauti zitakuwa na ukubwa tofauti. Huhifadhiwa zikiwa zimebanwa kama JPEG, na ukubwa wa faili ya JPEG kwa ubora fulani hutegemea kilichomo kwenye picha.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Umefanikiwa kupiga picha kwa kutumia Wio Terminal yako.

## Hiari - thibitisha picha za kamera ukitumia kadi ya SD

Njia rahisi zaidi ya kuona picha zilizonaswa na kamera ni kuziandika kwenye kadi ya SD iliyo kwenye Wio Terminal, kisha kuzitazama kwenye kompyuta yako. Fanya hatua hii ikiwa una kadi ya ziada ya microSD na kompyuta yako ina soketi ya kadi ya microSD au adapta.

Wio Terminal inaunga mkono kadi za microSD zenye ukubwa wa hadi 16GB pekee. Ikiwa una kadi kubwa zaidi ya SD, haitafanya kazi.

### Kazi - thibitisha picha za kamera ukitumia kadi ya SD

1. Fomati kadi ya microSD kuwa FAT32 au exFAT ukitumia programu husika kwenye kompyuta yako (Disk Utility kwenye macOS, File Explorer kwenye Windows, au zana za mstari wa amri kwenye Linux)

1. Ingiza kadi ya microSD kwenye soketi iliyo chini kidogo ya swichi ya umeme. Hakikisha imeingia kabisa hadi ibonye na ibaki mahali pake; huenda ukahitaji kuisukuma kwa kucha au kifaa chembamba.

1. Ongeza kauli zifuatazo za include juu ya faili ya `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Ongeza kazi ifuatayo kabla ya kazi ya `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Hii husanidi kadi ya SD kwa kutumia basi la SPI.

1. Iite kazi hii kutoka kwenye kazi ya `setup` :

    ```cpp
    setupSDCard();
    ```

1. Ongeza msimbo ufuatao juu ya kazi ya `buttonPressed` :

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

    Hii hufafanua kigeu cha kimataifa cha kuhesabu faili. Kigeu hiki hutumika kwa majina ya faili za picha ili picha nyingi ziweze kunaswa kwa majina ya faili yanayoongezeka - `1.jpg`, `2.jpg` na kuendelea.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Ite kazi ya `saveToSDCard` kutoka kwenye kazi ya `buttonPressed` . Wito huo unapaswa kuwa **kabla** ya kufuta bafa:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Jenga na pakia msimbo huu, kisha uangalie matokeo kwenye kifuatiliaji cha mfululizo. Kila unapobonyeza kitufe cha C, picha itanasa na kuhifadhiwa kwenye kadi ya SD.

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

1. Zima umeme wa kadi ya microSD na uitoe kwa kuisukuma ndani kidogo kisha kuiachilia; itatokeza nje. Huenda ukahitaji kutumia kifaa chembamba kufanya hivyo. Chomeka kadi ya microSD kwenye kompyuta yako ili kutazama picha.

    ![Picha ya ndizi iliyonaswa kwa kutumia ArduCam](../../../../../translated_images/sw/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Huenda kamera ikahitaji kupiga picha kadhaa ili kurekebisha usawazishaji mweupe. Utatambua hili kutokana na rangi ya picha zilizonaswa; picha chache za kwanza zinaweza kuwa na rangi isiyo sahihi. Unaweza kurekebisha hili kila wakati kwa kubadilisha msimbo ili kupiga picha chache ambazo hazitatumika katika kazi ya `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
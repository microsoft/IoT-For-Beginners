# Pildi jäädvustamine – Wio Terminal

Selles õppetunni osas lisate Wio Terminalile kaamera ja jäädvustate sellega pilte.

## Riistvara

Wio Terminal vajab kaamerat.

Kasutatav kaamera on [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). See on 2-megapiksline kaamera, mis põhineb OV2640 pildisensoril. Piltide jäädvustamiseks suhtleb see SPI-liidese kaudu ja kasutab I<sup>2</sup>C-d sensori seadistamiseks.

## Kaamera ühendamine

ArduCam-il pole Grove'i pesa, vaid see ühendub nii SPI- kui ka I<sup>2</sup>C-siinidega Wio Terminali GPIO-viikude kaudu.

### Ülesanne – ühenda kaamera

Ühenda kaamera.

![ArduCami sensor](../../../../../translated_images/et/arducam.20e4e4cbb2682965.webp)

1. ArduCami põhjal olevad viigud tuleb ühendada Wio Terminali GPIO-viikudega. Õigete viikude leidmise hõlbustamiseks kinnita Wio Terminaliga kaasas olev GPIO-viikude kleebis viikude ümber:

    ![GPIO-viikude kleebisega Wio Terminal](../../../../../translated_images/et/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Ühenda juhtmed järgmiselt:

    | ArduCAM-i viik | Wio Terminali viik | Kirjeldus                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI kiibi valik                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-kontrolleri väljund, välisseadme sisend |
    | MISO        | 21 (SPI_MISO)    | SPI-kontrolleri sisend, välisseadme väljund |
    | SCK         | 23 (SPI_SCLK)    | SPI jadakell                        |
    | GND         | 6 (GND)          | Maandus – 0 V                             |
    | VCC         | 4 (5V)           | 5 V toiteallikas                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C jadaandmed              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C jadakell             |

    ![Hüppaja juhtmetega ArduCamiga ühendatud Wio Terminal](../../../../../translated_images/et/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND- ja VCC-ühendused varustavad ArduCami 5 V toitega. See töötab 5 V pingel, erinevalt Grove'i sensoritest, mis töötavad 3 V pingel. Toide tuleb otse USB-C-ühendusest, mis seadet toidab.

    > 💁 SPI-ühenduse puhul kasutavad ArduCami viikude sildid ja koodis kasutatavad Wio Terminali viikude nimed endiselt vana nimetust. Selles õppetunnis kasutatakse uut nimetust, välja arvatud juhul, kui viikude nimesid kasutatakse koodis.

1. Nüüd saad Wio Terminali arvutiga ühendada.

## Seadme programmeerimine kaameraga ühenduse loomiseks

Nüüd saab Wio Terminali programmeerida ühendatud ArduCAM-kaamerat kasutama.

### Ülesanne – programmeeri seade kaameraga ühenduse loomiseks

1. Loo PlatformIO abil täiesti uus Wio Terminali projekt. Pane projektile nimeks `fruit-quality-detector`. Lisa kood `setup` funktsiooni, et seadistada jadaport.

1. Lisa kood Wi-Fi-ga ühenduse loomiseks. Salvesta oma Wi-Fi kasutajaandmed faili nimega `config.h`. Ära unusta lisada vajalikke teeke `platformio.ini` faili.

1. ArduCami teek pole saadaval Arduino teegina, mida saaks failist paigaldada `platformio.ini` . Selle asemel tuleb see paigaldada lähtekoodist nende GitHubi lehelt. Selle saad hankida näiteks nii:

    * Klooni hoidla siit: [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Mine GitHubis hoidlasse aadressil [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ja laadi kood ZIP-failina alla, kasutades **Code** nuppu

1. Sellest koodist vajad ainult `ArduCAM` kausta. Kopeeri kogu kaust oma projekti `lib` kausta.

    > ⚠️ Kopeerida tuleb terve kaust, et kood asuks asukohas `lib/ArduCam`. Ära kopeeri ainult `ArduCam` kausta sisu `lib` kausta, vaid kopeeri sinna terve kaust.

1. ArduCami teegi kood töötab mitut tüüpi kaameraga. Kasutatava kaamera tüüp määratakse kompilaatori lippude abil – nii jääb koostatud teek võimalikult väikeseks, sest kasutamata kaamerate kood eemaldatakse. Teegi seadistamiseks OV2640 kaamerale lisa faili lõppu järgmine kood: `platformio.ini` faili:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    See määrab kaks kompilaatori lippu:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Lisa päisefail `src` kausta nimega `camera.h`. See sisaldab kaameraga suhtlemise koodi. Lisa sellesse faili järgmine kood:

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

    See on madala taseme kood, mis seadistab kaamera ArduCami teekide abil ja hangib vajaduse korral pildid SPI-siini kaudu. See kood on väga spetsiifiline ArduCamile, nii et praegu ei pea sa muretsema selle toimimise pärast.

1. Failis `main.cpp`lisa järgmine kood teiste `include` lausete alla, et kaasata see uus fail ja luua kaameraklassi eksemplar:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    See loob `Camera` piltide JPEG-vormingus salvestamiseks eraldusvõimega 640 × 480. Kuigi toetatud on ka suuremad eraldusvõimed (kuni 3280 × 2464), töötab pildiklassifikaator palju väiksemate piltidega (227 × 227) seega pole vaja suuremaid pilte jäädvustada ega saata.

1. Lisa selle alla järgmine kood, et määratleda kaamera seadistamise funktsioon:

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

    See `setupCamera` funktsioon alustab SPI kiibi valiku viigu seadistamisega (`PIN_SPI_SS`) kõrgeks, määrates Wio Terminali SPI-kontrolleriks. Seejärel käivitab see I<sup>2</sup>C- ja SPI-siinid. Lõpuks lähtestab see kaameraklassi, mis seadistab kaamerasensori sätted ja kontrollib, et kõik oleks õigesti ühendatud.

1. Kutsu seda funktsiooni `setup` funktsiooni lõpus:

    ```cpp
    setupCamera();
    ```

1. Koosta ja laadi see kood üles ning kontrolli jadamonitori väljundit. Kui näed `Error setting up the camera!` siis kontrolli juhtmestikku, et kõik kaablid ühendaksid ArduCami õiged viigud Wio Terminali õigete GPIO-viikudega ning kõik hüppaja juhtmed oleksid korralikult pesades.

## Pildi jäädvustamine

Nüüd saab Wio Terminali programmeerida nii, et nupuvajutus käivitab pildi jäädvustamise.

### Ülesanne – jäädvusta pilt

1. Mikrokontrollerid käitavad koodi pidevalt, seega pole lihtne käivitada näiteks pildistamist, ilma et reageeritaks mõnele sensorile. Wio Terminalil on nupud, nii et kaamera saab seadistada ühe nupu abil käivituma. Lisa järgmine kood `setup` funktsiooni lõppu, et seadistada C-nupp (üks kolmest ülaosas olevast nupust, toitelülitile kõige lähemal asuv).

    ![C-nupp ülaosas, toitelülitile kõige lähemal](../../../../../translated_images/et/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    režiim `INPUT_PULLUP` pöörab sisendi sisuliselt ümber. Tavaliselt saadab nupp näiteks vajutamata olekus madala signaali ja vajutatuna kõrge signaali. Kui režiimiks on määratud `INPUT_PULLUP`, saadab nupp vajutamata olekus kõrge signaali ja vajutatuna madala signaali.

1. Lisa tühi funktsioon nupuvajutusele reageerimiseks enne `loop` funktsiooni:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Kutsu seda funktsiooni `loop` meetodis, kui nuppu vajutatakse:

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

    See kood kontrollib, kas nuppu vajutatakse. Kui seda vajutatakse, kutsutakse välja `buttonPressed` funktsioon ja tsükkel peatub kaheks sekundiks. Nii jääb aega nupu vabastamiseks, et pikka vajutust ei registreeritaks kaks korda.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Lisa järgmine kood `buttonPressed` funktsiooni:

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

    See kood alustab kaameraga jäädvustamist, kutsudes välja `startCapture`. Kaamera riistvara ei tagasta andmeid kohe, kui neid küsid. Selle asemel saadad käsu jäädvustamise alustamiseks ning kaamera jäädvustab taustal pildi, teisendab selle JPEG-vormingusse ja salvestab kaamera enda kohalikku puhvrisse. Seejärel `captureReady` väljakutse kontrollib, kas pildi jäädvustamine on lõppenud.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Koosta ja laadi see kood üles ning kontrolli jadamonitori väljundit. Iga kord, kui vajutad C-nuppu, jäädvustatakse pilt ja jadamonitorile kuvatakse pildi suurus.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Erineva suurusega piltidel on erinev failimaht. Need tihendatakse JPEG-vormingusse ning kindla eraldusvõimega JPEG-faili suurus sõltub pildi sisust.

> 💁 Selle koodi leiad kaustast [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Oled Wio Terminaliga pildid edukalt jäädvustanud.

## Valikuline – kontrolli kaamerapilte SD-kaardi abil

Kõige lihtsam viis kaameraga jäädvustatud pilte vaadata on salvestada need Wio Terminalis olevale SD-kaardile ja seejärel vaadata neid arvutis. Tee see samm, kui sul on vaba microSD-kaart ning arvutis microSD-kaardi pesa või adapter.

Wio Terminal toetab ainult kuni 16 GB suuruseid microSD-kaarte. Suurem SD-kaart ei tööta.

### Ülesanne – kontrolli kaamerapilte SD-kaardi abil

1. Vorminda microSD-kaart arvutis sobiva rakendusega FAT32- või exFAT-vormingusse (macOS-is Disk Utility abil, Windowsis File Exploreri abil või Linuxis käsureatööriistade abil)

1. Sisesta microSD-kaart toitelüliti all olevasse pessa. Lükka kaart lõpuni sisse, kuni see klõpsatab ja jääb paigale. Võimalik, et pead seda küüne või peenikese tööriistaga lükkama.

1. Lisa järgmised include-laused `main.cpp` faili algusesse:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Lisa järgmine funktsioon enne `setup` funktsiooni:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    See seadistab SD-kaardi SPI-siini abil.

1. Kutsu seda välja `setup` funktsioonist:

    ```cpp
    setupSDCard();
    ```

1. Lisa järgmine kood `buttonPressed` funktsiooni kohale:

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

    See määratleb failide arvu jaoks globaalse muutuja. Seda kasutatakse pildifailide nimedes, et saaks jäädvustada mitu pilti järjest suurenevate failinimedega – `1.jpg`, `2.jpg` ja nii edasi.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Kutsu `saveToSDCard` funktsioonist välja `buttonPressed` . Väljakutse peab olema **enne** puhvri kustutamist:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Koosta ja laadi see kood üles ning kontrolli jadamonitori väljundit. Iga kord, kui vajutad C-nuppu, jäädvustatakse pilt ja salvestatakse SD-kaardile.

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

1. Lülita microSD-kaardi toide välja ja väljuta kaart: lükka seda kergelt sisse ja lase lahti, siis hüppab see välja. Võimalik, et pead kasutama peenikest tööriista. Piltide vaatamiseks ühenda microSD-kaart arvutiga.

    ![ArduCamiga jäädvustatud banaani pilt](../../../../../translated_images/et/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Kaamera valge tasakaalu kohanemiseks võib kuluda mitu pilti. Seda märkad jäädvustatud piltide värvide järgi – esimesed pildid võivad olla vale värvitooniga. Selle vältimiseks saad koodi muuta nii, et jäädvustatakse mõned pildid, mida `setup` funktsioonis eiratakse.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Užfiksuokite vaizdą – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite kamerą ir ja užfiksuosite vaizdus.

## Aparatinė įranga

Wio Terminal reikia kameros.

Naudosite kamerą [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Tai 2 megapikselių kamera, pagrįsta OV2640 vaizdo jutikliu. Vaizdams užfiksuoti ji naudoja SPI sąsają, o jutikliui konfigūruoti – I<sup>2</sup>C magistralę.

## Prijunkite kamerą

ArduCam neturi Grove lizdo; vietoj to ji jungiama prie SPI ir I<sup>2</sup>C magistralių per Wio Terminal GPIO kontaktus.

### Užduotis – prijunkite kamerą

Prijunkite kamerą.

![ArduCam jutiklis](../../../../../translated_images/lt/arducam.20e4e4cbb2682965.webp)

1. ArduCam pagrindo kontaktus reikia prijungti prie Wio Terminal GPIO kontaktų. Kad būtų lengviau rasti reikiamus kontaktus, ant jų užklijuokite kartu su Wio Terminal pateiktą GPIO kontaktų lipduką:

    ![Wio Terminal su užklijuotu GPIO kontaktų lipduku](../../../../../translated_images/lt/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Sujunkite kontaktus trumpikliais taip:

    | ArduCAM kontaktas | Wio Terminal kontaktas | Aprašas                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI lusto parinkimas                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI valdiklio išvestis, periferinio įrenginio įvestis |
    | MISO        | 21 (SPI_MISO)    | SPI valdiklio įvestis, periferinio įrenginio išvestis |
    | SCK         | 23 (SPI_SCLK)    | SPI nuoseklusis laikrodis                        |
    | GND         | 6 (GND)          | Įžeminimas – 0 V                             |
    | VCC         | 4 (5V)           | 5 V maitinimo šaltinis                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C nuoseklieji duomenys              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C nuoseklusis laikrodis             |

    ![Wio Terminal, trumpikliais sujungtas su ArduCam](../../../../../translated_images/lt/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND ir VCC jungtys tiekia ArduCam 5 V maitinimą. Ji veikia naudodama 5 V, kitaip nei Grove jutikliai, kuriems reikia 3 V. Maitinimas tiekiamas tiesiai iš USB-C jungties, per kurią maitinamas įrenginys.

    > 💁 SPI jungties atveju ant ArduCam esančiose kontaktų etiketėse ir Wio Terminal kontaktų pavadinimuose, naudojamuose kode, vis dar taikoma senoji žymėjimo sistema. Šioje pamokoje bus naudojama naujoji žymėjimo sistema, išskyrus atvejus, kai kontaktų pavadinimai nurodomi kode.

1. Dabar galite prijungti Wio Terminal prie kompiuterio.

## Suprogramuokite įrenginį, kad jis prisijungtų prie kameros

Dabar Wio Terminal galima suprogramuoti taip, kad jis naudotų prijungtą ArduCAM kamerą.

### Užduotis – suprogramuokite įrenginį, kad jis prisijungtų prie kameros

1. Sukurkite visiškai naują Wio Terminal projektą naudodami PlatformIO. Pavadinkite šį projektą `fruit-quality-detector`. Įtraukite kodą į `setup` funkciją, kad sukonfigūruotumėte nuoseklųjį prievadą.

1. Įtraukite kodą, kad prisijungtumėte prie WiFi, o savo WiFi prisijungimo duomenis įrašykite faile, pavadintame `config.h`. Nepamirškite įtraukti reikiamų bibliotekų į `platformio.ini` failą.

1. ArduCam biblioteka nėra Arduino biblioteka, kurią būtų galima įdiegti iš `platformio.ini` failo. Vietoj to ją reikia įdiegti iš pradinio kodo, esančio jų GitHub puslapyje. Jį galite gauti vienu iš šių būdų:

    * Klonuodami saugyklą iš [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Apsilankydami GitHub saugykloje adresu [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ir atsisiųsdami kodą kaip ZIP failą naudodami **Code** mygtuką

1. Jums reikia tik `ArduCAM` aplanko iš šio kodo. Nukopijuokite visą aplanką į savo projekto `lib` aplanką.

    > ⚠️ Reikia nukopijuoti visą aplanką, kad kodas būtų `lib/ArduCam`. Nekopijuokite vien aplanko `ArduCam` turinio į `lib` aplanką – nukopijuokite visą aplanką.

1. ArduCam bibliotekos kodas veikia su kelių tipų kameromis. Norimos naudoti kameros tipas konfigūruojamas kompiliatoriaus vėliavomis – taip sukompiliuota biblioteka išlieka kuo mažesnė, pašalinant nenaudojamų kamerų kodą. Norėdami sukonfigūruoti biblioteką OV2640 kamerai, failo pabaigoje pridėkite šį kodą: `platformio.ini` failo:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Taip nustatomos 2 kompiliatoriaus vėliavos:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Įtraukite antraštės failą į `src` aplanką ir pavadinkite jį `camera.h`. Jame bus kameros valdymo kodas. Į šį failą įtraukite šį kodą:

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

    Tai žemo lygmens kodas, kuriuo ArduCam bibliotekos pagalba konfigūruojama kamera ir, kai reikia, per SPI magistralę nuskaitomi vaizdai. Šis kodas skirtas būtent ArduCam kamerai, todėl kol kas nereikia gilintis į tai, kaip jis veikia.

1. Faile `main.cpp`po kitais `include` teiginiais pridėkite šį kodą, kad įtrauktumėte naują failą ir sukurtumėte kameros klasės egzempliorių:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Taip sukuriama `Camera` objektas, kuris išsaugo vaizdus JPEG formatu, 640 × 480 raiška. Nors palaikoma ir didesnė raiška (iki 3280x2464), vaizdų klasifikatorius veikia su daug mažesniais vaizdais (227x227) todėl nėra reikalo fiksuoti ir siųsti didesnių vaizdų.

1. Po šiuo kodu pridėkite šį kodą, kad apibrėžtumėte kameros parengimo funkciją:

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

    Ši `setupCamera` funkcija pirmiausia sukonfigūruoja SPI lusto parinkimo kontaktą (`PIN_SPI_SS`) kaip aukšto lygio signalą, taip paversdama Wio Terminal SPI valdikliu. Tada paleidžia I<sup>2</sup>C ir SPI magistrales. Galiausiai ji inicijuoja kameros klasę, kuri sukonfigūruoja kameros jutiklio nuostatas ir patikrina, ar viskas tinkamai sujungta.

1. Iškvieskite šią funkciją funkcijos `setup` pabaigoje:

    ```cpp
    setupCamera();
    ```

1. Sukompiliuokite ir įkelkite šį kodą, tada patikrinkite nuosekliojo prievado monitoriaus išvestį. Jei matote `Error setting up the camera!` patikrinkite laidus ir įsitikinkite, kad visi laidai jungia tinkamus ArduCam kontaktus su tinkamais Wio Terminal GPIO kontaktais, o visi trumpikliai tvirtai įstatyti.

## Užfiksuokite vaizdą

Dabar Wio Terminal galima suprogramuoti taip, kad paspaudus mygtuką būtų užfiksuojamas vaizdas.

### Užduotis – užfiksuokite vaizdą

1. Mikrovaldikliai nuolat vykdo jūsų kodą, todėl nėra paprasta sužadinti tokį veiksmą kaip fotografavimas, neatsižvelgiant į jutiklio signalą. Wio Terminal turi mygtukus, todėl kamerą galima nustatyti taip, kad ją sužadintų vienas iš jų. Įtraukite šį kodą į funkcijos `setup` pabaigą, kad sukonfigūruotumėte C mygtuką (vieną iš trijų viršuje esančių mygtukų – arčiausiai maitinimo jungiklio esantį).

    ![C mygtukas viršuje, arčiausiai maitinimo jungiklio](../../../../../translated_images/lt/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Režimas `INPUT_PULLUP` iš esmės apverčia įvesties signalą. Pavyzdžiui, paprastai nepaspaustas mygtukas siunčia žemo lygio signalą, o paspaustas – aukšto lygio signalą. Nustačius `INPUT_PULLUP`, nepaspaustas mygtukas siunčia aukšto lygio signalą, o paspaustas – žemo lygio signalą.

1. Prieš funkciją `loop` įtraukite tuščią funkciją, kuri bus iškviečiama paspaudus mygtuką:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Iškvieskite šią funkciją `loop` metode, kai mygtukas paspaudžiamas:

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

    Šis kodas patikrina, ar mygtukas paspaustas. Jei taip, iškviečiama funkcija `buttonPressed` , o ciklas pristabdomas 2 sekundėms. Taip suteikiama laiko atleisti mygtuką, kad ilgas paspaudimas nebūtų užregistruotas du kartus.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Įtraukite šį kodą į `buttonPressed` funkciją:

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

    Šis kodas pradeda vaizdo fiksavimą iškviesdamas funkciją `startCapture`. Kameros aparatinė įranga neveikia taip, kad paprašius iškart grąžintų duomenis. Vietoj to nurodoma pradėti fiksavimą, o kamera fone užfiksuoja vaizdą, konvertuoja jį į JPEG formatą ir išsaugo vietiniame kameros buferyje. Tada iškvietimas `captureReady` patikrina, ar vaizdo fiksavimas baigtas.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Sukompiliuokite ir įkelkite šį kodą, tada patikrinkite nuosekliojo prievado monitoriaus išvestį. Kaskart paspaudus C mygtuką bus užfiksuotas vaizdas, o vaizdo dydis bus išsiųstas į nuosekliojo prievado monitorių.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Skirtingų vaizdų dydžiai skiriasi. Jie suglaudinami JPEG formatu, o konkrečios raiškos JPEG failo dydis priklauso nuo vaizdo turinio.

> 💁 Šį kodą rasite aplanke [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Sėkmingai užfiksavote vaizdus naudodami Wio Terminal.

## Pasirinktinai – patikrinkite kameros vaizdus naudodami SD kortelę

Lengviausia peržiūrėti kameros užfiksuotus vaizdus – įrašyti juos į Wio Terminal SD kortelę ir tada peržiūrėti kompiuteryje. Atlikite šį veiksmą, jei turite laisvą „microSD“ kortelę ir kompiuteryje yra „microSD“ kortelės lizdas arba turite adapterį.

Wio Terminal palaiko tik iki 16 GB talpos „microSD“ korteles. Didesnė SD kortelė neveiks.

### Užduotis – patikrinkite kameros vaizdus naudodami SD kortelę

1. Kompiuteryje esančiomis atitinkamomis programomis suformatuokite „microSD“ kortelę kaip FAT32 arba exFAT („Disk Utility“ sistemoje „macOS“, „File Explorer“ sistemoje „Windows“ arba komandų eilutės įrankiais sistemoje „Linux“)

1. Įdėkite „microSD“ kortelę į lizdą, esantį tiesiai po maitinimo jungikliu. Įstumkite ją iki galo, kol spragtelės ir užsifiksuos. Gali tekti įstumti nagu arba plonu įrankiu.

1. Failo viršuje pridėkite šias įtraukimo direktyvas `main.cpp` failą:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Prieš funkciją `setup` įtraukite šią funkciją:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Taip SD kortelė sukonfigūruojama naudojant SPI magistralę.

1. Iškvieskite ją iš funkcijos `setup` :

    ```cpp
    setupSDCard();
    ```

1. Virš funkcijos `buttonPressed` įtraukite šį kodą:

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

    Taip apibrėžiamas visuotinis failų skaitiklio kintamasis. Jis naudojamas vaizdų failų pavadinimams, kad būtų galima užfiksuoti kelis vaizdus ir failų pavadinimuose didinti skaičių – `1.jpg`, `2.jpg` ir taip toliau.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Iškvieskite funkciją `saveToSDCard` iš funkcijos `buttonPressed` . Iškvietimas turi būti **prieš** ištrinant buferį:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Sukompiliuokite ir įkelkite šį kodą, tada patikrinkite nuosekliojo prievado monitoriaus išvestį. Kaskart paspaudus C mygtuką bus užfiksuotas vaizdas ir įrašytas į SD kortelę.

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

1. Išjunkite maitinimą, kad „microSD“ kortelę būtų galima išimti, šiek tiek ją įstumkite ir atleiskite – ji iššoks. Tam gali prireikti plono įrankio. Įdėkite „microSD“ kortelę į kompiuterį, kad peržiūrėtumėte vaizdus.

    ![ArduCam užfiksuotas banano vaizdas](../../../../../translated_images/lt/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Gali prireikti užfiksuoti kelis vaizdus, kol kameros baltos spalvos balansas prisitaikys. Tai pastebėsite iš užfiksuotų vaizdų spalvų – pirmieji vaizdai gali atrodyti netinkamų spalvų. Visada galite tai apeiti pakeitę kodą taip, kad būtų užfiksuoti keli vaizdai, kurie funkcijoje `setup` bus ignoruojami.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
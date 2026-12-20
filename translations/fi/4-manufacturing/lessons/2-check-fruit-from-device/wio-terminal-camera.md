# Ota kuva – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliisi kameran ja otat sillä kuvia.

## Laitteisto

Wio Terminal tarvitsee kameran.

Käyttämäsi kamera on [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Se on OV2640-kuvasensoriin perustuva 2 megapikselin kamera. Se käyttää kuvien ottamiseen SPI-liitäntää ja sensorin määrittämiseen I<sup>2</sup>C-väylää.

## Kameran liittäminen

ArduCamissa ei ole Grove-liitäntää, vaan se liitetään sekä SPI- että I<sup>2</sup>C-väylään Wio Terminalin GPIO-nastojen kautta.

### Tehtävä – kameran liittäminen

Liitä kamera.

![ArduCam-sensori](../../../../../translated_images/fi/arducam.20e4e4cbb2682965.webp)

1. ArduCamin pohjassa olevat nastat on liitettävä Wio Terminalin GPIO-nastoihin. Löydät oikeat nastat helpommin kiinnittämällä Wio Terminalin mukana tulevan GPIO-nastatarran nastojen ympärille:

    ![Wio Terminal, jossa on GPIO-nastatarra](../../../../../translated_images/fi/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Tee seuraavat liitännät hyppyjohtimilla:

    | ArduCAM-nasta | Wio Terminalin nasta | Kuvaus                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI:n siruvalinta                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-ohjaimen lähtö, oheislaitteen tulo |
    | MISO        | 21 (SPI_MISO)    | SPI-ohjaimen tulo, oheislaitteen lähtö |
    | SCK         | 23 (SPI_SCLK)    | SPI-sarjakello                        |
    | GND         | 6 (GND)          | Maa – 0 V                             |
    | VCC         | 4 (5V)           | 5 V:n virtalähde                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C-sarjadata              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C-sarjakello             |

    ![Wio Terminal yhdistettynä ArduCamiin hyppyjohtimilla](../../../../../translated_images/fi/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND- ja VCC-liitännät syöttävät ArduCamille 5 V:n käyttöjännitteen. Se toimii 5 voltilla, toisin kuin Grove-sensorit, jotka toimivat 3 voltilla. Virta tulee suoraan laitteen virtalähteenä toimivasta USB-C-liitännästä.

    > 💁 SPI-liitännässä ArduCamin nastamerkinnöissä ja koodissa käytetyissä Wio Terminalin nastanimissä on edelleen käytössä vanha nimeämiskäytäntö. Tässä oppitunnissa käytetään uutta nimeämiskäytäntöä, paitsi silloin, kun nastanimet esiintyvät koodissa.

1. Voit nyt liittää Wio Terminalin tietokoneeseesi.

## Ohjelmoi laite yhdistämään kameraan

Wio Terminal voidaan nyt ohjelmoida käyttämään siihen liitettyä ArduCAM-kameraa.

### Tehtävä – laitteen ohjelmointi yhdistämään kameraan

1. Luo PlatformIOlla täysin uusi Wio Terminal -projekti. Nimeä tämä projekti `fruit-quality-detector`. Lisää koodia `setup` -funktioon sarjaportin määrittämiseksi.

1. Lisää koodi WiFi-yhteyden muodostamista varten ja tallenna WiFi-tunnuksesi tiedostoon nimeltä `config.h`. Muista lisätä tarvittavat kirjastot `platformio.ini` -tiedostoon.

1. ArduCam-kirjastoa ei ole saatavilla Arduino-kirjastona, jonka voisi asentaa `platformio.ini` -tiedostosta. Sen sijaan se on asennettava lähdekoodista GitHub-sivulta. Voit hankkia sen joko näin:

    * Kloonaa repositorio osoitteesta [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Siirry GitHubin repositorioon osoitteessa [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ja lataa koodi ZIP-tiedostona **Code** -painikkeesta

1. Tarvitset tästä koodista vain `ArduCAM` -kansion. Kopioi koko kansio projektisi `lib` -kansioon.

    > ⚠️ Koko kansio on kopioitava, jotta koodi on kansiossa `lib/ArduCam`. Älä kopioi vain `ArduCam` -kansion sisältöä `lib` -kansioon, vaan kopioi koko kansio.

1. ArduCam-kirjaston koodi toimii useilla kameratyypeillä. Käytettävä kameratyyppi määritetään kääntäjän lipuilla. Näin käännetty kirjasto pysyy mahdollisimman pienenä, kun siitä poistetaan koodi kameroille, joita et käytä. Määritä kirjasto OV2640-kameralle lisäämällä seuraava koodi `platformio.ini` -tiedoston loppuun:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Tällä määritetään kaksi kääntäjän lippua:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Lisää otsikkotiedosto `src` -kansioon nimellä `camera.h`. Tiedosto sisältää kameran kanssa viestimiseen tarvittavan koodin. Lisää siihen seuraava koodi:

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

    Tämä on matalan tason koodia, joka määrittää kameran asetukset ArduCam-kirjastojen avulla ja poimii kuvat tarvittaessa SPI-väylän kautta. Koodi on hyvin ArduCam-kohtaista, joten sinun ei tarvitse tässä vaiheessa huolehtia sen toiminnasta.

1. Lisää tiedostoon `main.cpp`seuraava koodi muiden `include` lauseiden alle, jotta tämä uusi tiedosto otetaan mukaan ja kameraluokasta luodaan olio:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Tämä luo `Camera` -olion, joka tallentaa kuvat JPEG-muodossa 640 × 480 -resoluutiolla. Vaikka tuettu enimmäisresoluutio on (3280 × 2464), kuvantunnistin toimii paljon pienemmillä kuvilla, joiden koko on (227 × 227) joten suurempia kuvia ei tarvitse ottaa ja lähettää.

1. Lisää tämän alle seuraava koodi kameran määrittävää funktiota varten:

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

    Tämä `setupCamera` -funktio aloittaa määrittämällä SPI:n siruvalintanastan (`PIN_SPI_SS`) arvoksi HIGH, jolloin Wio Terminal toimii SPI-ohjaimena. Sen jälkeen se käynnistää I<sup>2</sup>C- ja SPI-väylät. Lopuksi se alustaa kameraluokan, joka määrittää kameran sensorin asetukset ja varmistaa, että kaikki on kytketty oikein.

1. Kutsu tätä funktiota `setup` -funktion lopussa:

    ```cpp
    setupCamera();
    ```

1. Käännä ja lataa tämä koodi ja tarkista sarjamonitorin tuloste. Jos näet `Error setting up the camera!` tarkista kytkennät ja varmista, että kaikki kaapelit yhdistävät ArduCamin oikeat nastat Wio Terminalin oikeisiin GPIO-nastoihin ja että hyppyjohtimet ovat kunnolla paikoillaan.

## Ota kuva

Wio Terminal voidaan nyt ohjelmoida ottamaan kuva painiketta painettaessa.

### Tehtävä – kuvan ottaminen

1. Mikro-ohjaimet suorittavat koodiasi jatkuvasti, joten esimerkiksi kuvan ottamista ei ole helppo käynnistää ilman reagointia sensoriin. Wio Terminalissa on painikkeita, joten kamera voidaan määrittää käynnistymään yhdestä niistä. Lisää seuraava koodi `setup` -funktion loppuun C-painikkeen määrittämiseksi ((yksi kolmesta yläreunan painikkeesta, virtakytkintä lähimpänä oleva)).

    ![C-painike yläreunassa, virtakytkintä lähimpänä](../../../../../translated_images/fi/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    -tila `INPUT_PULLUP` kääntää tulosignaalin käytännössä päinvastaiseksi. Tavallisesti painike lähettää matalan signaalin, kun sitä ei paineta, ja korkean signaalin, kun sitä painetaan. Kun asetuksena on `INPUT_PULLUP`, signaali on korkea painiketta ei painettaessa ja matala painiketta painettaessa.

1. Lisää ennen `loop` -funktiota tyhjä funktio, joka käsittelee painikkeen painalluksen:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Kutsu tätä funktiota `loop` -metodissa, kun painiketta painetaan:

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

    Tässä tarkistetaan, onko painiketta painettu. Jos sitä on painettu, kutsutaan `buttonPressed` -funktiota ja silmukan suoritus viivästyy kahdella sekunnilla. Näin painike ehtii vapautua, eikä pitkää painallusta rekisteröidä kahdesti.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Lisää seuraava koodi `buttonPressed` -funktioon:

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

    Tämä koodi aloittaa kameran kuvankaappauksen kutsumalla `startCapture`. Kameralaitteisto ei palauta tietoja niitä pyydettäessä. Sen sijaan lähetät käskyn kuvankaappauksen aloittamiseksi, minkä jälkeen kamera toimii taustalla: se ottaa kuvan, muuntaa sen JPEG-muotoon ja tallentaa sen kameran omaan paikalliseen puskuriin. Kutsu `captureReady` tarkistaa sitten, onko kuvankaappaus valmis.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Käännä ja lataa tämä koodi ja tarkista sarjamonitorin tuloste. Joka kerta, kun painat C-painiketta, kamera ottaa kuvan ja sarjamonitorissa näkyy lähetetyn kuvan koko.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Eri kuvien tiedostokoot vaihtelevat. Kuvat pakataan JPEG-muotoon, ja tietynresoluutioisen JPEG-tiedoston koko riippuu siitä, mitä kuvassa on.

> 💁 Löydät tämän koodin kansiosta [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Olet onnistuneesti ottanut kuvia Wio Terminalilla.

## Valinnainen – tarkista kameran kuvat SD-kortilta

Kuvat on helpointa tarkistaa tallentamalla ne Wio Terminalin SD-kortille ja katsomalla niitä sitten tietokoneella. Tee tämä vaihe, jos sinulla on ylimääräinen microSD-kortti sekä tietokoneessasi microSD-korttipaikka tai sovitin.

Wio Terminal tukee enintään 16 Gt:n microSD-kortteja. Tätä suurempi SD-kortti ei toimi.

### Tehtävä – kameran kuvien tarkistaminen SD-kortilta

1. Alusta microSD-kortti FAT32- tai exFAT-muotoon tietokoneesi sopivalla sovelluksella (macOS:n Levytyökalulla, Windowsin Resurssienhallinnalla tai Linuxin komentorivityökaluilla)

1. Aseta microSD-kortti virtakytkimen alapuolella olevaan korttipaikkaan. Työnnä kortti kokonaan sisään, kunnes se napsahtaa ja pysyy paikallaan. Saatat joutua painamaan sitä kynnellä tai ohuella työkalulla.

1. Lisää seuraavat include-lauseet `main.cpp` -tiedoston alkuun:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Lisää seuraava funktio ennen `setup` -funktiota:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Tämä määrittää SD-kortin SPI-väylän avulla.

1. Kutsu tätä `setup` -funktiosta:

    ```cpp
    setupSDCard();
    ```

1. Lisää seuraava koodi ennen `buttonPressed` -funktiota:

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

    Tämä määrittää tiedostolaskurille globaalin muuttujan. Sitä käytetään kuvatiedostojen nimissä, jotta voidaan ottaa useita kuvia ja nimetä tiedostot kasvavalla numerolla, esimerkiksi `1.jpg`, `2.jpg` ja niin edelleen.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Kutsu `saveToSDCard` -funktiota `buttonPressed` -funktiosta. Kutsu on tehtävä **ennen kuin** puskuri poistetaan:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Käännä ja lataa tämä koodi ja tarkista sarjamonitorin tuloste. Joka kerta, kun painat C-painiketta, kamera ottaa kuvan ja tallentaa sen SD-kortille.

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

1. Poista microSD-kortti käytöstä ja irrota se painamalla sitä hieman sisään ja vapauttamalla se, jolloin se ponnahtaa ulos. Saatat tarvita tähän ohutta työkalua. Aseta microSD-kortti tietokoneeseesi, jotta voit tarkastella kuvia.

    ![ArduCamilla otettu kuva banaanista](../../../../../translated_images/fi/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Kameran valkotasapainon säätämiseen voi kulua muutama kuva. Huomaat tämän otettujen kuvien värisävyistä: ensimmäiset kuvat voivat näyttää väärän värisiltä. Voit aina kiertää tämän muuttamalla koodia niin, että se ottaa muutaman kuvan, joita ei tallenneta `setup` -funktiossa.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
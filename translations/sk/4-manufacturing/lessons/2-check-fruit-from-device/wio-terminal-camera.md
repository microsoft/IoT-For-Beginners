# Zachytenie snímky – Wio Terminal

V tejto časti lekcie pridáte ku svojmu zariadeniu Wio Terminal kameru a budete ňou zachytávať snímky.

## Hardvér

Wio Terminal potrebuje kameru.

Kamera, ktorú použijete, je [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Ide o 2-megapixelovú kameru založenú na obrazovom snímači OV2640. Na zachytávanie snímok komunikuje cez rozhranie SPI a na konfiguráciu snímača používa I<sup>2</sup>C.

## Pripojenie kamery

Kamera ArduCam nemá konektor Grove; namiesto toho sa pripája k zberniciam SPI aj I<sup>2</sup>C cez piny GPIO zariadenia Wio Terminal.

### Úloha – pripojenie kamery

Pripojte kameru.

![Snímač ArduCam](../../../../../translated_images/sk/arducam.20e4e4cbb2682965.webp)

1. Piny na spodnej strane ArduCam treba pripojiť k pinom GPIO zariadenia Wio Terminal. Aby ste správne piny ľahšie našli, nalepte okolo pinov nálepku s označením pinov GPIO, ktorá sa dodáva so zariadením Wio Terminal:

    ![Wio Terminal s nálepkou označujúcou piny GPIO](../../../../../translated_images/sk/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Pomocou prepojovacích vodičov vytvorte tieto spojenia:

    | Pin ArduCAM | Pin Wio Terminal | Popis                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Výber zariadenia SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Výstup radiča SPI, vstup periférneho zariadenia |
    | MISO        | 21 (SPI_MISO)    | Vstup radiča SPI, výstup periférneho zariadenia |
    | SCK         | 23 (SPI_SCLK)    | Sériový takt SPI                        |
    | GND         | 6 (GND)          | Uzemnenie – 0 V                             |
    | VCC         | 4 (5V)           | Napájanie 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C sériové dáta              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C sériový takt             |

    ![Wio Terminal pripojený k ArduCam pomocou prepojovacích vodičov](../../../../../translated_images/sk/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Spojenia GND a VCC zabezpečujú napájanie ArduCam napätím 5 V. Kamera funguje pri napätí 5 V, na rozdiel od snímačov Grove, ktoré fungujú pri napätí 3 V. Napájanie prichádza priamo z pripojenia USB-C, ktoré napája zariadenie.

    > 💁 Pri pripojení SPI sa v označeniach pinov na ArduCam aj v názvoch pinov Wio Terminal používaných v kóde stále používa stará konvencia. V tejto lekcii sa budú používať nové názvy, okrem prípadov, keď sa názvy pinov používajú v kóde.

1. Teraz môžete pripojiť Wio Terminal k počítaču.

## Naprogramovanie zariadenia na pripojenie ku kamere

Wio Terminal teraz môžete naprogramovať tak, aby používal pripojenú kameru ArduCAM.

### Úloha – naprogramovanie zariadenia na pripojenie ku kamere

1. Vytvorte úplne nový projekt Wio Terminal pomocou PlatformIO. Nazvite tento projekt `fruit-quality-detector`. Pridajte kód do `setup` funkcie na konfiguráciu sériového portu.

1. Pridajte kód na pripojenie k Wi-Fi a uložte prihlasovacie údaje k Wi-Fi do súboru s názvom `config.h`. Nezabudnite pridať požadované knižnice do súboru `platformio.ini` .

1. Knižnica ArduCam nie je dostupná ako knižnica Arduino, ktorú možno nainštalovať zo súboru `platformio.ini` . Namiesto toho ju treba nainštalovať zo zdrojového kódu na stránke GitHub. Môžete to urobiť jedným z týchto spôsobov:

    * Naklonovať repozitár z [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Prejsť do repozitára na GitHube na adrese [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) a stiahnuť kód ako súbor ZIP pomocou tlačidla **Code** .

1. Potrebujete iba priečinok `ArduCAM` z tohto kódu. Skopírujte celý priečinok do priečinka `lib` vo svojom projekte.

    > ⚠️ Treba skopírovať celý priečinok, aby sa kód nachádzal v priečinku `lib/ArduCam`. Nekopírujte iba obsah priečinka `ArduCam` do priečinka `lib` , skopírujte celý priečinok.

1. Kód knižnice ArduCam funguje s viacerými typmi kamier. Typ kamery, ktorú chcete použiť, sa nastavuje pomocou príznakov kompilátora – vďaka tomu bude zostavená knižnica čo najmenšia, pretože sa odstráni kód pre kamery, ktoré nepoužívate. Ak chcete knižnicu nakonfigurovať pre kameru OV2640, pridajte na koniec súboru `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Týmto sa nastavia dva príznaky kompilátora:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Pridajte do priečinka `src` hlavičkový súbor s názvom `camera.h`. Bude obsahovať kód na komunikáciu s kamerou. Pridajte do tohto súboru nasledujúci kód:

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

    Ide o nízkoúrovňový kód, ktorý konfiguruje kameru pomocou knižníc ArduCam a v prípade potreby získava snímky cez zbernicu SPI. Tento kód je špecifický pre ArduCam, takže sa zatiaľ nemusíte zaoberať tým, ako funguje.

1. Do súboru `main.cpp`pridajte nasledujúci kód pod ostatné príkazy `include` na zahrnutie tohto nového súboru a vytvorenie inštancie triedy kamery:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Týmto sa vytvorí objekt `Camera` na ukladanie snímok vo formáte JPEG s rozlíšením 640 × 480. Podporované sú aj vyššie rozlíšenia (až do 3280 × 2464), ale klasifikátor obrázkov pracuje s oveľa menšími snímkami (227 × 227) , takže nie je potrebné zachytávať a odosielať väčšie snímky.

1. Nižšie pridajte nasledujúci kód na definovanie funkcie, ktorá nastaví kameru:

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

    Táto `setupCamera` funkcia sa začne konfiguráciou pinu výberu zariadenia SPI (`PIN_SPI_SS`) ako vysokého signálu, čím sa Wio Terminal nastaví ako radič SPI. Potom spustí zbernice I<sup>2</sup>C a SPI. Nakoniec inicializuje triedu kamery, ktorá nakonfiguruje nastavenia snímača kamery a overí, či je všetko správne zapojené.

1. Zavolajte túto funkciu na konci funkcie `setup` :

    ```cpp
    setupCamera();
    ```

1. Zostavte a nahrajte tento kód a skontrolujte výstup na sériovom monitore. Ak sa zobrazí `Error setting up the camera!` , skontrolujte zapojenie a uistite sa, že sú všetky káble pripojené k správnym pinom ArduCam a správnym pinom GPIO zariadenia Wio Terminal a že sú všetky prepojovacie vodiče správne zasunuté.

## Zachytenie snímky

Wio Terminal teraz môžete naprogramovať tak, aby po stlačení tlačidla zachytil snímku.

### Úloha – zachytenie snímky

1. Mikrokontroléry vykonávajú váš kód neustále, preto nie je jednoduché spustiť napríklad fotografovanie bez reakcie na snímač. Wio Terminal má tlačidlá, takže kameru možno nastaviť tak, aby ju spúšťalo jedno z nich. Na koniec funkcie `setup` pridajte nasledujúci kód na konfiguráciu tlačidla C (– jedného z troch tlačidiel na hornej strane, toho, ktoré je najbližšie k vypínaču).

    ![Tlačidlo C na hornej strane, najbližšie k vypínaču](../../../../../translated_images/sk/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Režim `INPUT_PULLUP` v podstate invertuje vstup. Bežne by napríklad tlačidlo vysielalo nízky signál, keď nie je stlačené, a vysoký signál, keď je stlačené. Keď sa nastaví na `INPUT_PULLUP`, vysiela vysoký signál, keď nie je stlačené, a nízky signál, keď je stlačené.

1. Pred funkciu `loop` pridajte prázdnu funkciu, ktorá bude reagovať na stlačenie tlačidla:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Túto funkciu zavolajte v metóde `loop` , keď je tlačidlo stlačené:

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

    Tento kód kontroluje, či je tlačidlo stlačené. Ak je stlačené, zavolá sa funkcia `buttonPressed` a cyklus sa pozastaví na 2 sekundy. Získa sa tak čas na uvoľnenie tlačidla, aby sa dlhé stlačenie nezaregistrovalo dvakrát.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Do funkcie `buttonPressed` pridajte nasledujúci kód:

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

    Tento kód spustí zachytávanie snímky kamerou volaním funkcie `startCapture`. Hardvér kamery nefunguje tak, že po vyžiadaní vráti dáta. Namiesto toho odošlete pokyn na spustenie zachytávania a kamera bude na pozadí snímať obraz, konvertovať ho do formátu JPEG a ukladať do lokálnej vyrovnávacej pamäte priamo v kamere. Volanie funkcie `captureReady` potom kontroluje, či sa zachytávanie snímky dokončilo.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Zostavte a nahrajte tento kód a skontrolujte výstup na sériovom monitore. Vždy, keď stlačíte tlačidlo C, zachytí sa snímka a na sériovom monitore sa zobrazí jej veľkosť.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Rôzne snímky budú mať rôznu veľkosť. Komprimujú sa vo formáte JPEG a veľkosť súboru JPEG pri danom rozlíšení závisí od obsahu snímky.

> 💁 Tento kód nájdete v priečinku [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Úspešne ste zachytili snímky pomocou zariadenia Wio Terminal.

## Voliteľné – overenie snímok z kamery pomocou karty SD

Najjednoduchší spôsob, ako zobraziť snímky zachytené kamerou, je uložiť ich na kartu SD vo Wio Terminal a potom si ich prezrieť v počítači. Tento krok vykonajte, ak máte voľnú kartu microSD a počítač so slotom na kartu microSD alebo s adaptérom.

Wio Terminal podporuje iba karty microSD s kapacitou do 16 GB. Väčšia karta SD nebude fungovať.

### Úloha – overenie snímok z kamery pomocou karty SD

1. Naformátujte kartu microSD na FAT32 alebo exFAT pomocou príslušnej aplikácie v počítači (Disková utilita v systéme macOS, Prieskumník súborov v systéme Windows alebo nástroje príkazového riadka v systéme Linux)

1. Vložte kartu microSD do slotu tesne pod vypínačom. Zatlačte ju úplne dovnútra, kým nezacvakne a nezostane na mieste. Možno ju budete musieť zatlačiť nechtom alebo tenkým nástrojom.

1. Na začiatok súboru `main.cpp` pridajte nasledujúce príkazy include:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Pred funkciu `setup` pridajte nasledujúcu funkciu:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Týmto sa nakonfiguruje karta SD pomocou zbernice SPI.

1. Zavolajte túto funkciu z funkcie `setup` :

    ```cpp
    setupSDCard();
    ```

1. Nad funkciu `buttonPressed` pridajte nasledujúci kód:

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

    Týmto sa definuje globálna premenná počítadla súborov. Používa sa pri názvoch súborov so snímkami, aby sa zachytilo viacero snímok s postupne sa meniacimi názvami súborov – `1.jpg`, `2.jpg` a tak ďalej.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Zavolajte funkciu `saveToSDCard` z funkcie `buttonPressed` . Volanie musí byť **predtým,** ako sa vymaže vyrovnávacia pamäť:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Zostavte a nahrajte tento kód a skontrolujte výstup na sériovom monitore. Vždy, keď stlačíte tlačidlo C, zachytí sa snímka a uloží sa na kartu SD.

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

1. Vypnite napájanie karty microSD a vysuňte ju tak, že ju mierne zatlačíte a pustíte; karta sa vysunie. Možno na to budete potrebovať tenký nástroj. Vložte kartu microSD do počítača a prezrite si snímky.

    ![Fotografia banánu zachytená pomocou ArduCam](../../../../../translated_images/sk/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Môže trvať niekoľko snímok, kým sa vyváženie bielej kamery prispôsobí. Všimnete si to podľa farieb zachytených snímok; prvé snímky môžu mať nesprávne farby. Môžete to obísť tak, že upravíte kód a zachytíte niekoľko snímok, ktoré sa vo funkcii `setup` ignorujú.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
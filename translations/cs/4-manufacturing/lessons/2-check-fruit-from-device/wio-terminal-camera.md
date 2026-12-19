# Pořízení snímku – Wio Terminal

V této části lekce připojíte ke svému zařízení Wio Terminal kameru a pořídíte s ní snímky.

## Hardware

Zařízení Wio Terminal potřebuje kameru.

Kamera, kterou budete používat, je [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Jde o dvoumegapixelovou kameru založenou na obrazovém snímači OV2640. Ke snímání obrazu komunikuje přes rozhraní SPI a ke konfiguraci snímače používá I<sup>2</sup>C.

## Připojení kamery

Kamera ArduCam nemá konektor Grove, ale připojuje se ke sběrnicím SPI i I<sup>2</sup>C přes piny GPIO zařízení Wio Terminal.

### Úkol – připojení kamery

Připojte kameru.

![Snímač ArduCam](../../../../../translated_images/cs/arducam.20e4e4cbb2682965.webp)

1. Piny na spodní straně zařízení ArduCam je třeba připojit k pinům GPIO zařízení Wio Terminal. Abyste snáze našli správné piny, připevněte kolem pinů štítek s označením pinů GPIO dodaný se zařízením Wio Terminal:

    ![Wio Terminal se štítkem s označením pinů GPIO](../../../../../translated_images/cs/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Propojte následující piny pomocí propojovacích vodičů:

    | Pin ArduCAM | Pin Wio Terminal | Popis                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Výběr čipu SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Výstup řadiče SPI, vstup periferního zařízení |
    | MISO        | 21 (SPI_MISO)    | Vstup řadiče SPI, výstup periferního zařízení |
    | SCK         | 23 (SPI_SCLK)    | Sériový takt SPI                        |
    | GND         | 6 (GND)          | Zem – 0 V                             |
    | VCC         | 4 (5V)           | Napájecí zdroj 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C sériová data              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C sériový takt             |

    ![Wio Terminal připojený k zařízení ArduCam pomocí propojovacích vodičů](../../../../../translated_images/cs/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Připojení GND a VCC napájí zařízení ArduCam napětím 5 V. Na rozdíl od snímačů Grove, které pracují při napětí 3 V, pracuje při napětí 5 V. Toto napájení pochází přímo z připojení USB-C, které napájí zařízení.

    > 💁 U připojení SPI se na označeních pinů zařízení ArduCam i na názvech pinů zařízení Wio Terminal používaných v kódu stále používá starší konvence pojmenování. Pokyny v této lekci používají novou konvenci pojmenování, s výjimkou názvů pinů použitých v kódu.

1. Nyní můžete zařízení Wio Terminal připojit k počítači.

## Naprogramování zařízení pro připojení ke kameře

Zařízení Wio Terminal lze nyní naprogramovat pro použití připojené kamery ArduCAM.

### Úkol – naprogramování zařízení pro připojení ke kameře

1. Vytvořte nový projekt pro Wio Terminal pomocí PlatformIO. Nazvěte tento projekt `fruit-quality-detector`. Přidejte kód do funkce `setup` a nakonfigurujte sériový port.

1. Přidejte kód pro připojení k Wi-Fi a uložte přihlašovací údaje k Wi-Fi do souboru s názvem `config.h`. Nezapomeňte do souboru `platformio.ini` přidat požadované knihovny.

1. Knihovna ArduCam není dostupná jako knihovna Arduino, kterou lze nainstalovat ze souboru `platformio.ini` . Místo toho je třeba ji nainstalovat ze zdrojového kódu na stránce GitHub. Získat ji můžete jedním z následujících způsobů:

    * Naklonováním repozitáře z adresy [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Přejděte do repozitáře na GitHubu na adrese [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) a stáhněte kód jako archiv ZIP pomocí tlačítka **Code** .

1. Potřebujete pouze složku `ArduCAM` z tohoto kódu. Zkopírujte celou složku do složky `lib` ve svém projektu.

    > ⚠️ Je třeba zkopírovat celou složku, aby se kód nacházel v `lib/ArduCam`. Nekopírujte pouze obsah složky `ArduCam` do složky `lib` , zkopírujte celou složku.

1. Kód knihovny ArduCam funguje s několika typy kamer. Typ kamery, kterou chcete používat, se konfiguruje pomocí příznaků kompilátoru – díky tomu bude sestavená knihovna co nejmenší, protože se odstraní kód pro kamery, které nepoužíváte. Chcete-li knihovnu nakonfigurovat pro kameru OV2640, přidejte na konec souboru `platformio.ini` následující:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Tím nastavíte dva příznaky kompilátoru:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Do složky `src` přidejte hlavičkový soubor s názvem `camera.h`. Bude obsahovat kód pro komunikaci s kamerou. Přidejte do tohoto souboru následující kód:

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

    Jde o nízkoúrovňový kód, který pomocí knihoven ArduCam konfiguruje kameru a v případě potřeby načítá snímky přes sběrnici SPI. Tento kód je specifický pro zařízení ArduCam, takže se zatím nemusíte zabývat tím, jak funguje.

1. Do souboru `main.cpp`přidejte následující kód pod ostatní příkazy `include` a zahrňte tak tento nový soubor a vytvořte instanci třídy kamery:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Tím se vytvoří `Camera` pro ukládání snímků jako JPEG v rozlišení 640 × 480. Podporována jsou i vyšší rozlišení (až do 3280 × 2464), ale klasifikátor obrazu pracuje s mnohem menšími snímky (227 × 227) , takže není třeba pořizovat ani odesílat větší snímky.

1. Níže přidejte následující kód pro definování funkce, která nastaví kameru:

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

    Tato `setupCamera` funkce nejprve nakonfiguruje pin výběru čipu SPI (`PIN_SPI_SS`) jako vysoký a nastaví tak zařízení Wio Terminal jako řadič SPI. Poté spustí sběrnice I<sup>2</sup>C a SPI. Nakonec inicializuje třídu kamery, která nakonfiguruje nastavení snímače kamery a ověří, že je vše správně zapojeno.

1. Zavolejte tuto funkci na konci funkce `setup` :

    ```cpp
    setupCamera();
    ```

1. Sestavte a nahrajte tento kód a zkontrolujte výstup v sériovém monitoru. Pokud uvidíte `Error setting up the camera!` , zkontrolujte zapojení a ověřte, že jsou všechny kabely připojeny ke správným pinům ArduCam a správným pinům GPIO zařízení Wio Terminal a že jsou všechny propojovací vodiče správně zasunuté.

## Pořízení snímku

Zařízení Wio Terminal lze nyní naprogramovat tak, aby při stisknutí tlačítka pořídilo snímek.

### Úkol – pořízení snímku

1. Mikrokontroléry spouštějí váš kód nepřetržitě, takže bez reakce na snímač není snadné spustit například pořízení fotografie. Zařízení Wio Terminal má tlačítka, a kameru tak lze nastavit tak, aby ji spouštělo jedno z nich. Přidejte na konec funkce `setup` následující kód pro konfiguraci tlačítka C (jednoho ze tří tlačítek nahoře, toho nejblíže vypínači).

    ![Tlačítko C nahoře, nejblíže vypínači](../../../../../translated_images/cs/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Režim `INPUT_PULLUP` v podstatě invertuje vstup. Například tlačítko obvykle vysílá nízký signál, když není stisknuté, a vysoký signál, když je stisknuté. Při nastavení na `INPUT_PULLUP`vysílá vysoký signál, když není stisknuté, a nízký signál, když je stisknuté.

1. Před funkci `loop` přidejte prázdnou funkci, která bude reagovat na stisknutí tlačítka:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Tuto funkci zavolejte v metodě `loop` po stisknutí tlačítka:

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

    Tento klíč kontroluje, zda je tlačítko stisknuté. Pokud ano, zavolá se funkce `buttonPressed` a smyčka se na 2 sekundy pozastaví. Tím se získá čas na uvolnění tlačítka, aby se dlouhé stisknutí nezaznamenalo dvakrát.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Do funkce `buttonPressed` přidejte následující kód:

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

    Tento kód zahájí snímání kamery voláním funkce `startCapture`. Hardware kamery nevrací data na požádání. Místo toho odešlete příkaz k zahájení snímání a kamera na pozadí pořídí snímek, převede jej do formátu JPEG a uloží do místní vyrovnávací paměti přímo v kameře. Volání funkce `captureReady` pak kontroluje, zda bylo snímání dokončeno.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Sestavte a nahrajte tento kód a zkontrolujte výstup na sériovém monitoru. Při každém stisknutí tlačítka C se pořídí snímek a na sériovém monitoru se zobrazí jeho velikost.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Velikost jednotlivých snímků se liší. Snímky se komprimují jako JPEG a velikost souboru JPEG při daném rozlišení závisí na obsahu snímku.

> 💁 Tento kód najdete ve složce [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Úspěšně jste pořídili snímky pomocí zařízení Wio Terminal.

## Volitelné – ověření snímků z kamery pomocí karty SD

Nejjednodušší způsob, jak si prohlédnout snímky pořízené kamerou, je uložit je na kartu SD ve zařízení Wio Terminal a poté si je prohlédnout v počítači. Tento krok proveďte, pokud máte náhradní kartu microSD a v počítači slot pro kartu microSD nebo adaptér.

Zařízení Wio Terminal podporuje pouze karty microSD s kapacitou nejvýše 16 GB. Větší karta SD nebude fungovat.

### Úkol – ověření snímků z kamery pomocí karty SD

1. Naformátujte kartu microSD na FAT32 nebo exFAT pomocí příslušných aplikací v počítači (Disková utilita v macOS, Průzkumník souborů ve Windows nebo nástroje příkazového řádku v Linuxu)

1. Vložte kartu microSD do slotu těsně pod vypínačem. Zatlačte ji úplně dovnitř, dokud nezacvakne a nezůstane na místě. Možná ji budete muset zatlačit nehtem nebo tenkým nástrojem.

1. Na začátek souboru `main.cpp` přidejte následující příkazy include:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Před funkci `setup` přidejte následující funkci:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Tím se nakonfiguruje karta SD pomocí sběrnice SPI.

1. Zavolejte tuto funkci z funkce `setup` :

    ```cpp
    setupSDCard();
    ```

1. Nad funkci `buttonPressed` přidejte následující kód:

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

    Tím se definuje globální proměnná pro počet souborů. Použije se v názvech souborů se snímky, aby bylo možné pořizovat více snímků s postupně se měnícími názvy souborů – `1.jpg`, `2.jpg` a tak dále.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Zavolejte funkci `saveToSDCard` z funkce `buttonPressed` . Volání musí být **před** uvolněním vyrovnávací paměti:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Sestavte a nahrajte tento kód a zkontrolujte výstup na sériovém monitoru. Při každém stisknutí tlačítka C se pořídí snímek a uloží na kartu SD.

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

1. Vypněte napájení karty microSD a vysuňte ji tak, že ji mírně zatlačíte a uvolníte; karta vyskočí. Možná k tomu budete potřebovat tenký nástroj. Vložte kartu microSD do počítače a prohlédněte si snímky.

    ![Snímek banánu pořízený zařízením ArduCam](../../../../../translated_images/cs/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Může trvat několik snímků, než se vyvážení bílé kamery samo upraví. Poznáte to podle barev pořízených snímků; první mohou mít nesprávné barvy. Lze to snadno obejít úpravou kódu tak, aby pořídil několik snímků, které se ve funkci `setup` ignorují.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
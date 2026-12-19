# Kép rögzítése – Wio Terminal

A lecke ezen részében kamerát csatlakoztat a Wio Terminalhoz, és képeket készít vele.

## Hardver

A Wio Terminalhoz kamera szükséges.

A használandó kamera egy [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Ez egy 2 megapixeles, OV2640 képérzékelőn alapuló kamera. A képek rögzítéséhez SPI-interfészen keresztül kommunikál, az érzékelő beállításához pedig I<sup>2</sup>C-t használ.

## A kamera csatlakoztatása

Az ArduCamon nincs Grove-aljzat, ehelyett az SPI- és az I<sup>2</sup>C-buszhoz csatlakozik a Wio Terminal GPIO-pinjein keresztül.

### Feladat – a kamera csatlakoztatása

Csatlakoztassa a kamerát.

![Egy ArduCam érzékelő](../../../../../translated_images/hu/arducam.20e4e4cbb2682965.webp)

1. Az ArduCam alján található pineket a Wio Terminal GPIO-pinjeihez kell csatlakoztatni. A megfelelő pinek megtalálásának megkönnyítéséhez helyezze fel a Wio Terminalhoz mellékelt GPIO-pinmatricát a pinek köré:

    ![A Wio Terminal GPIO-pinmatricával](../../../../../translated_images/hu/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Jumperkábelekkel végezze el a következő csatlakoztatásokat:

    | ArduCAM-pin | Wio Terminal-pin | Leírás                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI chipkiválasztás                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-vezérlő kimenete, periféria bemenete |
    | MISO        | 21 (SPI_MISO)    | SPI-vezérlő bemenete, periféria kimenete |
    | SCK         | 23 (SPI_SCLK)    | SPI-soros órajel                        |
    | GND         | 6 (GND)          | Föld – 0 V                             |
    | VCC         | 4 (5V)           | 5 V-os tápegység                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C soros adat              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C soros órajel             |

    ![A Wio Terminal jumperkábelekkel csatlakoztatva az ArduCamhoz](../../../../../translated_images/hu/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    A GND- és VCC-csatlakozások 5 V-os tápellátást biztosítanak az ArduCam számára. A Grove-érzékelőkkel ellentétben, amelyek 3 V-on működnek, ez 5 V-on működik. A tápellátás közvetlenül az eszközt tápláló USB-C-csatlakozáson keresztül érkezik.

    > 💁 Az SPI-csatlakozáshoz az ArduCam pinjeinek címkéi és a Wio Terminal kódban használt pinnévjei még mindig a régi elnevezési konvenciót követik. A lecke utasításai az új elnevezési konvenciót használják, kivéve, ha a pinnév kódban szerepel.

1. Most csatlakoztathatja a Wio Terminalt a számítógépéhez.

## Az eszköz programozása a kamerához való csatlakozáshoz

A Wio Terminal most már beprogramozható a csatlakoztatott ArduCAM kamera használatára.

### Feladat – az eszköz programozása a kamerához való csatlakozáshoz

1. Hozzon létre egy teljesen új Wio Terminal-projektet a PlatformIO használatával. Nevezze el a projektet `fruit-quality-detector`. Adjon kódot a `setup` függvényhez a soros port konfigurálásához.

1. Adjon hozzá kódot a WiFi-hez való csatlakozáshoz; a WiFi-hitelesítő adatokat egy ilyen nevű fájlban tárolja: `config.h`. Ne felejtse el hozzáadni a szükséges könyvtárakat a `platformio.ini` fájlhoz.

1. Az ArduCam-könyvtár nem érhető el telepíthető Arduino-könyvtárként a `platformio.ini` fájlból. Ehelyett a GitHub-oldalról kell forrásból telepíteni. Ezt az alábbi módokon szerezheti be:

    * A tároló klónozásával innen: [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * A GitHubon található tároló felkeresésével itt: [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) és a kód ZIP-fájlként való letöltésével a **Code** gombra kattintva

1. Csak erre van szüksége: `ArduCAM` mappa ebből a kódból. Másolja a teljes mappát a projekt `lib` mappájába.

    > ⚠️ A teljes mappát át kell másolni, hogy a kód a következő helyre kerüljön: `lib/ArduCam`. Ne csak a `ArduCam` mappa tartalmát másolja a `lib` mappába, hanem a teljes mappát másolja át.

1. Az ArduCam-könyvtár kódja többféle kamerával is működik. A használni kívánt kamera típusát fordítójelzőkkel lehet beállítani – így az összeállított könyvtár a lehető legkisebb marad, mivel eltávolítja a nem használt kamerákhoz tartozó kódot. Az OV2640 kamerához való konfiguráláshoz adja hozzá a következőket a `platformio.ini` fájl végéhez:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Ez két fordítójelzőt állít be:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Adjon hozzá egy fejlécfájlt a `src` mappához, ennek neve legyen `camera.h`. Ez a kamera kommunikációjához szükséges kódot tartalmazza. Adja hozzá a következő kódot ehhez a fájlhoz:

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

    Ez alacsony szintű kód, amely az ArduCam-könyvtárak segítségével konfigurálja a kamerát, és szükség esetén az SPI-buszon keresztül kiolvassa a képeket. Ez a kód kifejezetten az ArduCamhoz készült, ezért egyelőre nem kell foglalkoznia a működésével.

1. A `main.cpp`fájlban adja hozzá a következő kódot a többi `include` utasítás alá, hogy belefoglalja ezt az új fájlt, és létrehozza a kameraosztály egy példányát:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Ez létrehoz egy `Camera` JPEG-ként menti a képeket 640 × 480-as felbontásban. Bár ennél nagyobb felbontások is támogatottak (akár 3280 × 2464-ig)a képosztályozó sokkal kisebb képeken működik (227 × 227-es méretben) ezért nincs szükség nagyobb képek rögzítésére és elküldésére.

1. Adja hozzá az alábbi kódot ennek alá a kamera beállításához szükséges függvény meghatározásához:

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

    Ez a `setupCamera` függvény az SPI chipkiválasztó pin konfigurálásával kezdődik (`PIN_SPI_SS`) magas értékűre állítva, így a Wio Terminal lesz az SPI-vezérlő. Ezután elindítja az I<sup>2</sup>C- és SPI-buszokat. Végül inicializálja a kameraosztályt, amely beállítja a kameraérzékelő beállításait, és ellenőrzi, hogy minden megfelelően van-e bekötve.

1. Hívja meg ezt a függvényt a `setup` függvény végén:

    ```cpp
    setupCamera();
    ```

1. Fordítsa le és töltse fel ezt a kódot, majd ellenőrizze a soros monitor kimenetét. Ha ezt látja: `Error setting up the camera!` akkor ellenőrizze a vezetékeket, hogy az ArduCam minden kábele a megfelelő Wio Terminal GPIO-pinhez csatlakozik-e, és minden jumperkábel megfelelően illeszkedik-e.

## Kép rögzítése

A Wio Terminal most már beprogramozható úgy, hogy gombnyomásra képet készítsen.

### Feladat – kép rögzítése

1. A mikrokontrollerek folyamatosan futtatják a kódot, ezért nem könnyű például egy fénykép készítését elindítani anélkül, hogy egy érzékelőre reagálnánk. A Wio Terminalon vannak gombok, így a kamera beállítható úgy, hogy az egyik gomb indítsa el. Adja hozzá a következő kódot a `setup` függvény végéhez a C gomb konfigurálásához (a felső három gomb közül ahhoz, amelyik a legközelebb van a bekapcsológombhoz).

    ![A bekapcsológombhoz legközelebb eső felső C gomb](../../../../../translated_images/hu/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    A `INPUT_PULLUP` mód lényegében megfordítja a bemenetet. Például egy gomb általában alacsony jelet küld, amikor nincs lenyomva, és magas jelet, amikor le van nyomva. Ha `INPUT_PULLUP`értékre van állítva, akkor a gombok magas jelet küldenek, amikor nincsenek lenyomva, és alacsony jelet, amikor le vannak nyomva.

1. Adjon hozzá egy üres függvényt a gombnyomás kezeléséhez a `loop` függvény elé:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Hívja meg ezt a függvényt a `loop` metódusban, amikor a gombot megnyomják:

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

    Ez a kulcs azt ellenőrzi, hogy le van-e nyomva a gomb. Ha igen, meghívja a `buttonPressed` függvényt, majd a ciklus 2 másodpercre várakozik. Ez időt ad a gomb felengedésére, így egy hosszú nyomás nem vált ki két eseményt.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Adja hozzá a következő kódot a `buttonPressed` függvényhez:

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

    Ez a kód a kamera képrögzítését a `startCapture`függvény meghívásával indítja el. A kamera hardvere nem úgy működik, hogy kérésre visszaadja az adatokat. Ehelyett utasítást kell küldeni a rögzítés elindításához, a kamera pedig a háttérben rögzíti a képet, JPEG-formátumba alakítja, és a saját helyi pufferében tárolja. A `captureReady` hívás ezután ellenőrzi, hogy befejeződött-e a képrögzítés.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Fordítsa le és töltse fel ezt a kódot, majd ellenőrizze a soros monitor kimenetét. A C gomb minden megnyomásakor egy kép készül, és a soros monitoron megjelenik a képméret.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    A különböző képek mérete eltérő lehet. A képek JPEG-ként vannak tömörítve, és egy adott felbontású JPEG-fájl mérete attól függ, mi látható a képen.

> 💁 Ezt a kódot itt találja: [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) mappa.

😀 Sikeresen készített képeket a Wio Terminal használatával.

## Nem kötelező – a kamera képeinek ellenőrzése SD-kártyával

A kamerával készített képek megtekintésének legegyszerűbb módja, ha egy Wio Terminalba helyezett SD-kártyára írja őket, majd a számítógépén nézi meg a képeket. Akkor végezze el ezt a lépést, ha van egy szabad microSD-kártyája, valamint microSD-kártya-olvasó aljzata vagy adaptere a számítógépéhez.

A Wio Terminal legfeljebb 16 GB-os microSD-kártyákat támogat. Ha nagyobb SD-kártyája van, az nem fog működni.

### Feladat – a kamera képeinek ellenőrzése SD-kártyával

1. Formázza a microSD-kártyát FAT32 vagy exFAT fájlrendszerre a számítógépén található megfelelő alkalmazással (például a Lemezkezelővel macOS-en, a Fájlkezelővel Windowson vagy parancssori eszközökkel Linuxon)

1. Helyezze be a microSD-kártyát a bekapcsológomb alatt található aljzatba. Tolja be teljesen, amíg kattan, és a helyén marad. Előfordulhat, hogy körömmel vagy egy vékony eszközzel kell benyomnia.

1. Adja hozzá a következő include utasításokat a `main.cpp` fájl elejéhez:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Adja hozzá a következő függvényt a `setup` függvény elé:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Ez az SPI-busz használatával konfigurálja az SD-kártyát.

1. Hívja meg ezt a `setup` függvényből:

    ```cpp
    setupSDCard();
    ```

1. Adja hozzá a következő kódot a `buttonPressed` függvény fölé:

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

    Ez egy globális változót határoz meg a fájlszámláló számára. Ezt használja a képfájlok elnevezéséhez, így több képet is rögzíthet növekvő fájlnevekkel – `1.jpg`, `2.jpg` és így tovább.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Hívja meg a `saveToSDCard` függvényt a `buttonPressed` függvényből. A hívásnak **a** puffer törlése előtt kell történnie:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Fordítsa le és töltse fel ezt a kódot, majd ellenőrizze a soros monitor kimenetét. A C gomb minden megnyomásakor egy kép készül, és az SD-kártyára mentődik.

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

1. Kapcsolja ki a Wio Terminalt, majd vegye ki a microSD-kártyát: enyhén nyomja be, majd engedje el, és a kártya kiugrik. Ehhez előfordulhat, hogy vékony eszközt kell használnia. Helyezze a microSD-kártyát a számítógépébe a képek megtekintéséhez.

    ![Az ArduCammal készített kép egy banánról](../../../../../translated_images/hu/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Előfordulhat, hogy a kamera fehéregyensúlyának beállításához néhány képet kell készítenie. Ezt a képek színén fogja észrevenni: az első néhány kép színei eltérhetnek a megszokottól. Ezen úgy is segíthet, ha módosítja a kódot, hogy néhány képet készítsen, amelyeket a `setup` függvény figyelmen kívül hagy.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
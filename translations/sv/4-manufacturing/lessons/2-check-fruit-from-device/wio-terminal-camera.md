# Ta en bild – Wio Terminal

I den här delen av lektionen lägger du till en kamera till din Wio Terminal och tar bilder med den.

## Hårdvara

Wio Terminal behöver en kamera.

Kameran du ska använda är en [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Det är en kamera på 2 megapixlar baserad på bildsensorn OV2640. Den kommunicerar via ett SPI-gränssnitt för att ta bilder och använder I<sup>2</sup>C för att konfigurera sensorn.

## Anslut kameran

ArduCam har inget Grove-uttag, utan ansluts i stället till både SPI- och I<sup>2</sup>C-bussarna via GPIO-stiften på Wio Terminal.

### Uppgift – anslut kameran

Anslut kameran.

![En ArduCam-sensor](../../../../../translated_images/sv/arducam.20e4e4cbb2682965.webp)

1. Stiften på ArduCams undersida måste anslutas till GPIO-stiften på Wio Terminal. För att lättare hitta rätt stift fäster du GPIO-stiftsdekalen som medföljer Wio Terminal runt stiften:

    ![Wio Terminal med GPIO-stiftsdekalen på](../../../../../translated_images/sv/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Anslut följande med kopplingskablar:

    | ArduCAM-stift | Wio Terminal-stift | Beskrivning                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI-val av chip                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-styrenhetens utgång, periferienhetens ingång |
    | MISO        | 21 (SPI_MISO)    | SPI-styrenhetens ingång, periferienhetens utgång |
    | SCK         | 23 (SPI_SCLK)    | SPI-serieklocka                        |
    | GND         | 6 (GND)          | Jord – 0 V                             |
    | VCC         | 4 (5V)           | 5 V-strömförsörjning                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C-seriedata              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C-serieklocka             |

    ![Wio Terminal ansluten till ArduCam med kopplingskablar](../../../../../translated_images/sv/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND- och VCC-anslutningarna förser ArduCam med 5 V. Den drivs med 5 V, till skillnad från Grove-sensorer som drivs med 3 V. Strömmen kommer direkt från USB-C-anslutningen som strömförsörjer enheten.

    > 💁 För SPI-anslutningen använder stiftetiketterna på ArduCam och stiftnamnen för Wio Terminal i koden fortfarande den gamla namngivningskonventionen. Instruktionerna i den här lektionen använder den nya namngivningskonventionen, förutom när stiftnamnen används i kod.

1. Nu kan du ansluta Wio Terminal till datorn.

## Programmera enheten att ansluta till kameran

Nu kan Wio Terminal programmeras för att använda den anslutna ArduCAM-kameran.

### Uppgift – programmera enheten att ansluta till kameran

1. Skapa ett helt nytt Wio Terminal-projekt med PlatformIO. Ge projektet namnet `fruit-quality-detector`. Lägg till kod i `setup` -funktionen för att konfigurera serieporten.

1. Lägg till kod för att ansluta till WiFi, med dina WiFi-uppgifter i en fil som heter `config.h`. Glöm inte att lägga till de bibliotek som behövs i `platformio.ini` -filen.

1. ArduCam-biblioteket finns inte som ett Arduino-bibliotek som kan installeras från `platformio.ini` -filen. I stället måste det installeras från källkoden på deras GitHub-sida. Du kan hämta det på något av följande sätt:

    * Klona repot från [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Gå till repot på GitHub på [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) och ladda ned koden som en zip-fil via knappen **Code** .

1. Du behöver bara mappen `ArduCAM` från den här koden. Kopiera hela mappen till mappen `lib` i projektet.

    > ⚠️ Hela mappen måste kopieras, så att koden finns i `lib/ArduCam`. Kopiera inte bara innehållet i mappen `ArduCam` till mappen `lib` , utan kopiera hela mappen.

1. ArduCam-bibliotekets kod fungerar med flera kameratyper. Kameratypen du vill använda konfigureras med kompilatorflaggor – det håller det byggda biblioteket så litet som möjligt genom att ta bort kod för kameror du inte använder. Om du vill konfigurera biblioteket för OV2640-kameran lägger du till följande i slutet av `platformio.ini` -filen:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Detta anger två kompilatorflaggor:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Lägg till en headerfil i mappen `src` som heter `camera.h`. Den innehåller kod för kommunikation med kameran. Lägg till följande kod i filen:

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

    Det här är lågnivåkod som konfigurerar kameran med ArduCam-biblioteken och hämtar bilder vid behov via SPI-bussen. Koden är specifik för ArduCam, så du behöver inte bekymra dig om hur den fungerar just nu.

1. I `main.cpp`lägger du till följande kod under de andra `include` -satserna för att inkludera den här nya filen och skapa en instans av kameraklassen:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Detta skapar en `Camera` som sparar bilder som JPEG-filer med upplösningen 640 gånger 480. Även om högre upplösningar stöds (upp till 3280x2464), fungerar bildklassificeraren med mycket mindre bilder (227x227) så det finns ingen anledning att ta och skicka större bilder.

1. Lägg till följande kod nedanför för att definiera en funktion som konfigurerar kameran:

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

    Den här `setupCamera` -funktionen börjar med att konfigurera SPI-stiftet för chipval (`PIN_SPI_SS`) som högt, vilket gör Wio Terminal till SPI-styrenheten. Därefter startas I<sup>2</sup>C- och SPI-bussarna. Till sist initieras kameraklassen, som konfigurerar kamerans sensorinställningar och säkerställer att allt är korrekt anslutet.

1. Anropa den här funktionen i slutet av `setup` -funktionen:

    ```cpp
    setupCamera();
    ```

1. Bygg och ladda upp koden och kontrollera utdata från den seriella monitorn. Om du ser `Error setting up the camera!` kontrollerar du att alla kablar ansluter rätt stift på ArduCam till rätt GPIO-stift på Wio Terminal och att alla kopplingskablar sitter ordentligt.

## Ta en bild

Nu kan Wio Terminal programmeras att ta en bild när en knapp trycks ned.

### Uppgift – ta en bild

1. Mikrokontroller kör koden kontinuerligt, så det är inte enkelt att utlösa något som att ta ett foto utan att reagera på en sensor. Wio Terminal har knappar, så kameran kan ställas in så att en av knapparna utlöser den. Lägg till följande kod i slutet av `setup` -funktionen för att konfigurera C-knappen (en av de tre knapparna på ovansidan, den som sitter närmast strömbrytaren).

    ![C-knappen på ovansidan, närmast strömbrytaren](../../../../../translated_images/sv/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Läget för `INPUT_PULLUP` inverterar i praktiken en inmatning. En knapp skickar till exempel normalt en låg signal när den inte är nedtryckt och en hög signal när den är nedtryckt. När den ställs in på `INPUT_PULLUP`skickar den i stället en hög signal när den inte är nedtryckt och en låg signal när den är nedtryckt.

1. Lägg till en tom funktion som hanterar knapptryckningen före `loop` -funktionen:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Anropa den här funktionen i `loop` -metoden när knappen trycks ned:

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

    Den här kontrollen ser om knappen är nedtryckt. Om den är nedtryckt anropas funktionen `buttonPressed` , och loopen väntar i två sekunder. Det ger tid att släppa knappen, så att ett långt tryck inte registreras två gånger.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Lägg till följande kod i `buttonPressed` -funktionen:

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

    Den här koden startar kamerans bildtagning genom att anropa `startCapture`. Kamerans hårdvara returnerar inte data när du begär dem. I stället skickar du en instruktion om att börja ta en bild, och kameran arbetar i bakgrunden med att ta bilden, konvertera den till JPEG och lagra den i en lokal buffert i själva kameran. Anropet `captureReady` kontrollerar sedan om bildtagningen är klar.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Bygg och ladda upp koden och kontrollera utdata på den seriella monitorn. Varje gång du trycker på C-knappen tas en bild, och bildstorleken visas på den seriella monitorn.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Olika bilder har olika storlek. De komprimeras som JPEG-filer, och storleken på en JPEG-fil med en viss upplösning beror på vad bilden föreställer.

> 💁 Du hittar den här koden i mappen [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Du har nu tagit bilder med Wio Terminal.

## Valfritt – verifiera kamerabilderna med ett SD-kort

Det enklaste sättet att se bilderna som kameran har tagit är att skriva dem till ett SD-kort i Wio Terminal och sedan visa dem på datorn. Gör detta om du har ett extra microSD-kort och en microSD-kortläsare i datorn, eller en adapter.

Wio Terminal stöder endast microSD-kort på upp till 16 GB. Större SD-kort fungerar inte.

### Uppgift – verifiera kamerabilderna med ett SD-kort

1. Formatera ett microSD-kort som FAT32 eller exFAT med ett lämpligt program på datorn (Skivverktyg på macOS, Utforskaren i Windows eller kommandoradsverktyg i Linux)

1. Sätt in microSD-kortet i uttaget precis nedanför strömbrytaren. Se till att trycka in det helt tills det klickar och sitter på plats. Du kan behöva trycka in det med en nagel eller ett tunt verktyg.

1. Lägg till följande include-satser högst upp i `main.cpp` -filen:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Lägg till följande funktion före `setup` -funktionen:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Detta konfigurerar SD-kortet via SPI-bussen.

1. Anropa detta från `setup` -funktionen:

    ```cpp
    setupSDCard();
    ```

1. Lägg till följande kod ovanför `buttonPressed` -funktionen:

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

    Detta definierar en global variabel för ett filnummer. Den används i bildfilernas namn, så att flera bilder kan tas med löpande filnamn – `1.jpg`, `2.jpg` och så vidare.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Anropa funktionen `saveToSDCard` från funktionen `buttonPressed` . Anropet ska göras **innan** bufferten tas bort:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Bygg och ladda upp koden och kontrollera utdata på den seriella monitorn. Varje gång du trycker på C-knappen tas en bild och sparas på SD-kortet.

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

1. Stäng av microSD-kortet och ta ut det genom att trycka in det en aning och sedan släppa. Då skjuts det ut. Du kan behöva använda ett tunt verktyg. Sätt in microSD-kortet i datorn för att visa bilderna.

    ![En bild av en banan som tagits med ArduCam](../../../../../translated_images/sv/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Det kan krävas några bilder innan kamerans vitbalans har anpassat sig. Det märker du på färgerna i bilderna som tas; de första kan ha en färgton som inte stämmer. Du kan alltid komma runt detta genom att ändra koden så att några bilder tas och ignoreras i `setup` -funktionen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Tag et billede - Wio Terminal

I denne del af lektionen tilføjer du et kamera til din Wio Terminal og tager billeder med det.

## Hardware

Wio Terminal skal bruge et kamera.

Kameraet, du skal bruge, er et [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Det er et 2-megapixelkamera baseret på billedsensoren OV2640. Det kommunikerer via et SPI-interface for at tage billeder og bruger I<sup>2</sup>C til at konfigurere sensoren.

## Tilslut kameraet

ArduCam har ikke et Grove-stik. I stedet tilsluttes det både SPI- og I<sup>2</sup>C-busserne via GPIO-benene på Wio Terminal.

### Opgave - tilslut kameraet

Tilslut kameraet.

![En ArduCam-sensor](../../../../../translated_images/da/arducam.20e4e4cbb2682965.webp)

1. Benene på undersiden af ArduCam skal forbindes til GPIO-benene på Wio Terminal. Det er nemmere at finde de rigtige ben, hvis du sætter GPIO-benets mærkat, der følger med Wio Terminal, rundt om benene:

    ![Wio Terminal med GPIO-benets mærkat på](../../../../../translated_images/da/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Lav følgende forbindelser med jumperledninger:

    | ArduCAM-ben | Wio Terminal-ben | Beskrivelse                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI Chip Select                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-controllerudgang, periferiindgang |
    | MISO        | 21 (SPI_MISO)    | SPI-controllerindgang, periferiudgang |
    | SCK         | 23 (SPI_SCLK)    | SPI-serielur                        |
    | GND         | 6 (GND)          | Jord - 0 V                             |
    | VCC         | 4 (5V)           | 5 V-strømforsyning                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C-seriedata              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C-serielur             |

    ![Wio Terminal forbundet til ArduCam med jumperledninger](../../../../../translated_images/da/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND- og VCC-forbindelserne leverer 5 V strøm til ArduCam. Den kører ved 5 V, i modsætning til Grove-sensorer, der kører ved 3 V. Strømmen kommer direkte fra USB-C-forbindelsen, der forsyner enheden.

    > 💁 Ved SPI-forbindelsen bruger benenes mærkater på ArduCam og Wio Terminal stadig den gamle navngivningskonvention, som også bruges i koden. Instruktionerne i denne lektion bruger den nye navngivningskonvention, undtagen når bennavne bruges i kode.

1. Du kan nu tilslutte Wio Terminal til din computer.

## Programmer enheden til at oprette forbindelse til kameraet

Wio Terminal kan nu programmeres til at bruge det tilsluttede ArduCAM-kamera.

### Opgave - programmer enheden til at oprette forbindelse til kameraet

1. Opret et helt nyt Wio Terminal-projekt med PlatformIO. Kald projektet `fruit-quality-detector`. Tilføj kode i `setup` -funktionen for at konfigurere den serielle port.

1. Tilføj kode for at oprette forbindelse til WiFi med dine WiFi-legitimationsoplysninger i en fil med navnet `config.h`. Husk at tilføje de nødvendige biblioteker til `platformio.ini` -filen.

1. ArduCam-biblioteket er ikke tilgængeligt som et Arduino-bibliotek, der kan installeres fra `platformio.ini` -filen. I stedet skal det installeres fra kildekoden på deres GitHub-side. Du kan hente det ved enten at:

    * klone repoet fra [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * gå til repoet på GitHub på [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) og downloade koden som en zip-fil fra **Code** -knappen

1. Du skal kun bruge mappen `ArduCAM` fra denne kode. Kopiér hele mappen til mappen `lib` i dit projekt.

    > ⚠️ Hele mappen skal kopieres, så koden ligger i `lib/ArduCam`. Kopiér ikke kun indholdet af mappen `ArduCam` til mappen `lib` , men kopiér hele mappen.

1. ArduCam-bibliotekets kode fungerer med flere kameratyper. Den kameratype, du vil bruge, konfigureres med compilerflag. Det holder det byggede bibliotek så lille som muligt ved at fjerne kode til kameraer, du ikke bruger. Du konfigurerer biblioteket til OV2640-kameraet ved at tilføje følgende til slutningen af `platformio.ini` -filen:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Dette indstiller 2 compilerflag:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Tilføj en headerfil til mappen `src` med navnet `camera.h`. Den kommer til at indeholde kode til kommunikation med kameraet. Tilføj følgende kode i denne fil:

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

    Dette er kode på lavt niveau, der konfigurerer kameraet ved hjælp af ArduCam-bibliotekerne og henter billederne efter behov via SPI-bussen. Koden er meget specifik for ArduCam, så du behøver ikke bekymre dig om, hvordan den fungerer, på nuværende tidspunkt.

1. I `main.cpp`skal du tilføje følgende kode under de øvrige `include` -sætninger for at inkludere denne nye fil og oprette en instans af kameraklassen:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Dette opretter en `Camera` der gemmer billederne som JPEG-filer i opløsningen 640 x 480. Selvom højere opløsninger understøttes (op til 3280x2464), arbejder billedklassifikatoren med meget mindre billeder (227x227) så der er ingen grund til at tage og sende større billeder.

1. Tilføj følgende kode nedenfor for at definere en funktion, der konfigurerer kameraet:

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

    Denne `setupCamera` -funktion starter med at konfigurere SPI-chip select-benet (`PIN_SPI_SS`) som højt, så Wio Terminal bliver SPI-controlleren. Derefter starter den I<sup>2</sup>C- og SPI-busserne. Til sidst initialiserer den kameraklassen, som konfigurerer kameraets sensorindstillinger og sikrer, at alt er tilsluttet korrekt.

1. Kald denne funktion til sidst i `setup` -funktionen:

    ```cpp
    setupCamera();
    ```

1. Byg og upload denne kode, og kontrollér outputtet fra den serielle skærm. Hvis du ser `Error setting up the camera!` skal du kontrollere ledningsforbindelserne for at sikre, at alle kabler forbinder de korrekte ben på ArduCam med de korrekte GPIO-ben på Wio Terminal, og at alle jumperledninger sidder ordentligt fast.

## Tag et billede

Wio Terminal kan nu programmeres til at tage et billede, når der trykkes på en knap.

### Opgave - tag et billede

1. Mikrocontrollere kører din kode kontinuerligt, så det er ikke nemt at starte noget som f.eks. at tage et billede uden at reagere på en sensor. Wio Terminal har knapper, så kameraet kan konfigureres til at blive udløst af en af knapperne. Tilføj følgende kode sidst i `setup` -funktionen for at konfigurere C-knappen (en af de tre knapper øverst, den, der er tættest på afbryderen).

    ![C-knappen øverst, tættest på afbryderen](../../../../../translated_images/da/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Tilstanden `INPUT_PULLUP` vender i praksis et input om. Normalt ville en knap f.eks. sende et lavt signal, når den ikke er trykket ned, og et højt signal, når den er trykket ned. Når den er indstillet til `INPUT_PULLUP`, sender den et højt signal, når den ikke er trykket ned, og et lavt signal, når den er trykket ned.

1. Tilføj en tom funktion, der reagerer på et tryk på knappen, før `loop` -funktionen:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Kald denne funktion i `loop` -metoden, når der trykkes på knappen:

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

    Denne nøgle kontrollerer, om der er trykket på knappen. Hvis den er trykket ned, kaldes funktionen `buttonPressed` , og løkken venter i 2 sekunder. Det giver tid til at slippe knappen, så et langt tryk ikke registreres to gange.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Tilføj følgende kode til `buttonPressed` -funktionen:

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

    Denne kode starter kameraoptagelsen ved at kalde `startCapture`. Kameraets hardware fungerer ikke ved at returnere data, når du anmoder om dem. I stedet sender du en instruktion om at starte optagelsen, hvorefter kameraet arbejder i baggrunden på at tage billedet, konvertere det til en JPEG-fil og gemme det i en lokal buffer på selve kameraet. Kaldet `captureReady` kontrollerer derefter, om billedoptagelsen er færdig.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Byg og upload denne kode, og kontrollér outputtet på den serielle skærm. Hver gang du trykker på C-knappen, tages der et billede, og du kan se billedstørrelsen på den serielle skærm.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Forskellige billeder har forskellige størrelser. De komprimeres som JPEG-filer, og størrelsen på en JPEG-fil med en given opløsning afhænger af, hvad billedet forestiller.

> 💁 Du kan finde denne kode i mappen [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Du har taget billeder med din Wio Terminal.

## Valgfrit - kontrollér kamerabillederne ved hjælp af et SD-kort

Den nemmeste måde at se de billeder, som kameraet har taget, er at gemme dem på et SD-kort i Wio Terminal og derefter se dem på din computer. Gør dette trin, hvis du har et ekstra microSD-kort og en microSD-kortplads i din computer eller en adapter.

Wio Terminal understøtter kun microSD-kort på op til 16 GB. Hvis du har et større SD-kort, fungerer det ikke.

### Opgave - kontrollér kamerabillederne ved hjælp af et SD-kort

1. Formatér et microSD-kort som FAT32 eller exFAT med det relevante program på din computer (Diskværktøj på macOS, Stifinder på Windows eller kommandolinjeværktøjer i Linux)

1. Sæt microSD-kortet i kortpladsen lige under afbryderen. Sørg for at skubbe det helt ind, indtil det klikker og bliver siddende. Du skal muligvis skubbe det ind med en negl eller et tyndt værktøj.

1. Tilføj følgende include-sætninger øverst i `main.cpp` -filen:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Tilføj følgende funktion før `setup` -funktionen:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Dette konfigurerer SD-kortet via SPI-bussen.

1. Kald denne fra `setup` -funktionen:

    ```cpp
    setupSDCard();
    ```

1. Tilføj følgende kode over `buttonPressed` -funktionen:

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

    Dette definerer en global variabel til et filnummer. Den bruges til billedfilnavnene, så der kan tages flere billeder med fortløbende filnavne - `1.jpg`, `2.jpg` og så videre.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Kald funktionen `saveToSDCard` fra funktionen `buttonPressed` . Kaldet skal ske **før** bufferen slettes:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Byg og upload denne kode, og kontrollér outputtet på den serielle skærm. Hver gang du trykker på C-knappen, tages et billede, som gemmes på SD-kortet.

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

1. Sluk for Wio Terminal, og tag microSD-kortet ud ved at trykke det lidt ind og slippe det, så det springer ud. Du skal muligvis bruge et tyndt værktøj. Sæt microSD-kortet i din computer for at se billederne.

    ![Et billede af en banan taget med ArduCam](../../../../../translated_images/da/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Det kan tage nogle billeder, før kameraets hvidbalance justeres. Det kan du se på farverne i de billeder, der er taget; de første billeder kan have forkerte farver. Du kan altid omgå dette ved at ændre koden, så den tager nogle billeder, der ignoreres i `setup` -funktionen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
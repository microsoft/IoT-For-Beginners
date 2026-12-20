# Ta et bilde – Wio Terminal

I denne delen av leksjonen legger du til et kamera på Wio Terminal og tar bilder med det.

## Maskinvare

Wio Terminal trenger et kamera.

Kameraet du skal bruke, er et [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Dette er et kamera på 2 megapiksler basert på bildesensoren OV2640. Det kommuniserer via et SPI-grensesnitt for å ta bilder, og bruker I<sup>2</sup>C til å konfigurere sensoren.

## Koble til kameraet

ArduCam har ingen Grove-kontakt. I stedet kobles det til både SPI- og I<sup>2</sup>C-bussene via GPIO-pinnene på Wio Terminal.

### Oppgave – koble til kameraet

Koble til kameraet.

![En ArduCam-sensor](../../../../../translated_images/no/arducam.20e4e4cbb2682965.webp)

1. Pinnene på undersiden av ArduCam må kobles til GPIO-pinnene på Wio Terminal. For å gjøre det enklere å finne de riktige pinnene kan du feste GPIO-pinklistremerket som følger med Wio Terminal rundt pinnene:

    ![Wio Terminal med GPIO-pinklistremerket på](../../../../../translated_images/no/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Bruk jumperledninger til å koble sammen følgende pinner:

    | ArduCAM-pinne | Wio Terminal-pinne | Beskrivelse                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI-brikkevalg                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-kontrollerutgang, periferienhetsinngang |
    | MISO        | 21 (SPI_MISO)    | SPI-kontrollerinngang, periferienhetsutgang |
    | SCK         | 23 (SPI_SCLK)    | SPI-serieklokke                        |
    | GND         | 6 (GND)          | Jord – 0 V                             |
    | VCC         | 4 (5V)           | 5 V-strømforsyning                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C-seriedata              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C-serieklokke             |

    ![Wio Terminal koblet til ArduCam med jumperledninger](../../../../../translated_images/no/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND- og VCC-koblingene gir ArduCam en strømforsyning på 5 V. Den bruker 5 V, i motsetning til Grove-sensorer som bruker 3 V. Strømmen kommer direkte fra USB-C-tilkoblingen som forsyner enheten med strøm.

    > 💁 For SPI-tilkoblingen bruker pinnemerkingen på ArduCam og pinnene på Wio Terminal som brukes i koden, fortsatt den gamle navnekonvensjonen. Instruksjonene i denne leksjonen bruker den nye navnekonvensjonen, unntatt når pinnene omtales i kode.

1. Nå kan du koble Wio Terminal til datamaskinen.

## Programmer enheten til å koble til kameraet

Nå kan Wio Terminal programmeres til å bruke det tilkoblede ArduCAM-kameraet.

### Oppgave – programmer enheten til å koble til kameraet

1. Opprett et helt nytt Wio Terminal-prosjekt med PlatformIO. Kall prosjektet `fruit-quality-detector`. Legg til kode i `setup` -funksjonen for å konfigurere serieporten.

1. Legg til kode for å koble til Wi-Fi, med Wi-Fi-legitimasjonen din i en fil som heter `config.h`. Ikke glem å legge til de nødvendige bibliotekene i `platformio.ini` -filen.

1. ArduCam-biblioteket er ikke tilgjengelig som et Arduino-bibliotek som kan installeres fra `platformio.ini` -filen. I stedet må det installeres fra kildekoden på GitHub-siden deres. Du kan hente det på en av disse måtene:

    * Klone repoet fra [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Gå til repoet på GitHub på [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) og laste ned koden som en zip-fil fra **Code** -knappen

1. Du trenger bare `ArduCAM` -mappen fra denne koden. Kopier hele mappen til `lib` -mappen i prosjektet ditt.

    > ⚠️ Hele mappen må kopieres, slik at koden ligger i `lib/ArduCam`. Ikke kopier bare innholdet i `ArduCam` -mappen til `lib` -mappen. Kopier hele mappen.

1. ArduCam-biblioteket fungerer med flere kameratyper. Kameratypen du vil bruke, konfigureres med kompilatorflagg. Dette holder det kompilerte biblioteket så lite som mulig ved å fjerne kode for kameraer du ikke bruker. For å konfigurere biblioteket for OV2640-kameraet legger du til følgende på slutten av `platformio.ini` -filen:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Dette angir to kompilatorflagg:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Legg til en headerfil i `src` -mappen som heter `camera.h`. Denne filen inneholder kode for å kommunisere med kameraet. Legg til følgende kode i filen:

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

    Dette er kode på lavt nivå som konfigurerer kameraet med ArduCam-bibliotekene og henter bilder ved behov via SPI-bussen. Koden er svært spesifikk for ArduCam, så du trenger ikke å bekymre deg for hvordan den fungerer på dette tidspunktet.

1. I `main.cpp`legger du til følgende kode under de andre `include` -setningene for å inkludere denne nye filen og opprette en forekomst av kameraklassen:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Dette oppretter en `Camera` som lagrer bildene som JPEG-filer med en oppløsning på 640 × 480. Selv om høyere oppløsninger støttes (opptil 3280x2464), fungerer bildekategorien med mye mindre bilder (227x227) så det er ikke nødvendig å ta og sende større bilder.

1. Legg til følgende kode nedenfor for å definere en funksjon som konfigurerer kameraet:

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

    Denne `setupCamera` -funksjonen starter med å konfigurere SPI-brikkevalgspinnen (`PIN_SPI_SS`) som høy, slik at Wio Terminal blir SPI-kontrolleren. Deretter starter den I<sup>2</sup>C- og SPI-bussene. Til slutt initialiserer den kameraklassen, som konfigurerer innstillingene for kamerasensoren og kontrollerer at alt er riktig koblet til.

1. Kall denne funksjonen på slutten av `setup` -funksjonen:

    ```cpp
    setupCamera();
    ```

1. Bygg og last opp denne koden, og sjekk utdataene fra seriemonitoren. Hvis du ser `Error setting up the camera!` må du kontrollere ledningene for å sikre at alle kablene kobler de riktige pinnene på ArduCam til de riktige GPIO-pinnene på Wio Terminal, og at alle jumperledningene sitter ordentlig.

## Ta et bilde

Nå kan Wio Terminal programmeres til å ta et bilde når du trykker på en knapp.

### Oppgave – ta et bilde

1. Mikrokontrollere kjører koden kontinuerlig, så det er ikke enkelt å utløse noe som å ta et bilde uten å reagere på en sensor. Wio Terminal har knapper, så du kan konfigurere kameraet til å utløses av en av dem. Legg til følgende kode på slutten av `setup` -funksjonen for å konfigurere C-knappen (en av de tre knappene øverst, den som er nærmest strømbryteren).

    ![C-knappen øverst, nærmest strømbryteren](../../../../../translated_images/no/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Modusen til `INPUT_PULLUP` snur i praksis et inngangssignal. En knapp sender for eksempel vanligvis et lavt signal når den ikke er trykket inn, og et høyt signal når den er trykket inn. Når den er satt til `INPUT_PULLUP`, sender knappen et høyt signal når den ikke er trykket inn, og et lavt signal når den er trykket inn.

1. Legg til en tom funksjon som reagerer på knappetrykket, før `loop` -funksjonen:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Kall denne funksjonen i `loop` -metoden når knappen trykkes inn:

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

    Denne koden kontrollerer om knappen er trykket inn. Hvis den er det, kalles `buttonPressed` -funksjonen, og løkken venter i 2 sekunder. Dette gir tid til å slippe knappen, slik at et langt trykk ikke registreres to ganger.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Legg til følgende kode i `buttonPressed` -funksjonen:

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

    Denne koden starter bildeopptaket ved å kalle `startCapture`. Kameramaskinvaren returnerer ikke dataene når du ber om dem. I stedet sender du en instruksjon om å starte opptaket, og kameraet arbeider i bakgrunnen med å ta bildet, konvertere det til JPEG og lagre det i en lokal buffer i selve kameraet. Kallet `captureReady` kontrollerer deretter om bildeopptaket er fullført.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Bygg og last opp denne koden, og sjekk utdataene i seriemonitoren. Hver gang du trykker på C-knappen, tas et bilde, og bildestørrelsen vises i seriemonitoren.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Ulike bilder vil ha ulik størrelse. De komprimeres som JPEG-filer, og størrelsen på en JPEG-fil med en gitt oppløsning avhenger av hva bildet inneholder.

> 💁 Du finner denne koden i mappen [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Du har nå tatt bilder med Wio Terminal.

## Valgfritt – kontroller kamerabildene med et SD-kort

Den enkleste måten å se bildene som kameraet har tatt, er å skrive dem til et SD-kort i Wio Terminal og deretter vise dem på datamaskinen. Gjør dette trinnet hvis du har et ekstra microSD-kort og et microSD-kortspor på datamaskinen, eller en adapter.

Wio Terminal støtter bare microSD-kort på opptil 16 GB. Hvis du har et større SD-kort, vil det ikke fungere.

### Oppgave – kontroller kamerabildene med et SD-kort

1. Formater et microSD-kort som FAT32 eller exFAT med det aktuelle programmet på datamaskinen (Diskverktøy på macOS, Filutforsker på Windows eller kommandolinjeverktøy på Linux)

1. Sett microSD-kortet inn i sporet rett nedenfor strømbryteren. Pass på at du skyver det helt inn til det klikker på plass. Det kan hende du må trykke det inn med en negl eller et tynt verktøy.

1. Legg til følgende include-setninger øverst i `main.cpp` -filen:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Legg til følgende funksjon før `setup` -funksjonen:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Dette konfigurerer SD-kortet ved hjelp av SPI-bussen.

1. Kall denne fra `setup` -funksjonen:

    ```cpp
    setupSDCard();
    ```

1. Legg til følgende kode over `buttonPressed` -funksjonen:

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

    Dette definerer en global variabel for en filteller. Den brukes i bildefilnavnene, slik at du kan ta flere bilder med filnavn som øker for hvert bilde – `1.jpg`, `2.jpg` og så videre.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Kall `saveToSDCard` -funksjonen fra `buttonPressed` -funksjonen. Kallet skal stå **før** bufferen slettes:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Bygg og last opp denne koden, og sjekk utdataene i seriemonitoren. Hver gang du trykker på C-knappen, tas et bilde og lagres på SD-kortet.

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

1. Slå av strømmen til microSD-kortet, og løs det ut ved å trykke det litt inn og slippe. Da spretter det ut. Det kan hende du må bruke et tynt verktøy. Sett microSD-kortet inn i datamaskinen for å vise bildene.

    ![Et bilde av en banan tatt med ArduCam](../../../../../translated_images/no/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Det kan hende kameraets hvitbalanse trenger noen bilder på å justere seg. Dette ser du på fargene i bildene som tas; de første kan ha feil farger. Du kan omgå dette ved å endre koden slik at den tar noen bilder som ignoreres i `setup` -funksjonen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Een afbeelding vastleggen - Wio Terminal

In dit deel van de les voeg je een camera toe aan je Wio Terminal en maak je er afbeeldingen mee.

## Hardware

De Wio Terminal heeft een camera nodig.

De camera die je gaat gebruiken is een [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Dit is een camera van 2 megapixel op basis van de beeldsensor OV2640. De camera communiceert via een SPI-interface om afbeeldingen vast te leggen en gebruikt I<sup>2</sup>C om de sensor te configureren.

## De camera aansluiten

De ArduCam heeft geen Grove-aansluiting. In plaats daarvan wordt hij aangesloten op zowel de SPI- als de I<sup>2</sup>C-bus via de GPIO-pinnen op de Wio Terminal.

### Opdracht - de camera aansluiten

Sluit de camera aan.

![Een ArduCam-sensor](../../../../../translated_images/nl/arducam.20e4e4cbb2682965.webp)

1. De pinnen aan de onderkant van de ArduCam moeten worden aangesloten op de GPIO-pinnen van de Wio Terminal. Om de juiste pinnen makkelijker te vinden, bevestig je de GPIO-pinlabel die bij de Wio Terminal wordt geleverd rond de pinnen:

    ![De Wio Terminal met de GPIO-pinlabel erop](../../../../../translated_images/nl/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Maak met jumperdraden de volgende aansluitingen:

    | ArduCAM-pin | Wio Terminal-pin | Beschrijving                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI-chipselectie                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-controlleruitgang, randapparaatinvoer |
    | MISO        | 21 (SPI_MISO)    | SPI-controllerinvoer, randapparaatuitgang |
    | SCK         | 23 (SPI_SCLK)    | SPI-seriële klok                        |
    | GND         | 6 (GND)          | Aarde - 0 V                             |
    | VCC         | 4 (5V)           | 5V-voeding                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C-seriële data              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C-seriële klok             |

    ![De Wio Terminal met jumperdraden aangesloten op de ArduCam](../../../../../translated_images/nl/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    De GND- en VCC-aansluitingen leveren een voeding van 5 V aan de ArduCam. Deze werkt op 5 V, in tegenstelling tot Grove-sensoren die op 3 V werken. De voeding komt rechtstreeks van de USB-C-aansluiting die het apparaat van stroom voorziet.

    > 💁 Voor de SPI-aansluiting gebruiken de pinlabels op de ArduCam en de Wio Terminal-pinnamen in de code nog de oude naamgevingsconventie. In de instructies van deze les wordt de nieuwe naamgevingsconventie gebruikt, behalve wanneer de pinnamen in code voorkomen.

1. Je kunt de Wio Terminal nu op je computer aansluiten.

## Het apparaat programmeren om verbinding te maken met de camera

Je kunt de Wio Terminal nu programmeren om de aangesloten ArduCAM-camera te gebruiken.

### Opdracht - het apparaat programmeren om verbinding te maken met de camera

1. Maak met PlatformIO een volledig nieuw Wio Terminal-project. Noem dit project `fruit-quality-detector`. Voeg code toe aan de `setup` functie om de seriële poort te configureren.

1. Voeg code toe om verbinding te maken met wifi, met je wifi-inloggegevens in een bestand met de naam `config.h`. Vergeet niet de vereiste bibliotheken toe te voegen aan het `platformio.ini` bestand.

1. De ArduCam-bibliotheek is niet beschikbaar als Arduino-bibliotheek die vanuit het `platformio.ini` bestand kan worden geïnstalleerd. In plaats daarvan moet je deze vanaf de broncode installeren via hun GitHub-pagina. Je kunt dit op een van de volgende manieren doen:

    * De repository klonen vanaf [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Naar de repository op GitHub gaan via [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) en de code als zipbestand downloaden via de knop **Code** .

1. Je hebt alleen de map `ArduCAM` uit deze code nodig. Kopieer de volledige map naar de map `lib` in je project.

    > ⚠️ De volledige map moet worden gekopieerd, zodat de code zich in `lib/ArduCam`bevindt. Kopieer niet alleen de inhoud van de map `ArduCam` naar de map `lib` , maar kopieer de volledige map.

1. De ArduCam-bibliotheekcode werkt met verschillende cameratypen. Het gewenste cameratyp wordt ingesteld met compilerflags. Zo blijft de gebouwde bibliotheek zo klein mogelijk doordat code voor camera's die je niet gebruikt wordt verwijderd. Voeg het volgende toe aan het einde van het `platformio.ini` bestand om de bibliotheek voor de OV2640-camera te configureren:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Hiermee worden twee compilerflags ingesteld:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Voeg een headerbestand toe aan de map `src` met de naam `camera.h`. Dit bestand bevat code om met de camera te communiceren. Voeg de volgende code aan dit bestand toe:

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

    Dit is code op laag niveau die de camera configureert met behulp van de ArduCam-bibliotheken en indien nodig afbeeldingen ophaalt via de SPI-bus. Deze code is specifiek voor de ArduCam, dus je hoeft je op dit moment geen zorgen te maken over de werking ervan.

1. Voeg in `main.cpp`de volgende code toe onder de andere `include` instructies om dit nieuwe bestand op te nemen en een instantie van de cameraklasse aan te maken:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Hiermee maak je een `Camera` die de afbeeldingen opslaat als JPEG-bestanden met een resolutie van 640 bij 480. Hoewel hogere resoluties worden ondersteund (tot 3280x2464), werkt de beeldclassifier met veel kleinere afbeeldingen van (227x227) , dus grotere afbeeldingen vastleggen en versturen is niet nodig.

1. Voeg hieronder de volgende code toe om een functie te definiëren die de camera instelt:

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

    Deze `setupCamera` functie begint met het instellen van de SPI-chipselectiepin (`PIN_SPI_SS`) als hoog, zodat de Wio Terminal de SPI-controller wordt. Vervolgens worden de I<sup>2</sup>C- en SPI-bussen gestart. Ten slotte initialiseert de functie de cameraklasse, die de instellingen van de camerasensor configureert en controleert of alles correct is aangesloten.

1. Roep deze functie aan het einde van de `setup` functie aan:

    ```cpp
    setupCamera();
    ```

1. Bouw deze code en upload hem, en controleer de uitvoer in de seriële monitor. Als je `Error setting up the camera!` ziet, controleer dan de bedrading om er zeker van te zijn dat alle kabels de juiste pinnen op de ArduCam met de juiste GPIO-pinnen op de Wio Terminal verbinden en dat alle jumperdraden goed vastzitten.

## Een afbeelding vastleggen

Je kunt de Wio Terminal nu programmeren om een afbeelding vast te leggen wanneer een knop wordt ingedrukt.

### Opdracht - een afbeelding vastleggen

1. Microcontrollers voeren je code voortdurend uit. Daarom is het niet eenvoudig om iets als het maken van een foto te starten zonder te reageren op een sensor. De Wio Terminal heeft knoppen, dus je kunt de camera instellen om te worden geactiveerd door een van de knoppen. Voeg de volgende code toe aan het einde van de `setup` functie om de C-knop te configureren (een van de drie knoppen bovenaan, de knop die het dichtst bij de aan/uit-schakelaar zit).

    ![De C-knop bovenaan, het dichtst bij de aan/uit-schakelaar](../../../../../translated_images/nl/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    De modus van `INPUT_PULLUP` keert een invoer in feite om. Normaal gesproken geeft een knop bijvoorbeeld een laag signaal af wanneer deze niet is ingedrukt en een hoog signaal wanneer deze wel is ingedrukt. Wanneer de modus is ingesteld op `INPUT_PULLUP`, geven ze een hoog signaal af wanneer ze niet zijn ingedrukt en een laag signaal wanneer ze wel zijn ingedrukt.

1. Voeg vóór de `loop` functie een lege functie toe die reageert op het indrukken van de knop:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Roep deze functie aan in de `loop` methode wanneer de knop wordt ingedrukt:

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

    Deze toets controleert of de knop is ingedrukt. Als dat zo is, wordt de `buttonPressed` functie aangeroepen en wacht de lus 2 seconden. Zo krijgt de gebruiker de tijd om de knop los te laten, zodat een lange druk niet twee keer wordt geregistreerd.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Voeg de volgende code toe aan de `buttonPressed` functie:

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

    Deze code start de opname met de camera door aan te roepen `startCapture`. De camera werkt niet door de gegevens terug te sturen wanneer je erom vraagt. In plaats daarvan geef je de opdracht om de opname te starten. De camera maakt vervolgens op de achtergrond een afbeelding, zet deze om naar JPEG en slaat hem op in een lokale buffer in de camera zelf. De aanroep van `captureReady` controleert vervolgens of het vastleggen van de afbeelding is voltooid.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Bouw deze code en upload hem, en controleer de uitvoer in de seriële monitor. Elke keer dat je op de C-knop drukt, wordt een afbeelding vastgelegd en zie je de afbeeldingsgrootte in de seriële monitor.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Verschillende afbeeldingen hebben verschillende bestandsgroottes. Ze worden gecomprimeerd als JPEG-bestanden en de grootte van een JPEG-bestand bij een bepaalde resolutie hangt af van de inhoud van de afbeelding.

> 💁 Je vindt deze code in de map [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Je hebt met succes afbeeldingen vastgelegd met je Wio Terminal.

## Optioneel - de camera-afbeeldingen controleren met een SD-kaart

De eenvoudigste manier om de afbeeldingen van de camera te bekijken, is door ze naar een SD-kaart in de Wio Terminal te schrijven en ze daarna op je computer te bekijken. Voer deze stap uit als je een ongebruikte microSD-kaart en een microSD-kaartsleuf in je computer hebt, of een adapter.

De Wio Terminal ondersteunt alleen microSD-kaarten met een capaciteit van maximaal 16 GB. Een grotere SD-kaart werkt dus niet.

### Opdracht - de camera-afbeeldingen controleren met een SD-kaart

1. Formatteer een microSD-kaart als FAT32 of exFAT met de juiste toepassingen op je computer (Schijfhulpprogramma op macOS, Verkenner op Windows of opdrachtregelprogramma's op Linux)

1. Plaats de microSD-kaart in de sleuf net onder de aan/uit-schakelaar. Duw de kaart helemaal naar binnen totdat je een klik hoort en hij op zijn plaats blijft zitten. Mogelijk moet je hem met een vingernagel of een dun voorwerp aanduwen.

1. Voeg de volgende include-instructies bovenaan het `main.cpp` bestand toe:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Voeg de volgende functie toe vóór de `setup` functie:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Hiermee wordt de SD-kaart geconfigureerd via de SPI-bus.

1. Roep deze aan vanuit de `setup` functie:

    ```cpp
    setupSDCard();
    ```

1. Voeg de volgende code toe boven de `buttonPressed` functie:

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

    Hiermee wordt een globale variabele voor het bestandsteller gedefinieerd. Deze wordt gebruikt voor de namen van afbeeldingsbestanden, zodat je meerdere afbeeldingen kunt vastleggen met oplopende bestandsnamen, `1.jpg`, `2.jpg` enzovoort.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Roep de functie `saveToSDCard` aan vanuit de functie `buttonPressed` . De aanroep moet **voordat** de buffer wordt verwijderd plaatsvinden:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Bouw deze code en upload hem, en controleer de uitvoer in de seriële monitor. Elke keer dat je op de C-knop drukt, wordt een afbeelding vastgelegd en opgeslagen op de SD-kaart.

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

1. Schakel de microSD-kaart uit en werp hem uit door hem een beetje in te drukken en los te laten. Hij springt dan naar buiten. Mogelijk heb je hiervoor een dun voorwerp nodig. Plaats de microSD-kaart in je computer om de afbeeldingen te bekijken.

    ![Een foto van een banaan, vastgelegd met de ArduCam](../../../../../translated_images/nl/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Het kan een paar afbeeldingen duren voordat de witbalans van de camera zich heeft aangepast. Je merkt dit aan de kleur van de vastgelegde afbeeldingen; de eerste paar kunnen een afwijkende kleur hebben. Je kunt dit altijd omzeilen door de code zo aan te passen dat er een paar afbeeldingen worden gemaakt die worden genegeerd in de `setup` functie.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
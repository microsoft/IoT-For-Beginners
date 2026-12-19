# Ein Bild aufnehmen – Wio Terminal

In diesem Teil der Lektion fügst du deinem Wio Terminal eine Kamera hinzu und nimmst damit Bilder auf.

## Hardware

Das Wio Terminal benötigt eine Kamera.

Die Kamera, die du verwenden wirst, ist eine [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Diese 2-Megapixel-Kamera basiert auf dem Bildsensor OV2640. Sie kommuniziert über eine SPI-Schnittstelle, um Bilder aufzunehmen, und verwendet I<sup>2</sup>C zur Konfiguration des Sensors.

## Die Kamera anschließen

Die ArduCam hat keine Grove-Buchse, sondern wird sowohl mit dem SPI- als auch mit dem I<sup>2</sup>C-Bus über die GPIO-Pins des Wio Terminal verbunden.

### Aufgabe – die Kamera anschließen

Schließe die Kamera an.

![Ein ArduCam-Sensor](../../../../../translated_images/de/arducam.20e4e4cbb2682965.webp)

1. Die Pins an der Unterseite der ArduCam müssen mit den GPIO-Pins des Wio Terminal verbunden werden. Damit du die richtigen Pins leichter findest, befestige den GPIO-Pin-Aufkleber, der mit dem Wio Terminal geliefert wird, um die Pins herum:

    ![Das Wio Terminal mit dem GPIO-Pin-Aufkleber](../../../../../translated_images/de/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Stelle mit Überbrückungskabeln die folgenden Verbindungen her:

    | ArduCAM-Pin | Wio-Terminal-Pin | Beschreibung                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI-Chipauswahl                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI-Controller-Ausgang, Peripheriegerät-Eingang |
    | MISO        | 21 (SPI_MISO)    | SPI-Controller-Eingang, Peripheriegerät-Ausgang |
    | SCK         | 23 (SPI_SCLK)    | SPI-Takt                        |
    | GND         | 6 (GND)          | Masse – 0 V                             |
    | VCC         | 4 (5V)           | 5-V-Stromversorgung                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C-Seriendaten              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C-Serientakt             |

    ![Das Wio Terminal ist mit Überbrückungskabeln an die ArduCam angeschlossen](../../../../../translated_images/de/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Die GND- und VCC-Verbindungen versorgen die ArduCam mit 5 V. Sie arbeitet mit 5 V, anders als Grove-Sensoren, die mit 3 V betrieben werden. Die Stromversorgung erfolgt direkt über den USB-C-Anschluss, über den das Gerät mit Strom versorgt wird.

    > 💁 Für die SPI-Verbindung verwenden die Pin-Beschriftungen auf der ArduCam und die im Code verwendeten Namen der Wio-Terminal-Pins weiterhin die alte Namenskonvention. In dieser Lektion wird die neue Namenskonvention verwendet, außer wenn die Pin-Namen im Code vorkommen.

1. Jetzt kannst du das Wio Terminal mit deinem Computer verbinden.

## Das Gerät für die Verbindung mit der Kamera programmieren

Das Wio Terminal kann jetzt so programmiert werden, dass es die angeschlossene ArduCAM-Kamera verwendet.

### Aufgabe – das Gerät für die Verbindung mit der Kamera programmieren

1. Erstelle mit PlatformIO ein ganz neues Wio-Terminal-Projekt. Nenne dieses Projekt `fruit-quality-detector`. Füge Code in die `setup` Funktion ein, um den seriellen Anschluss zu konfigurieren.

1. Füge Code für die Verbindung mit WLAN hinzu und trage deine WLAN-Zugangsdaten in eine Datei namens `config.h`ein. Vergiss nicht, die erforderlichen Bibliotheken zur Datei `platformio.ini` hinzuzufügen.

1. Die ArduCam-Bibliothek ist nicht als Arduino-Bibliothek verfügbar, die sich aus der Datei `platformio.ini` installieren lässt. Stattdessen muss sie aus dem Quellcode auf der GitHub-Seite des Projekts installiert werden. Du kannst sie auf eine der folgenden Arten beziehen:

    * Das Repository von [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * klonen oder das Repository auf GitHub unter [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) aufrufen und den Code über die Schaltfläche **Code** als ZIP-Datei herunterladen

1. Du benötigst nur den Ordner `ArduCAM` aus diesem Code. Kopiere den gesamten Ordner in den Ordner `lib` deines Projekts.

    > ⚠️ Der gesamte Ordner muss kopiert werden, sodass der Code in `lib/ArduCam`liegt. Kopiere nicht nur den Inhalt des Ordners `ArduCam` in den Ordner `lib` , sondern kopiere den gesamten Ordner.

1. Der ArduCam-Bibliothekscode funktioniert mit verschiedenen Kameratypen. Der gewünschte Kameratyp wird über Compiler-Flags festgelegt. Dadurch bleibt die erstellte Bibliothek so klein wie möglich, da der Code für nicht verwendete Kameras entfernt wird. Um die Bibliothek für die Kamera OV2640 zu konfigurieren, füge Folgendes am Ende der Datei `platformio.ini` ein:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Dadurch werden zwei Compiler-Flags festgelegt:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Füge im Ordner `src` eine Header-Datei namens `camera.h`hinzu. Sie enthält Code für die Kommunikation mit der Kamera. Füge den folgenden Code in diese Datei ein:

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

    Dies ist Low-Level-Code, der die Kamera mithilfe der ArduCam-Bibliotheken konfiguriert und bei Bedarf Bilder über den SPI-Bus ausliest. Dieser Code ist ganz speziell auf die ArduCam zugeschnitten, daher musst du dir zunächst keine Gedanken darüber machen, wie er funktioniert.

1. Füge in `main.cpp`den folgenden Code unterhalb der anderen `include` Anweisungen ein, um diese neue Datei einzubinden und eine Instanz der Kameraklasse zu erstellen:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Dadurch wird ein `Camera` erstellt, das Bilder als JPEGs mit einer Auflösung von 640 × 480 speichert. Obwohl höhere Auflösungen unterstützt werden, (bis zu 3280 × 2464,)funktioniert der Bildklassifikator mit viel kleineren Bildern (von 227 × 227) Pixeln, daher müssen keine größeren Bilder aufgenommen und übertragen werden.

1. Füge darunter den folgenden Code ein, um eine Funktion zur Einrichtung der Kamera zu definieren:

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

    Diese `setupCamera` Funktion beginnt damit, den SPI-Chipauswahl-Pin zu konfigurieren (`PIN_SPI_SS`) und auf High zu setzen, wodurch das Wio Terminal zum SPI-Controller wird. Anschließend startet sie die I<sup>2</sup>C- und SPI-Busse. Zum Schluss initialisiert sie die Kameraklasse, die die Einstellungen des Kamerasensors konfiguriert und sicherstellt, dass alles korrekt angeschlossen ist.

1. Rufe diese Funktion am Ende der `setup` Funktion auf:

    ```cpp
    setupCamera();
    ```

1. Erstelle und lade diesen Code hoch und überprüfe die Ausgabe im seriellen Monitor. Wenn du `Error setting up the camera!` siehst, überprüfe die Verkabelung, um sicherzustellen, dass alle Kabel die richtigen ArduCam-Pins mit den richtigen GPIO-Pins des Wio Terminal verbinden und alle Überbrückungskabel richtig eingesteckt sind.

## Ein Bild aufnehmen

Das Wio Terminal kann jetzt so programmiert werden, dass es bei einem Tastendruck ein Bild aufnimmt.

### Aufgabe – ein Bild aufnehmen

1. Mikrocontroller führen deinen Code fortlaufend aus. Daher lässt sich eine Aktion wie das Aufnehmen eines Fotos nicht einfach auslösen, ohne auf einen Sensor zu reagieren. Das Wio Terminal verfügt über Tasten, sodass die Kamera so eingerichtet werden kann, dass eine dieser Tasten sie auslöst. Füge den folgenden Code am Ende der `setup` Funktion ein, um die C-Taste zu konfigurieren ((eine der drei Tasten oben, diejenige, die dem Ein-/Ausschalter am nächsten liegt).).

    ![Die C-Taste oben, die dem Ein-/Ausschalter am nächsten liegt](../../../../../translated_images/de/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Der Modus `INPUT_PULLUP` kehrt eine Eingabe im Wesentlichen um. Normalerweise würde eine Taste beispielsweise bei Nichtbetätigung ein Low-Signal und bei Betätigung ein High-Signal senden. Wenn sie auf `INPUT_PULLUP`gesetzt ist, sendet sie bei Nichtbetätigung ein High-Signal und bei Betätigung ein Low-Signal.

1. Füge vor der `loop` Funktion eine leere Funktion ein, die auf den Tastendruck reagiert:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Rufe diese Funktion in der `loop` Methode auf, wenn die Taste gedrückt wird:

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

    Diese Prüfung stellt fest, ob die Taste gedrückt ist. Wenn sie gedrückt ist, wird die `buttonPressed` Funktion aufgerufen und die Schleife 2 Sekunden lang angehalten. So kann die Taste losgelassen werden, damit ein langer Tastendruck nicht zweimal erkannt wird.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Füge den folgenden Code in die `buttonPressed` Funktion ein:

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

    Dieser Code startet die Aufnahme mit der Kamera, indem er `startCapture`aufruft. Die Kamerahardware gibt die Daten nicht einfach zurück, wenn du sie anforderst. Stattdessen sendest du eine Anweisung zum Starten der Aufnahme. Die Kamera nimmt das Bild dann im Hintergrund auf, konvertiert es in ein JPEG und speichert es in einem lokalen Puffer in der Kamera. Der Aufruf `captureReady` prüft anschließend, ob die Bildaufnahme abgeschlossen ist.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Erstelle und lade diesen Code hoch und überprüfe die Ausgabe im seriellen Monitor. Jedes Mal, wenn du die C-Taste drückst, wird ein Bild aufgenommen und die Bildgröße im seriellen Monitor angezeigt.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Die Größe der Bilder ist unterschiedlich. Sie werden als JPEGs komprimiert, und die Größe einer JPEG-Datei mit einer bestimmten Auflösung hängt davon ab, was auf dem Bild zu sehen ist.

> 💁 Diesen Code findest du im Ordner [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Du hast mit deinem Wio Terminal erfolgreich Bilder aufgenommen.

## Optional – die Kamerabilder mithilfe einer SD-Karte überprüfen

Am einfachsten kannst du die aufgenommenen Bilder ansehen, indem du sie auf einer SD-Karte im Wio Terminal speicherst und anschließend auf deinem Computer ansiehst. Führe diesen Schritt aus, wenn du eine freie microSD-Karte und einen microSD-Kartensteckplatz an deinem Computer oder einen Adapter hast.

Das Wio Terminal unterstützt nur microSD-Karten mit einer Kapazität von bis zu 16 GB. Eine größere SD-Karte funktioniert nicht.

### Aufgabe – die Kamerabilder mithilfe einer SD-Karte überprüfen

1. Formatiere eine microSD-Karte mit den entsprechenden Anwendungen auf deinem Computer als FAT32 oder exFAT ((Festplattendienstprogramm unter macOS, Datei-Explorer unter Windows oder Befehlszeilenwerkzeuge unter Linux).)

1. Stecke die microSD-Karte in den Steckplatz direkt unter dem Ein-/Ausschalter. Schiebe sie ganz hinein, bis sie einrastet und an ihrem Platz bleibt. Möglicherweise musst du sie mit einem Fingernagel oder einem dünnen Werkzeug hineindrücken.

1. Füge am Anfang der Datei `main.cpp` die folgenden Include-Anweisungen ein:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Füge vor der `setup` Funktion die folgende Funktion ein:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Dadurch wird die SD-Karte über den SPI-Bus konfiguriert.

1. Rufe diese Funktion in der `setup` Funktion auf:

    ```cpp
    setupSDCard();
    ```

1. Füge den folgenden Code oberhalb der `buttonPressed` Funktion ein:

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

    Dadurch wird eine globale Variable für die Dateianzahl definiert. Sie wird für die Bilddateinamen verwendet, damit mehrere Bilder mit fortlaufend nummerierten Dateinamen aufgenommen werden können – `1.jpg`, `2.jpg` und so weiter.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Rufe die Funktion `saveToSDCard` in der Funktion `buttonPressed` auf. Der Aufruf muss **vor** dem Löschen des Puffers erfolgen:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Erstelle und lade diesen Code hoch und überprüfe die Ausgabe im seriellen Monitor. Jedes Mal, wenn du die C-Taste drückst, wird ein Bild aufgenommen und auf der SD-Karte gespeichert.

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

1. Schalte die microSD-Karte aus und wirf sie aus, indem du sie leicht hineindrückst und wieder loslässt. Sie springt dann heraus. Möglicherweise musst du dafür ein dünnes Werkzeug verwenden. Stecke die microSD-Karte in deinen Computer, um die Bilder anzusehen.

    ![Ein mit der ArduCam aufgenommenes Bild einer Banane](../../../../../translated_images/de/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Es kann einige Bilder dauern, bis sich der Weißabgleich der Kamera angepasst hat. Du erkennst das an den Farben der aufgenommenen Bilder; die ersten Bilder können farblich ungewöhnlich aussehen. Du kannst dies umgehen, indem du den Code so änderst, dass zunächst einige Bilder aufgenommen und in der `setup` Funktion ignoriert werden.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
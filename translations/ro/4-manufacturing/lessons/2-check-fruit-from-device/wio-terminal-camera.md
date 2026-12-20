# Capturați o imagine - Wio Terminal

În această parte a lecției, veți adăuga o cameră la Wio Terminal și veți captura imagini cu aceasta.

## Hardware

Wio Terminal are nevoie de o cameră.

Camera pe care o veți folosi este o [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Este o cameră de 2 megapixeli bazată pe senzorul de imagine OV2640. Comunică printr-o interfață SPI pentru a captura imagini și folosește I<sup>2</sup>C pentru a configura senzorul.

## Conectați camera

ArduCam nu are o mufă Grove; în schimb, se conectează atât la magistrala SPI, cât și la magistrala I<sup>2</sup>C prin pinii GPIO de pe Wio Terminal.

### Sarcină - conectați camera

Conectați camera.

![Un senzor ArduCam](../../../../../translated_images/ro/arducam.20e4e4cbb2682965.webp)

1. Pinii de la baza ArduCam trebuie conectați la pinii GPIO de pe Wio Terminal. Pentru a găsi mai ușor pinii potriviți, atașați în jurul pinilor autocolantul cu pinii GPIO livrat împreună cu Wio Terminal:

    ![Wio Terminal cu autocolantul pentru pinii GPIO aplicat](../../../../../translated_images/ro/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Folosiți fire jumper pentru a realiza următoarele conexiuni:

    | Pin ArduCAM | Pin Wio Terminal | Descriere                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Selectare cip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Ieșire controler SPI, intrare periferic |
    | MISO        | 21 (SPI_MISO)    | Intrare controler SPI, ieșire periferic |
    | SCK         | 23 (SPI_SCLK)    | Ceas serial SPI                        |
    | GND         | 6 (GND)          | Masă - 0 V                             |
    | VCC         | 4 (5V)           | Alimentare de 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>Date seriale C              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>Ceas serial C             |

    ![Wio Terminal conectat la ArduCam cu fire jumper](../../../../../translated_images/ro/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Conexiunile GND și VCC asigură alimentarea ArduCam la 5V. Aceasta funcționează la 5V, spre deosebire de senzorii Grove, care funcționează la 3V. Alimentarea provine direct de la conexiunea USB-C care alimentează dispozitivul.

    > 💁 Pentru conexiunea SPI, etichetele pinilor de pe ArduCam și numele pinilor Wio Terminal folosite în cod utilizează în continuare convenția de denumire veche. Instrucțiunile din această lecție vor folosi convenția de denumire nouă, cu excepția cazurilor în care numele pinilor sunt folosite în cod.

1. Acum puteți conecta Wio Terminal la computer.

## Programați dispozitivul pentru a se conecta la cameră

Acum se poate programa Wio Terminal pentru a utiliza camera ArduCAM conectată.

### Sarcină - programați dispozitivul pentru a se conecta la cameră

1. Creați un proiect Wio Terminal complet nou folosind PlatformIO. Denumiți acest proiect `fruit-quality-detector`. Adăugați cod în funcția `setup` pentru a configura portul serial.

1. Adăugați codul pentru a vă conecta la WiFi, folosind datele de conectare WiFi dintr-un fișier numit `config.h`. Nu uitați să adăugați bibliotecile necesare în fișierul `platformio.ini` .

1. Biblioteca ArduCam nu este disponibilă ca bibliotecă Arduino care poate fi instalată din fișierul `platformio.ini` . În schimb, trebuie instalată din sursă, de pe pagina lor GitHub. O puteți obține în oricare dintre următoarele moduri:

    * Clonând depozitul de la [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Accesând depozitul de pe GitHub la [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) și descărcând codul ca fișier zip din butonul **Cod** .

1. Aveți nevoie doar de folderul `ArduCAM` din acest cod. Copiați întregul folder în folderul `lib` din proiectul dvs.

    > ⚠️ Trebuie copiat întregul folder, astfel încât codul să se afle în `lib/ArduCam`. Nu copiați doar conținutul folderului `ArduCam` în folderul `lib` , ci copiați întregul folder.

1. Codul bibliotecii ArduCam funcționează cu mai multe tipuri de camere. Tipul camerei pe care doriți să o folosiți se configurează cu ajutorul indicatorilor de compilare - astfel biblioteca compilată rămâne cât mai mică, eliminând codul pentru camerele pe care nu le folosiți. Pentru a configura biblioteca pentru camera OV2640, adăugați următoarele la sfârșitul fișierului `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Aceasta setează 2 indicatori de compilare:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Adăugați un fișier antet în folderul `src` numit `camera.h`. Acesta va conține codul de comunicare cu camera. Adăugați următorul cod în acest fișier:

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

    Acesta este un cod de nivel scăzut care configurează camera folosind bibliotecile ArduCam și extrage imaginile atunci când este necesar, folosind magistrala SPI. Codul este specific modelului ArduCam, așa că nu trebuie să vă faceți griji deocamdată în privința modului în care funcționează.

1. În `main.cpp`, adăugați următorul cod sub celelalte instrucțiuni `include` pentru a include acest fișier nou și a crea o instanță a clasei camerei:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Acesta creează o `Camera` care salvează imaginile ca JPEG la o rezoluție de 640 pe 480. Deși sunt acceptate și rezoluții mai mari (până la 3280x2464), clasificatorul de imagini funcționează cu imagini mult mai mici (227x227) așadar nu este nevoie să capturați și să trimiteți imagini mai mari.

1. Adăugați codul următor dedesubt pentru a defini o funcție care configurează camera:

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

    Această funcție `setupCamera` începe prin a configura pinul de selectare a cipului SPI (`PIN_SPI_SS`) la nivel ridicat, desemnând Wio Terminal drept controler SPI. Apoi pornește magistralele I<sup>2</sup>C și SPI. În cele din urmă, inițializează clasa camerei, care configurează setările senzorului camerei și verifică dacă totul este conectat corect.

1. Apelați această funcție la sfârșitul funcției `setup` :

    ```cpp
    setupCamera();
    ```

1. Compilați și încărcați acest cod, apoi verificați rezultatul în monitorul serial. Dacă vedeți `Error setting up the camera!` verificați cablajul pentru a vă asigura că toate cablurile conectează pinii corecți de pe ArduCam la pinii GPIO corecți de pe Wio Terminal și că toate firele jumper sunt bine fixate.

## Capturați o imagine

Acum se poate programa Wio Terminal pentru a captura o imagine la apăsarea unui buton.

### Sarcină - capturați o imagine

1. Microcontrolerele execută codul încontinuu, așa că nu este ușor să declanșați o acțiune precum fotografierea fără a reacționa la un senzor. Wio Terminal are butoane, astfel încât camera poate fi configurată să fie declanșată de unul dintre ele. Adăugați următorul cod la sfârșitul funcției `setup` pentru a configura butonul C (unul dintre cele trei butoane din partea de sus, cel mai apropiat de comutatorul de alimentare).

    ![Butonul C din partea de sus, cel mai apropiat de comutatorul de alimentare](../../../../../translated_images/ro/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Modul `INPUT_PULLUP` inversează, în esență, o intrare. De exemplu, în mod normal, un buton trimite un semnal de nivel scăzut când nu este apăsat și un semnal de nivel ridicat când este apăsat. Când este setat la `INPUT_PULLUP`, acesta trimite un semnal de nivel ridicat când nu este apăsat și un semnal de nivel scăzut când este apăsat.

1. Adăugați o funcție goală care să răspundă la apăsarea butonului, înaintea funcției `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Apelați această funcție în metoda `loop` atunci când este apăsat butonul:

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

    Această cheie verifică dacă butonul este apăsat. Dacă este apăsat, se apelează funcția `buttonPressed` , iar bucla așteaptă 2 secunde. Astfel se acordă timp pentru eliberarea butonului, ca o apăsare prelungită să nu fie înregistrată de două ori.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Adăugați următorul cod în funcția `buttonPressed` :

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

    Acest cod începe capturarea imaginii cu ajutorul apelului `startCapture`. Hardware-ul camerei nu funcționează returnând datele atunci când le solicitați; în schimb, trimiteți o instrucțiune pentru a începe capturarea, iar camera lucrează în fundal pentru a captura imaginea, a o converti în JPEG și a o stoca într-un buffer local din camera însăși. Apelul `captureReady` verifică apoi dacă s-a încheiat capturarea imaginii.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Compilați și încărcați acest cod, apoi verificați rezultatul în monitorul serial. De fiecare dată când apăsați butonul C, se va captura o imagine și veți vedea dimensiunea imaginii trimisă către monitorul serial.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Imaginile diferite vor avea dimensiuni diferite. Acestea sunt comprimate ca JPEG, iar dimensiunea unui fișier JPEG pentru o anumită rezoluție depinde de conținutul imaginii.

> 💁 Puteți găsi acest cod în folderul [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Ați capturat cu succes imagini cu Wio Terminal.

## Opțional - verificați imaginile camerei folosind un card SD

Cel mai simplu mod de a vedea imaginile capturate de cameră este să le scrieți pe un card SD în Wio Terminal și apoi să le vizualizați pe computer. Efectuați acest pas dacă aveți un card microSD de rezervă și computerul dvs. are un slot pentru card microSD sau dacă aveți un adaptor.

Wio Terminal acceptă doar carduri microSD cu o capacitate de până la 16GB. Dacă aveți un card SD mai mare, acesta nu va funcționa.

### Sarcină - verificați imaginile camerei folosind un card SD

1. Formatați un card microSD ca FAT32 sau exFAT folosind aplicația corespunzătoare de pe computer (Disk Utility pe macOS, File Explorer pe Windows sau instrumente de linie de comandă pe Linux)

1. Introduceți cardul microSD în slotul aflat imediat sub comutatorul de alimentare. Împingeți-l până la capăt, până când se fixează cu un clic și rămâne în poziție; poate fi nevoie să îl împingeți cu unghia sau cu o unealtă subțire.

1. Adăugați următoarele instrucțiuni include la începutul fișierului `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Adăugați următoarea funcție înaintea funcției `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Aceasta configurează cardul SD folosind magistrala SPI.

1. Apelați această funcție din funcția `setup` :

    ```cpp
    setupSDCard();
    ```

1. Adăugați următorul cod deasupra funcției `buttonPressed` :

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

    Aceasta definește o variabilă globală pentru numărul de fișiere. Este folosită pentru numele fișierelor imagine, astfel încât să poată fi capturate mai multe imagini cu nume de fișiere care se incrementează - `1.jpg`, `2.jpg` și așa mai departe.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Apelați funcția `saveToSDCard` din funcția `buttonPressed` . Apelul trebuie să fie **înainte ca** bufferul să fie șters:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Compilați și încărcați acest cod, apoi verificați rezultatul în monitorul serial. De fiecare dată când apăsați butonul C, se va captura o imagine și se va salva pe cardul SD.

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

1. Opriți alimentarea cardului microSD și scoateți-l împingându-l ușor înăuntru și eliberându-l; acesta va ieși. Poate fi nevoie să folosiți o unealtă subțire. Introduceți cardul microSD în computer pentru a vizualiza imaginile.

    ![O fotografie cu o banană, capturată cu ArduCam](../../../../../translated_images/ro/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Este posibil să fie nevoie de câteva imagini pentru ca balansul de alb al camerei să se ajusteze. Veți observa acest lucru după culoarea imaginilor capturate; primele câteva pot avea culori incorecte. Puteți oricând să rezolvați această problemă modificând codul pentru a captura câteva imagini care sunt ignorate în funcția `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
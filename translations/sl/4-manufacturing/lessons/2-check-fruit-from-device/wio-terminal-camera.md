# Zajem slike – Wio Terminal

V tem delu lekcije boste napravi Wio Terminal dodali kamero in z njo zajeli slike.

## Strojna oprema

Naprava Wio Terminal potrebuje kamero.

Kamera, ki jo boste uporabili, je [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). To je kamera z ločljivostjo 2 milijona slikovnih pik, ki temelji na slikovnem senzorju OV2640. Za zajem slik komunicira prek vmesnika SPI, za konfiguracijo senzorja pa uporablja I<sup>2</sup>C.

## Priključitev kamere

ArduCam nima priključka Grove, temveč se prek nožic GPIO na napravi Wio Terminal poveže na vodili SPI in I<sup>2</sup>C.

### Naloga – priključite kamero

Priključite kamero.

![Senzor ArduCam](../../../../../translated_images/sl/arducam.20e4e4cbb2682965.webp)

1. Nožice na spodnji strani ArduCam je treba povezati z nožicami GPIO na napravi Wio Terminal. Da boste lažje našli prave nožice, okoli nožic namestite nalepko z nožicami GPIO, ki je priložena napravi Wio Terminal:

    ![Naprava Wio Terminal z nameščeno nalepko z nožicami GPIO](../../../../../translated_images/sl/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Z mostičnimi žicami vzpostavite naslednje povezave:

    | Nožica ArduCAM | Nožica Wio Terminal | Opis                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Izbira čipa SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Izhod krmilnika SPI, vhod periferne naprave |
    | MISO        | 21 (SPI_MISO)    | Vhod krmilnika SPI, izhod periferne naprave |
    | SCK         | 23 (SPI_SCLK)    | Serijska ura SPI                        |
    | GND         | 6 (GND)          | Ozemljitev – 0 V                             |
    | VCC         | 4 (5V)           | Napajanje 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C-serijski podatki              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C-serijska ura             |

    ![Naprava Wio Terminal, povezana z ArduCam prek mostičnih žic](../../../../../translated_images/sl/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Povezavi GND in VCC zagotavljata napajanje ArduCam z napetostjo 5 V. Deluje pri 5 V, za razliko od senzorjev Grove, ki delujejo pri 3 V. Napajanje prihaja neposredno iz priključka USB-C, ki napaja napravo.

    > 💁 Pri povezavi SPI so na oznakah nožic ArduCam in v imenih nožic Wio Terminal, uporabljenih v kodi, še vedno uporabljena stara poimenovanja. V navodilih te lekcije bodo uporabljena nova poimenovanja, razen kadar so imena nožic uporabljena v kodi.

1. Zdaj lahko napravo Wio Terminal povežete z računalnikom.

## Programirajte napravo za povezavo s kamero

Zdaj lahko napravo Wio Terminal programirate za uporabo priključene kamere ArduCAM.

### Naloga – programirajte napravo za povezavo s kamero

1. S PlatformIO ustvarite povsem nov projekt za Wio Terminal. Projekt poimenujte `fruit-quality-detector`. V `setup` dodajte kodo za konfiguracijo serijskih vrat.

1. Dodajte kodo za povezavo z omrežjem WiFi, poverilnice za WiFi pa shranite v datoteko z imenom `config.h`. Ne pozabite dodati potrebnih knjižnic v datoteko `platformio.ini` .

1. Knjižnica ArduCam ni na voljo kot knjižnica Arduino, ki bi jo bilo mogoče namestiti iz datoteke `platformio.ini` . Namesto tega jo je treba namestiti iz izvorne kode na njihovi strani GitHub. To lahko storite na enega od naslednjih načinov:

    * Klonirajte repozitorij iz [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Odprite repozitorij na GitHubu na naslovu [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) in prenesite kodo kot datoteko ZIP z gumbom **Code** .

1. Iz te kode potrebujete samo mapo `ArduCAM` . Celotno mapo kopirajte v mapo `lib` v svojem projektu.

    > ⚠️ Kopirati morate celotno mapo, tako da bo koda v mapi `lib/ArduCam`. Ne kopirajte samo vsebine mape `ArduCam` v mapo `lib` , temveč kopirajte celotno mapo.

1. Koda knjižnice ArduCam deluje z več vrstami kamer. Vrsto kamere, ki jo želite uporabiti, določite z zastavicami prevajalnika – tako ostane prevedena knjižnica čim manjša, saj se odstrani koda za kamere, ki jih ne uporabljate. Če želite knjižnico konfigurirati za kamero OV2640, dodajte na konec datoteke `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    S tem nastavite dve zastavici prevajalnika:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. V mapo `src` dodajte datoteko glave z imenom `camera.h`. V njej bo koda za komunikacijo s kamero. V to datoteko dodajte naslednjo kodo:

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

    To je nizkonivojska koda, ki konfigurira kamero s knjižnicami ArduCam in po potrebi pridobi slike prek vodila SPI. Koda je zelo specifična za ArduCam, zato vam za zdaj ni treba skrbeti, kako deluje.

1. V datoteko `main.cpp`dodajte naslednjo kodo pod drugimi stavki `include` za vključitev te nove datoteke in ustvarjanje primerka razreda kamere:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    S tem ustvarite `Camera` za shranjevanje slik v obliki JPEG z ločljivostjo 640 × 480. Podprte so tudi višje ločljivosti, (do 3280 × 2464), vendar klasifikator slik deluje z veliko manjšimi slikami, (227 × 227,) zato ni treba zajemati in pošiljati večjih slik.

1. Pod to kodo dodajte naslednjo kodo, da določite funkcijo za nastavitev kamere:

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

    Ta `setupCamera` funkcija se začne s konfiguracijo nožice za izbiro čipa SPI (`PIN_SPI_SS`) na visoko raven, s čimer naprava Wio Terminal postane krmilnik SPI. Nato zažene vodili I<sup>2</sup>C in SPI. Nazadnje inicializira razred kamere, ki konfigurira nastavitve senzorja kamere in preveri, ali je vse pravilno povezano.

1. To funkcijo pokličite na koncu funkcije `setup` :

    ```cpp
    setupCamera();
    ```

1. Zgradite in naložite to kodo ter preverite izpis na serijskem monitorju. Če vidite `Error setting up the camera!` , preverite ožičenje in se prepričajte, da so vsi kabli povezani s pravimi nožicami ArduCam in ustreznimi nožicami GPIO na napravi Wio Terminal ter da so vsi mostični kabli pravilno priključeni.

## Zajem slike

Zdaj lahko napravo Wio Terminal programirate tako, da ob pritisku gumba zajame sliko.

### Naloga – zajem slike

1. Mikrokrmilniki vašo kodo izvajajo neprekinjeno, zato brez odziva na senzor ni preprosto sprožiti nečesa, kot je fotografiranje. Naprava Wio Terminal ima gumbe, zato lahko kamero nastavite tako, da jo sproži eden od gumbov. Na konec funkcije `setup` dodajte naslednjo kodo za konfiguracijo gumba C ((enega od treh gumbov na vrhu, tistega, ki je najbližje stikalu za vklop)).

    ![Gumb C na vrhu, najbližje stikalu za vklop](../../../../../translated_images/sl/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Način `INPUT_PULLUP` v bistvu obrne vhodni signal. Običajno bi gumb na primer pošiljal nizek signal, ko ni pritisnjen, in visok signal, ko je pritisnjen. Ko je nastavljen na `INPUT_PULLUP`, pošilja visok signal, ko ni pritisnjen, in nizek signal, ko je pritisnjen.

1. Pred funkcijo `loop` dodajte prazno funkcijo, ki se bo odzvala na pritisk gumba:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. To funkcijo pokličite v metodi `loop` ob pritisku gumba:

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

    Ta ključ preveri, ali je gumb pritisnjen. Če je, se pokliče funkcija `buttonPressed` , zanka pa počaka 2 sekundi. Tako ima uporabnik čas, da spusti gumb, zato dolg pritisk ne bo zaznan dvakrat.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Funkciji `buttonPressed` dodajte naslednjo kodo:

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

    Ta koda začne zajem slike s klicem `startCapture`. Kamera ne deluje tako, da bi ob zahtevi vrnila podatke; namesto tega ji pošljete ukaz za začetek zajema, nato pa kamera v ozadju zajame sliko, jo pretvori v JPEG in shrani v svoj lokalni medpomnilnik. Klic `captureReady` nato preveri, ali je zajem slike končan.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Zgradite in naložite to kodo ter preverite izpis na serijskem monitorju. Ob vsakem pritisku gumba C bo zajeta slika, na serijskem monitorju pa boste videli velikost slike.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Različne slike bodo imele različne velikosti. Stisnjene so v obliki JPEG, velikost datoteke JPEG pri določeni ločljivosti pa je odvisna od vsebine slike.

> 💁 To kodo najdete v mapi [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Z napravo Wio Terminal ste uspešno zajeli slike.

## Izbirno – preverite slike iz kamere s kartico SD

Slike, ki jih je zajela kamera, najlažje pogledate tako, da jih zapišete na kartico SD v napravi Wio Terminal in si jih nato ogledate v računalniku. Ta korak izvedite, če imate odvečno kartico microSD ter režo za kartico microSD v računalniku ali ustrezen adapter.

Naprava Wio Terminal podpira samo kartice microSD velikosti do 16 GB. Večja kartica SD ne bo delovala.

### Naloga – preverite slike iz kamere s kartico SD

1. Kartico microSD v računalniku formatirajte v FAT32 ali exFAT z ustreznim orodjem (Disk Utility v sistemu macOS, File Explorer v sistemu Windows ali orodja ukazne vrstice v sistemu Linux)

1. Vstavite kartico microSD v režo tik pod stikalom za vklop. Potisnite jo do konca, da se zaskoči in ostane na mestu. Morda jo boste morali potisniti z nohtom ali tankim orodjem.

1. Na vrh datoteke `main.cpp` dodajte naslednje stavke za vključitev:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Pred funkcijo `setup` dodajte naslednjo funkcijo:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Ta funkcija konfigurira kartico SD prek vodila SPI.

1. To pokličite iz funkcije `setup` :

    ```cpp
    setupSDCard();
    ```

1. Nad funkcijo `buttonPressed` dodajte naslednjo kodo:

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

    S tem določite globalno spremenljivko za število datotek. Uporablja se pri imenih slikovnih datotek, da je mogoče zajeti več slik z zaporedno naraščajočimi imeni – `1.jpg`, `2.jpg` in tako naprej.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Pokličite funkcijo `saveToSDCard` iz funkcije `buttonPressed` . Klic mora biti **preden** se medpomnilnik izbriše:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Zgradite in naložite to kodo ter preverite izpis na serijskem monitorju. Ob vsakem pritisku gumba C bo zajeta slika in shranjena na kartico SD.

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

1. Izklopite napravo, izvlecite kartico microSD tako, da jo rahlo potisnete navznoter in spustite, da izskoči. Morda boste za to potrebovali tanko orodje. Vstavite kartico microSD v računalnik in si oglejte slike.

    ![Slika banane, zajeta s kamero ArduCam](../../../../../translated_images/sl/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Morda bo kamera potrebovala nekaj slik, da prilagodi ravnovesje beline. To boste opazili po barvah zajetih slik; prve bodo morda imele nenavadne barve. Temu se lahko izognete tako, da spremenite kodo in zajamete nekaj slik, ki jih funkcija `setup` prezre.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
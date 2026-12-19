# Snimanje slike – Wio Terminal

U ovom ćete dijelu lekcije dodati kameru na Wio Terminal i snimati slike njome.

## Hardver

Za Wio Terminal potrebna je kamera.

Kamera koju ćete upotrebljavati je [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Riječ je o kameri razlučivosti 2 megapiksela koja se temelji na slikovnom senzoru OV2640. Za snimanje slika komunicira putem sučelja SPI, a za konfiguriranje senzora upotrebljava I<sup>2</sup>C.

## Povezivanje kamere

ArduCam nema priključak Grove, nego se povezuje i na sabirnicu SPI i na sabirnicu I<sup>2</sup>C putem GPIO pinova na Wio Terminalu.

### Zadatak – povezivanje kamere

Povežite kameru.

![Senzor ArduCam](../../../../../translated_images/hr/arducam.20e4e4cbb2682965.webp)

1. Pinove na donjoj strani ArduCama potrebno je povezati s GPIO pinovima na Wio Terminalu. Da biste lakše pronašli odgovarajuće pinove, oko njih zalijepite naljepnicu s oznakama GPIO pinova koja dolazi uz Wio Terminal:

    ![Wio Terminal s naljepnicom s oznakama GPIO pinova](../../../../../translated_images/hr/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Pomoću spojnih žica uspostavite sljedeće veze:

    | Pin ArduCAM-a | Pin Wio Terminala | Opis                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Odabir SPI čipa                         |
    | MOSI        | 19 (SPI_MOSI)    | Izlaz kontrolera SPI, ulaz periferije |
    | MISO        | 21 (SPI_MISO)    | Ulaz kontrolera SPI, izlaz periferije |
    | SCK         | 23 (SPI_SCLK)    | Serijski takt SPI-ja                        |
    | GND         | 6 (GND)          | Uzemljenje – 0 V                             |
    | VCC         | 4 (5V)           | Napajanje od 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C serijski podaci              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C serijski takt             |

    ![Wio Terminal povezan s ArduCamom pomoću spojnih žica](../../../../../translated_images/hr/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Veze GND i VCC osiguravaju napajanje ArduCama od 5 V. Radi na 5 V, za razliku od Grove senzora koji rade na 3 V. Napajanje dolazi izravno iz USB-C priključka koji napaja uređaj.

    > 💁 Za vezu SPI oznake pinova na ArduCamu i nazivi pinova Wio Terminala koji se upotrebljavaju u kodu i dalje se služe starom konvencijom imenovanja. Upute u ovoj lekciji služit će se novom konvencijom imenovanja, osim kada se nazivi pinova upotrebljavaju u kodu.

1. Sada možete povezati Wio Terminal s računalom.

## Programiranje uređaja za povezivanje s kamerom

Wio Terminal sada se može programirati za rad s priključenom kamerom ArduCAM.

### Zadatak – programiranje uređaja za povezivanje s kamerom

1. Izradite potpuno novi projekt za Wio Terminal koristeći PlatformIO. Nazovite projekt `fruit-quality-detector`. Dodajte kod u funkciju `setup` za konfiguriranje serijskog priključka.

1. Dodajte kod za povezivanje s Wi-Fi mrežom, a vjerodajnice za Wi-Fi spremite u datoteku naziva `config.h`. Ne zaboravite dodati potrebne biblioteke u datoteku `platformio.ini` .

1. Biblioteka ArduCam nije dostupna kao Arduino biblioteka koju je moguće instalirati iz datoteke `platformio.ini` . Umjesto toga, potrebno ju je instalirati iz izvornog koda na njihovoj stranici na GitHubu. Možete je nabaviti na jedan od sljedećih načina:

    * Kloniranjem repozitorija s adrese [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Odlaskom na repozitorij na GitHubu na adresi [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) i preuzimanjem koda kao ZIP datoteke pomoću gumba **Code** .

1. Potrebna vam je samo mapa `ArduCAM` iz ovog koda. Kopirajte cijelu mapu u mapu `lib` u svom projektu.

    > ⚠️ Potrebno je kopirati cijelu mapu tako da se kod nalazi u mapi `lib/ArduCam`. Nemojte kopirati samo sadržaj mape `ArduCam` u mapu `lib` , nego kopirajte cijelu mapu.

1. Kod biblioteke ArduCam radi s više vrsta kamera. Vrsta kamere koju želite upotrebljavati konfigurira se zastavicama prevoditelja – tako se iz izgrađene biblioteke uklanja kod za kamere koje ne upotrebljavate, čime se ona smanjuje koliko god je moguće. Da biste konfigurirali biblioteku za kameru OV2640, dodajte sljedeće na kraj datoteke `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Time se postavljaju dvije zastavice prevoditelja:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Dodajte datoteku zaglavlja u mapu `src` pod nazivom `camera.h`. U njoj će se nalaziti kod za komunikaciju s kamerom. U tu datoteku dodajte sljedeći kod:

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

    Ovo je niskorazinski kod koji konfigurira kameru pomoću biblioteka ArduCam i po potrebi dohvaća slike putem sabirnice SPI. Ovaj je kod specifičan za ArduCam, pa se u ovom trenutku ne morate brinuti o tome kako radi.

1. U datoteku `main.cpp`dodajte sljedeći kod ispod ostalih naredbi `include` da biste uključili tu novu datoteku i stvorili instancu klase kamere:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Time se stvara objekt `Camera` koji sprema slike kao JPEG datoteke razlučivosti 640 × 480. Iako su podržane i veće razlučivosti (do 3280 × 2464), klasifikator slika radi sa znatno manjim slikama (227 × 227) pa nema potrebe za snimanjem i slanjem većih slika.

1. Ispod toga dodajte sljedeći kod za definiranje funkcije koja postavlja kameru:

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

    Ova funkcija `setupCamera` započinje konfiguriranjem pina za odabir SPI čipa (`PIN_SPI_SS`) kao visokog, čime Wio Terminal postaje SPI kontroler. Zatim pokreće sabirnice I<sup>2</sup>C i SPI. Naposljetku inicijalizira klasu kamere, koja konfigurira postavke senzora kamere i provjerava jesu li sve veze ispravno uspostavljene.

1. Pozovite ovu funkciju na kraju funkcije `setup` :

    ```cpp
    setupCamera();
    ```

1. Izgradite i prenesite ovaj kod te provjerite izlaz na serijskom monitoru. Ako vidite `Error setting up the camera!` , provjerite ožičenje kako biste bili sigurni da su svi kabeli povezani s odgovarajućim pinovima ArduCama i odgovarajućim GPIO pinovima na Wio Terminalu te da su sve spojne žice dobro utaknute.

## Snimanje slike

Wio Terminal sada se može programirati tako da snimi sliku kada se pritisne gumb.

### Zadatak – snimanje slike

1. Mikrokontroleri neprekidno izvršavaju vaš kod pa nije jednostavno pokrenuti nešto poput snimanja fotografije bez reakcije na senzor. Wio Terminal ima gumbe, pa se kamera može postaviti tako da je pokreće jedan od njih. Na kraj funkcije `setup` dodajte sljedeći kod za konfiguriranje gumba C ((jednog od triju gumba na vrhu, onog najbližeg prekidaču za napajanje).).

    ![Gumb C na vrhu, najbliži prekidaču za napajanje](../../../../../translated_images/hr/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Način rada `INPUT_PULLUP` u osnovi obrće ulazni signal. Primjerice, uobičajeno bi gumb slao nizak signal kada nije pritisnut, a visok signal kada je pritisnut. Kada je postavljen na `INPUT_PULLUP`, šalje visok signal kada nije pritisnut, a nizak signal kada je pritisnut.

1. Prije funkcije `loop` dodajte praznu funkciju koja će reagirati na pritisak gumba:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Pozovite ovu funkciju u metodi `loop` kada se pritisne gumb:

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

    Ovaj ključ provjerava je li gumb pritisnut. Ako jest, poziva se funkcija `buttonPressed` , a petlja se zaustavlja na 2 sekunde. Time se ostavlja dovoljno vremena za otpuštanje gumba kako se dug pritisak ne bi registrirao dvaput.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Dodajte sljedeći kod u funkciju `buttonPressed` :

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

    Ovaj kod započinje snimanje kamerom pozivom funkcije `startCapture`. Hardver kamere ne vraća podatke na vaš zahtjev. Umjesto toga, šaljete naredbu za početak snimanja, a kamera u pozadini snima sliku, pretvara je u JPEG i pohranjuje u lokalni međuspremnik same kamere. Poziv funkcije `captureReady` zatim provjerava je li snimanje slike dovršeno.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Izgradite i prenesite ovaj kod te provjerite izlaz na serijskom monitoru. Svaki put kada pritisnete gumb C, snimit će se slika i na serijskom monitoru prikazat će se njezina veličina.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Različite slike imat će različite veličine. Komprimiraju se kao JPEG datoteke, a veličina JPEG datoteke za zadanu razlučivost ovisi o sadržaju slike.

> 💁 Ovaj kod možete pronaći u mapi [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Uspješno ste snimili slike pomoću Wio Terminala.

## Neobavezno – provjera slika s kamere pomoću SD kartice

Najjednostavniji način pregledavanja slika koje je snimila kamera jest zapisati ih na SD karticu u Wio Terminalu, a zatim ih pregledati na računalu. Izvedite ovaj korak ako imate slobodnu microSD karticu i utor za microSD karticu na računalu ili adapter.

Wio Terminal podržava samo microSD kartice kapaciteta do 16 GB. Veća SD kartica neće raditi.

### Zadatak – provjera slika s kamere pomoću SD kartice

1. Formatirajte microSD karticu kao FAT32 ili exFAT odgovarajućim aplikacijama na računalu ((Disk Utility u sustavu macOS, File Explorer u sustavu Windows ili alati naredbenog retka u sustavu Linux).)

1. Umetnite microSD karticu u utor odmah ispod prekidača za napajanje. Gurnite je do kraja dok ne klikne i ostane na mjestu. Možda ćete je morati gurnuti noktom ili tankim alatom.

1. Na vrh datoteke `main.cpp` dodajte sljedeće naredbe include:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Prije funkcije `setup` dodajte sljedeću funkciju:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Time se SD kartica konfigurira za rad putem sabirnice SPI.

1. Pozovite je iz funkcije `setup` :

    ```cpp
    setupSDCard();
    ```

1. Iznad funkcije `buttonPressed` dodajte sljedeći kod:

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

    Time se definira globalna varijabla za broj datoteka. Ona se upotrebljava u nazivima slikovnih datoteka kako bi se moglo snimiti više slika s uzastopno uvećavanim nazivima datoteka – `1.jpg`, `2.jpg` i tako dalje.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Pozovite funkciju `saveToSDCard` iz funkcije `buttonPressed` . Poziv mora biti **prije nego što** se međuspremnik izbriše:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Izgradite i prenesite ovaj kod te provjerite izlaz na serijskom monitoru. Svaki put kada pritisnete gumb C, snimit će se slika i spremiti na SD karticu.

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

1. Isključite microSD karticu i izbacite je tako da je lagano pritisnete i otpustite; iskočit će iz utora. Možda ćete za to morati upotrijebiti tanki alat. Umetnite microSD karticu u računalo da biste pregledali slike.

    ![Slika banane snimljena kamerom ArduCam](../../../../../translated_images/hr/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Možda će biti potrebno snimiti nekoliko slika da bi se ravnoteža bijele boje kamere prilagodila. To ćete primijetiti po bojama snimljenih slika; prvih nekoliko možda neće imati ispravne boje. To možete zaobići tako da promijenite kod kako bi snimio nekoliko slika koje se zanemaruju u funkciji `setup` .‌

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
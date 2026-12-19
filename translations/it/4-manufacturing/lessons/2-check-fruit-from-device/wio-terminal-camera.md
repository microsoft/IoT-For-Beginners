# Acquisire un'immagine - Wio Terminal

In questa parte della lezione aggiungerai una fotocamera al tuo Wio Terminal e acquisirai immagini con essa.

## Hardware

Il Wio Terminal ha bisogno di una fotocamera.

La fotocamera che userai è una [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). È una fotocamera da 2 megapixel basata sul sensore d'immagine OV2640. Comunica tramite un'interfaccia SPI per acquisire immagini e usa I<sup>2</sup>C per configurare il sensore.

## Collegare la fotocamera

ArduCam non dispone di una presa Grove; si collega invece ai bus SPI e I<sup>2</sup>C tramite i pin GPIO del Wio Terminal.

### Attività - collegare la fotocamera

Collega la fotocamera.

![Un sensore ArduCam](../../../../../translated_images/it/arducam.20e4e4cbb2682965.webp)

1. I pin sulla base di ArduCam devono essere collegati ai pin GPIO del Wio Terminal. Per individuare più facilmente i pin giusti, applica attorno ai pin l'adesivo con i pin GPIO fornito con il Wio Terminal:

    ![Il Wio Terminal con l'adesivo dei pin GPIO](../../../../../translated_images/it/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Usa dei cavetti jumper per realizzare i seguenti collegamenti:

    | Pin ArduCAM | Pin Wio Terminal | Descrizione                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Selezione del chip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Uscita del controller SPI, ingresso della periferica |
    | MISO        | 21 (SPI_MISO)    | Ingresso del controller SPI, uscita della periferica |
    | SCK         | 23 (SPI_SCLK)    | Clock seriale SPI                        |
    | GND         | 6 (GND)          | Massa - 0 V                             |
    | VCC         | 4 (5V)           | Alimentazione a 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C dati seriali              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C clock seriale             |

    ![Il Wio Terminal collegato all'ArduCam con cavetti jumper](../../../../../translated_images/it/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    I collegamenti GND e VCC forniscono un'alimentazione a 5 V all'ArduCam. Funziona a 5 V, a differenza dei sensori Grove che funzionano a 3 V. L'alimentazione proviene direttamente dalla connessione USB-C che alimenta il dispositivo.

    > 💁 Per il collegamento SPI, le etichette dei pin su ArduCam e i nomi dei pin del Wio Terminal usati nel codice seguono ancora la vecchia convenzione di denominazione. Le istruzioni di questa lezione useranno la nuova convenzione, tranne quando i nomi dei pin sono usati nel codice.

1. Ora puoi collegare il Wio Terminal al computer.

## Programmare il dispositivo per collegarlo alla fotocamera

Ora è possibile programmare il Wio Terminal per usare la fotocamera ArduCAM collegata.

### Attività - programmare il dispositivo per collegarlo alla fotocamera

1. Crea un nuovo progetto Wio Terminal con PlatformIO. Chiama il progetto `fruit-quality-detector`. Aggiungi il codice nella `setup` funzione per configurare la porta seriale.

1. Aggiungi il codice per connetterti al WiFi, inserendo le credenziali WiFi in un file chiamato `config.h`. Non dimenticare di aggiungere le librerie necessarie al `platformio.ini` file.

1. La libreria ArduCam non è disponibile come libreria Arduino installabile dal `platformio.ini` file. Dovrai invece installarla dal codice sorgente, dalla pagina GitHub del progetto. Puoi farlo in uno dei seguenti modi:

    * Clonando il repository da [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Visitando il repository GitHub all'indirizzo [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) e scaricando il codice come file zip dal pulsante **Code** .

1. Ti serve solo la cartella `ArduCAM` di questo codice. Copia l'intera cartella nella cartella `lib` del tuo progetto.

    > ⚠️ È necessario copiare l'intera cartella, in modo che il codice si trovi in `lib/ArduCam`. Non copiare soltanto il contenuto della cartella `ArduCam` nella cartella `lib` : copia tutta la cartella.

1. Il codice della libreria ArduCam funziona con diversi tipi di fotocamera. Il tipo di fotocamera da usare si configura tramite flag del compilatore: in questo modo la libreria compilata rimane il più piccola possibile, eliminando il codice delle fotocamere che non usi. Per configurare la libreria per la fotocamera OV2640, aggiungi quanto segue alla fine del `platformio.ini` file:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Questo imposta due flag del compilatore:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Aggiungi un file header alla cartella `src` chiamato `camera.h`. Conterrà il codice per comunicare con la fotocamera. Aggiungi il codice seguente a questo file:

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

    Questo è codice di basso livello che configura la fotocamera usando le librerie ArduCam ed estrae le immagini quando necessario tramite il bus SPI. È un codice molto specifico per ArduCam, quindi per ora non devi preoccuparti di come funziona.

1. In `main.cpp`, aggiungi il codice seguente sotto le altre istruzioni `include` per includere questo nuovo file e creare un'istanza della classe della fotocamera:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Questo crea una `Camera` che salva le immagini come JPEG con una risoluzione di 640 per 480. Sebbene siano supportate risoluzioni più elevate (fino a 3280x2464), il classificatore di immagini lavora con immagini molto più piccole (227x227) quindi non è necessario acquisire e inviare immagini più grandi.

1. Aggiungi il codice seguente per definire una funzione che configuri la fotocamera:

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

    Questa `setupCamera` funzione inizia configurando su alto il pin di selezione del chip SPI (`PIN_SPI_SS`) , impostando così il Wio Terminal come controller SPI. Avvia quindi i bus I<sup>2</sup>C e SPI. Infine inizializza la classe della fotocamera, che configura le impostazioni del sensore e verifica che tutti i collegamenti siano corretti.

1. Chiama questa funzione alla fine della funzione `setup` :

    ```cpp
    setupCamera();
    ```

1. Compila e carica questo codice, quindi controlla l'output nel monitor seriale. Se vedi `Error setting up the camera!` controlla il cablaggio per verificare che tutti i cavi colleghino i pin corretti di ArduCam ai pin GPIO corretti del Wio Terminal e che tutti i cavetti jumper siano inseriti correttamente.

## Acquisire un'immagine

Ora è possibile programmare il Wio Terminal per acquisire un'immagine quando si preme un pulsante.

### Attività - acquisire un'immagine

1. I microcontrollori eseguono il codice in modo continuo, quindi non è facile attivare un'operazione come scattare una foto senza reagire a un sensore. Il Wio Terminal è dotato di pulsanti, quindi puoi configurare la fotocamera per essere attivata da uno di essi. Aggiungi il codice seguente alla fine della funzione `setup` per configurare il pulsante C (uno dei tre pulsanti sulla parte superiore, quello più vicino all'interruttore di alimentazione).

    ![Il pulsante C sulla parte superiore, il più vicino all'interruttore di alimentazione](../../../../../translated_images/it/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    La modalità `INPUT_PULLUP` inverte essenzialmente un ingresso. Per esempio, normalmente un pulsante invia un segnale basso quando non è premuto e un segnale alto quando è premuto. Se impostata su `INPUT_PULLUP`, invia invece un segnale alto quando non è premuto e un segnale basso quando è premuto.

1. Aggiungi una funzione vuota per rispondere alla pressione del pulsante prima della funzione `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Chiama questa funzione nel metodo `loop` quando viene premuto il pulsante:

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

    Questo codice verifica se il pulsante è premuto. In tal caso, viene chiamata la funzione `buttonPressed` e il ciclo attende per 2 secondi. In questo modo si dà il tempo di rilasciare il pulsante, evitando che una pressione prolungata venga registrata due volte.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Aggiungi il codice seguente alla funzione `buttonPressed` :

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

    Questo codice avvia l'acquisizione della fotocamera chiamando `startCapture`. L'hardware della fotocamera non restituisce i dati quando li richiedi; invii invece un'istruzione per avviare l'acquisizione e la fotocamera lavora in background per acquisire l'immagine, convertirla in JPEG e memorizzarla in un buffer locale della fotocamera stessa. La chiamata `captureReady` verifica quindi se l'acquisizione dell'immagine è terminata.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Compila e carica questo codice, quindi controlla l'output nel monitor seriale. Ogni volta che premi il pulsante C, verrà acquisita un'immagine e nel monitor seriale vedrai la dimensione dell'immagine.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Le dimensioni variano da un'immagine all'altra. Le immagini vengono compresse in formato JPEG e la dimensione del file JPEG per una determinata risoluzione dipende dal contenuto dell'immagine.

> 💁 Puoi trovare questo codice nella cartella [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Hai acquisito correttamente immagini con il tuo Wio Terminal.

## Facoltativo - verificare le immagini della fotocamera usando una scheda SD

Il modo più semplice per visualizzare le immagini acquisite dalla fotocamera è salvarle su una scheda SD nel Wio Terminal e poi visualizzarle sul computer. Esegui questo passaggio se hai una scheda microSD di riserva e uno slot per schede microSD nel computer, oppure un adattatore.

Il Wio Terminal supporta solo schede microSD con capacità massima di 16 GB. Se hai una scheda SD più grande, non funzionerà.

### Attività - verificare le immagini della fotocamera usando una scheda SD

1. Formatta una scheda microSD in FAT32 o exFAT usando l'applicazione appropriata sul computer (Utility Disco su macOS, Esplora file su Windows oppure gli strumenti da riga di comando su Linux)

1. Inserisci la scheda microSD nello slot appena sotto l'interruttore di alimentazione. Spingila fino in fondo, finché scatta e rimane in posizione; potrebbe essere necessario premere con un'unghia o con uno strumento sottile.

1. Aggiungi le seguenti istruzioni include all'inizio del `main.cpp` file:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Aggiungi la funzione seguente prima della funzione `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Questa funzione configura la scheda SD usando il bus SPI.

1. Chiamala dalla funzione `setup` :

    ```cpp
    setupSDCard();
    ```

1. Aggiungi il codice seguente sopra la funzione `buttonPressed` :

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

    Definisce una variabile globale per il conteggio dei file. Viene usata nei nomi dei file immagine, così è possibile acquisire più immagini con nomi progressivi: `1.jpg`, `2.jpg` e così via.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Chiama la funzione `saveToSDCard` dalla funzione `buttonPressed` . La chiamata deve essere eseguita **prima che** il buffer venga eliminato:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Compila e carica questo codice, quindi controlla l'output nel monitor seriale. Ogni volta che premi il pulsante C, verrà acquisita un'immagine e salvata sulla scheda SD.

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

1. Spegni il dispositivo ed espelli la scheda microSD premendola leggermente e rilasciandola: uscirà dallo slot. Potrebbe essere necessario usare uno strumento sottile. Inserisci la scheda microSD nel computer per visualizzare le immagini.

    ![Una foto di una banana acquisita con ArduCam](../../../../../translated_images/it/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Potrebbero essere necessarie alcune immagini affinché il bilanciamento del bianco della fotocamera si regoli. Te ne accorgerai dal colore delle immagini acquisite: le prime potrebbero avere colori alterati. Puoi sempre aggirare il problema modificando il codice in modo che acquisisca alcune immagini da ignorare nella funzione `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
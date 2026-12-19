# Acquisire audio - Wio Terminal

In questa parte della lezione scriverai del codice per acquisire audio con il tuo Wio Terminal. L'acquisizione audio sarà controllata da uno dei pulsanti sulla parte superiore del Wio Terminal.

## Programmare il dispositivo per acquisire audio

Puoi acquisire audio dal microfono usando codice C++. Il Wio Terminal ha solo 192 KB di RAM, una quantità insufficiente per acquisire più di un paio di secondi di audio. Ha anche 4 MB di memoria flash, che puoi usare al suo posto salvandovi l'audio acquisito.

Il microfono integrato acquisisce un segnale analogico, che viene convertito in un segnale digitale utilizzabile dal Wio Terminal. Durante l'acquisizione audio, i dati devono essere acquisiti al momento giusto: ad esempio, per acquisire audio a 16 KHz, l'audio deve essere campionato esattamente 16.000 volte al secondo, a intervalli regolari. Anziché usare il tuo codice per farlo, puoi utilizzare il controller di accesso diretto alla memoria (DMAC). Si tratta di un circuito in grado di acquisire un segnale da una sorgente e scriverlo in memoria senza interrompere il codice in esecuzione sul processore.

✅ Scopri di più sul DMA nella [pagina di Wikipedia sull'accesso diretto alla memoria](https://wikipedia.org/wiki/Direct_memory_access).

![L'audio proveniente dal microfono arriva a un ADC e poi al DMAC. Quest'ultimo scrive i dati in un buffer. Quando il buffer è pieno, i dati vengono elaborati e il DMAC scrive in un secondo buffer](../../../../../translated_images/it/dmac-adc-buffers.4509aee49145c90b.webp)

Il DMAC può acquisire audio dall'ADC a intervalli regolari, ad esempio 16.000 volte al secondo per l'audio a 16 KHz. Può scrivere i dati acquisiti in un buffer di memoria preallocato e, quando questo è pieno, renderlo disponibile al tuo codice per l'elaborazione. L'uso di questa memoria può ritardare l'acquisizione audio, ma puoi configurare più buffer. Il DMAC scrive nel buffer 1 e, quando è pieno, avvisa il tuo codice di elaborarlo mentre il DMAC scrive nel buffer 2. Quando il buffer 2 è pieno, avvisa il tuo codice e torna a scrivere nel buffer 1. In questo modo, finché elabori ciascun buffer in meno tempo di quello necessario per riempirlo, non perderai dati.

Una volta acquisito ciascun buffer, è possibile scriverlo nella memoria flash. Per scrivere nella memoria flash occorre usare indirizzi specifici, indicando dove scrivere e quanti dati scrivere, in modo simile all'aggiornamento di un array di byte in memoria. La memoria flash ha una granularità: le operazioni di cancellazione e scrittura richiedono non solo dimensioni fisse, ma anche l'allineamento a tali dimensioni. Ad esempio, se la granularità è di 4096 byte e richiedi una cancellazione all'indirizzo 4200, potrebbero essere cancellati tutti i dati dagli indirizzi 4096 a 8192. Di conseguenza, quando scrivi i dati audio nella memoria flash, devi suddividerli in blocchi della dimensione corretta.

### Attività: configurare la memoria flash

1. Crea un nuovo progetto Wio Terminal con PlatformIO. Assegna al progetto il nome `smart-timer`. Aggiungi del codice nella `setup` funzione per configurare la porta seriale.

1. Aggiungi le seguenti dipendenze di libreria al `platformio.ini` file per accedere alla memoria flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Apri il `main.cpp` file e aggiungi la seguente direttiva include all'inizio del file per la libreria della memoria flash:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD sta per Serial Flash Universal Driver ed è una libreria progettata per funzionare con tutti i chip di memoria flash

1. Nella `setup` funzione, aggiungi il codice seguente per configurare la libreria di archiviazione flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Questo ciclo continua finché la libreria SFUD non è inizializzata, quindi abilita le letture rapide. È possibile accedere alla memoria flash integrata tramite un'interfaccia seriale periferica in coda (QSPI), un tipo di controller SPI che consente l'accesso continuo tramite una coda con un utilizzo minimo del processore. Questo rende più rapide le operazioni di lettura e scrittura della memoria flash.

1. Crea un nuovo file nella `src` cartella e chiamalo `flash_writer.h`.

1. Aggiungi quanto segue all'inizio di questo file:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Include alcuni file di intestazione necessari, tra cui quello della libreria SFUD, per interagire con la memoria flash

1. Definisci una classe in questo nuovo file di intestazione e chiamala `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Nella `private` sezione, aggiungi il codice seguente:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Definisce alcuni campi per il buffer usato per memorizzare i dati prima di scriverli nella memoria flash. È presente un array di byte, `_sfudBuffer`, in cui scrivere i dati; quando è pieno, i dati vengono scritti nella memoria flash. Il campo `_sfudBufferPos` memorizza la posizione corrente in cui scrivere in questo buffer, mentre `_sfudBufferWritePos` memorizza la posizione nella memoria flash in cui scrivere. `_flash` è un puntatore alla memoria flash in cui scrivere: alcuni microcontrollori hanno più chip di memoria flash.

1. Aggiungi il metodo seguente alla `public` sezione per inizializzare questa classe:

    ```cpp
    void init()
    {
        _flash = sfud_get_device_table() + 0;
        _sfudBufferSize = _flash->chip.erase_gran;
        _sfudBuffer = new byte[_sfudBufferSize];
        _sfudBufferPos = 0;
        _sfudBufferWritePos = 0;
    }
    ```

    Configura la memoria flash su cui scrivere nel Wio Terminal e imposta i buffer in base alla granularità della memoria flash. Si tratta di un metodo `init` anziché di un costruttore, perché deve essere chiamato dopo aver configurato la memoria flash nella `setup` funzione.

1. Aggiungi il codice seguente alla `public` sezione:

    ```cpp
    void writeSfudBuffer(byte b)
    {
        _sfudBuffer[_sfudBufferPos++] = b;
        if (_sfudBufferPos == _sfudBufferSize)
        {
            sfud_erase_write(_flash, _sfudBufferWritePos, _sfudBufferSize, _sfudBuffer);
            _sfudBufferWritePos += _sfudBufferSize;
            _sfudBufferPos = 0;
        }
    }

    void writeSfudBuffer(byte *b, size_t len)
    {
        for (size_t i = 0; i < len; ++i)
        {
            writeSfudBuffer(b[i]);
        }
    }

    void flushSfudBuffer()
    {
        if (_sfudBufferPos > 0)
        {
            sfud_erase_write(_flash, _sfudBufferWritePos, _sfudBufferSize, _sfudBuffer);
            _sfudBufferWritePos += _sfudBufferSize;
            _sfudBufferPos = 0;
        }
    }
    ```

    Questo codice definisce i metodi per scrivere byte nel sistema di archiviazione flash. Scrive i dati in un buffer in memoria delle dimensioni corrette per la memoria flash; quando il buffer è pieno, viene scritto nella memoria flash, cancellando eventuali dati già presenti in quella posizione. È disponibile anche un metodo `flushSfudBuffer` per scrivere un buffer incompleto, poiché i dati acquisiti non saranno multipli esatti della granularità e sarà quindi necessario scrivere anche la parte finale dei dati.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Attività: configurare l'acquisizione audio

1. Crea un nuovo file nella `src` cartella e chiamalo `config.h`.

1. Aggiungi quanto segue all'inizio di questo file:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Questo codice imposta alcune costanti per l'acquisizione audio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Crea un nuovo file nella `src` cartella e chiamalo `mic.h`.

1. Aggiungi quanto segue all'inizio di questo file:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Include alcuni file di intestazione necessari, tra cui i file `config.h` e `FlashWriter` .

1. Aggiungi quanto segue per definire una classe `Mic` in grado di acquisire audio dal microfono:

    ```cpp
    class Mic
    {
    public:
        Mic()
        {
            _isRecording = false;
            _isRecordingReady = false;
        }
    
        void startRecording()
        {
            _isRecording = true;
            _isRecordingReady = false;
        }
    
        bool isRecording()
        {
            return _isRecording;
        }
    
        bool isRecordingReady()
        {
            return _isRecordingReady;
        }
    
    private:
        volatile bool _isRecording;
        volatile bool _isRecordingReady;
        FlashWriter _writer;
    };
    
    Mic mic;
    ```

    Al momento, questa classe contiene solo un paio di campi che indicano se la registrazione è iniziata e se una registrazione è pronta per essere utilizzata. Quando il DMAC è configurato, scrive continuamente nei buffer di memoria; il flag `_isRecording` determina quindi se i dati devono essere elaborati o ignorati. Il flag `_isRecordingReady` viene impostato quando sono stati acquisiti i 4 secondi di audio richiesti. Il campo `_writer` viene usato per salvare i dati audio nella memoria flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Aggiungi il codice seguente alla `private` sezione della `Mic` classe:

    ```cpp
    typedef struct
    {
        uint16_t btctrl;
        uint16_t btcnt;
        uint32_t srcaddr;
        uint32_t dstaddr;
        uint32_t descaddr;
    } dmacdescriptor;

    // Globals - DMA and ADC
    volatile dmacdescriptor _wrb[DMAC_CH_NUM] __attribute__((aligned(16)));
    dmacdescriptor _descriptor_section[DMAC_CH_NUM] __attribute__((aligned(16)));
    dmacdescriptor _descriptor __attribute__((aligned(16)));

    void configureDmaAdc()
    {
        // Configure DMA to sample from ADC at a regular interval (triggered by timer/counter)
        DMAC->BASEADDR.reg = (uint32_t)_descriptor_section;                    // Specify the location of the descriptors
        DMAC->WRBADDR.reg = (uint32_t)_wrb;                                    // Specify the location of the write back descriptors
        DMAC->CTRL.reg = DMAC_CTRL_DMAENABLE | DMAC_CTRL_LVLEN(0xf);           // Enable the DMAC peripheral
        DMAC->Channel[1].CHCTRLA.reg = DMAC_CHCTRLA_TRIGSRC(TC5_DMAC_ID_OVF) | // Set DMAC to trigger on TC5 timer overflow
                                        DMAC_CHCTRLA_TRIGACT_BURST;             // DMAC burst transfer

        _descriptor.descaddr = (uint32_t)&_descriptor_section[1];                    // Set up a circular descriptor
        _descriptor.srcaddr = (uint32_t)&ADC1->RESULT.reg;                           // Take the result from the ADC0 RESULT register
        _descriptor.dstaddr = (uint32_t)_adc_buf_0 + sizeof(uint16_t) * ADC_BUF_LEN; // Place it in the adc_buf_0 array
        _descriptor.btcnt = ADC_BUF_LEN;                                             // Beat count
        _descriptor.btctrl = DMAC_BTCTRL_BEATSIZE_HWORD |                            // Beat size is HWORD (16-bits)
                                DMAC_BTCTRL_DSTINC |                                    // Increment the destination address
                                DMAC_BTCTRL_VALID |                                     // Descriptor is valid
                                DMAC_BTCTRL_BLOCKACT_SUSPEND;                           // Suspend DMAC channel 0 after block transfer
        memcpy(&_descriptor_section[0], &_descriptor, sizeof(_descriptor));          // Copy the descriptor to the descriptor section

        _descriptor.descaddr = (uint32_t)&_descriptor_section[0];                    // Set up a circular descriptor
        _descriptor.srcaddr = (uint32_t)&ADC1->RESULT.reg;                           // Take the result from the ADC0 RESULT register
        _descriptor.dstaddr = (uint32_t)_adc_buf_1 + sizeof(uint16_t) * ADC_BUF_LEN; // Place it in the adc_buf_1 array
        _descriptor.btcnt = ADC_BUF_LEN;                                             // Beat count
        _descriptor.btctrl = DMAC_BTCTRL_BEATSIZE_HWORD |                            // Beat size is HWORD (16-bits)
                                DMAC_BTCTRL_DSTINC |                                    // Increment the destination address
                                DMAC_BTCTRL_VALID |                                     // Descriptor is valid
                                DMAC_BTCTRL_BLOCKACT_SUSPEND;                           // Suspend DMAC channel 0 after block transfer
        memcpy(&_descriptor_section[1], &_descriptor, sizeof(_descriptor));          // Copy the descriptor to the descriptor section

        // Configure NVIC
        NVIC_SetPriority(DMAC_1_IRQn, 0); // Set the Nested Vector Interrupt Controller (NVIC) priority for DMAC1 to 0 (highest)
        NVIC_EnableIRQ(DMAC_1_IRQn);      // Connect DMAC1 to Nested Vector Interrupt Controller (NVIC)

        // Activate the suspend (SUSP) interrupt on DMAC channel 1
        DMAC->Channel[1].CHINTENSET.reg = DMAC_CHINTENSET_SUSP;

        // Configure ADC
        ADC1->INPUTCTRL.bit.MUXPOS = ADC_INPUTCTRL_MUXPOS_AIN12_Val; // Set the analog input to ADC0/AIN2 (PB08 - A4 on Metro M4)
        while (ADC1->SYNCBUSY.bit.INPUTCTRL)
            ;                              // Wait for synchronization
        ADC1->SAMPCTRL.bit.SAMPLEN = 0x00; // Set max Sampling Time Length to half divided ADC clock pulse (2.66us)
        while (ADC1->SYNCBUSY.bit.SAMPCTRL)
            ;                                         // Wait for synchronization
        ADC1->CTRLA.reg = ADC_CTRLA_PRESCALER_DIV128; // Divide Clock ADC GCLK by 128 (48MHz/128 = 375kHz)
        ADC1->CTRLB.reg = ADC_CTRLB_RESSEL_12BIT |    // Set ADC resolution to 12 bits
                            ADC_CTRLB_FREERUN;          // Set ADC to free run mode
        while (ADC1->SYNCBUSY.bit.CTRLB)
            ;                       // Wait for synchronization
        ADC1->CTRLA.bit.ENABLE = 1; // Enable the ADC
        while (ADC1->SYNCBUSY.bit.ENABLE)
            ;                       // Wait for synchronization
        ADC1->SWTRIG.bit.START = 1; // Initiate a software trigger to start an ADC conversion
        while (ADC1->SYNCBUSY.bit.SWTRIG)
            ; // Wait for synchronization

        // Enable DMA channel 1
        DMAC->Channel[1].CHCTRLA.bit.ENABLE = 1;

        // Configure Timer/Counter 5
        GCLK->PCHCTRL[TC5_GCLK_ID].reg = GCLK_PCHCTRL_CHEN |     // Enable peripheral channel for TC5
                                            GCLK_PCHCTRL_GEN_GCLK1; // Connect generic clock 0 at 48MHz

        TC5->COUNT16.WAVE.reg = TC_WAVE_WAVEGEN_MFRQ; // Set TC5 to Match Frequency (MFRQ) mode
        TC5->COUNT16.CC[0].reg = 3000 - 1;            // Set the trigger to 16 kHz: (4Mhz / 16000) - 1
        while (TC5->COUNT16.SYNCBUSY.bit.CC0)
            ; // Wait for synchronization

        // Start Timer/Counter 5
        TC5->COUNT16.CTRLA.bit.ENABLE = 1; // Enable the TC5 timer
        while (TC5->COUNT16.SYNCBUSY.bit.ENABLE)
            ; // Wait for synchronization
    }

    uint16_t _adc_buf_0[ADC_BUF_LEN];
    uint16_t _adc_buf_1[ADC_BUF_LEN];
    ```

    Questo codice definisce un metodo `configureDmaAdc` che configura il DMAC, lo collega all'ADC e lo imposta per riempire alternativamente due buffer distinti, `_adc_buf_0` e `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Aggiungi il codice seguente subito dopo:

    ```cpp
    // WAV files have a header. This struct defines that header
    struct wavFileHeader
    {
        char riff[4];         /* "RIFF"                                  */
        long flength;         /* file length in bytes                    */
        char wave[4];         /* "WAVE"                                  */
        char fmt[4];          /* "fmt "                                  */
        long chunk_size;      /* size of FMT chunk in bytes (usually 16) */
        short format_tag;     /* 1=PCM, 257=Mu-Law, 258=A-Law, 259=ADPCM */
        short num_chans;      /* 1=mono, 2=stereo                        */
        long srate;           /* Sampling rate in samples per second     */
        long bytes_per_sec;   /* bytes per second = srate*bytes_per_samp */
        short bytes_per_samp; /* 2=16-bit mono, 4=16-bit stereo          */
        short bits_per_samp;  /* Number of bits per sample               */
        char data[4];         /* "data"                                  */
        long dlength;         /* data length in bytes (filelength - 44)  */
    };

    void initBufferHeader()
    {
        wavFileHeader wavh;

        strncpy(wavh.riff, "RIFF", 4);
        strncpy(wavh.wave, "WAVE", 4);
        strncpy(wavh.fmt, "fmt ", 4);
        strncpy(wavh.data, "data", 4);

        wavh.chunk_size = 16;
        wavh.format_tag = 1; // PCM
        wavh.num_chans = 1;  // mono
        wavh.srate = RATE;
        wavh.bytes_per_sec = (RATE * 1 * 16 * 1) / 8;
        wavh.bytes_per_samp = 2;
        wavh.bits_per_samp = 16;
        wavh.dlength = RATE * 2 * 1 * 16 / 2;
        wavh.flength = wavh.dlength + 44;

        _writer.writeSfudBuffer((byte *)&wavh, 44);
    }
    ```

    Questo codice definisce l'intestazione WAV come una struct che occupa 44 byte di memoria. Vi scrive informazioni sulla frequenza, le dimensioni e il numero di canali del file audio. L'intestazione viene poi scritta nella memoria flash

1. Sotto questo codice, aggiungi quanto segue per dichiarare un metodo da chiamare quando i buffer audio sono pronti per essere elaborati:

    ```cpp
    void audioCallback(uint16_t *buf, uint32_t buf_len)
    {
        static uint32_t idx = 44;

        if (_isRecording)
        {
            for (uint32_t i = 0; i < buf_len; i++)
            {
                int16_t audio_value = ((int16_t)buf[i] - 2048) * 16;

                _writer.writeSfudBuffer(audio_value & 0xFF);
                _writer.writeSfudBuffer((audio_value >> 8) & 0xFF);
            }

            idx += buf_len;
                
            if (idx >= BUFFER_SIZE)
            {
                _writer.flushSfudBuffer();
                idx = 44;
                _isRecording = false;
                _isRecordingReady = true;
            }
        }
    }
    ```

    I buffer audio sono array di interi a 16 bit che contengono l'audio proveniente dall'ADC. L'ADC restituisce valori senza segno a 12 bit (0-1023), che devono quindi essere convertiti in valori con segno a 16 bit e successivamente in 2 byte da memorizzare come dati binari grezzi.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Nella `public` sezione della `Mic` classe, aggiungi il codice seguente:

    ```cpp
    void dmaHandler()
    {
        static uint8_t count = 0;

        if (DMAC->Channel[1].CHINTFLAG.bit.SUSP)
        {
            DMAC->Channel[1].CHCTRLB.reg = DMAC_CHCTRLB_CMD_RESUME;
            DMAC->Channel[1].CHINTFLAG.bit.SUSP = 1;

            if (count)
            {
                audioCallback(_adc_buf_0, ADC_BUF_LEN);
            }
            else
            {
                audioCallback(_adc_buf_1, ADC_BUF_LEN);
            }

            count = (count + 1) % 2;
        }
    }
    ```

    Questo codice verrà chiamato dal DMAC per indicare al tuo codice di elaborare i buffer. Verifica che ci siano dati da elaborare e chiama il metodo `audioCallback` con il buffer corrispondente.

1. Fuori dalla classe, dopo la dichiarazione `Mic mic;` , aggiungi il codice seguente:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    La `DMAC_1_Handler` verrà chiamata dal DMAC quando i buffer saranno pronti per essere elaborati. Questa funzione viene individuata tramite il nome, quindi è sufficiente che esista per poter essere chiamata.

1. Aggiungi i due metodi seguenti alla `public` sezione della `Mic` classe:

    ```cpp
    void init()
    {
        analogReference(AR_INTERNAL2V23);

        _writer.init();

        initBufferHeader();
        configureDmaAdc();
    }

    void reset()
    {
        _isRecordingReady = false;
        _isRecording = false;

        _writer.reset();

        initBufferHeader();
    }
    ```

    Il metodo `init` contiene il codice per inizializzare la classe `Mic` . Questo metodo imposta la tensione corretta per il pin Mic, configura il writer della memoria flash, scrive l'intestazione del file WAV e configura il DMAC. Il metodo `reset` reimposta la memoria flash e riscrive l'intestazione dopo che l'audio è stato acquisito e utilizzato.

### Attività: acquisire audio

1. Nel `main.cpp` file, aggiungi una direttiva include per il file di intestazione `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Nella `setup` funzione, inizializza il pulsante C. L'acquisizione audio inizierà quando premi questo pulsante e continuerà per 4 secondi:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Subito dopo, inizializza il microfono e stampa sulla console un messaggio che indica che l'audio è pronto per essere acquisito:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Sopra la funzione `loop` , definisci una funzione per elaborare l'audio acquisito. Per ora non fa nulla, ma più avanti in questa lezione invierà il parlato per la conversione in testo:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Aggiungi quanto segue alla `loop` funzione:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW && !mic.isRecording())
        {
            Serial.println("Starting recording...");
            mic.startRecording();
        }
    
        if (!mic.isRecording() && mic.isRecordingReady())
        {
            Serial.println("Finished recording");
    
            processAudio();
    
            mic.reset();
        }
    }
    ```

    Questo codice controlla il pulsante C e, se viene premuto mentre la registrazione non è iniziata, imposta a true il campo `_isRecording` della classe `Mic` . Questo farà sì che il metodo `audioCallback` della classe `Mic` memorizzi l'audio finché non saranno stati acquisiti 4 secondi. Una volta acquisiti i 4 secondi di audio, il campo `_isRecording` viene impostato su false e il campo `_isRecordingReady` su true. Questo viene quindi controllato nella `loop` funzione e, quando è true, viene chiamata la funzione `processAudio` , quindi la classe del microfono viene reimpostata.

1. Compila questo codice, caricalo sul Wio Terminal e provalo tramite il monitor seriale. Premi il pulsante C (quello sul lato sinistro, più vicino all'interruttore di alimentazione), e parla. Verranno acquisiti 4 secondi di audio.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Puoi trovare questo codice nella [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) cartella.

😀 Il tuo programma di registrazione audio è stato un successo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
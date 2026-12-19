# Audio aufnehmen – Wio Terminal

In diesem Teil der Lektion schreiben Sie Code, um Audio auf Ihrem Wio Terminal aufzunehmen. Die Audioaufnahme wird über eine der Tasten oben am Wio Terminal gesteuert.

## Gerät für die Audioaufnahme programmieren

Sie können mit C++-Code Audio über das Mikrofon aufnehmen. Das Wio Terminal verfügt nur über 192 KB RAM, was nicht ausreicht, um mehr als ein paar Sekunden Audio aufzunehmen. Es hat außerdem 4 MB Flash-Speicher, der stattdessen verwendet werden kann, indem die aufgenommenen Audiodaten darin gespeichert werden.

Das integrierte Mikrofon nimmt ein analoges Signal auf, das in ein digitales Signal umgewandelt wird, mit dem das Wio Terminal arbeiten kann. Bei der Audioaufnahme müssen die Daten zum richtigen Zeitpunkt erfasst werden – um Audio beispielsweise mit 16 kHz aufzunehmen, müssen die Audiodaten exakt 16.000-mal pro Sekunde in gleichmäßigen Abständen abgetastet werden. Anstatt Ihren Code dafür zu verwenden, können Sie den Controller für direkten Speicherzugriff verwenden (DMAC). Dabei handelt es sich um eine Schaltung, die ein Signal an einer Stelle erfassen und in den Speicher schreiben kann, ohne den auf dem Prozessor laufenden Code zu unterbrechen.

✅ Lesen Sie mehr über DMA auf der [Wikipedia-Seite zum direkten Speicherzugriff](https://wikipedia.org/wiki/Direct_memory_access).

![Das Audiosignal vom Mikrofon gelangt zu einem ADC und dann zum DMAC. Dieser schreibt die Daten in einen Puffer. Sobald dieser Puffer voll ist, wird er verarbeitet und der DMAC schreibt in einen zweiten Puffer](../../../../../translated_images/de/dmac-adc-buffers.4509aee49145c90b.webp)

Der DMAC kann Audio in festen Intervallen vom ADC aufnehmen, zum Beispiel 16.000-mal pro Sekunde für Audio mit 16 kHz. Die aufgenommenen Daten können in einen vorab reservierten Speicherpuffer geschrieben werden. Sobald dieser voll ist, kann er Ihrem Code zur Verarbeitung bereitgestellt werden. Die Verwendung dieses Speichers kann die Audioaufnahme verzögern, aber Sie können mehrere Puffer einrichten. Der DMAC schreibt in Puffer 1 und benachrichtigt Ihren Code, sobald dieser voll ist, damit Puffer 1 verarbeitet wird, während der DMAC in Puffer 2 schreibt. Ist Puffer 2 voll, benachrichtigt er Ihren Code und schreibt wieder in Puffer 1. Solange Sie jeden Puffer schneller verarbeiten, als es dauert, ihn zu füllen, gehen keine Daten verloren.

Sobald jeder Puffer gefüllt wurde, kann er in den Flash-Speicher geschrieben werden. Der Flash-Speicher muss unter Verwendung festgelegter Adressen beschrieben werden; dabei wird angegeben, wohin und wie viele Daten geschrieben werden sollen – ähnlich wie beim Aktualisieren eines Byte-Arrays im Speicher. Für den Flash-Speicher gilt eine Granularität: Lösch- und Schreibvorgänge müssen nicht nur eine feste Größe haben, sondern auch an dieser Größe ausgerichtet sein. Wenn die Granularität beispielsweise 4096 Byte beträgt und Sie einen Löschvorgang an Adresse 4200 anfordern, könnten alle Daten von Adresse 4096 bis 8192 gelöscht werden. Das bedeutet, dass die Audiodaten beim Schreiben in den Flash-Speicher in Blöcken der richtigen Größe vorliegen müssen.

### Aufgabe – Flash-Speicher konfigurieren

1. Erstellen Sie mit PlatformIO ein ganz neues Wio-Terminal-Projekt. Nennen Sie dieses Projekt `smart-timer`Fügen Sie Code in die `setup` Funktion ein, um den seriellen Anschluss zu konfigurieren.

1. Fügen Sie die folgenden Bibliotheksabhängigkeiten zur `platformio.ini` Datei hinzu, um auf den Flash-Speicher zugreifen zu können:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Öffnen Sie die `main.cpp` Datei und fügen Sie oben in der Datei die folgende Include-Direktive für die Flash-Speicherbibliothek ein:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD steht für Serial Flash Universal Driver. Diese Bibliothek wurde für die Verwendung mit allen Flash-Speicherchips entwickelt.

1. Fügen Sie in der `setup` Funktion den folgenden Code hinzu, um die Flash-Speicherbibliothek einzurichten:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Damit wird so lange gewartet, bis die SFUD-Bibliothek initialisiert ist, und anschließend werden schnelle Lesevorgänge aktiviert. Auf den integrierten Flash-Speicher kann über eine Queued Serial Peripheral Interface (QSPI), einen SPI-Controller, der einen kontinuierlichen Zugriff über eine Warteschlange bei minimaler Prozessorbelastung ermöglicht, zugegriffen werden. Dadurch wird das Lesen und Schreiben im Flash-Speicher beschleunigt.

1. Erstellen Sie eine neue Datei im `src` Ordner mit dem Namen `flash_writer.h`.

1. Fügen Sie oben in dieser Datei Folgendes ein:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Damit werden einige benötigte Headerdateien eingebunden, darunter die Headerdatei der SFUD-Bibliothek für den Zugriff auf den Flash-Speicher.

1. Definieren Sie in dieser neuen Headerdatei eine Klasse mit dem Namen `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Fügen Sie im `private` Abschnitt den folgenden Code ein:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Damit werden einige Felder für den Puffer definiert, in dem Daten vor dem Schreiben in den Flash-Speicher abgelegt werden. Es gibt ein Byte-Array, `_sfudBuffer`, in das Daten geschrieben werden. Sobald es voll ist, werden die Daten in den Flash-Speicher geschrieben. Das Feld `_sfudBufferPos` speichert die aktuelle Schreibposition in diesem Puffer, und das Feld `_sfudBufferWritePos` speichert die Schreibposition im Flash-Speicher. `_flash` ist ein Zeiger auf den Flash-Speicher, in den geschrieben werden soll – einige Mikrocontroller verfügen über mehrere Flash-Speicherchips.

1. Fügen Sie die folgende Methode zum `public` Abschnitt hinzu, um diese Klasse zu initialisieren:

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

    Damit wird der Flash-Speicher des Wio Terminal für Schreibvorgänge konfiguriert und es werden Puffer eingerichtet, deren Größe sich nach der Granularität des Flash-Speichers richtet. Dies geschieht in einer `init` Methode und nicht im Konstruktor, da diese Methode erst aufgerufen werden muss, nachdem der Flash-Speicher in der `setup` Funktion eingerichtet wurde.

1. Fügen Sie den folgenden Code zum `public` Abschnitt hinzu:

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

    Dieser Code definiert Methoden zum Schreiben von Bytes in den Flash-Speicher. Dabei werden die Daten zunächst in einen Arbeitsspeicherpuffer geschrieben, der die passende Größe für den Flash-Speicher hat. Sobald dieser voll ist, werden die Daten in den Flash-Speicher geschrieben und vorhandene Daten an dieser Stelle gelöscht. Außerdem gibt es eine `flushSfudBuffer` Methode, um einen unvollständigen Puffer zu schreiben. Da die aufgenommenen Daten kein exaktes Vielfaches der Granularität sein werden, muss der letzte Teil der Daten ebenfalls geschrieben werden.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Aufgabe – Audioaufnahme einrichten

1. Erstellen Sie eine neue Datei im `src` Ordner mit dem Namen `config.h`.

1. Fügen Sie oben in dieser Datei Folgendes ein:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Dieser Code richtet einige Konstanten für die Audioaufnahme ein.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Erstellen Sie eine neue Datei im `src` Ordner mit dem Namen `mic.h`.

1. Fügen Sie oben in dieser Datei Folgendes ein:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Damit werden einige benötigte Headerdateien eingebunden, darunter die Headerdateien `config.h` und `FlashWriter` .

1. Fügen Sie den folgenden Code hinzu, um eine `Mic` Klasse zu definieren, die Audio über das Mikrofon aufnehmen kann:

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

    Diese Klasse enthält derzeit nur einige Felder, mit denen festgehalten wird, ob die Aufnahme gestartet wurde und ob eine Aufnahme zur Verwendung bereit ist. Wenn der DMAC eingerichtet ist, schreibt er kontinuierlich in Speicherpuffer. Mit dem Flag `_isRecording` wird festgelegt, ob diese verarbeitet oder ignoriert werden sollen. Das Flag `_isRecordingReady` wird gesetzt, wenn die erforderlichen 4 Sekunden Audio aufgenommen wurden. Das Feld `_writer` wird verwendet, um die Audiodaten im Flash-Speicher abzulegen.

    A global variable is then declared for an instance of the `Mic` class.

1. Fügen Sie den folgenden Code zum `private` Abschnitt der `Mic` Klasse hinzu:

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

    Dieser Code definiert eine `configureDmaAdc` Methode, die den DMAC konfiguriert, ihn mit dem ADC verbindet und so einstellt, dass er abwechselnd zwei verschiedene Puffer befüllt, `_adc_buf_0` und `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Fügen Sie darunter den folgenden Code ein:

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

    Dieser Code definiert den WAV-Header als Struktur, die 44 Byte Speicher belegt. Darin werden Angaben zur Abtastrate, Größe und Anzahl der Kanäle der Audiodatei gespeichert. Dieser Header wird anschließend in den Flash-Speicher geschrieben.

1. Fügen Sie unter diesem Code Folgendes ein, um eine Methode zu deklarieren, die aufgerufen wird, sobald die Audiopuffer zur Verarbeitung bereit sind:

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

    Die Audiopuffer sind Arrays aus 16-Bit-Ganzzahlen, die die Audiodaten des ADC enthalten. Der ADC gibt vorzeichenlose 12-Bit-Werte zurück (0-1023). Diese müssen daher in vorzeichenbehaftete 16-Bit-Werte und anschließend in 2 Byte umgewandelt werden, um als binäre Rohdaten gespeichert zu werden.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Fügen Sie im `public` Abschnitt der `Mic` Klasse den folgenden Code ein:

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

    Dieser Code wird vom DMAC aufgerufen, um Ihren Code zur Verarbeitung der Puffer aufzufordern. Er prüft, ob Daten zu verarbeiten sind, und ruft die Methode `audioCallback` mit dem entsprechenden Puffer auf.

1. Fügen Sie außerhalb der Klasse, nach der Deklaration `Mic mic;` den folgenden Code ein:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Die Funktion `DMAC_1_Handler` wird vom DMAC aufgerufen, sobald die Puffer zur Verarbeitung bereit sind. Die Funktion wird anhand ihres Namens gefunden und muss daher lediglich vorhanden sein, damit sie aufgerufen werden kann.

1. Fügen Sie die folgenden beiden Methoden zum `public` Abschnitt der `Mic` Klasse hinzu:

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

    Die `init` Methode enthält Code zur Initialisierung der Klasse `Mic` . Mit dieser Methode wird die richtige Spannung für den Mikrofon-Pin eingestellt, der Flash-Speicherschreiber eingerichtet, der WAV-Datei-Header geschrieben und der DMAC konfiguriert. Die Methode `reset` setzt den Flash-Speicher zurück und schreibt den Header erneut, nachdem das Audio aufgenommen und verwendet wurde.

### Aufgabe – Audio aufnehmen

1. Fügen Sie in der `main.cpp` Datei eine Include-Direktive für die Headerdatei `mic.h` ein:

    ```cpp
    #include "mic.h"
    ```

1. Initialisieren Sie in der `setup` Funktion die C-Taste. Die Audioaufnahme beginnt, wenn diese Taste gedrückt wird, und läuft 4 Sekunden lang:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Initialisieren Sie darunter das Mikrofon und geben Sie anschließend in der Konsole aus, dass die Audioaufnahme bereit ist:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Definieren Sie oberhalb der `loop` Funktion eine Funktion zur Verarbeitung des aufgenommenen Audios. Diese tut vorerst nichts, wird aber später in dieser Lektion die Sprache zur Umwandlung in Text senden:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Fügen Sie der `loop` Funktion den folgenden Code hinzu:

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

    Dieser Code prüft die C-Taste. Wenn sie gedrückt wird und die Aufnahme noch nicht gestartet wurde, wird das Feld `_isRecording` der `Mic` Klasse auf true gesetzt. Dadurch speichert die Methode `audioCallback` der `Mic` Klasse Audio, bis 4 Sekunden aufgenommen wurden. Sobald 4 Sekunden Audio aufgenommen wurden, wird das Feld `_isRecording` auf false und das Feld `_isRecordingReady` auf true gesetzt. Dies wird anschließend in der Funktion `loop` geprüft. Ist der Wert true, wird die Funktion `processAudio` aufgerufen und die Mikrofonklasse anschließend zurückgesetzt.

1. Kompilieren Sie diesen Code, laden Sie ihn auf Ihr Wio Terminal hoch und testen Sie ihn über den seriellen Monitor. Drücken Sie die C-Taste (– die linke Taste, die dem Netzschalter am nächsten ist)und sprechen Sie. Es werden 4 Sekunden Audio aufgenommen.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Du findest diesen Code im [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) Ordner.

😀 Dein Audioaufnahmeprogramm war ein Erfolg!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
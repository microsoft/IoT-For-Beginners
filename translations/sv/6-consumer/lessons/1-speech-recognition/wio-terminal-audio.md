# Spela in ljud – Wio Terminal

I den här delen av lektionen skriver du kod för att spela in ljud på din Wio Terminal. Ljudinspelningen styrs med en av knapparna på ovansidan av Wio Terminal.

## Programmera enheten för att spela in ljud

Du kan spela in ljud från mikrofonen med C++-kod. Wio Terminal har bara 192 KB RAM, vilket inte räcker för att spela in mer än ett par sekunders ljud. Den har också 4 MB flashminne, som därför kan användas i stället för att spara inspelat ljud.

Den inbyggda mikrofonen fångar upp en analog signal, som omvandlas till en digital signal som Wio Terminal kan använda. När ljud spelas in måste data samlas in vid rätt tidpunkter – om du till exempel vill spela in ljud med 16 kHz måste ljudet samlas in exakt 16 000 gånger per sekund, med lika långa intervall mellan varje sampling. I stället för att låta din kod göra detta kan du använda styrenheten för direkt minnesåtkomst (DMAC). Det är en krets som kan fånga upp en signal från någonstans och skriva den till minnet utan att avbryta koden som körs på processorn.

✅ Läs mer om DMA på [Wikipedias sida om direkt minnesåtkomst](https://wikipedia.org/wiki/Direct_memory_access).

![Ljudet från mikrofonen går till en ADC och sedan till DMAC. Den skriver till en buffert. När bufferten är full bearbetas den, och DMAC skriver till en andra buffert](../../../../../translated_images/sv/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC kan spela in ljud från ADC:n med fasta intervall, till exempel 16 000 gånger per sekund för ljud med 16 kHz. Den kan skriva de insamlade data till en förallokerad minnesbuffert och göra dem tillgängliga för din kod när bufferten är full. Att använda det här minnet kan fördröja ljudinspelningen, men du kan konfigurera flera buffertar. DMAC skriver till buffert 1 och meddelar sedan din kod att bearbeta buffert 1 när den är full, medan DMAC skriver till buffert 2. När buffert 2 är full meddelar den din kod och börjar åter skriva till buffert 1. Så länge du bearbetar varje buffert på kortare tid än det tar att fylla en buffert förlorar du inga data.

När varje buffert har fyllts kan den skrivas till flashminnet. Flashminne måste skrivas med angivna adresser, där man anger var och hur mycket som ska skrivas, ungefär som när man uppdaterar en byte-array i minnet. Flashminne har en kornighet, vilket innebär att raderings- och skrivåtgärder inte bara måste ha en fast storlek, utan även vara justerade efter den storleken. Om kornigheten till exempel är 4 096 byte och du begär en radering vid adress 4 200 kan alla data från adress 4 096 till 8 192 raderas. Därför måste ljuddata delas upp i delar av rätt storlek när de skrivs till flashminnet.

### Uppgift – konfigurera flashminnet

1. Skapa ett helt nytt Wio Terminal-projekt med PlatformIO. Ge projektet namnet `smart-timer`. Lägg till kod i `setup` funktionen för att konfigurera serieporten.

1. Lägg till följande biblioteksberoenden i `platformio.ini` filen för att få åtkomst till flashminnet:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Öppna `main.cpp` filen och lägg till följande include-direktiv högst upp i filen för flashminnesbiblioteket:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD står för Serial Flash Universal Driver och är ett bibliotek som är utformat för att fungera med alla flashminneskretsar

1. I `setup` funktionen lägger du till följande kod för att konfigurera flashlagringsbiblioteket:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Detta körs i en loop tills SFUD-biblioteket har initierats och aktiverar sedan snabbläsning. Det inbyggda flashminnet kan nås via ett Queued Serial Peripheral Interface (QSPI), en typ av SPI-styrenhet som möjliggör kontinuerlig åtkomst via en kö med minimal processoranvändning. Det gör läsning och skrivning till flashminnet snabbare.

1. Skapa en ny fil i mappen `src` som heter `flash_writer.h`.

1. Lägg till följande högst upp i filen:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Detta inkluderar några nödvändiga headerfiler, bland annat headerfilen för SFUD-biblioteket som används för att kommunicera med flashminnet

1. Definiera en klass i den här nya headerfilen som heter `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. I `private` avsnittet lägger du till följande kod:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Detta definierar några fält för bufferten som används för att lagra data innan de skrivs till flashminnet. Det finns en byte-array, `_sfudBuffer`, dit data skrivs. När den är full skrivs data till flashminnet. Fältet `_sfudBufferPos` lagrar den aktuella platsen att skriva till i den här bufferten, och fältet `_sfudBufferWritePos` lagrar platsen i flashminnet som data ska skrivas till. `_flash` är en pekare till flashminnet som data ska skrivas till – vissa mikrokontroller har flera flashminneskretsar.

1. Lägg till följande metod i avsnittet `public` för att initiera den här klassen:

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

    Detta konfigurerar flashminnet i Wio Terminal för skrivning och ställer in buffertarna utifrån flashminnets kornstorlek. Detta görs i en `init` metod i stället för i en konstruktor, eftersom den måste anropas efter att flashminnet har konfigurerats i `setup` funktionen.

1. Lägg till följande kod i avsnittet `public` :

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

    Den här koden definierar metoder för att skriva byte till flashlagringssystemet. Den fungerar genom att skriva till en minnesbuffert som har rätt storlek för flashminnet. När bufferten är full skrivs den till flashminnet och eventuella befintliga data på den platsen raderas. Det finns också en `flushSfudBuffer` för att skriva en ofullständig buffert, eftersom de insamlade data inte kommer att vara en exakt multipel av kornstorleken. Därför måste den sista delen av data skrivas.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Uppgift – konfigurera ljudinspelning

1. Skapa en ny fil i mappen `src` som heter `config.h`.

1. Lägg till följande högst upp i filen:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Den här koden definierar några konstanter för ljudinspelningen.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Skapa en ny fil i mappen `src` som heter `mic.h`.

1. Lägg till följande högst upp i filen:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Detta inkluderar några nödvändiga headerfiler, däribland `config.h` och `FlashWriter` headerfilerna.

1. Lägg till följande för att definiera en `Mic` klass som kan spela in ljud från mikrofonen:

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

    Den här klassen har för närvarande bara ett par fält för att hålla reda på om inspelningen har startat och om en inspelning är redo att användas. När DMAC har konfigurerats skriver den kontinuerligt till minnesbuffertar, så `_isRecording` flaggan avgör om dessa ska bearbetas eller ignoreras. Flaggan `_isRecordingReady` ställs in när de nödvändiga fyra sekunderna av ljud har spelats in. Fältet `_writer` används för att spara ljuddata i flashminnet.

    A global variable is then declared for an instance of the `Mic` class.

1. Lägg till följande kod i avsnittet `private` i `Mic` klassen:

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

    Den här koden definierar en `configureDmaAdc` metod som konfigurerar DMAC, ansluter den till ADC:n och ställer in den så att den fyller två olika buffertar växelvis, `_adc_buf_0` och `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Lägg till följande kod nedanför:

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

    Den här koden definierar WAV-headern som en struct som upptar 44 byte minne. Den innehåller information om ljudfilens samplingsfrekvens, storlek och antal kanaler. Headern skrivs sedan till flashminnet

1. Lägg till följande kod nedanför för att deklarera en metod som anropas när ljudbuffertarna är redo att bearbetas:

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

    Ljudbuffertarna är arrayer med 16-bitars heltal som innehåller ljudet från ADC:n. ADC:n returnerar 12-bitars osignerade värden (0-1023), så dessa måste konverteras till 16-bitars signerade värden och sedan till två byte för att lagras som rå binärdata.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. I avsnittet `public` i `Mic` klassen lägger du till följande kod:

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

    Den här koden anropas av DMAC för att tala om för din kod att bearbeta buffertarna. Den kontrollerar om det finns data att bearbeta och anropar metoden `audioCallback` med den relevanta bufferten.

1. Utanför klassen, efter deklarationen av `Mic mic;` lägger du till följande kod:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    funktionen `DMAC_1_Handler` anropas av DMAC när buffertarna är redo att bearbetas. Funktionen hittas med hjälp av namnet, så den behöver bara finnas för att kunna anropas.

1. Lägg till följande två metoder i avsnittet `public` i `Mic` klassen:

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

    Metoden `init` innehåller kod för att initiera klassen `Mic` . Metoden ställer in rätt spänning för mikrofonnålen, konfigurerar flashminnesskrivaren, skriver WAV-filens header och konfigurerar DMAC. Metoden `reset` återställer flashminnet och skriver om headern när ljudet har spelats in och använts.

### Uppgift – spela in ljud

1. I `main.cpp` filen lägger du till ett include-direktiv för headerfilen `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. I funktionen `setup` initierar du C-knappen. Ljudinspelningen börjar när knappen trycks ned och fortsätter i fyra sekunder:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Nedanför initierar du mikrofonen och skriver sedan ut ett meddelande i konsolen om att ljudet är redo att spelas in:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Ovanför funktionen `loop` definierar du en funktion som bearbetar det inspelade ljudet. För tillfället gör den ingenting, men senare i lektionen skickar den talet för att omvandlas till text:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Lägg till följande i funktionen `loop` :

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

    Den här koden kontrollerar C-knappen. Om den trycks ned och inspelningen inte har startat, ställs fältet `_isRecording` i `Mic` klassen in på true. Då lagrar metoden `audioCallback` i `Mic` klassen ljud tills fyra sekunder har spelats in. När fyra sekunder ljud har spelats in ställs fältet `_isRecording` in på false och fältet `_isRecordingReady` in på true. Detta kontrolleras sedan i funktionen `loop` , och när värdet är true anropas funktionen `processAudio` varefter mikrofonklassen återställs.

1. Bygg koden, ladda upp den till din Wio Terminal och testa den i den seriella monitorn. Tryck på C-knappen (den som sitter till vänster, närmast strömbrytaren)och prata. Fyra sekunder ljud spelas in.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Du hittar den här koden i [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) mappen.

😀 Ditt ljudinspelningsprogram blev en succé!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
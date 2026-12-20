# Optag lyd – Wio Terminal

I denne del af lektionen skriver du kode til at optage lyd på din Wio Terminal. Lydoptagelsen styres af en af knapperne øverst på Wio Terminal.

## Programmer enheden til at optage lyd

Du kan optage lyd fra mikrofonen ved hjælp af C++-kode. Wio Terminal har kun 192 KB RAM, hvilket ikke er nok til at optage mere end et par sekunders lyd. Den har også 4 MB flashhukommelse, så du kan bruge den i stedet og gemme den optagede lyd i flashhukommelsen.

Den indbyggede mikrofon optager et analogt signal, som konverteres til et digitalt signal, Wio Terminal kan bruge. Når du optager lyd, skal dataene optages på det rigtige tidspunkt – hvis du for eksempel vil optage lyd ved 16 kHz, skal lyden optages præcis 16.000 gange i sekundet med lige store intervaller mellem hver prøve. I stedet for at bruge din kode til dette kan du bruge DMA-controlleren (DMAC). Det er et kredsløb, der kan optage et signal fra et sted og skrive det til hukommelsen uden at afbryde den kode, der kører på processoren.

✅ Læs mere om DMA på [Wikipedias side om direkte hukommelsesadgang](https://wikipedia.org/wiki/Direct_memory_access).

![Lyden fra mikrofonen går til en ADC og derefter til DMAC. Den skriver til én buffer. Når denne buffer er fuld, behandles den, og DMAC skriver til en anden buffer](../../../../../translated_images/da/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC kan optage lyd fra ADC'en med faste intervaller, for eksempel 16.000 gange i sekundet ved 16 kHz lyd. Den kan skrive de optagede data til en forudallokeret hukommelsesbuffer, og når denne er fuld, gøre den tilgængelig for din kode til behandling. Brug af denne hukommelse kan forsinke lydoptagelsen, men du kan konfigurere flere buffere. DMAC skriver til buffer 1, og når den er fuld, giver den din kode besked om at behandle buffer 1, mens DMAC skriver til buffer 2. Når buffer 2 er fuld, giver den din kode besked og begynder igen at skrive til buffer 1. Så længe du behandler hver buffer på kortere tid, end det tager at fylde en buffer, mister du derfor ikke data.

Når hver buffer er blevet fyldt, kan den skrives til flashhukommelsen. Flashhukommelse skal skrives til ved hjælp af definerede adresser, hvor du angiver, hvor der skal skrives, og hvor meget der skal skrives, ligesom når du opdaterer et array med bytes i hukommelsen. Flashhukommelse har en granularitet, hvilket betyder, at slette- og skrivehandlinger ikke kun skal have en fast størrelse, men også være justeret efter denne størrelse. Hvis granulariteten for eksempel er 4096 bytes, og du anmoder om en sletning ved adresse 4200, kan alle data fra adresse 4096 til 8192 blive slettet. Det betyder, at når du skriver lyddataene til flashhukommelsen, skal de opdeles i blokke af den korrekte størrelse.

### Opgave – konfigurer flashhukommelsen

1. Opret et helt nyt Wio Terminal-projekt med PlatformIO. Kald projektet `smart-timer`. Tilføj kode i `setup` funktionen for at konfigurere den serielle port.

1. Tilføj følgende biblioteksafhængigheder til `platformio.ini` filen for at få adgang til flashhukommelsen:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Åbn `main.cpp` filen, og tilføj følgende include-direktiv for flashhukommelsesbiblioteket øverst i filen:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD står for Serial Flash Universal Driver og er et bibliotek, der er designet til at fungere med alle flashhukommelseschips

1. I `setup` funktionen skal du tilføje følgende kode for at konfigurere flashlagringsbiblioteket:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Dette fortsætter i en løkke, indtil SFUD-biblioteket er initialiseret, og aktiverer derefter hurtige læsninger. Den indbyggede flashhukommelse kan tilgås via et Queued Serial Peripheral Interface (QSPI), en type SPI-controller, der muliggør kontinuerlig adgang via en kø med minimal brug af processoren. Det gør læsning og skrivning til flashhukommelsen hurtigere.

1. Opret en ny fil i mappen `src` med navnet `flash_writer.h`.

1. Tilføj følgende øverst i denne fil:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Dette inkluderer nogle nødvendige headerfiler, herunder headerfilen til SFUD-biblioteket, som bruges til at kommunikere med flashhukommelsen

1. Definer en klasse i denne nye headerfil med navnet `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. I `private` sektionen skal du tilføje følgende kode:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Dette definerer nogle felter til den buffer, der bruges til at gemme data, før de skrives til flashhukommelsen. Der er et byte-array, `_sfudBuffer`, som data skrives til. Når det er fuldt, skrives dataene til flashhukommelsen. Feltet `_sfudBufferPos` gemmer den aktuelle placering, der skal skrives til i denne buffer, og feltet `_sfudBufferWritePos` gemmer den placering i flashhukommelsen, der skal skrives til. `_flash` er en pointer til den flashhukommelse, der skal skrives til – nogle mikrokontrollere har flere flashhukommelseschips.

1. Tilføj følgende metode i `public` sektionen for at initialisere denne klasse:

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

    Dette konfigurerer flashhukommelsen på Wio Terminal til skrivning og opsætter bufferne ud fra flashhukommelsens granularitetsstørrelse. Det er en `init` metode i stedet for en konstruktør, fordi den skal kaldes, efter flashhukommelsen er blevet konfigureret i `setup` funktionen.

1. Tilføj følgende kode i `public` sektionen:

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

    Denne kode definerer metoder til at skrive bytes til flashlagringssystemet. Den fungerer ved at skrive til en buffer i hukommelsen, der har den korrekte størrelse til flashhukommelsen. Når bufferen er fuld, skrives den til flashhukommelsen, og eventuelle eksisterende data på den placering slettes. Der er også en `flushSfudBuffer` til at skrive en ufuldstændig buffer, fordi de optagede data ikke vil være et nøjagtigt multiplum af granularitetsstørrelsen, så den sidste del af dataene skal skrives.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Opgave – konfigurer lydoptagelse

1. Opret en ny fil i mappen `src` med navnet `config.h`.

1. Tilføj følgende øverst i denne fil:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Denne kode definerer nogle konstanter til lydoptagelsen.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Opret en ny fil i mappen `src` med navnet `mic.h`.

1. Tilføj følgende øverst i denne fil:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Dette inkluderer nogle nødvendige headerfiler, herunder `config.h` og `FlashWriter` headerfilerne.

1. Tilføj følgende for at definere en `Mic` klasse, der kan optage fra mikrofonen:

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

    Denne klasse har indtil videre kun et par felter til at holde styr på, om optagelsen er startet, og om en optagelse er klar til brug. Når DMAC er konfigureret, skriver den kontinuerligt til hukommelsesbuffere, så `_isRecording` flaget afgør, om disse skal behandles eller ignoreres. Flaget `_isRecordingReady` sættes, når de krævede 4 sekunders lyd er optaget. Feltet `_writer` bruges til at gemme lyddataene i flashhukommelsen.

    A global variable is then declared for an instance of the `Mic` class.

1. Tilføj følgende kode i `private` sektionen i `Mic` klassen:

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

    Denne kode definerer en `configureDmaAdc` metode, der konfigurerer DMAC, forbinder den til ADC'en og indstiller den til at udfylde to forskellige buffere på skift, `_adc_buf_0` og `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Tilføj følgende kode nedenunder:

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

    Denne kode definerer WAV-headeren som en struct, der fylder 44 bytes i hukommelsen. Den indeholder oplysninger om lydfilens frekvens, størrelse og antal kanaler. Headeren skrives derefter til flashhukommelsen

1. Tilføj nedenstående kode for at erklære en metode, der skal kaldes, når lydbufferne er klar til behandling:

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

    Lydbufferne er arrays med 16-bit-heltal, der indeholder lyden fra ADC'en. ADC'en returnerer 12-bit-usignerede værdier (0-1023), så disse skal konverteres til 16-bit-signerede værdier og derefter konverteres til 2 bytes, der gemmes som rå binære data.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. I `public` sektionen i `Mic` klassen skal du tilføje følgende kode:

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

    Denne kode kaldes af DMAC for at få din kode til at behandle bufferne. Den kontrollerer, at der er data, som skal behandles, og kalder metoden `audioCallback` med den relevante buffer.

1. Uden for klassen, efter `Mic mic;` deklarationen, skal du tilføje følgende kode:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    kaldes af DMAC, når bufferne er klar til behandling. Funktionen findes ved navn, så den skal blot eksistere for at kunne kaldes. `DMAC_1_Handler` Tilføj følgende to metoder i

1. sektionen i `public` klassen: `Mic` Metoden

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

    indeholder kode til at initialisere klassen `init` . Denne metode indstiller den korrekte spænding for Mic-ben, konfigurerer flashhukommelsesskriveren, skriver WAV-filens header og konfigurerer DMAC. Metoden `Mic` nulstiller flashhukommelsen og skriver headeren igen, når lyden er blevet optaget og brugt. `reset` Opgave – optag lyd

### I

1. filen skal du tilføje et include-direktiv for `main.cpp` headerfilen: `mic.h` I

    ```cpp
    #include "mic.h"
    ```

1. funktionen skal du initialisere C-knappen. Lydoptagelsen starter, når der trykkes på denne knap, og fortsætter i 4 sekunder: `setup` Initialiser mikrofonen nedenunder, og udskriv derefter i konsollen, at lyd er klar til at blive optaget:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Over

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. funktionen skal du definere en funktion til at behandle den optagede lyd. Indtil videre gør den ikke noget, men senere i denne lektion sender den tale til konvertering til tekst: `loop` Tilføj følgende i

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. funktionen: `loop` Denne kode kontrollerer C-knappen, og hvis der trykkes på den, og optagelsen ikke er startet, sættes feltet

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

    i klassen `_isRecording` til true. Dette får metoden `Mic` i klassen `audioCallback` til at gemme lyd, indtil der er optaget 4 sekunder. Når der er optaget 4 sekunders lyd, sættes feltet `Mic` til false, og feltet `_isRecording` sættes til true. Dette kontrolleres derefter i `_isRecordingReady` funktionen, og når værdien er true, kaldes funktionen `loop` , hvorefter mikrofonklassen nulstilles. `processAudio` Byg denne kode, upload den til din Wio Terminal, og afprøv den via den serielle monitor. Tryk på C-knappen

1. (den på venstre side, tættest på afbryderen) (og tal. Der optages 4 sekunders lyd.).

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Du kan finde denne kode i [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) mappen.

😀 Dit program til lydoptagelse var en succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
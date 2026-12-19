# Ta opp lyd – Wio Terminal

I denne delen av leksjonen skal du skrive kode for å ta opp lyd på Wio Terminal. Lydopptaket styres av en av knappene på oversiden av Wio Terminal.

## Programmer enheten til å ta opp lyd

Du kan ta opp lyd fra mikrofonen ved hjelp av C++-kode. Wio Terminal har bare 192 KB RAM, som ikke er nok til å ta opp mer enn et par sekunder med lyd. Den har også 4 MB flashminne, som du derfor kan bruke i stedet ved å lagre lydopptaket der.

Den innebygde mikrofonen fanger opp et analogt signal, som konverteres til et digitalt signal som Wio Terminal kan bruke. Når du tar opp lyd, må dataene samles inn til riktig tid – for eksempel må lyden samles inn nøyaktig 16 000 ganger i sekundet, med like store intervaller mellom hver måling, for å ta opp lyd med 16 kHz. I stedet for å bruke koden din til dette kan du bruke kontrolleren for direkte minnetilgang (DMAC). Dette er kretser som kan fange opp et signal fra et sted og skrive det til minnet uten å avbryte koden som kjører på prosessoren.

✅ Les mer om DMA på [Wikipedia-siden om direkte minnetilgang](https://wikipedia.org/wiki/Direct_memory_access).

![Lyd fra mikrofonen går til en ADC og deretter til DMAC. Denne skriver til én buffer. Når bufferen er full, behandles den, og DMAC skriver til en annen buffer](../../../../../translated_images/no/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC kan ta opp lyd fra ADC med faste intervaller, for eksempel 16 000 ganger i sekundet for lyd på 16 kHz. Den kan skrive de innsamlede dataene til en forhåndsallokert minnebuffer, og når denne er full, gjøre dataene tilgjengelige for koden din for behandling. Bruk av dette minnet kan forsinke lydopptaket, men du kan sette opp flere buffere. DMAC skriver til buffer 1, og når den er full, varsler den koden din om å behandle buffer 1 mens DMAC skriver til buffer 2. Når buffer 2 er full, varsler den koden din og begynner å skrive til buffer 1 igjen. Så lenge du behandler hver buffer raskere enn det tar å fylle den, mister du ingen data.

Når hver buffer er fylt, kan den skrives til flashminnet. Flashminne må skrives til ved hjelp av definerte adresser, der du angir hvor du skal skrive og hvor mye du skal skrive, på samme måte som når du oppdaterer en byte-tabell i minnet. Flashminne har en granularitet, noe som betyr at slette- og skriveoperasjoner ikke bare må ha en fast størrelse, men også være justert etter denne størrelsen. Hvis granulariteten for eksempel er 4096 byte, og du ber om å slette ved adresse 4200, kan alle dataene fra adresse 4096 til 8192 bli slettet. Det betyr at når du skriver lyddataene til flashminnet, må de deles opp i blokker med riktig størrelse.

### Oppgave – konfigurer flashminnet

1. Opprett et helt nytt Wio Terminal-prosjekt med PlatformIO. Kall prosjektet `smart-timer`. Legg til kode i `setup` funksjonen for å konfigurere serieporten.

1. Legg til følgende biblioteksavhengigheter i `platformio.ini` filen for å få tilgang til flashminnet:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Åpne `main.cpp` filen, og legg til følgende include-direktiv for flashminnebiblioteket øverst i filen:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD står for Serial Flash Universal Driver og er et bibliotek laget for å fungere med alle flashminnebrikker

1. I `setup` funksjonen legger du til følgende kode for å sette opp biblioteket for flashlagring:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Dette fortsetter i en løkke til SFUD-biblioteket er initialisert, og aktiverer deretter raske lesinger. Det innebygde flashminnet kan nås ved hjelp av et Queued Serial Peripheral Interface (QSPI), en type SPI-kontroller som muliggjør kontinuerlig tilgang via en kø med minimal bruk av prosessoren. Dette gjør lesing fra og skriving til flashminnet raskere.

1. Opprett en ny fil i `src` mappen, og kall den `flash_writer.h`.

1. Legg til følgende øverst i denne filen:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Dette inkluderer noen nødvendige headerfiler, blant annet headerfilen for SFUD-biblioteket som brukes til å samhandle med flashminnet

1. Definer en klasse i denne nye headerfilen, og kall den `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. I `private` delen legger du til følgende kode:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Dette definerer noen felt for bufferen som brukes til å lagre data før de skrives til flashminnet. Det finnes en byte-tabell, `_sfudBuffer`, som dataene skrives til. Når den er full, skrives dataene til flashminnet. Feltet `_sfudBufferPos` lagrer gjeldende posisjon for skriving i denne bufferen, og `_sfudBufferWritePos` lagrer posisjonen i flashminnet dataene skal skrives til. `_flash` er en peker til flashminnet det skal skrives til – noen mikrokontrollere har flere flashminnebrikker.

1. Legg til følgende metode i `public` delen for å initialisere denne klassen:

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

    Dette konfigurerer flashminnet på Wio Terminal for skriving og setter opp bufferne ut fra flashminnets blokkstørrelse. Dette gjøres i en `init` metode i stedet for en konstruktør, ettersom den må kalles etter at flashminnet er satt opp i `setup` funksjonen.

1. Legg til følgende kode i `public` delen:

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

    Denne koden definerer metoder for å skrive byte til flashlagringssystemet. Den skriver først til en buffer i minnet som har riktig størrelse for flashminnet. Når bufferen er full, skrives den til flashminnet, og eventuelle eksisterende data på den aktuelle plasseringen slettes. Det finnes også en `flushSfudBuffer` for å skrive en ufullstendig buffer, siden dataene som tas opp, ikke vil være et eksakt multiplum av blokkstørrelsen. Derfor må den siste delen av dataene også skrives.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Oppgave – sett opp lydopptak

1. Opprett en ny fil i `src` mappen, og kall den `config.h`.

1. Legg til følgende øverst i denne filen:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Denne koden definerer noen konstanter for lydopptaket.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Opprett en ny fil i `src` mappen, og kall den `mic.h`.

1. Legg til følgende øverst i denne filen:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Dette inkluderer noen nødvendige headerfiler, blant annet `config.h` og `FlashWriter` headerfilene.

1. Legg til følgende for å definere en `Mic` klasse som kan ta opp lyd fra mikrofonen:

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

    Denne klassen har foreløpig bare et par felt som holder styr på om opptaket har startet, og om et opptak er klart til bruk. Når DMAC er satt opp, skriver den kontinuerlig til minnebuffere, så `_isRecording` flagget avgjør om disse skal behandles eller ignoreres. Flagget `_isRecordingReady` settes når de nødvendige fire sekundene med lyd er tatt opp. Feltet `_writer` brukes til å lagre lyddataene i flashminnet.

    A global variable is then declared for an instance of the `Mic` class.

1. Legg til følgende kode i `private` delen av `Mic` klassen:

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

    Denne koden definerer en `configureDmaAdc` metode som konfigurerer DMAC, kobler den til ADC og setter den opp slik at den fyller to forskjellige alternerende buffere, `_adc_buf_0` og `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Legg til følgende kode nedenfor:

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

    Denne koden definerer WAV-headeren som en struct som bruker 44 byte minne. Den lagrer informasjon om lydfilens frekvens, størrelse og antall kanaler. Denne headeren skrives deretter til flashminnet

1. Legg til følgende kode nedenfor for å deklarere en metode som skal kalles når lydbufferne er klare til behandling:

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

    Lydbufferne er tabeller med 16-bits heltall som inneholder lyd fra ADC. ADC returnerer 12-bits verdier uten fortegn (0-1023), så disse må konverteres til 16-bits verdier med fortegn og deretter til 2 byte som lagres som rå binærdata.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. I `public` delen av `Mic` klassen legger du til følgende kode:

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

    DMAC kaller denne koden for å be koden din behandle bufferne. Den kontrollerer at det finnes data å behandle, og kaller `audioCallback` metoden med den aktuelle bufferen.

1. Utenfor klassen, etter `Mic mic;` deklarasjonen, legger du til følgende kode:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    vil bli `DMAC_1_Handler` kalt av DMAC når bufferne er klare til behandling. Denne funksjonen finnes ved hjelp av navnet sitt, så den trenger bare å være definert for å kunne kalles.

1. Legg til følgende to metoder i `public` delen av `Mic` klassen:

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

    Metoden `init` inneholder kode for å initialisere `Mic` klassen. Denne metoden angir riktig spenning for Mic-pinnen, setter opp flashminneskriveren, skriver WAV-filens header og konfigurerer DMAC. Metoden `reset` tilbakestiller flashminnet og skriver headeren på nytt etter at lyden er tatt opp og brukt.

### Oppgave – ta opp lyd

1. I `main.cpp` filen legger du til et include-direktiv for `mic.h` headerfilen:

    ```cpp
    #include "mic.h"
    ```

1. I `setup` funksjonen initialiserer du C-knappen. Lydopptaket starter når denne knappen trykkes, og fortsetter i fire sekunder:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Initialiser mikrofonen nedenfor, og skriv deretter ut en melding i konsollen om at lydopptaket er klart til å starte:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Over `loop` funksjonen definerer du en funksjon som behandler lydopptaket. Foreløpig gjør den ingenting, men senere i denne leksjonen skal den sende tale for konvertering til tekst:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Legg til følgende i `loop` funksjonen:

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

    Denne koden sjekker C-knappen. Hvis den trykkes mens opptaket ikke har startet, settes feltet `_isRecording` i `Mic` klassen til true. Dette gjør at `audioCallback` metoden i `Mic` klassen lagrer lyd til fire sekunder er tatt opp. Når fire sekunder med lyd er tatt opp, settes feltet `_isRecording` til false, og feltet `_isRecordingReady` settes til true. Dette sjekkes deretter i `loop` funksjonen, og når verdien er true, kalles `processAudio` funksjonen, og deretter tilbakestilles mikrofonklassen.

1. Bygg denne koden, last den opp til Wio Terminal, og test den med den serielle monitoren. Trykk på C-knappen (den til venstre, nærmest strømbryteren), og snakk. Fire sekunder med lyd blir tatt opp.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Du finner denne koden i [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) mappen.

😀 Lydopptaksprogrammet ditt var vellykket!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
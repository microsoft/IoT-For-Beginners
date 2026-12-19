# Audio vastleggen - Wio Terminal

In dit deel van de les schrijf je code om audio vast te leggen op je Wio Terminal. Het vastleggen van audio wordt geregeld met een van de knoppen boven op de Wio Terminal.

## Het apparaat programmeren om audio vast te leggen

Je kunt audio vastleggen met de microfoon en C++-code. De Wio Terminal heeft slechts 192 KB RAM, wat niet genoeg is om meer dan een paar seconden audio vast te leggen. Het apparaat heeft ook 4 MB flashgeheugen, dat je hiervoor kunt gebruiken door de vastgelegde audio op te slaan in het flashgeheugen.

De ingebouwde microfoon legt een analoog signaal vast, dat wordt omgezet in een digitaal signaal dat de Wio Terminal kan gebruiken. Bij het vastleggen van audio moeten de gegevens op het juiste moment worden vastgelegd. Als je bijvoorbeeld audio op 16 kHz wilt vastleggen, moet de audio precies 16.000 keer per seconde worden vastgelegd, met gelijke tussenpozen tussen elke sample. In plaats van je code dit te laten doen, kun je de direct-memory-access-controller gebruiken (DMAC). Dit is een schakeling die een signaal ergens kan vastleggen en naar het geheugen kan schrijven zonder je code die op de processor draait te onderbreken.

✅ Lees meer over DMA op de [Wikipedia-pagina over direct memory access](https://wikipedia.org/wiki/Direct_memory_access).

![Audio van de microfoon gaat naar een ADC en vervolgens naar de DMAC. Deze schrijft naar één buffer. Wanneer deze buffer vol is, wordt hij verwerkt en schrijft de DMAC naar een tweede buffer](../../../../../translated_images/nl/dmac-adc-buffers.4509aee49145c90b.webp)

De DMAC kan met vaste tussenpozen audio van de ADC vastleggen, bijvoorbeeld 16.000 keer per seconde voor audio van 16 kHz. De vastgelegde gegevens kunnen naar een vooraf toegewezen geheugenbuffer worden geschreven. Zodra deze vol is, worden de gegevens beschikbaar gemaakt voor verwerking door je code. Het gebruik van dit geheugen kan het vastleggen van audio vertragen, maar je kunt meerdere buffers instellen. De DMAC schrijft naar buffer 1 en laat, wanneer die vol is, je code weten dat buffer 1 verwerkt kan worden, terwijl de DMAC naar buffer 2 schrijft. Wanneer buffer 2 vol is, laat hij dit aan je code weten en begint hij weer naar buffer 1 te schrijven. Zolang je elke buffer verwerkt in minder tijd dan nodig is om er een te vullen, gaan er dus geen gegevens verloren.

Zodra elke buffer is gevuld, kan deze naar het flashgeheugen worden geschreven. Schrijven naar flashgeheugen moet gebeuren met vooraf bepaalde adressen, waarbij je aangeeft waar en hoeveel er moet worden geschreven, vergelijkbaar met het bijwerken van een array met bytes in het geheugen. Flashgeheugen werkt met vaste granulariteit: wis- en schrijfbewerkingen moeten niet alleen een vaste grootte hebben, maar ook op die grootte zijn uitgelijnd. Als de granulariteit bijvoorbeeld 4096 bytes is en je vraagt om gegevens te wissen op adres 4200, kunnen alle gegevens vanaf adres 4096 tot en met 8192 worden gewist. Daarom moeten audiogegevens in blokken van de juiste grootte naar het flashgeheugen worden geschreven.

### Opdracht - flashgeheugen configureren

1. Maak een gloednieuw Wio Terminal-project met PlatformIO. Noem dit project `smart-timer`. Voeg code toe aan de `setup` functie om de seriële poort te configureren.

1. Voeg de volgende bibliotheekafhankelijkheden toe aan het `platformio.ini` bestand om toegang tot het flashgeheugen te krijgen:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Open het `main.cpp` bestand en voeg bovenaan het bestand de volgende include-richtlijn toe voor de flashgeheugenbibliotheek:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD staat voor Serial Flash Universal Driver. Het is een bibliotheek die is ontworpen om met alle flashgeheugenchips te werken

1. Voeg in de `setup` functie de volgende code toe om de bibliotheek voor flashopslag in te stellen:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Dit blijft herhalen totdat de SFUD-bibliotheek is geïnitialiseerd en schakelt daarna snel lezen in. Het ingebouwde flashgeheugen is toegankelijk via een Queued Serial Peripheral Interface (QSPI), een type SPI-controller dat door middel van een wachtrij en met minimaal processorverbruik continu toegang biedt. Daardoor kan er sneller uit het flashgeheugen worden gelezen en naar worden geschreven.

1. Maak een nieuw bestand in de map `src` met de naam `flash_writer.h`.

1. Voeg bovenaan dit bestand het volgende toe:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Dit voegt enkele benodigde headerbestanden toe, waaronder het headerbestand voor de SFUD-bibliotheek om met het flashgeheugen te communiceren

1. Definieer in dit nieuwe headerbestand een klasse met de naam `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Voeg in de `private` sectie de volgende code toe:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Hiermee worden enkele velden gedefinieerd voor de buffer waarin gegevens worden opgeslagen voordat ze naar het flashgeheugen worden geschreven. Er is een bytearray, `_sfudBuffer`, om gegevens naar te schrijven. Wanneer deze vol is, worden de gegevens naar het flashgeheugen geschreven. Het veld `_sfudBufferPos` slaat de huidige locatie in deze buffer op waarnaar moet worden geschreven, en `_sfudBufferWritePos` slaat de locatie in het flashgeheugen op waarnaar moet worden geschreven. `_flash` is een pointer naar het flashgeheugen waarnaar moet worden geschreven. Sommige microcontrollers hebben meerdere flashgeheugenchips.

1. Voeg de volgende methode toe aan de `public` sectie om deze klasse te initialiseren:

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

    Hiermee wordt het flashgeheugen op de Wio Terminal ingesteld waarop moet worden geschreven, en worden de buffers ingesteld op basis van de korrelgrootte van het flashgeheugen. Dit staat in een `init` methode in plaats van een constructor, omdat deze moet worden aangeroepen nadat het flashgeheugen is ingesteld in de `setup` functie.

1. Voeg de volgende code toe aan de `public` sectie:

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

    Deze code definieert methoden om bytes naar het flashopslagsysteem te schrijven. Dit gebeurt door te schrijven naar een geheugenbuffer die de juiste grootte heeft voor het flashgeheugen. Wanneer deze vol is, wordt de inhoud naar het flashgeheugen geschreven en worden eventuele bestaande gegevens op die locatie gewist. Er is ook een `flushSfudBuffer` om een onvolledige buffer weg te schrijven, omdat de vastgelegde gegevens geen exact veelvoud van de korrelgrootte zullen zijn en het laatste deel van de gegevens dus ook moet worden geschreven.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Opdracht - audio-opname instellen

1. Maak een nieuw bestand in de map `src` met de naam `config.h`.

1. Voeg bovenaan dit bestand het volgende toe:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Deze code stelt enkele constanten in voor het vastleggen van audio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Maak een nieuw bestand in de map `src` met de naam `mic.h`.

1. Voeg bovenaan dit bestand het volgende toe:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Dit voegt enkele benodigde headerbestanden toe, waaronder de `config.h` en `FlashWriter` headerbestanden.

1. Voeg het volgende toe om een `Mic` klasse te definiëren die audio via de microfoon kan vastleggen:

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

    Deze klasse bevat momenteel slechts enkele velden om bij te houden of de opname is gestart en of een opname klaar is voor gebruik. Wanneer de DMAC is ingesteld, schrijft deze voortdurend naar geheugenbuffers. De `_isRecording` -vlag bepaalt of deze moeten worden verwerkt of genegeerd. De `_isRecordingReady` -vlag wordt ingesteld wanneer de vereiste 4 seconden audio zijn vastgelegd. Het veld `_writer` wordt gebruikt om de audiogegevens op te slaan in het flashgeheugen.

    A global variable is then declared for an instance of the `Mic` class.

1. Voeg de volgende code toe aan de `private` sectie van de `Mic` klasse:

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

    Deze code definieert een `configureDmaAdc` methode die de DMAC configureert, deze met de ADC verbindt en instelt om twee afwisselende buffers te vullen, `_adc_buf_0` en `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Voeg hieronder de volgende code toe:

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

    Deze code definieert de WAV-header als een struct die 44 bytes geheugen in beslag neemt. Hierin worden gegevens over de samplefrequentie, grootte en het aantal kanalen van het audiobestand opgeslagen. Deze header wordt vervolgens naar het flashgeheugen geschreven

1. Voeg onder deze code het volgende toe om een methode te declareren die wordt aangeroepen wanneer de audiobuffers klaar zijn om te worden verwerkt:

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

    De audiobuffers zijn arrays met 16-bits gehele getallen die de audio van de ADC bevatten. De ADC levert niet-ondertekende waarden van 12 bits (0-1023), dus deze moeten worden omgezet naar waarden met teken van 16 bits en vervolgens naar 2 bytes om ze als onbewerkte binaire gegevens op te slaan.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Voeg in de `public` sectie van de `Mic` klasse de volgende code toe:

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

    Deze code wordt door de DMAC aangeroepen om je code te laten weten dat de buffers moeten worden verwerkt. De code controleert of er gegevens zijn om te verwerken en roept de `audioCallback` methode aan met de betreffende buffer.

1. Voeg buiten de klasse, na de declaratie van `Mic mic;` de volgende code toe:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    De `DMAC_1_Handler` wordt door de DMAC aangeroepen wanneer de buffers klaar zijn om te worden verwerkt. Deze functie wordt op naam gevonden, dus hij hoeft alleen maar te bestaan om te kunnen worden aangeroepen.

1. Voeg de volgende twee methoden toe aan de `public` sectie van de `Mic` klasse:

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

    De `init` methode bevat code om de klasse `Mic` te initialiseren. Deze methode stelt de juiste spanning in voor de Mic-pin, stelt de flashgeheugenschrijver in, schrijft de WAV-bestandsheader en configureert de DMAC. De `reset` methode reset het flashgeheugen en schrijft de header opnieuw nadat de audio is vastgelegd en gebruikt.

### Opdracht - audio vastleggen

1. Voeg in het `main.cpp` bestand een include-richtlijn toe voor het `mic.h` headerbestand:

    ```cpp
    #include "mic.h"
    ```

1. Initialiseer in de `setup` functie de C-knop. Het vastleggen van audio begint wanneer deze knop wordt ingedrukt en gaat 4 seconden door:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Initialiseer hieronder de microfoon en geef vervolgens in de console aan dat de audio klaar is om te worden vastgelegd:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Definieer boven de `loop` functie een functie om de vastgelegde audio te verwerken. Voorlopig doet deze nog niets, maar later in deze les wordt de spraak hiermee verstuurd om naar tekst te worden omgezet:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Voeg het volgende toe aan de `loop` functie:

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

    Deze code controleert de C-knop. Als deze wordt ingedrukt en de opname nog niet is gestart, wordt het veld `_isRecording` van de `Mic` klasse ingesteld op true. Daardoor zorgt de `audioCallback` methode van de `Mic` klasse ervoor dat audio wordt opgeslagen totdat er 4 seconden zijn vastgelegd. Zodra 4 seconden audio zijn vastgelegd, wordt het veld `_isRecording` ingesteld op false en het veld `_isRecordingReady` op true. Dit wordt vervolgens gecontroleerd in de `loop` functie. Als de waarde true is, wordt de `processAudio` functie aangeroepen en daarna wordt de microfoonklasse gereset.

1. Bouw deze code, upload hem naar je Wio Terminal en test hem uit via de seriële monitor. Druk op de C-knop (de knop aan de linkerkant, het dichtst bij de aan-uitknop)en spreek. Er wordt 4 seconden audio vastgelegd.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Je vindt deze code in de [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) map.

😀 Je programma voor geluidsopnamen is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Zajem zvoka – Wio Terminal

V tem delu lekcije boste napisali kodo za zajem zvoka z napravo Wio Terminal. Zajem zvoka bo upravljal eden od gumbov na vrhu naprave Wio Terminal.

## Programiranje naprave za zajem zvoka

Zvok iz mikrofona lahko zajemate s kodo C++. Naprava Wio Terminal ima le 192 KB RAM-a, kar ne zadostuje za zajem več kot nekaj sekund zvoka. Ima pa tudi 4 MB bliskovnega pomnilnika, ki ga lahko uporabite namesto tega in vanj shranite zajeti zvok.

Vgrajeni mikrofon zajame analogni signal, ki se pretvori v digitalni signal, ki ga naprava Wio Terminal lahko uporablja. Pri zajemu zvoka je treba podatke zajemati ob pravem času – če želite na primer zajemati zvok pri 16 kHz, ga je treba zajeti natanko 16.000-krat na sekundo, v enakih časovnih presledkih med posameznimi vzorci. Namesto da za to poskrbi vaša koda, lahko uporabite krmilnik za neposredni dostop do pomnilnika (DMAC). To je vezje, ki lahko zajame signal iz nekega vira in ga zapiše v pomnilnik, ne da bi prekinilo izvajanje kode v procesorju.

✅ Več o DMA si preberite na strani [o neposrednem dostopu do pomnilnika na Wikipediji](https://wikipedia.org/wiki/Direct_memory_access).

![Zvok iz mikrofona gre v ADC, nato pa v DMAC. Ta zapisuje podatke v en medpomnilnik. Ko je medpomnilnik poln, se obdela, DMAC pa začne zapisovati v drugi medpomnilnik](../../../../../translated_images/sl/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC lahko zajema zvok iz ADC-ja v določenih časovnih presledkih, na primer 16.000-krat na sekundo za zvok s frekvenco 16 kHz. Zajete podatke lahko zapisuje v vnaprej dodeljen pomnilniški medpomnilnik. Ko je ta poln, ga da na voljo vaši kodi za obdelavo. Med uporabo tega pomnilnika se lahko zajem zvoka zakasni, vendar lahko nastavite več medpomnilnikov. DMAC zapisuje v medpomnilnik 1, nato pa, ko je ta poln, obvesti vašo kodo, naj obdela medpomnilnik 1, medtem ko DMAC zapisuje v medpomnilnik 2. Ko je medpomnilnik 2 poln, obvesti vašo kodo in začne znova zapisovati v medpomnilnik 1. Če torej vsak medpomnilnik obdelate v krajšem času, kot je potreben za njegovo polnjenje, ne boste izgubili nobenih podatkov.

Ko je vsak medpomnilnik zajet, ga lahko zapišete v bliskovni pomnilnik. V bliskovni pomnilnik je treba zapisovati na določene naslove, pri čemer določite, kam in koliko podatkov želite zapisati, podobno kot pri posodabljanju polja bajtov v pomnilniku. Bliskovni pomnilnik ima določeno granularnost, kar pomeni, da so postopki brisanja in zapisovanja odvisni od določene velikosti in poravnave na to velikost. Če je na primer granularnost 4096 bajtov in zahtevate brisanje na naslovu 4200, se lahko izbrišejo vsi podatki od naslova 4096 do 8192. Zato je treba pri zapisovanju zvočnih podatkov v bliskovni pomnilnik uporabiti ustrezno velike bloke.

### Naloga – konfiguracija bliskovnega pomnilnika

1. Ustvarite povsem nov projekt Wio Terminal s PlatformIO. Projekt poimenujte `smart-timer`. V funkcijo `setup` dodajte kodo za konfiguracijo serijskih vrat.

1. Datoteki `platformio.ini` dodajte naslednje odvisnosti knjižnic, da omogočite dostop do bliskovnega pomnilnika:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Odprite datoteko `main.cpp` in na začetek dodajte naslednjo direktivo include za knjižnico bliskovnega pomnilnika:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD je kratica za Serial Flash Universal Driver. To je knjižnica, zasnovana za delo z vsemi čipi bliskovnega pomnilnika

1. V funkcijo `setup` dodajte naslednjo kodo za nastavitev knjižnice za shranjevanje v bliskovni pomnilnik:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Ta zanka se ponavlja, dokler se knjižnica SFUD ne inicializira, nato pa vklopi hitro branje. Do vgrajenega bliskovnega pomnilnika je mogoče dostopati prek vmesnika Queued Serial Peripheral Interface (QSPI), vrste krmilnika SPI, ki omogoča neprekinjen dostop prek vrste z minimalno obremenitvijo procesorja. Zato je branje in zapisovanje v bliskovni pomnilnik hitrejše.

1. V mapi `src` ustvarite novo datoteko z imenom `flash_writer.h`.

1. Na začetek te datoteke dodajte naslednje:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    To vključuje nekaj potrebnih datotek z glavami, med drugim datoteko z glavo za knjižnico SFUD, ki omogoča delo z bliskovnim pomnilnikom

1. V tej novi datoteki z glavo definirajte razred z imenom `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. V razdelek `private` dodajte naslednjo kodo:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    S tem določite nekaj polj za medpomnilnik, v katerega boste shranjevali podatke pred zapisom v bliskovni pomnilnik. Na voljo je polje bajtov `_sfudBuffer`, v katerega se zapisujejo podatki; ko je polno, se podatki zapišejo v bliskovni pomnilnik. Polje `_sfudBufferPos` shranjuje trenutno mesto za zapis v tem medpomnilniku, polje `_sfudBufferWritePos` pa shranjuje mesto v bliskovnem pomnilniku, kamor je treba zapisati podatke. `_flash` je kazalec na bliskovni pomnilnik, v katerega želite zapisovati – nekateri mikrokontrolerji imajo več čipov bliskovnega pomnilnika.

1. V razdelek `public` dodajte naslednjo metodo za inicializacijo tega razreda:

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

    S tem konfigurirate bliskovni pomnilnik naprave Wio Terminal za zapisovanje in nastavite medpomnilnike glede na velikost enote bliskovnega pomnilnika. To je v metodi `init` , ne pa v konstruktorju, saj jo je treba poklicati šele po nastavitvi bliskovnega pomnilnika v funkciji `setup` .

1. V razdelek `public` dodajte naslednjo kodo:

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

    Ta koda določa metode za zapisovanje bajtov v sistem za shranjevanje v bliskovni pomnilnik. Podatke zapisuje v pomnilniški medpomnilnik ustrezne velikosti za bliskovni pomnilnik. Ko je medpomnilnik poln, se njegova vsebina zapiše v bliskovni pomnilnik, pri čemer se izbrišejo morebitni obstoječi podatki na tem mestu. Na voljo je tudi metoda `flushSfudBuffer` za zapis nepopolnega medpomnilnika, saj zajeti podatki ne bodo natančen večkratnik velikosti enote, zato je treba zapisati tudi končni del podatkov.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Naloga – nastavitev zajema zvoka

1. V mapi `src` ustvarite novo datoteko z imenom `config.h`.

1. Na začetek te datoteke dodajte naslednje:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Ta koda nastavi nekaj konstant za zajem zvoka.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. V mapi `src` ustvarite novo datoteko z imenom `mic.h`.

1. Na začetek te datoteke dodajte naslednje:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    To vključuje nekaj potrebnih datotek z glavami, vključno z datotekama `config.h` in `FlashWriter` .

1. Dodajte naslednjo kodo za definiranje razreda `Mic` , ki omogoča zajem zvoka z mikrofonom:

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

    Ta razred trenutno vsebuje le nekaj polj za spremljanje, ali se je snemanje začelo in ali je posnetek pripravljen za uporabo. Ko je nastavljen DMAC, neprekinjeno zapisuje v pomnilniške medpomnilnike, zato zastavica `_isRecording` določa, ali je treba te medpomnilnike obdelati ali prezreti. Zastavica `_isRecordingReady` se nastavi, ko so zajete zahtevane 4 sekunde zvoka. Polje `_writer` se uporablja za shranjevanje zvočnih podatkov v bliskovni pomnilnik.

    A global variable is then declared for an instance of the `Mic` class.

1. V razdelek `private` razreda `Mic` dodajte naslednjo kodo:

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

    Ta koda določa metodo `configureDmaAdc` , ki konfigurira DMAC, ga poveže z ADC-jem in nastavi tako, da izmenično polni dva različna medpomnilnika, `_adc_buf_0` in `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Pod to kodo dodajte naslednje:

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

    Ta koda definira glavo WAV kot strukturo, ki zavzame 44 bajtov pomnilnika. Vanjo zapiše podatke o frekvenci, velikosti in številu kanalov zvočne datoteke. Glava se nato zapiše v bliskovni pomnilnik

1. Pod to kodo dodajte naslednjo deklaracijo metode, ki bo poklicana, ko bodo zvočni medpomnilniki pripravljeni za obdelavo:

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

    Zvočni medpomnilniki so polja 16-bitnih celih števil, ki vsebujejo zvok iz ADC-ja. ADC vrača 12-bitne vrednosti brez predznaka (0-1023), zato jih je treba pretvoriti v 16-bitne vrednosti s predznakom, nato pa v 2 bajta, da jih lahko shranimo kot surove binarne podatke.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. V razdelek `public` razreda `Mic` dodajte naslednjo kodo:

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

    DMAC bo s to kodo sporočil vaši kodi, naj obdela medpomnilnike. Preveri, ali so na voljo podatki za obdelavo, in pokliče metodo `audioCallback` z ustreznim medpomnilnikom.

1. Zunaj razreda, za deklaracijo `Mic mic;` dodajte naslednjo kodo:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    DMAC bo poklical `DMAC_1_Handler` , ko bodo medpomnilniki pripravljeni za obdelavo. Funkcija se poišče po imenu, zato mora samo obstajati, da jo je mogoče poklicati.

1. V razdelek `public` razreda `Mic` dodajte naslednji metodi:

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

    Metoda `init` vsebuje kodo za inicializacijo razreda `Mic` . Ta metoda nastavi ustrezno napetost za priključek mikrofona, nastavi zapisovalnik v bliskovni pomnilnik, zapiše glavo datoteke WAV in konfigurira DMAC. Metoda `reset` ponastavi bliskovni pomnilnik in znova zapiše glavo, ko je zvok zajet in uporabljen.

### Naloga – zajem zvoka

1. V datoteko `main.cpp` dodajte direktivo include za datoteko z glavo `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. V funkciji `setup` inicializirajte gumb C. Zajem zvoka se bo začel ob pritisku tega gumba in bo trajal 4 sekunde:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Pod to kodo inicializirajte mikrofon, nato pa v konzolo izpišite, da je zvok pripravljen za zajem:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Nad funkcijo `loop` definirajte funkcijo za obdelavo zajetega zvoka. Za zdaj ne bo naredila ničesar, pozneje v tej lekciji pa bo poslala govor v pretvorbo v besedilo:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Funkciji `loop` dodajte naslednje:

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

    Ta koda preveri, ali je pritisnjen gumb C in ali se snemanje še ni začelo. Če velja oboje, se polje `_isRecording` razreda `Mic` nastavi na true. To povzroči, da metoda `audioCallback` razreda `Mic` shranjuje zvok, dokler niso zajete 4 sekunde. Ko so zajete 4 sekunde zvoka, se polje `_isRecording` nastavi na false, polje `_isRecordingReady` pa na true. To se nato preveri v funkciji `loop` , in ko je vrednost true, se pokliče funkcija `processAudio` , nato pa se razred mikrofona ponastavi.

1. Sestavite to kodo, naložite jo v napravo Wio Terminal in jo preizkusite prek serijskega monitorja. Pritisnite gumb C (tistega na levi strani, najbližje stikalu za vklop), in spregovorite. Zajele se bodo 4 sekunde zvoka.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 To kodo najdete v [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) mapi.

😀 Vaš program za snemanje zvoka je bil uspešen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
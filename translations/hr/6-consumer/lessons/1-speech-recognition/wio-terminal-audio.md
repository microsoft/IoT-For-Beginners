# Snimanje zvuka – Wio Terminal

U ovom ćete dijelu lekcije napisati kod za snimanje zvuka na uređaju Wio Terminal. Snimanjem zvuka upravljat će jedna od tipki na gornjoj strani uređaja Wio Terminal.

## Programirajte uređaj za snimanje zvuka

Zvuk možete snimati s pomoću mikrofona i koda u C++. Wio Terminal ima samo 192 KB RAM-a, što nije dovoljno za snimanje zvuka duljeg od nekoliko sekundi. Ima i 4 MB flash memorije, pa je možete upotrijebiti za spremanje snimljenog zvuka.

Ugrađeni mikrofon snima analogni signal, koji se pretvara u digitalni signal koji Wio Terminal može upotrebljavati. Prilikom snimanja zvuka podaci se moraju snimati u odgovarajućim vremenskim razmacima – primjerice, za snimanje zvuka pri 16 KHz zvuk se mora snimiti točno 16 000 puta u sekundi, s jednakim razmacima između svakog uzorka. Umjesto da to radi vaš kod, možete upotrijebiti kontroler izravnog pristupa memoriji (DMAC). To je sklop koji može snimiti signal s nekog mjesta i zapisati ga u memoriju, a da pritom ne prekida izvođenje koda na procesoru.

✅ Pročitajte više o DMA-u na stranici [Izravni pristup memoriji na Wikipediji](https://wikipedia.org/wiki/Direct_memory_access).

![Zvuk iz mikrofona šalje se u ADC, a zatim u DMAC. Podaci se zapisuju u jedan međuspremnik. Kad se taj međuspremnik napuni, obrađuje se, a DMAC počinje zapisivati u drugi međuspremnik](../../../../../translated_images/hr/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC može snimati zvuk iz ADC-a u pravilnim vremenskim razmacima, primjerice 16 000 puta u sekundi za zvuk od 16 KHz. Snimljene podatke može zapisati u unaprijed dodijeljeni međuspremnik u memoriji, a kad se on napuni, učiniti ga dostupnim vašem kodu za obradu. Upotreba ove memorije može odgoditi snimanje zvuka, no možete postaviti više međuspremnika. DMAC zapisuje u međuspremnik 1, a kad se on napuni, obavještava vaš kod da obradi međuspremnik 1, dok DMAC zapisuje u međuspremnik 2. Kad se međuspremnik 2 napuni, obavještava vaš kod i nastavlja zapisivati u međuspremnik 1. Tako nećete izgubiti podatke sve dok svaki međuspremnik obradite za manje vremena nego što je potrebno da se napuni.

Nakon snimanja svakog međuspremnika, njegov se sadržaj može zapisati u flash memoriju. U flash memoriju zapisuje se na zadane adrese, uz navođenje mjesta i količine podataka za zapisivanje, slično ažuriranju polja bajtova u memoriji. Flash memorija ima određenu granularnost, što znači da se postupci brisanja i zapisivanja moraju izvoditi u blokovima fiksne veličine poravnatima s tom veličinom. Primjerice, ako je granularnost 4096 bajtova, a zatražite brisanje na adresi 4200, mogu se izbrisati svi podaci od adrese 4096 do 8192. To znači da se pri zapisivanju zvučnih podataka u flash memoriju oni moraju zapisivati u blokovima odgovarajuće veličine.

### Zadatak – konfiguriranje flash memorije

1. Izradite potpuno novi projekt za Wio Terminal uz PlatformIO. Nazovite projekt `smart-timer`. Dodajte kod u `setup` funkciju za konfiguriranje serijskog ulaza/izlaza.

1. Dodajte sljedeće ovisnosti biblioteke u datoteku `platformio.ini` kako biste omogućili pristup flash memoriji:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Otvorite datoteku `main.cpp` i dodajte na njezin vrh sljedeću direktivu include za biblioteku flash memorije:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD je kratica za Serial Flash Universal Driver, biblioteku namijenjenu radu sa svim čipovima flash memorije

1. U funkciju `setup` dodajte sljedeći kod za postavljanje biblioteke za pohranu u flash memoriju:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Ova se petlja izvršava dok se biblioteka SFUD ne inicijalizira, a zatim uključuje brzo čitanje. Ugrađenoj flash memoriji može se pristupiti putem serijskog perifernog sučelja s redom (QSPI), vrste SPI kontrolera koji omogućuje neprekidan pristup putem reda uz minimalnu upotrebu procesora. Zbog toga je čitanje iz flash memorije i zapisivanje u nju brže.

1. Izradite novu datoteku u mapi `src` pod nazivom `flash_writer.h`.

1. Dodajte sljedeće na vrh ove datoteke:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Ovdje se uključuje nekoliko potrebnih datoteka zaglavlja, među kojima je i datoteka zaglavlja biblioteke SFUD za rad s flash memorijom

1. U ovoj novoj datoteci zaglavlja definirajte klasu pod nazivom `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. U odjeljak `private` dodajte sljedeći kod:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Ovdje se definiraju neka polja za međuspremnik u koji će se pohranjivati podaci prije zapisivanja u flash memoriju. Postoji polje bajtova, `_sfudBuffer`, u koje se zapisuju podaci. Kad se ono napuni, podaci se zapisuju u flash memoriju. Polje `_sfudBufferPos` pohranjuje trenutačnu lokaciju za zapisivanje u ovaj međuspremnik, a polje `_sfudBufferWritePos` pohranjuje lokaciju u flash memoriji na koju treba zapisivati. `_flash` pokazivač je na flash memoriju u koju treba zapisivati – neki mikrokontroleri imaju više čipova flash memorije.

1. U odjeljak `public` dodajte sljedeću metodu za inicijalizaciju ove klase:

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

    Ovim se konfigurira flash memorija u uređaju Wio Terminal u koju će se zapisivati te postavljaju međuspremnici prema veličini bloka flash memorije. Ovo je metoda `init` , a ne konstruktor, jer se mora pozvati nakon postavljanja flash memorije u funkciji `setup` .

1. U odjeljak `public` dodajte sljedeći kod:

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

    Ovaj kod definira metode za zapisivanje bajtova u sustav za pohranu u flash memoriji. Podaci se prvo zapisuju u međuspremnik u memoriji odgovarajuće veličine za flash memoriju. Kad se međuspremnik napuni, njegov se sadržaj zapisuje u flash memoriju, pri čemu se brišu svi postojeći podaci na toj lokaciji. Postoji i metoda `flushSfudBuffer` za zapisivanje nepotpunog međuspremnika jer snimljeni podaci neće biti točan višekratnik veličine bloka, pa je potrebno zapisati i završni dio podataka.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Zadatak – postavljanje snimanja zvuka

1. Izradite novu datoteku u mapi `src` pod nazivom `config.h`.

1. Dodajte sljedeće na vrh ove datoteke:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Ovaj kod postavlja neke konstante za snimanje zvuka.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Izradite novu datoteku u mapi `src` pod nazivom `mic.h`.

1. Dodajte sljedeće na vrh ove datoteke:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Ovdje se uključuje nekoliko potrebnih datoteka zaglavlja, uključujući `config.h` i `FlashWriter` datoteke zaglavlja.

1. Dodajte sljedeće za definiranje klase `Mic` koja može snimati zvuk mikrofonom:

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

    Ova klasa trenutačno ima samo nekoliko polja za praćenje toga je li snimanje započelo i je li snimka spremna za upotrebu. Kad se postavi DMAC, on neprekidno zapisuje u međuspremnike u memoriji, pa zastavica `_isRecording` određuje treba li te podatke obraditi ili zanemariti. Zastavica `_isRecordingReady` postavit će se kad se snime potrebne 4 sekunde zvuka. Polje `_writer` upotrebljava se za spremanje zvučnih podataka u flash memoriju.

    A global variable is then declared for an instance of the `Mic` class.

1. Dodajte sljedeći kod u odjeljak `private` klase `Mic` :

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

    Ovaj kod definira metodu `configureDmaAdc` koja konfigurira DMAC, povezuje ga s ADC-om i postavlja ga tako da popunjava dva naizmjenična međuspremnika, `_adc_buf_0` i `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Ispod toga dodajte sljedeći kod:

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

    Ovaj kod definira zaglavlje WAV datoteke kao strukturu koja zauzima 44 bajta memorije. U nju se upisuju podaci o frekvenciji uzorkovanja, veličini i broju kanala zvučne datoteke. To se zaglavlje zatim zapisuje u flash memoriju

1. Ispod ovog koda dodajte sljedeće za deklariranje metode koja će se pozvati kad zvučni međuspremnici budu spremni za obradu:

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

    Zvučni međuspremnici polja su 16-bitnih cijelih brojeva koja sadrže zvuk iz ADC-a. ADC vraća 12-bitne vrijednosti bez predznaka (0-1023), pa ih je potrebno pretvoriti u 16-bitne vrijednosti s predznakom, a zatim u 2 bajta za pohranu kao sirovi binarni podaci.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. U odjeljak `public` klase `Mic` dodajte sljedeći kod:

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

    DMAC će pozvati ovaj kod kako bi vašem kodu javio da obradi međuspremnike. Provjerava postoje li podaci za obradu i poziva metodu `audioCallback` s odgovarajućim međuspremnikom.

1. Izvan klase, nakon deklaracije `Mic mic;` dodajte sljedeći kod:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    DMAC će pozvati funkciju `DMAC_1_Handler` kad međuspremnici budu spremni za obradu. Funkcija se pronalazi prema nazivu, pa je za njezin poziv dovoljno da postoji.

1. U odjeljak `public` klase `Mic` dodajte sljedeće dvije metode:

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

    Metoda `init` sadrži kod za inicijalizaciju klase `Mic` . Ta metoda postavlja odgovarajući napon za pin mikrofona, postavlja program za zapisivanje u flash memoriju, zapisuje zaglavlje WAV datoteke i konfigurira DMAC. Metoda `reset` resetira flash memoriju i ponovno zapisuje zaglavlje nakon snimanja i upotrebe zvuka.

### Zadatak – snimanje zvuka

1. U datoteku `main.cpp` dodajte direktivu include za datoteku zaglavlja `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. U funkciji `setup` inicijalizirajte tipku C. Snimanje zvuka započet će pritiskom te tipke i trajat će 4 sekunde:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Ispod toga inicijalizirajte mikrofon, a zatim ispišite u konzolu da je uređaj spreman za snimanje zvuka:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Iznad funkcije `loop` definirajte funkciju za obradu snimljenog zvuka. Za sada ne radi ništa, no kasnije će u ovoj lekciji poslati govor na pretvorbu u tekst:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Dodajte sljedeće u funkciju `loop` :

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

    Ovaj kod provjerava je li pritisnuta tipka C. Ako jest, a snimanje još nije započelo, polje `_isRecording` klase `Mic` postavlja se na true. To će uzrokovati da metoda `audioCallback` klase `Mic` pohranjuje zvuk dok se ne snime 4 sekunde. Nakon snimanja 4 sekunde zvuka polje `_isRecording` postavlja se na false, a polje `_isRecordingReady` na true. To se zatim provjerava u funkciji `loop` , a kad je vrijednost true, poziva se funkcija `processAudio` , a zatim se klasa mikrofona resetira.

1. Izgradite ovaj kod, prenesite ga na Wio Terminal i isprobajte ga putem serijskog monitora. Pritisnite tipku C (onu s lijeve strane, najbližu prekidaču za napajanje)i govorite. Snimit će se 4 sekunde zvuka.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Ovaj kôd možete pronaći u [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) mapi.

😀 Vaš program za snimanje zvuka bio je uspješan!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Zachytávanie zvuku – Wio Terminal

V tejto časti lekcie napíšete kód na zachytávanie zvuku pomocou zariadenia Wio Terminal. Zachytávanie zvuku sa bude ovládať jedným z tlačidiel na hornej strane zariadenia Wio Terminal.

## Naprogramujte zariadenie na zachytávanie zvuku

Zvuk z mikrofónu môžete zachytávať pomocou kódu v jazyku C++. Wio Terminal má iba 192 KB pamäte RAM, čo nestačí na zachytenie viac než niekoľkých sekúnd zvuku. Má však aj 4 MB pamäte flash, ktorú možno použiť namiesto nej a ukladať do nej zachytený zvuk.

Vstavaný mikrofón zachytáva analógový signál, ktorý sa prevedie na digitálny signál použiteľný zariadením Wio Terminal. Pri zachytávaní zvuku je potrebné zachytiť údaje v správnom čase – napríklad pri vzorkovacej frekvencii 16 kHz treba zvuk zachytiť presne 16 000-krát za sekundu, pričom intervaly medzi jednotlivými vzorkami musia byť rovnaké. Namiesto toho, aby ste na to použili svoj kód, môžete použiť riadič priameho prístupu do pamäte (DMAC). Ide o obvod, ktorý dokáže zachytiť signál z určitého zdroja a zapísať ho do pamäte bez prerušenia kódu spusteného procesorom.

✅ Viac informácií o DMA nájdete na stránke [Direct Memory Access na Wikipédii](https://wikipedia.org/wiki/Direct_memory_access).

![Zvuk z mikrofónu smeruje do ADC a potom do DMAC. Ten ho zapisuje do jednej vyrovnávacej pamäte. Keď sa táto pamäť zaplní, jej obsah sa spracuje a DMAC začne zapisovať do druhej vyrovnávacej pamäte](../../../../../translated_images/sk/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC dokáže zachytávať zvuk z ADC v pevne stanovených intervaloch, napríklad 16 000-krát za sekundu pri zvuku s frekvenciou 16 kHz. Zachytené údaje môže zapisovať do vopred vyhradenej vyrovnávacej pamäte. Keď sa táto zaplní, sprístupní ju vášmu kódu na spracovanie. Použitie tejto pamäte môže oneskoriť zachytávanie zvuku, môžete však nastaviť viacero vyrovnávacích pamätí. DMAC zapisuje do vyrovnávacej pamäte 1 a po jej zaplnení upozorní váš kód, aby ju spracoval, zatiaľ čo DMAC zapisuje do vyrovnávacej pamäte 2. Keď sa zaplní vyrovnávacia pamäť 2, upozorní váš kód a začne znova zapisovať do vyrovnávacej pamäte 1. Ak teda každú vyrovnávaciu pamäť spracujete rýchlejšie, než sa stihne zaplniť, nestratíte žiadne údaje.

Po zachytení obsahu každej vyrovnávacej pamäte ho možno zapísať do pamäte flash. Zápis do pamäte flash vyžaduje určenie adries, na ktoré sa má zapisovať, a veľkosti zápisu, podobne ako pri úprave poľa bajtov v pamäti. Pamäť flash má stanovenú granularitu, čo znamená, že operácie mazania a zápisu musia mať pevnú veľkosť a zároveň byť zarovnané na túto veľkosť. Ak je napríklad granularita 4096 bajtov a požiadate o vymazanie na adrese 4200, môžu sa vymazať všetky údaje od adresy 4096 až po 8192. To znamená, že pri zápise zvukových údajov do pamäte flash ich treba rozdeliť na bloky správnej veľkosti.

### Úloha – konfigurácia pamäte flash

1. Vytvorte úplne nový projekt Wio Terminal pomocou PlatformIO. Nazvite tento projekt `smart-timer`. Pridajte kód do `setup` funkcie na konfiguráciu sériového portu.

1. Pridajte nasledujúce závislosti knižníc do `platformio.ini` súboru, aby ste získali prístup k pamäti flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Otvorte `main.cpp` súbor a pridajte na jeho začiatok nasledujúci direktív include pre knižnicu pamäte flash:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD je skratka pre Serial Flash Universal Driver. Ide o knižnicu navrhnutú na prácu so všetkými čipmi pamäte flash

1. Do `setup` funkcie pridajte nasledujúci kód na nastavenie knižnice na prácu s pamäťou flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Týmto sa opakuje cyklus, kým sa knižnica SFUD neinicializuje, a potom sa zapnú rýchle čítania. K vstavanej pamäti flash možno pristupovať pomocou rozhrania Queued Serial Peripheral Interface (QSPI), čo je typ radiča SPI umožňujúci nepretržitý prístup prostredníctvom fronty pri minimálnom využití procesora. Vďaka tomu je čítanie a zápis do pamäte flash rýchlejší.

1. Vytvorte nový súbor v priečinku `src` s názvom `flash_writer.h`.

1. Na začiatok tohto súboru pridajte nasledujúci kód:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Týmto sa zahrnie niekoľko potrebných hlavičkových súborov vrátane hlavičkového súboru knižnice SFUD, ktorý umožňuje pracovať s pamäťou flash

1. V tomto novom hlavičkovom súbore definujte triedu s názvom `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Do časti `private` pridajte nasledujúci kód:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Týmto sa definujú niektoré polia pre vyrovnávaciu pamäť, v ktorej sa budú ukladať údaje pred zápisom do pamäte flash. Ide o pole bajtov, `_sfudBuffer`, do ktorého sa zapisujú údaje. Keď sa zaplní, údaje sa zapíšu do pamäte flash. Pole `_sfudBufferPos` uchováva aktuálnu pozíciu, na ktorú sa má zapisovať v tejto vyrovnávacej pamäti, a pole `_sfudBufferWritePos` uchováva pozíciu v pamäti flash, na ktorú sa má zapisovať. `_flash` je ukazovateľ na pamäť flash, do ktorej sa má zapisovať – niektoré mikrokontroléry majú viacero čipov pamäte flash.

1. Pridajte nasledujúcu metódu do časti `public` na inicializáciu tejto triedy:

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

    Týmto sa nakonfiguruje pamäť flash zariadenia Wio Terminal, do ktorej sa bude zapisovať, a nastavia sa vyrovnávacie pamäte podľa veľkosti granularity pamäte flash. Ide o metódu `init` , nie o konštruktor, pretože ju treba zavolať až po nastavení pamäte flash vo `setup` funkcii.

1. Do časti `public` pridajte nasledujúci kód:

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

    Tento kód definuje metódy na zápis bajtov do úložiska flash. Zápis prebieha do vyrovnávacej pamäte v operačnej pamäti, ktorá má správnu veľkosť pre pamäť flash. Keď sa zaplní, jej obsah sa zapíše do pamäte flash a existujúce údaje na danom mieste sa vymažú. K dispozícii je aj metóda `flushSfudBuffer` na zápis neúplnej vyrovnávacej pamäte, pretože zachytené údaje nebudú presným násobkom veľkosti granularity, a preto treba zapísať aj záverečnú časť údajov.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Úloha – nastavenie zachytávania zvuku

1. Vytvorte nový súbor v priečinku `src` s názvom `config.h`.

1. Na začiatok tohto súboru pridajte nasledujúci kód:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Tento kód nastavuje niekoľko konštánt pre zachytávanie zvuku.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Vytvorte nový súbor v priečinku `src` s názvom `mic.h`.

1. Na začiatok tohto súboru pridajte nasledujúci kód:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Týmto sa zahrnie niekoľko potrebných hlavičkových súborov vrátane súborov `config.h` a `FlashWriter` .

1. Pridajte nasledujúci kód na definovanie triedy `Mic` , ktorá dokáže zachytávať zvuk z mikrofónu:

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

    Táto trieda má zatiaľ iba niekoľko polí, ktoré sledujú, či sa začalo nahrávanie a či je nahrávka pripravená na použitie. Keď je DMAC nastavený, nepretržite zapisuje do vyrovnávacích pamätí v pamäti, takže príznak `_isRecording` určuje, či sa majú spracovať, alebo ignorovať. Príznak `_isRecordingReady` sa nastaví po zachytení požadovaných 4 sekúnd zvuku. Pole `_writer` sa používa na ukladanie zvukových údajov do pamäte flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Pridajte nasledujúci kód do časti `private` triedy `Mic` :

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

    Tento kód definuje metódu `configureDmaAdc` , ktorá nakonfiguruje DMAC, pripojí ho k ADC a nastaví ho tak, aby striedavo napĺňal dve rôzne vyrovnávacie pamäte, `_adc_buf_0` a `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Nižšie pridajte nasledujúci kód:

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

    Tento kód definuje hlavičku WAV ako štruktúru, ktorá zaberá 44 bajtov pamäte. Zapisujú sa do nej informácie o vzorkovacej frekvencii zvukového súboru, jeho veľkosti a počte kanálov. Táto hlavička sa potom zapíše do pamäte flash

1. Pod tento kód pridajte nasledujúci kód na deklarovanie metódy, ktorá sa zavolá, keď sú zvukové vyrovnávacie pamäte pripravené na spracovanie:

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

    Zvukové vyrovnávacie pamäte sú polia 16-bitových celých čísel obsahujúce zvuk z ADC. ADC vracia 12-bitové hodnoty bez znamienka (0-1023), takže ich treba previesť na 16-bitové hodnoty so znamienkom a potom na 2 bajty, ktoré sa uložia ako nespracované binárne údaje.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Do časti `public` triedy `Mic` pridajte nasledujúci kód:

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

    DMAC zavolá tento kód, aby váš kód spracoval vyrovnávacie pamäte. Skontroluje, či sú k dispozícii údaje na spracovanie, a zavolá metódu `audioCallback` s príslušnou vyrovnávacou pamäťou.

1. Mimo triedy, za deklaráciu `Mic mic;` pridajte nasledujúci kód:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Metódu `DMAC_1_Handler` zavolá DMAC, keď budú vyrovnávacie pamäte pripravené na spracovanie. Funkcia sa vyhľadáva podľa názvu, takže na jej zavolanie stačí, aby existovala.

1. Pridajte nasledujúce dve metódy do časti `public` triedy `Mic` :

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

    Metóda `init` obsahuje kód na inicializáciu triedy `Mic` . Táto metóda nastaví správne napätie pre pin mikrofónu, nastaví zapisovač do pamäte flash, zapíše hlavičku súboru WAV a nakonfiguruje DMAC. Metóda `reset` obnoví pamäť flash a po zachytení a použití zvuku znova zapíše hlavičku.

### Úloha – zachytenie zvuku

1. V súbore `main.cpp` pridajte direktívu include pre hlavičkový súbor `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Vo funkcii `setup` inicializujte tlačidlo C. Zachytávanie zvuku sa spustí po stlačení tohto tlačidla a bude pokračovať 4 sekundy:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Nižšie inicializujte mikrofón a potom vypíšte do konzoly, že zvuk je pripravený na zachytenie:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Nad funkciu `loop` definujte funkciu na spracovanie zachyteného zvuku. Zatiaľ nebude nič robiť, ale neskôr v tejto lekcii sa prostredníctvom nej odošle reč na prevod na text:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Do funkcie `loop` pridajte nasledujúci kód:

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

    Tento kód kontroluje tlačidlo C. Ak je stlačené a nahrávanie sa ešte nezačalo, pole `_isRecording` triedy `Mic` sa nastaví na hodnotu true. Tým sa spôsobí, že metóda `audioCallback` triedy `Mic` bude ukladať zvuk, kým sa nezachytia 4 sekundy. Po zachytení 4 sekúnd zvuku sa pole `_isRecording` nastaví na hodnotu false a pole `_isRecordingReady` na hodnotu true. Táto hodnota sa potom kontroluje vo funkcii `loop` a ak je true, zavolá sa funkcia `processAudio` , po čom sa trieda mikrofónu obnoví.

1. Zostavte tento kód, nahrajte ho do zariadenia Wio Terminal a otestujte ho v sériovom monitore. Stlačte tlačidlo C (to, ktoré sa nachádza na ľavej strane najbližšie k vypínaču), a hovorte. Zachytia sa 4 sekundy zvuku.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Tento kód nájdete v [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) priečinku.

😀 Váš program na nahrávanie zvuku bol úspešný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
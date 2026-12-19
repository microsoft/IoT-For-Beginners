# Záznam zvuku – Wio Terminal

V této části lekce napíšete kód pro záznam zvuku na zařízení Wio Terminal. Záznam zvuku se bude ovládat jedním z tlačítek na horní straně zařízení Wio Terminal.

## Naprogramujte zařízení pro záznam zvuku

Zvuk z mikrofonu můžete zaznamenávat pomocí kódu C++. Wio Terminal má pouze 192 kB paměti RAM, což nestačí k záznamu delšímu než několik sekund. Má také 4 MB paměti flash, kterou tedy lze využít místo ní a ukládat do ní zaznamenaný zvuk.

Vestavěný mikrofon zachycuje analogový signál, který se převádí na digitální signál použitelný zařízením Wio Terminal. Při záznamu zvuku je třeba data zachytávat ve správný okamžik – například pro záznam zvuku s frekvencí 16 kHz je nutné zachytit zvuk přesně 16 000krát za sekundu, ve stejných časových intervalech mezi jednotlivými vzorky. Místo toho, abyste k tomu použili vlastní kód, můžete využít řadič přímého přístupu do paměti (DMAC). Jde o obvod, který dokáže zachytit signál z určitého zdroje a zapsat jej do paměti, aniž by přerušil kód běžící na procesoru.

✅ Další informace o DMA najdete na stránce [Direct memory access na Wikipedii](https://wikipedia.org/wiki/Direct_memory_access).

![Zvuk z mikrofonu přechází do ADC a poté do DMAC. Ten zapisuje data do jednoho bufferu. Když se tento buffer zaplní, zpracuje se a DMAC začne zapisovat do druhého bufferu.](../../../../../translated_images/cs/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC může zachytávat zvuk z ADC v pevných intervalech, například 16 000krát za sekundu pro zvuk s frekvencí 16 kHz. Zachycená data může zapisovat do předem vyhrazeného paměťového bufferu. Když se buffer zaplní, zpřístupní ho vašemu kódu ke zpracování. Využití této paměti může záznam zvuku zpozdit, ale můžete nastavit více bufferů. DMAC zapisuje do bufferu 1 a po jeho zaplnění upozorní váš kód, aby buffer 1 zpracoval, zatímco DMAC zapisuje do bufferu 2. Když se zaplní buffer 2, upozorní váš kód a začne znovu zapisovat do bufferu 1. Pokud tedy každý buffer zpracujete rychleji, než se zaplní, žádná data se neztratí.

Po zachycení dat do každého bufferu je lze zapsat do paměti flash. Do paměti flash je třeba zapisovat na určené adresy a specifikovat, kam a jak velký blok se má zapsat, podobně jako při aktualizaci pole bajtů v paměti. Paměť flash má pevnou granularitu, což znamená, že operace mazání a zápisu se řídí nejen pevnou velikostí, ale také zarovnáním na tuto velikost. Pokud je například granularita 4096 bajtů a požádáte o smazání na adrese 4200, mohou se smazat veškerá data od adresy 4096 do 8192. To znamená, že při zápisu zvukových dat do paměti flash je třeba zapisovat bloky se správnou velikostí.

### Úkol – konfigurace paměti flash

1. Vytvořte zcela nový projekt Wio Terminal pomocí PlatformIO. Pojmenujte tento projekt `smart-timer`. Do `setup` funkce přidejte kód pro konfiguraci sériového portu.

1. Do souboru `platformio.ini` přidejte následující závislosti knihoven, které umožní přístup k paměti flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Otevřete soubor `main.cpp` a přidejte na jeho začátek následující direktivu include pro knihovnu paměti flash:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD je zkratka pro Serial Flash Universal Driver, což je knihovna navržená pro práci se všemi čipy paměti flash.

1. Do funkce `setup` přidejte následující kód pro nastavení knihovny úložiště flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Tento kód opakuje inicializaci knihovny SFUD, dokud se nepodaří, a poté zapne rychlé čtení. K vestavěné paměti flash lze přistupovat pomocí rozhraní Queued Serial Peripheral Interface (QSPI), což je typ řadiče SPI umožňující nepřetržitý přístup prostřednictvím fronty s minimálním využitím procesoru. Díky tomu je čtení a zápis do paměti flash rychlejší.

1. Ve složce `src` vytvořte nový soubor s názvem `flash_writer.h`.

1. Na začátek tohoto souboru přidejte následující kód:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Tímto se zahrne několik potřebných hlavičkových souborů, včetně hlavičkového souboru knihovny SFUD pro práci s pamětí flash.

1. V tomto novém hlavičkovém souboru definujte třídu s názvem `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Do sekce `private` přidejte následující kód:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Tímto se definují některá pole pro buffer, který se použije k uložení dat před jejich zápisem do paměti flash. Jde o bajtové pole `_sfudBuffer`, do kterého se zapisují data. Když se zaplní, data se zapíší do paměti flash. Pole `_sfudBufferPos` uchovává aktuální pozici zápisu v tomto bufferu a pole `_sfudBufferWritePos` uchovává pozici v paměti flash, kam se má zapisovat. `_flash` je ukazatel na paměť flash, do které se má zapisovat – některé mikrokontroléry mají více čipů paměti flash.

1. Do sekce `public` přidejte následující metodu pro inicializaci této třídy:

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

    Tímto se nakonfiguruje paměť flash zařízení Wio Terminal, do které se bude zapisovat, a nastaví se buffery podle velikosti mazacího bloku paměti flash. Jde o `init` metodu, nikoli konstruktor, protože ji je třeba zavolat až po nastavení paměti flash ve `setup` funkci.

1. Do sekce `public` přidejte následující kód:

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

    Tento kód definuje metody pro zápis bajtů do úložného systému flash. Funguje tak, že zapisuje do paměťového bufferu, který má správnou velikost pro paměť flash. Jakmile se buffer zaplní, zapíše se do paměti flash a všechna stávající data na daném místě se smažou. K dispozici je také metoda `flushSfudBuffer` pro zápis neúplného bufferu, protože zachycená data nebudou přesným násobkem velikosti mazacího bloku, a proto je třeba zapsat i závěrečnou část dat.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Úkol – nastavení záznamu zvuku

1. Ve složce `src` vytvořte nový soubor s názvem `config.h`.

1. Na začátek tohoto souboru přidejte následující kód:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Tento kód nastavuje několik konstant pro záznam zvuku.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Ve složce `src` vytvořte nový soubor s názvem `mic.h`.

1. Na začátek tohoto souboru přidejte následující kód:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Tímto se zahrne několik potřebných hlavičkových souborů, včetně souborů `config.h` a `FlashWriter` .

1. Přidejte následující kód pro definici třídy `Mic` , která dokáže zaznamenávat zvuk z mikrofonu:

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

    Tato třída má zatím jen několik polí, která sledují, zda bylo zahájeno nahrávání a zda je záznam připraven k použití. Když je nastaven DMAC, nepřetržitě zapisuje do paměťových bufferů, takže příznak `_isRecording` určuje, zda se mají zpracovat, nebo ignorovat. Příznak `_isRecordingReady` se nastaví, když se zaznamenají požadované 4 sekundy zvuku. Pole `_writer` slouží k ukládání zvukových dat do paměti flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Do sekce `private` třídy `Mic` přidejte následující kód:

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

    Tento kód definuje metodu `configureDmaAdc` , která konfiguruje DMAC, připojuje jej k ADC a nastavuje jej tak, aby střídavě plnil dva různé buffery: `_adc_buf_0` a `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Pod tento kód přidejte následující:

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

    Tento kód definuje hlavičku WAV jako strukturu, která zabírá 44 bajtů paměti. Ukládají se do ní údaje o vzorkovací frekvenci zvukového souboru, jeho velikosti a počtu kanálů. Tato hlavička se poté zapíše do paměti flash.

1. Pod tento kód přidejte následující deklaraci metody, která se zavolá, až budou zvukové buffery připravené ke zpracování:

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

    Zvukové buffery jsou pole 16bitových celých čísel obsahující zvuk z ADC. ADC vrací 12bitové neznaménkové hodnoty (0-1023), které je tedy třeba převést na 16bitové hodnoty se znaménkem a poté na 2 bajty, aby je bylo možné uložit jako nezpracovaná binární data.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Do sekce `public` třídy `Mic` přidejte následující kód:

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

    DMAC bude tento kód volat, aby vašemu kódu oznámil, že má zpracovat buffery. Kontroluje, zda jsou k dispozici data ke zpracování, a volá metodu `audioCallback` s příslušným bufferem.

1. Mimo třídu, za deklaraci `Mic mic;` přidejte následující kód:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Metodu `DMAC_1_Handler` zavolá DMAC, až budou buffery připravené ke zpracování. Tato funkce se vyhledává podle názvu, takže pro její zavolání stačí, aby existovala.

1. Do sekce `public` třídy `Mic` přidejte následující dvě metody:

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

    Metoda `init` obsahuje kód pro inicializaci třídy `Mic` . Tato metoda nastaví správné napětí pro pin Mic, připraví zapisovač do paměti flash, zapíše hlavičku souboru WAV a nakonfiguruje DMAC. Metoda `reset` resetuje paměť flash a po zaznamenání a použití zvuku znovu zapíše hlavičku.

### Úkol – záznam zvuku

1. Do souboru `main.cpp` přidejte direktivu include pro hlavičkový soubor `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Ve funkci `setup` inicializujte tlačítko C. Záznam zvuku se spustí po stisknutí tohoto tlačítka a bude pokračovat 4 sekundy:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Pod tento kód inicializujte mikrofon a poté vypište do konzole zprávu, že je zařízení připraveno k záznamu zvuku:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Nad funkci `loop` definujte funkci pro zpracování zaznamenaného zvuku. Zatím nic nedělá, ale později v této lekci se v ní řeč odešle k převodu na text:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Do funkce `loop` přidejte následující kód:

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

    Tento kód kontroluje tlačítko C. Pokud je stisknuté a nahrávání ještě nezačalo, nastaví se pole `_isRecording` třídy `Mic` na hodnotu true. Tím se zajistí, že metoda `audioCallback` třídy `Mic` bude ukládat zvuk, dokud se nezaznamenají 4 sekundy. Po zaznamenání 4 sekund zvuku se pole `_isRecording` nastaví na hodnotu false a pole `_isRecordingReady` na hodnotu true. To se kontroluje ve funkci `loop` a pokud má pole hodnotu true, zavolá se funkce `processAudio` , po které se třída mikrofonu resetuje.

1. Sestavte tento kód, nahrajte jej do zařízení Wio Terminal a vyzkoušejte ho prostřednictvím sériového monitoru. Stiskněte tlačítko C (to vlevo, nejblíže vypínači), a mluvte. Zaznamenají se 4 sekundy zvuku.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Tento kód najdete v [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) složce.

😀 Váš program pro nahrávání zvuku se povedl!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
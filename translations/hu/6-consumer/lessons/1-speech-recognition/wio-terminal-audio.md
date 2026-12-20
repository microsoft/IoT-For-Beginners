# Hangrögzítés – Wio Terminal

A lecke ezen részében kódot írsz a Wio Terminalon történő hangrögzítéshez. A hangrögzítést a Wio Terminal tetején található egyik gomb vezérli.

## Az eszköz programozása hangrögzítésre

C++ kóddal hangot rögzíthetsz a mikrofonról. A Wio Terminal mindössze 192 KB RAM-mal rendelkezik, ami nem elegendő néhány másodpercnél hosszabb hang rögzítésére. Emellett 4 MB flashmemóriája van, így azt is használhatod: a rögzített hangot a flashmemóriába mentheted.

A beépített mikrofon analóg jelet rögzít, amelyet a Wio Terminal által használható digitális jellé alakít át. Hang rögzítésekor az adatokat a megfelelő időzítéssel kell rögzíteni – például 16 kHz-es hang rögzítéséhez másodpercenként pontosan 16 000 mintát kell venni, az egyes minták között egyenlő időközökkel. Ahelyett, hogy ezt a kódoddal végeznéd, használhatod a közvetlen memória-hozzáférési vezérlőt (DMAC). Ez egy olyan áramkör, amely képes valahonnan jelet rögzíteni, majd a memóriába írni anélkül, hogy megszakítaná a processzoron futó kódot.

✅ Olvass többet a DMA-ról a [közvetlen memória-hozzáférés Wikipédia-oldalán](https://wikipedia.org/wiki/Direct_memory_access).

![A mikrofonból érkező hang egy ADC-n keresztül jut a DMAC-hoz, amely egy pufferbe írja. Amikor ez a puffer megtelik, feldolgozásra kerül, a DMAC pedig a második pufferbe kezd írni](../../../../../translated_images/hu/dmac-adc-buffers.4509aee49145c90b.webp)

A DMAC rögzíthet hangot az ADC-ről rögzített időközönként – például 16 kHz-es hang esetén másodpercenként 16 000-szer. A rögzített adatokat egy előre lefoglalt memóriapufferbe írhatja, és amikor az megtelik, feldolgozásra elérhetővé teheti a kódod számára. A memória használata késleltetheti a hangrögzítést, de több puffert is beállíthatsz. A DMAC az 1. pufferbe ír, majd amikor az megtelik, értesíti a kódodat, hogy dolgozza fel az 1. puffert, miközben a DMAC a 2. pufferbe ír. Amikor a 2. puffer megtelik, értesíti a kódodat, majd visszatér az 1. puffer írásához. Így amíg az egyes puffereket rövidebb idő alatt dolgozod fel, mint amennyi a megtelésükhöz kell, nem veszítesz adatot.

Miután egy puffer megtelt, az adatokat a flashmemóriába lehet írni. A flashmemóriába előre meghatározott címek használatával kell írni, megadva, hogy hová és mekkora mennyiséget írjon, hasonlóan egy memóriában tárolt bájttömb frissítéséhez. A flashmemória szemcsézettséggel rendelkezik, vagyis a törlési és írási műveleteknek nemcsak rögzített méretűnek kell lenniük, hanem ehhez a mérethez igazodó címről is kell indulniuk. Például ha a szemcseméret 4096 bájt, és a 4200-as címen kérsz törlést, akkor a 4096 és 8192 közötti összes adat törlődhet. Ez azt jelenti, hogy a hangadatokat a megfelelő méretű darabokban kell a flashmemóriába írni.

### Feladat – a flashmemória konfigurálása

1. Hozz létre egy teljesen új Wio Terminal-projektet a PlatformIO használatával. Nevezd el a projektet `smart-timer`. Adj hozzá kódot a `setup` függvényhez a soros port konfigurálására.

1. Add hozzá a következő könyvtárfüggőségeket a `platformio.ini` fájlhoz, hogy hozzáférj a flashmemóriához:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Nyisd meg a `main.cpp` fájlt, és add hozzá a következő include direktívát a fájl elejéhez a flashmemória-könyvtár használatához:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 Az SFUD a Serial Flash Universal Driver rövidítése; egy olyan könyvtár, amelyet úgy terveztek, hogy minden flashmemória-chippel működjön

1. A `setup` függvényben add hozzá a következő kódot a flashmemória-tároló könyvtár beállításához:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Ez addig ismétlődik, amíg az SFUD-könyvtár inicializálása be nem fejeződik, majd bekapcsolja a gyors olvasást. A beépített flashmemória egy Queued Serial Peripheral Interface-en keresztül érhető el (QSPI)– ez az SPI-vezérlő egy olyan típusa, amely sor használatával, minimális processzorterhelés mellett teszi lehetővé a folyamatos hozzáférést. Ez gyorsabbá teszi a flashmemória olvasását és írását.

1. Hozz létre egy új fájlt a `src` mappában, ennek a neve legyen `flash_writer.h`.

1. Add hozzá a következőt a fájl elejéhez:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Ez beemel néhány szükséges fejlécfájlt, köztük az SFUD-könyvtár fejlécfájlját is, amellyel a flashmemóriával lehet kommunikálni

1. Definiálj egy osztályt ebben az új fejlécfájlban, ennek neve legyen `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. A `private` szakaszba add hozzá a következő kódot:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Ez néhány mezőt határoz meg a flashmemóriába írás előtti adattárolásra használt pufferhez. A bájttömb `_sfudBuffer`az adatok írására szolgál; amikor megtelik, az adatok a flashmemóriába kerülnek. A `_sfudBufferPos` mező a pufferen belüli aktuális írási helyet tárolja, a `_sfudBufferWritePos` pedig a flashmemórián belüli írási helyet tárolja. `_flash` a flashmemóriára mutató pointer, mivel egyes mikrokontrollerek több flashmemória-chippel rendelkeznek.

1. Add hozzá a következő metódust a `public` szakaszhoz az osztály inicializálásához:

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

    Ez konfigurálja a Wio Terminal flashmemóriáját az íráshoz, és beállítja a puffereket a flashmemória szemcsemérete alapján. Ez egy `init` metódus, nem pedig konstruktor, mivel csak azután szabad meghívni, hogy a flashmemóriát beállítottad a `setup` függvényben.

1. Add hozzá a következő kódot a `public` szakaszhoz:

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

    Ez a kód olyan metódusokat definiál, amelyekkel bájtokat lehet írni a flashmemória-tárolóba. A flashmemória méretének megfelelő memóriapufferbe ír, majd amikor az megtelik, annak tartalmát a flashmemóriába írja, az adott helyen lévő korábbi adatokat pedig törli. Van egy `flushSfudBuffer` metódus is, amellyel a nem teljes puffert lehet kiírni, mivel a rögzített adatok mérete nem lesz a szemcseméret pontos többszöröse, így az adatok utolsó részét is ki kell írni.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Feladat – a hangrögzítés beállítása

1. Hozz létre egy új fájlt a `src` mappában, ennek a neve legyen `config.h`.

1. Add hozzá a következőt a fájl elejéhez:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Ez a kód néhány állandót állít be a hangrögzítéshez.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Hozz létre egy új fájlt a `src` mappában, ennek a neve legyen `mic.h`.

1. Add hozzá a következőt a fájl elejéhez:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Ez beemel néhány szükséges fejlécfájlt, köztük a `config.h` és a `FlashWriter` fejlécfájlokat.

1. Add hozzá a következő kódot egy olyan `Mic` osztály definiálásához, amely képes a mikrofonról rögzíteni:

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

    Ez az osztály jelenleg csak néhány mezőt tartalmaz annak nyomon követésére, hogy elkezdődött-e a felvétel, illetve hogy egy felvétel készen áll-e a használatra. A DMAC beállítása után folyamatosan memóriapufferekbe ír, ezért a `_isRecording` jelző határozza meg, hogy ezeket fel kell-e dolgozni vagy figyelmen kívül kell-e hagyni. A `_isRecordingReady` jelző akkor kap értéket, amikor rögzült a szükséges 4 másodpercnyi hang. A `_writer` mező a hangadatok flashmemóriába mentésére szolgál.

    A global variable is then declared for an instance of the `Mic` class.

1. Add hozzá a következő kódot a `private` szakaszába, a `Mic` osztályon belül:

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

    Ez a kód egy `configureDmaAdc` metódust definiál, amely konfigurálja a DMAC-ot, összekapcsolja az ADC-vel, és beállítja, hogy két váltakozó puffert töltsön fel: `_adc_buf_0` és `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Alább add hozzá a következő kódot:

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

    Ez a kód egy 44 bájtnyi memóriát elfoglaló struktúraként definiálja a WAV-fejlécet. A struktúra a hangfájl mintavételezési frekvenciájával, méretével és csatornáinak számával kapcsolatos adatokat tárol. Ez a fejléc ezután a flashmemóriába kerül

1. A kód alá add hozzá a következő részt egy olyan metódus deklarálásához, amelyet akkor kell meghívni, amikor a hangpufferek feldolgozásra készek:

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

    A hangpufferek 16 bites egész számok tömbjei, amelyek az ADC-ről származó hangot tartalmazzák. Az ADC 12 bites előjel nélküli értékeket ad vissza (0-1023), ezért ezeket 16 bites előjeles értékekké, majd 2 bájtos nyers bináris adatokká kell alakítani a tároláshoz.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. A `public` szakaszában, a `Mic` osztályon belül add hozzá a következő kódot:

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

    A DMAC ezt a kódot hívja meg, hogy jelezze a kódodnak a pufferek feldolgozását. Ellenőrzi, hogy van-e feldolgozandó adat, majd meghívja a `audioCallback` metódust a megfelelő pufferrel.

1. Az osztályon kívül, a `Mic mic;` deklaráció után add hozzá a következő kódot:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    A `DMAC_1_Handler` metódust a DMAC hívja meg, amikor a pufferek készen állnak a feldolgozásra. Ezt a függvényt név alapján keresi, így csak léteznie kell ahhoz, hogy meghívhassa.

1. Add hozzá a következő két metódust a `public` szakaszához, a `Mic` osztályon belül:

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

    A `init` metódus az `Mic` osztály inicializálásához szükséges kódot tartalmazza. Ez a metódus beállítja a Mic érintkező megfelelő feszültségét, beállítja a flashmemória-írót, kiírja a WAV-fájl fejlécét, és konfigurálja a DMAC-ot. A `reset` metódus alaphelyzetbe állítja a flashmemóriát, és újra kiírja a fejlécet a hang rögzítése és felhasználása után.

### Feladat – hang rögzítése

1. A `main.cpp` fájlban adj hozzá egy include direktívát a `mic.h` fejlécfájlhoz:

    ```cpp
    #include "mic.h"
    ```

1. A `setup` függvényben inicializáld a C gombot. A hangrögzítés a gomb megnyomásakor indul el, és 4 másodpercig tart:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Ez alá inicializáld a mikrofont, majd írd ki a konzolra, hogy készen áll a hang rögzítésére:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. A `loop` függvény fölött definiálj egy függvényt a rögzített hang feldolgozására. Egyelőre nem csinál semmit, de a lecke későbbi részében elküldi a beszédet szöveggé alakításra:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Add hozzá a következő kódot a `loop` függvényhez:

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

    Ez a kód ellenőrzi a C gombot, és ha megnyomták, de a felvétel még nem kezdődött el, akkor a `_isRecording` mező értékét az `Mic` osztályban igazra állítja. Ennek hatására az `audioCallback` metódus az `Mic` osztályban addig tárolja a hangot, amíg össze nem gyűlik 4 másodpercnyi felvétel. Ha ez megtörtént, a `_isRecording` mező értéke hamisra, a `_isRecordingReady` mező értéke pedig igazra változik. Ezt a `loop` függvény ellenőrzi, és ha az érték igaz, meghívja a `processAudio` függvényt, majd alaphelyzetbe állítja a mikrofonosztályt.

1. Fordítsd le ezt a kódot, töltsd fel a Wio Terminalra, majd teszteld a soros monitoron keresztül. Nyomd meg a C gombot (a bal oldalit, amelyik a legközelebb van a főkapcsolóhoz), és beszélj. 4 másodpercnyi hang kerül rögzítésre.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Ezt a kódot a [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) mappában találod.

😀 Sikeres volt a hangfelvevő programod!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
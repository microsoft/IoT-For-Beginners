# Nasa sauti - Wio Terminal

Katika sehemu hii ya somo, utaandika msimbo wa kunasa sauti kwenye Wio Terminal yako. Unasaji wa sauti utadhibitiwa na mojawapo ya vitufe vilivyo juu ya Wio Terminal.

## Panga kifaa kunasa sauti

Unaweza kunasa sauti kutoka kwenye maikrofoni kwa kutumia msimbo wa C++. Wio Terminal ina RAM ya 192KB pekee, ambayo haitoshi kunasa zaidi ya sekunde chache za sauti. Pia ina kumbukumbu ya flash ya 4MB, ambayo inaweza kutumika badala yake, kwa kuhifadhi sauti iliyonaswa kwenye kumbukumbu ya flash.

Maikrofoni iliyojengewa ndani hunasa mawimbi ya analojia, ambayo hubadilishwa kuwa mawimbi ya dijitali ambayo Wio Terminal inaweza kutumia. Wakati wa kunasa sauti, data inahitaji kunaswa kwa wakati unaofaa - kwa mfano, ili kunasa sauti ya 16KHz, sauti inahitaji kunaswa mara 16,000 haswa kwa sekunde, kwa vipindi sawa kati ya kila sampuli. Badala ya kutumia msimbo wako kufanya hivi, unaweza kutumia kidhibiti cha ufikiaji wa moja kwa moja wa kumbukumbu (DMAC). Hiki ni kielektroniki kinachoweza kunasa mawimbi kutoka mahali fulani na kuyaandika kwenye kumbukumbu, bila kukatiza msimbo wako unaoendeshwa kwenye kichakataji.

✅ Soma zaidi kuhusu DMA kwenye [ukurasa wa ufikiaji wa moja kwa moja wa kumbukumbu kwenye Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![Sauti kutoka kwenye maikrofoni hupelekwa kwenye ADC kisha kwenye DMAC. Hii huandika kwenye bafa moja. Bafa hii ikijaa, huchakatwa na DMAC huandika kwenye bafa ya pili](../../../../../translated_images/sw/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC inaweza kunasa sauti kutoka kwenye ADC kwa vipindi maalum, kama vile mara 16,000 kwa sekunde kwa sauti ya 16KHz. Inaweza kuandika data hii iliyonaswa kwenye bafa ya kumbukumbu iliyotengwa mapema, na bafa hii ikijaa, kuifanya ipatikane kwa msimbo wako ili uichakate. Kutumia kumbukumbu hii kunaweza kuchelewesha kunasa sauti, lakini unaweza kuweka mabafa mengi. DMAC huandika kwenye bafa ya 1, kisha ikijaa, huarifu msimbo wako uchakate bafa ya 1, huku DMAC ikiandika kwenye bafa ya 2. Bafa ya 2 ikijaa, huarifu msimbo wako na kurejea kuandika kwenye bafa ya 1. Kwa njia hii, mradi tu uchakate kila bafa kwa muda mfupi kuliko muda unaochukua kuijaza, hutapoteza data yoyote.

Baada ya kila bafa kunaswa, inaweza kuandikwa kwenye kumbukumbu ya flash. Kumbukumbu ya flash lazima iandikiwe kwa kutumia anwani zilizobainishwa, zikionyesha mahali pa kuandika na ukubwa wa data ya kuandika, sawa na kusasisha safu ya baiti kwenye kumbukumbu. Kumbukumbu ya flash ina ukubwa maalum wa vipande, kumaanisha kuwa shughuli za kufuta na kuandika hutegemea si tu kuwa na ukubwa maalum, bali pia kulingana na ukubwa huo. Kwa mfano, ikiwa ukubwa wa kipande ni baiti 4096 na ukiomba kufuta kwenye anwani 4200, data yote kuanzia anwani 4096 hadi 8192 inaweza kufutwa. Hii inamaanisha kuwa unapoandika data ya sauti kwenye kumbukumbu ya flash, lazima iwe katika vipande vya ukubwa unaofaa.

### Kazi - sanidi kumbukumbu ya flash

1. Unda mradi mpya kabisa wa Wio Terminal ukitumia PlatformIO. Upe mradi huu jina `smart-timer`. Ongeza msimbo kwenye `setup` kitendaji ili kusanidi mlango wa serial.

1. Ongeza vitegemezi vifuatavyo vya maktaba kwenye `platformio.ini` faili ili kuwezesha ufikiaji wa kumbukumbu ya flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Fungua `main.cpp` faili na uongeze agizo lifuatalo la include kwa maktaba ya kumbukumbu ya flash juu ya faili:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD ni kifupi cha Serial Flash Universal Driver, na ni maktaba iliyoundwa kufanya kazi na chipu zote za kumbukumbu ya flash

1. Katika `setup` kitendaji, ongeza msimbo ufuatao ili kusanidi maktaba ya hifadhi ya flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Hii huzunguka hadi maktaba ya SFUD ianzishwe, kisha huwasha usomaji wa kasi. Kumbukumbu ya flash iliyojengewa ndani inaweza kufikiwa kwa kutumia Kiolesura cha Pembeni cha Serial Kilichopangwa kwa Foleni (QSPI), aina ya kidhibiti cha SPI kinachoruhusu ufikiaji endelevu kupitia foleni kwa matumizi madogo ya kichakataji. Hii hufanya usomaji na uandishi kwenye kumbukumbu ya flash kuwa wa haraka zaidi.

1. Unda faili mpya kwenye folda ya `src` iitwayo `flash_writer.h`.

1. Ongeza yafuatayo juu ya faili hii:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Hii hujumuisha baadhi ya faili za kichwa zinazohitajika, pamoja na faili ya kichwa ya maktaba ya SFUD ili kuingiliana na kumbukumbu ya flash

1. Bainisha darasa kwenye faili hii mpya ya kichwa linaloitwa `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Katika sehemu ya `private` , ongeza msimbo ufuatao:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Hii hufafanua baadhi ya sehemu za bafa itakayotumika kuhifadhi data kabla ya kuiandika kwenye kumbukumbu ya flash. Kuna safu ya baiti, `_sfudBuffer`, ya kuandikia data, na ikijaa, data huandikwa kwenye kumbukumbu ya flash. Sehemu ya `_sfudBufferPos` huhifadhi eneo la sasa la kuandikia kwenye bafa hii, na `_sfudBufferWritePos` huhifadhi eneo la kumbukumbu ya flash la kuandikia. `_flash` ni kielekezi cha kumbukumbu ya flash cha kuandikia - baadhi ya vidhibiti vidogo vina chipu nyingi za kumbukumbu ya flash.

1. Ongeza mbinu ifuatayo kwenye sehemu ya `public` ili kuanzisha darasa hili:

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

    Hii husanidi kumbukumbu ya flash kwenye Wio Terminal ili iweze kuandikwa, na kusanidi mabafa kulingana na ukubwa wa kipande cha kumbukumbu ya flash. Hii imo kwenye mbinu ya `init` , badala ya kijenzi, kwa kuwa lazima iitwe baada ya kumbukumbu ya flash kusanidiwa kwenye kitendaji cha `setup` .

1. Ongeza msimbo ufuatao kwenye sehemu ya `public` :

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

    Msimbo huu hufafanua mbinu za kuandika baiti kwenye mfumo wa hifadhi ya flash. Hufanya kazi kwa kuandika kwenye bafa ya ndani ya kumbukumbu yenye ukubwa unaofaa kwa kumbukumbu ya flash; bafa hii ikijaa, huandikwa kwenye kumbukumbu ya flash na data yoyote iliyopo kwenye eneo hilo hufutwa. Pia kuna mbinu ya `flushSfudBuffer` kuandika bafa ambayo haijajaa, kwa kuwa data inayonaswa haitakuwa daima katika mafungu kamili ya ukubwa wa kipande, kwa hivyo sehemu ya mwisho ya data inahitaji kuandikwa.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Kazi - sanidi unasa wa sauti

1. Unda faili mpya kwenye folda ya `src` iitwayo `config.h`.

1. Ongeza yafuatayo juu ya faili hii:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Msimbo huu huweka baadhi ya thamani zisizobadilika za unasa wa sauti.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Unda faili mpya kwenye folda ya `src` iitwayo `mic.h`.

1. Ongeza yafuatayo juu ya faili hii:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Hii hujumuisha baadhi ya faili za kichwa zinazohitajika, pamoja na faili za kichwa za `config.h` na `FlashWriter` .

1. Ongeza yafuatayo ili kufafanua darasa la `Mic` linaloweza kunasa sauti kutoka kwenye maikrofoni:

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

    Kwa sasa darasa hili lina sehemu chache tu za kufuatilia kama kurekodi kumeanza na kama rekodi iko tayari kutumiwa. DMAC inaposanidiwa, huendelea kuandika kwenye mabafa ya kumbukumbu, kwa hivyo alama ya `_isRecording` hubainisha kama mabafa haya yanapaswa kuchakatwa au kupuuzwa. Alama ya `_isRecordingReady` itawekwa baada ya sekunde 4 zinazohitajika za sauti kunaswa. Sehemu ya `_writer` hutumiwa kuhifadhi data ya sauti kwenye kumbukumbu ya flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Ongeza msimbo ufuatao kwenye sehemu ya `private` ya darasa la `Mic` :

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

    Msimbo huu hufafanua mbinu ya `configureDmaAdc` inayos sanidi DMAC, kuiunganisha kwenye ADC na kuiweka ijaze mabafa mawili tofauti kwa kupokezana, `_adc_buf_0` na `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Chini ya hapa, ongeza msimbo ufuatao:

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

    Msimbo huu hufafanua kichwa cha WAV kama muundo unaochukua baiti 44 za kumbukumbu. Huandika ndani yake maelezo kuhusu kiwango cha faili ya sauti, ukubwa wake na idadi ya chaneli. Kichwa hiki kisha huandikwa kwenye kumbukumbu ya flash

1. Chini ya msimbo huu, ongeza yafuatayo ili kutangaza mbinu itakayoitwa mabafa ya sauti yanapokuwa tayari kuchakatwa:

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

    Mabafa ya sauti ni safu za nambari kamili za biti 16 zilizo na sauti kutoka kwenye ADC. ADC hurejesha thamani zisizo na alama za biti 12 (0-1023), kwa hivyo zinahitaji kubadilishwa kuwa thamani za biti 16 zenye alama, kisha zibadilishwe kuwa baiti 2 ili kuhifadhiwa kama data ghafi ya jozi.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Katika sehemu ya `public` ya darasa la `Mic` , ongeza msimbo ufuatao:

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

    Msimbo huu utaitwa na DMAC ili kuambia msimbo wako uchakate mabafa. Hukagua kama kuna data ya kuchakata, na huita mbinu ya `audioCallback` kwa kutumia bafa husika.

1. Nje ya darasa, baada ya tamko la `Mic mic;` , ongeza msimbo ufuatao:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Itaitwa na DMAC mabafa yanapokuwa tayari kuchakatwa. Kitendaji hiki hupatikana kwa jina lake, kwa hivyo kinachohitajika tu ni kiwepo ili kiitwe. `DMAC_1_Handler` Itaitwa na DMAC mabafa yanapokuwa tayari kuchakatwa. Kitendaji hiki hupatikana kwa jina lake, kwa hivyo kinachohitajika tu ni kiwepo ili kiitwe.

1. Ongeza mbinu hizi mbili kwenye sehemu ya `public` ya darasa la `Mic` :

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

    Mbinu ya `init` ina msimbo wa kuanzisha darasa la `Mic` . Mbinu hii huweka volteji sahihi ya pini ya maikrofoni, husanidi kiandikaji cha kumbukumbu ya flash, huandika kichwa cha faili ya WAV, na husanidi DMAC. Mbinu ya `reset` huweka upya kumbukumbu ya flash na kuandika tena kichwa baada ya sauti kunaswa na kutumiwa.

### Kazi - nasa sauti

1. Kwenye faili ya `main.cpp` , ongeza agizo la include la faili ya kichwa ya `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Kwenye kitendaji cha `setup` , anzisha kitufe cha C. Unasaji wa sauti utaanza kitufe hiki kinapobonyezwa, na utaendelea kwa sekunde 4:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Chini ya hapa, anzisha maikrofoni, kisha uchapishe kwenye koni kuwa sauti iko tayari kunaswa:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Juu ya kitendaji cha `loop` , fafanua kitendaji cha kuchakata sauti iliyonaswa. Kwa sasa hakifanyi chochote, lakini baadaye katika somo hili kitatuma usemi ili ubadilishwe kuwa maandishi:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Ongeza yafuatayo kwenye kitendaji cha `loop` :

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

    Msimbo huu hukagua kitufe cha C, na kikibonyezwa huku kurekodi kukiwa bado hakuj aanza, basi sehemu ya `_isRecording` ya darasa la `Mic` huwekwa kuwa true. Hii husababisha mbinu ya `audioCallback` ya darasa la `Mic` kuhifadhi sauti hadi sekunde 4 zinapokuwa zimenasa. Baada ya sekunde 4 za sauti kunaswa, sehemu ya `_isRecording` huwekwa kuwa false, na sehemu ya `_isRecordingReady` huwekwa kuwa true. Kisha hali hii hukaguliwa kwenye kitendaji cha `loop` , na ikiwa ni true, kitendaji cha `processAudio` huitwa, kisha darasa la maikrofoni huwekwa upya.

1. Tengeneza msimbo huu, uipakie kwenye Wio Terminal yako na uijaribu kupitia kifuatiliaji cha serial. Bonyeza kitufe cha C (kile kilicho upande wa kushoto, kilicho karibu zaidi na swichi ya kuwasha), kisha uzungumze. Sauti itanaswa kwa sekunde 4.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Unaweza kupata msimbo huu kwenye [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) folda.

😀 Programu yako ya kurekodi sauti imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
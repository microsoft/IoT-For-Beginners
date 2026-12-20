# Garso įrašymas – Wio Terminal

Šioje pamokos dalyje parašysite kodą, skirtą garsui įrašyti naudojant Wio Terminal. Garso įrašymą valdys vienas iš Wio Terminal viršuje esančių mygtukų.

## Suprogramuokite įrenginį garsui įrašyti

Garsą iš mikrofono galite įrašyti naudodami C++ kodą. Wio Terminal turi tik 192 KB RAM, kurios nepakanka įrašyti daugiau nei kelioms sekundėms garso. Tačiau jis taip pat turi 4 MB „flash“ atminties, todėl ją galima naudoti įrašytam garsui išsaugoti.

Integruotasis mikrofonas fiksuoja analoginį signalą, kuris konvertuojamas į skaitmeninį signalą, tinkamą naudoti Wio Terminal. Įrašant garsą duomenis reikia fiksuoti tinkamu laiku – pavyzdžiui, norint įrašyti 16 kHz garsą, garsą reikia fiksuoti tiksliai 16 000 kartų per sekundę, tarp kiekvieno mėginio paliekant vienodus intervalus. Užuot tai darius kodu, galima naudoti tiesioginės prieigos prie atminties valdiklį (DMAC). Tai grandinė, galinti fiksuoti signalą iš tam tikro šaltinio ir įrašyti jį į atmintį, netrukdydama procesoriuje vykdomam kodui.

✅ Daugiau apie DMA skaitykite [tiesioginės prieigos prie atminties Vikipedijos puslapyje](https://wikipedia.org/wiki/Direct_memory_access).

![Mikrofono garsas perduodamas į ADC, tada į DMAC. Duomenys įrašomi į vieną buferį. Kai šis buferis užsipildo, jo duomenys apdorojami, o DMAC pradeda rašyti į antrą buferį](../../../../../translated_images/lt/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC gali fiksuoti garsą iš ADC nustatytais intervalais, pavyzdžiui, 16 000 kartų per sekundę, kai įrašomas 16 kHz garsas. Užfiksuotus duomenis jis gali įrašyti į iš anksto paskirtą atminties buferį, o kai šis užsipildo, pateikti juos jūsų kodui apdoroti. Naudojant šią atmintį gali būti uždelstas garso įrašymas, tačiau galite nustatyti kelis buferius. DMAC rašo į 1 buferį, o jam užsipildžius praneša jūsų kodui, kad apdorotų 1 buferį, tuo metu DMAC rašo į 2 buferį. Kai 2 buferis užsipildo, jis praneša jūsų kodui ir vėl pradeda rašyti į 1 buferį. Taigi, jei kiekvieną buferį apdorosite greičiau, nei užtrunka jį užpildyti, neprarasite jokių duomenų.

Užfiksavus kiekvieno buferio duomenis, juos galima įrašyti į „flash“ atmintį. Į „flash“ atmintį reikia rašyti nurodytais adresais, nurodant, kur ir kokio dydžio duomenis įrašyti, panašiai kaip atnaujinant baitų masyvą atmintyje. „Flash“ atmintis turi nustatytą ištrynimo ir įrašymo granuliaciją: šios operacijos priklauso ne tik nuo fiksuoto dydžio, bet ir nuo jo suderinimo. Pavyzdžiui, jei granuliacija yra 4096 baitai ir prašote ištrinti duomenis adresu 4200, gali būti ištrinti visi duomenys nuo 4096 iki 8192 adreso. Tai reiškia, kad garso duomenis į „flash“ atmintį reikia įrašyti tinkamo dydžio dalimis.

### Užduotis – sukonfigūruokite „flash“ atmintį

1. Sukurkite visiškai naują Wio Terminal projektą naudodami PlatformIO. Pavadinkite šį projektą `smart-timer`. Į kodą įtraukite `setup` funkciją, kad sukonfigūruotumėte nuoseklųjį prievadą.

1. Įtraukite toliau nurodytas bibliotekų priklausomybes į `platformio.ini` failą, kad galėtumėte pasiekti „flash“ atmintį:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Atidarykite `main.cpp` failą ir pačioje jo pradžioje įtraukite šią „flash“ atminties bibliotekos įtraukimo direktyvą:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD reiškia „Serial Flash Universal Driver“ – tai biblioteka, skirta veikti su visais „flash“ atminties lustais

1. Funkcijoje `setup` įtraukite šį kodą, kad nustatytumėte „flash“ atminties biblioteką:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Šis kodas kartojamas, kol inicijuojama SFUD biblioteka, o tada įjungiami spartieji skaitymai. Integruotąją „flash“ atmintį galima pasiekti naudojant „Queued Serial Peripheral Interface“ (QSPI)– tai SPI valdiklio tipas, leidžiantis per eilę nuolat pasiekti duomenis, procesoriui naudojant kuo mažiau išteklių. Dėl to duomenis iš „flash“ atminties galima skaityti ir į ją įrašyti greičiau.

1. Aplanke `src` sukurkite naują failą, pavadintą `flash_writer.h`.

1. Šio failo pradžioje įtraukite:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Čia įtraukiami keli reikalingi antraštės failai, įskaitant SFUD bibliotekos antraštės failą, skirtą sąveikai su „flash“ atmintimi

1. Šiame naujame antraštės faile apibrėžkite klasę, pavadintą `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Skiltyje `private` įtraukite šį kodą:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Čia apibrėžiami keli laukai, skirti buferiui, kuriame duomenys saugomi prieš įrašant juos į „flash“ atmintį. Tai baitų masyvas, `_sfudBuffer`, į kurį įrašomi duomenys. Jam užsipildžius, duomenys įrašomi į „flash“ atmintį. Lauke `_sfudBufferPos` saugoma dabartinė įrašymo į šį buferį vieta, o lauke `_sfudBufferWritePos` – įrašymo į „flash“ atmintį vieta. `_flash` yra rodyklė į „flash“ atmintį, į kurią bus rašoma; kai kurie mikrovaldikliai turi kelis „flash“ atminties lustus.

1. Pridėkite šį metodą prie `public` skilties, kad inicijuotumėte šią klasę:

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

    Šis kodas sukonfigūruoja Wio Terminal „flash“ atmintį įrašymui ir nustato buferius pagal „flash“ atminties granuliacijos dydį. Tai yra `init` metodas, o ne konstruktorius, nes jį reikia iškviesti tik nustačius „flash“ atmintį `setup` funkcijoje.

1. Pridėkite šį kodą prie `public` skilties:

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

    Šiame kode apibrėžiami baitų įrašymo į „flash“ atminties sistemą metodai. Duomenys įrašomi į atminties buferį, kurio dydis atitinka „flash“ atminties reikalavimus; jam užsipildžius, duomenys įrašomi į „flash“ atmintį, prieš tai ištrinant toje vietoje buvusius duomenis. Taip pat yra metodas `flushSfudBuffer` neužpildytam buferiui įrašyti, nes įrašomų duomenų kiekis nebus tikslus granuliacijos dydžio kartotinis, todėl likusią duomenų dalį taip pat reikia įrašyti.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Užduotis – nustatykite garso įrašymą

1. Aplanke `src` sukurkite naują failą, pavadintą `config.h`.

1. Šio failo pradžioje įtraukite:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Šis kodas nustato kelias garso įrašymo konstantas.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Aplanke `src` sukurkite naują failą, pavadintą `mic.h`.

1. Šio failo pradžioje įtraukite:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Čia įtraukiami keli reikalingi antraštės failai, įskaitant `config.h` ir `FlashWriter` antraštės failus.

1. Pridėkite toliau pateiktą kodą, kad apibrėžtumėte `Mic` klasę, galinčią įrašyti garsą iš mikrofono:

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

    Ši klasė šiuo metu turi tik kelis laukus, nurodančius, ar įrašymas pradėtas ir ar įrašą jau galima naudoti. Nustačius DMAC, jis nuolat rašo į atminties buferius, todėl `_isRecording` žyma nurodo, ar šiuos buferius reikia apdoroti, ar ignoruoti. Žyma `_isRecordingReady` nustatoma, kai įrašomos reikiamos 4 sekundės garso. Laukas `_writer` naudojamas garso duomenims išsaugoti „flash“ atmintyje.

    A global variable is then declared for an instance of the `Mic` class.

1. Įtraukite šį kodą į `private` skiltį `Mic` klasėje:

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

    Šis kodas apibrėžia `configureDmaAdc` metodą, kuris sukonfigūruoja DMAC, prijungia jį prie ADC ir nustato taip, kad duomenys būtų įrašomi pakaitomis į du skirtingus buferius, `_adc_buf_0` ir `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Žemiau įtraukite šį kodą:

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

    Šiame kode WAV antraštė apibrėžiama kaip 44 baitus atminties užimanti struktūra. Joje įrašoma informacija apie garso failo dažnį, dydį ir kanalų skaičių. Tada ši antraštė įrašoma į „flash“ atmintį

1. Po šio kodo įtraukite toliau pateiktą kodą ir deklaruokite metodą, kuris bus iškviestas, kai garso buferiai bus paruošti apdoroti:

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

    Garso buferiai yra 16 bitų sveikųjų skaičių masyvai, kuriuose saugomas iš ADC gautas garsas. ADC pateikia 12 bitų neneigiamas reikšmes (0-1023), todėl jas reikia konvertuoti į 16 bitų reikšmes su ženklu, o tada – į 2 baitus, kuriuose bus saugomi neapdoroti dvejetainiai duomenys.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Skiltyje `public` klasėje `Mic` įtraukite šį kodą:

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

    Šį kodą DMAC iškvies, kad jūsų kodui nurodytų apdoroti buferius. Jis patikrina, ar yra apdorotinų duomenų, ir iškviečia metodą `audioCallback` su atitinkamu buferiu.

1. Už klasės ribų, po `Mic mic;` deklaracijos, įtraukite šį kodą:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Funkciją `DMAC_1_Handler` DMAC iškvies, kai buferiai bus paruošti apdoroti. Ši funkcija surandama pagal pavadinimą, todėl pakanka ją apibrėžti, kad ją būtų galima iškviesti.

1. Pridėkite toliau nurodytus du metodus prie `public` skilties `Mic` klasėje:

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

    Metode `init` yra kodas, skirtas inicijuoti `Mic` klasę. Šiuo metodu nustatoma tinkama „Mic“ kontakto įtampa, paruošiamas „flash“ atminties rašymo įrenginys, įrašoma WAV failo antraštė ir sukonfigūruojamas DMAC. Metodas `reset` atkuria „flash“ atmintį ir iš naujo įrašo antraštę po to, kai garsas įrašytas ir panaudotas.

### Užduotis – įrašykite garsą

1. Faile `main.cpp` pridėkite „include“ direktyvą, skirtą `mic.h` antraštės failui:

    ```cpp
    #include "mic.h"
    ```

1. Funkcijoje `setup` inicijuokite C mygtuką. Garso įrašymas prasidės paspaudus šį mygtuką ir tęsis 4 sekundes:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Po šiuo kodu inicijuokite mikrofoną, tada konsolėje išveskite pranešimą, kad galima pradėti įrašyti garsą:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Virš funkcijos `loop` apibrėžkite įrašyto garso apdorojimo funkciją. Kol kas ji nieko nedaro, bet vėliau šioje pamokoje joje bus atliekamas kalbos siuntimas konvertuoti į tekstą:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Įtraukite šį kodą į `loop` funkciją:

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

    Šis kodas patikrina C mygtuką ir, jei jis paspaustas, o įrašymas dar nepradėtas, tada `_isRecording` lauko `Mic` klasėje reikšmė nustatoma į true. Taip `audioCallback` metodas `Mic` klasėje įrašys garsą, kol bus įrašytos 4 sekundės. Įrašius 4 sekundes garso, lauko `_isRecording` reikšmė nustatoma į false, o lauko `_isRecordingReady` reikšmė nustatoma į true. Tada tai patikrinama `loop` funkcijoje, o kai reikšmė yra true, iškviečiama funkcija `processAudio` , tada mikrofono klasė nustatoma iš naujo.

1. Sukurkite šį kodą, įkelkite jį į Wio Terminal ir išbandykite naudodami nuosekliojo prievado monitorių. Paspauskite C mygtuką (tą, kuris yra kairėje pusėje, arčiausiai maitinimo jungiklio), ir kalbėkite. Bus įrašytos 4 sekundės garso.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Šį kodą galite rasti [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) aplanke.

😀 Jūsų garso įrašymo programa buvo sėkminga!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
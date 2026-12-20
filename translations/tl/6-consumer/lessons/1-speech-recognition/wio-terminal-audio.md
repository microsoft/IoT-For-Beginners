# Kumuha ng audio - Wio Terminal

Sa bahaging ito ng aralin, magsusulat ka ng code para kumuha ng audio sa iyong Wio Terminal. Kokontrolin ang pagkuha ng audio gamit ang isa sa mga button sa itaas ng Wio Terminal.

## I-program ang device para kumuha ng audio

Maaari kang kumuha ng audio mula sa mikropono gamit ang C++ code. 192KB lang ang RAM ng Wio Terminal, na hindi sapat para kumuha ng audio nang higit sa ilang segundo. Mayroon din itong 4MB na flash memory, kaya maaari mo itong gamitin sa halip at i-save rito ang nakuhang audio.

Kumukuha ang built-in na mikropono ng analog signal, na kino-convert sa digital signal na magagamit ng Wio Terminal. Kapag kumukuha ng audio, kailangang makuha ang data sa tamang oras—halimbawa, para kumuha ng audio sa 16KHz, kailangang kumuha ng audio nang eksaktong 16,000 beses bawat segundo, na may magkakapantay na pagitan sa bawat sample. Sa halip na gamitin ang iyong code para gawin ito, maaari mong gamitin ang direct memory access controller (DMAC). Ito ay circuitry na kayang kumuha ng signal mula sa isang lugar at isulat ito sa memorya, nang hindi naaantala ang code na tumatakbo sa processor.

✅ Magbasa pa tungkol sa DMA sa [pahina ng direct memory access sa Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![Dumadaan ang audio mula sa mikropono papunta sa ADC at pagkatapos ay sa DMAC. Isinusulat ito sa isang buffer. Kapag puno na ang buffer na ito, pinoproseso ito at nagsusulat naman ang DMAC sa pangalawang buffer](../../../../../translated_images/tl/dmac-adc-buffers.4509aee49145c90b.webp)

Kayang kumuha ng audio ng DMAC mula sa ADC sa mga nakapirming pagitan, gaya ng 16,000 beses bawat segundo para sa 16KHz na audio. Maaari nitong isulat ang nakuhang data sa isang paunang inilaan na buffer ng memorya, at kapag puno na ito, maaari itong iproseso ng iyong code. Maaaring maantala ng paggamit sa memoryang ito ang pagkuha ng audio, pero maaari kang mag-set up ng maraming buffer. Nagsusulat ang DMAC sa buffer 1, at kapag puno na ito, inaabisuhan nito ang iyong code na iproseso ang buffer 1 habang nagsusulat naman ang DMAC sa buffer 2. Kapag puno na ang buffer 2, inaabisuhan nito ang iyong code at bumabalik sa pagsusulat sa buffer 1. Sa ganitong paraan, hangga't napoproseso mo ang bawat buffer sa panahong mas maikli sa oras na kailangan para mapuno ang isa, wala kang mawawalang data.

Kapag nakuha na ang bawat buffer, maaari itong isulat sa flash memory. Kailangang isulat ang flash memory gamit ang mga tinukoy na address, kung saan tinutukoy kung saan magsusulat at kung gaano karami ang isusulat, katulad ng pag-update ng array ng mga byte sa memorya. May granularity ang flash memory, ibig sabihin, hindi lang nakadepende sa nakapirming laki ang mga operasyon sa pagbura at pagsusulat, kundi kailangan ding nakaayon ang mga ito sa laki na iyon. Halimbawa, kung 4096 byte ang granularity at hihilingin mong magbura sa address 4200, maaari nitong burahin ang lahat ng data mula address 4096 hanggang 8192. Ibig sabihin, kapag isinusulat mo ang audio data sa flash memory, kailangan itong hatiin sa mga chunk na may tamang laki.

### Gawain - i-configure ang flash memory

1. Gumawa ng bagong Wio Terminal project gamit ang PlatformIO. Tawagin ang project na `smart-timer`. Idagdag ang code sa `setup` function para i-configure ang serial port.

1. Idagdag ang mga sumusunod na dependency ng library sa `platformio.ini` file para magamit ang flash memory:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Buksan ang `main.cpp` file at idagdag ang sumusunod na include directive para sa flash memory library sa itaas ng file:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 Ang ibig sabihin ng SFUD ay Serial Flash Universal Driver, at isa itong library na idinisenyong gumana sa lahat ng flash memory chip

1. Sa `setup` function, idagdag ang sumusunod na code para i-set up ang flash storage library:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Umiikot ito hanggang ma-initialize ang SFUD library, at pagkatapos ay ino-on ang mabilisang pagbasa. Maa-access ang built-in na flash memory gamit ang Queued Serial Peripheral Interface (QSPI), isang uri ng SPI controller na nagbibigay-daan sa tuluy-tuloy na pag-access sa pamamagitan ng queue habang kaunti lang ang ginagamit na processor. Dahil dito, mas mabilis ang pagbasa at pagsusulat sa flash memory.

1. Gumawa ng bagong file sa `src` folder na pinangalanang `flash_writer.h`.

1. Idagdag ang sumusunod sa itaas ng file na ito:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Isinasama nito ang ilang kinakailangang header file, kabilang ang header file para sa SFUD library na ginagamit sa pakikipag-ugnayan sa flash memory

1. Mag-define ng class sa bagong header file na ito na pinangalanang `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Sa seksyong `private` idagdag ang sumusunod na code:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Nagde-define ito ng ilang field para sa buffer na gagamitin sa pag-iimbak ng data bago ito isulat sa flash memory. May byte array na `_sfudBuffer`, kung saan isusulat ang data. Kapag puno na ito, isusulat ang data sa flash memory. Ang field na `_sfudBufferPos` ang nagtatago sa kasalukuyang lokasyong pagsusulatan sa buffer na ito, at ang `_sfudBufferWritePos` ang nagtatago sa lokasyon sa flash memory na pagsusulatan. `_flash` ay pointer sa flash memory na pagsusulatan—may ilang microcontroller na may maraming flash memory chip.

1. Idagdag ang sumusunod na method sa seksyong `public` para i-initialize ang class na ito:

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

    Kino-configure nito ang flash memory sa Wio Terminal para sa pagsusulatan, at sine-set up ang mga buffer batay sa grain size ng flash memory. Nasa isang `init` method ito sa halip na constructor dahil kailangang tawagin ito matapos mai-set up ang flash memory sa `setup` function.

1. Idagdag ang sumusunod na code sa seksyong `public` :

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

    Nagde-define ang code na ito ng mga method para magsulat ng mga byte sa flash storage system. Gumagana ito sa pamamagitan ng pagsusulat sa isang in-memory buffer na may tamang laki para sa flash memory. Kapag puno na ito, isinusulat ito sa flash memory at binubura ang anumang umiiral na data sa lokasyong iyon. Mayroon ding `flushSfudBuffer` para magsulat ng hindi kumpletong buffer, dahil hindi magiging eksaktong multiple ng grain size ang nakukuhang data, kaya kailangang maisulat ang huling bahagi ng data.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Gawain - i-set up ang pagkuha ng audio

1. Gumawa ng bagong file sa `src` folder na pinangalanang `config.h`.

1. Idagdag ang sumusunod sa itaas ng file na ito:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Nagse-set up ang code na ito ng ilang constant para sa pagkuha ng audio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Gumawa ng bagong file sa `src` folder na pinangalanang `mic.h`.

1. Idagdag ang sumusunod sa itaas ng file na ito:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Isinasama nito ang ilang kinakailangang header file, kabilang ang mga `config.h` at `FlashWriter` header file.

1. Idagdag ang sumusunod para mag-define ng `Mic` class na kayang kumuha ng audio mula sa mikropono:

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

    Ilang field lang muna ang laman ng class na ito para subaybayan kung nagsimula na ang recording at kung handa nang gamitin ang isang recording. Kapag na-set up na ang DMAC, patuloy itong nagsusulat sa mga buffer ng memorya, kaya tinutukoy ng flag na `_isRecording` kung dapat iproseso o balewalain ang mga ito. Itatakda ang flag na `_isRecordingReady` kapag nakuha na ang kinakailangang 4 na segundo ng audio. Ginagamit ang field na `_writer` para i-save ang audio data sa flash memory.

    A global variable is then declared for an instance of the `Mic` class.

1. Idagdag ang sumusunod na code sa seksyong `private` ng `Mic` class:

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

    Nagde-define ang code na ito ng `configureDmaAdc` method na nagko-configure sa DMAC, nagkokonekta rito sa ADC at sine-set up ito para maglagay ng data sa dalawang salit-salitang buffer, `_adc_buf_0` at `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Sa ibaba nito, idagdag ang sumusunod na code:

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

    Nagde-define ang code na ito sa WAV header bilang struct na sumasakop ng 44 byte sa memorya. Isinusulat dito ang detalye tungkol sa rate, laki at bilang ng channel ng audio file. Isusulat naman ang header na ito sa flash memory

1. Sa ibaba ng code na ito, idagdag ang sumusunod para magdeklara ng method na tatawagin kapag handa nang iproseso ang mga audio buffer:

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

    Mga array ng 16-bit integer ang mga audio buffer na naglalaman ng audio mula sa ADC. Nagbabalik ang ADC ng mga 12-bit unsigned value (0-1023), kaya kailangang i-convert ang mga ito sa 16-bit signed value, at pagkatapos ay i-convert sa 2 byte para maimbak bilang raw binary data.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Sa seksyong `public` ng `Mic` class, idagdag ang sumusunod na code:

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

    Tatawagin ng DMAC ang code na ito para sabihan ang iyong code na iproseso ang mga buffer. Tinitingnan nito kung may data na ipoproseso, at tinatawag ang method na `audioCallback` kasama ang naaangkop na buffer.

1. Sa labas ng class, pagkatapos ng deklarasyong `Mic mic;` idagdag ang sumusunod na code:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Tatawagin ng DMAC ang `DMAC_1_Handler` kapag handa nang iproseso ang mga buffer. Hinahanap ang function na ito ayon sa pangalan, kaya kailangan lang itong umiral para matawag.

1. Idagdag ang sumusunod na dalawang method sa seksyong `public` ng `Mic` class:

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

    Ang method na `init` ay naglalaman ng code para i-initialize ang class na `Mic` . Itinatakda ng method na ito ang tamang boltahe para sa Mic pin, sine-set up ang flash memory writer, isinusulat ang WAV file header at kino-configure ang DMAC. Nire-reset ng method na `reset` ang flash memory at isinusulat muli ang header pagkatapos makuha at magamit ang audio.

### Gawain - kumuha ng audio

1. Sa `main.cpp` file, magdagdag ng include directive para sa `mic.h` header file:

    ```cpp
    #include "mic.h"
    ```

1. Sa `setup` function, i-initialize ang C button. Magsisimula ang pagkuha ng audio kapag pinindot ang button na ito, at magpapatuloy ito nang 4 na segundo:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Sa ibaba nito, i-initialize ang mikropono, at pagkatapos ay mag-print sa console na handa nang kunin ang audio:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Sa itaas ng function na `loop` mag-define ng function para iproseso ang nakuhang audio. Sa ngayon, wala itong ginagawa, pero sa bandang huli ng araling ito, ipapadala nito ang pananalita para i-convert sa text:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Idagdag ang sumusunod sa function na `loop` :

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

    Sinusuri ng code na ito ang C button. Kung pinindot ito at hindi pa nagsisimula ang recording, itatakda ang field na `_isRecording` ng class na `Mic` sa true. Dahil dito, mag-iimbak ng audio ang method na `audioCallback` ng class na `Mic` hanggang makuha ang 4 na segundo ng audio. Kapag nakuha na ang 4 na segundo ng audio, itatakda sa false ang field na `_isRecording` at itatakda sa true ang field na `_isRecordingReady` . Pagkatapos, susuriin ito sa function na `loop` at kapag true ito, tatawagin ang function na `processAudio` at ire-reset ang mic class.

1. I-build ang code na ito, i-upload ito sa iyong Wio Terminal at subukan ito gamit ang serial monitor. Pindutin ang C button (ang nasa kaliwang bahagi, na pinakamalapit sa power switch), at magsalita. Kukuha ng 4 na segundo ng audio.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> Makikita mo ang code na ito sa [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) na folder.

Matagumpay ang iyong programa sa pag-record ng audio!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
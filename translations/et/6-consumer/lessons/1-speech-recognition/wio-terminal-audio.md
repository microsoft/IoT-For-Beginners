# Heli jäädvustamine – Wio Terminal

Selles õppetunni osas kirjutad koodi heli jäädvustamiseks Wio Terminalis. Heli jäädvustamist juhitakse ühe Wio Terminali ülaosas oleva nupuga.

## Seadme programmeerimine heli jäädvustamiseks

Heli saab mikrofonist jäädvustada C++-koodi abil. Wio Terminalil on ainult 192 KB RAM-i, millest ei piisa rohkem kui paari sekundi heli jäädvustamiseks. Sellel on ka 4 MB välkmälu, mida saab selle asemel kasutada, salvestades jäädvustatud heli välkmällu.

Sisseehitatud mikrofon jäädvustab analoogsignaali, mis teisendatakse digitaalsignaaliks, mida Wio Terminal saab kasutada. Heli jäädvustamisel tuleb andmed salvestada õigel ajal – näiteks 16 kHz heli jäädvustamiseks tuleb heli salvestada täpselt 16 000 korda sekundis, nii et iga näidu vahele jääks võrdne ajavahemik. Selle asemel et lasta seda teha oma koodil, saad kasutada otsest mälupöörduse kontrollerit (DMAC). See on vooluahel, mis saab jäädvustada signaali kusagilt ja kirjutada selle mällu, katkestamata protsessoris töötava koodi täitmist.

✅ Loe DMA kohta lisaks [Wikipedia otsese mälupöörduse lehelt](https://wikipedia.org/wiki/Direct_memory_access).

![Mikrofonist tulev heli suunatakse ADC-sse ja seejärel DMAC-i. Andmed kirjutatakse ühte puhvrisse. Kui puhver saab täis, töödeldakse seda ja DMAC kirjutab andmed teise puhvrisse](../../../../../translated_images/et/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC saab ADC-st heli fikseeritud ajavahemike järel jäädvustada, näiteks 16 kHz heli puhul 16 000 korda sekundis. Jäädvustatud andmed saab kirjutada eelnevalt eraldatud mälupuhvrisse. Kui puhver saab täis, tehakse see sinu koodile töötlemiseks kättesaadavaks. Selle mälu kasutamine võib heli jäädvustamist aeglustada, kuid saad seadistada mitu puhvrit. DMAC kirjutab puhvrisse 1 ja kui see täis saab, annab sinu koodile teada, et puhver 1 tuleb läbi töödelda, samal ajal kui DMAC kirjutab puhvrisse 2. Kui puhver 2 saab täis, annab see sinu koodile teada ja alustab uuesti puhvrisse 1 kirjutamist. Nii ei lähe andmed kaotsi, kui töötled iga puhvri läbi kiiremini, kui selle täitmine aega võtab.

Kui puhver on täis saanud, saab selle andmed välkmällu kirjutada. Välkmällu kirjutamisel tuleb kasutada kindlaksmääratud aadresse, täpsustades, kuhu ja kui palju andmeid kirjutada, sarnaselt mälus olevate baitide massiivi uuendamisele. Välkmällul on kindel detailsusaste, mis tähendab, et kustutamis- ja kirjutamistoimingud peavad olema etteantud suurusega ning selle suurusega joondatud. Näiteks kui detailsusaste on 4096 baiti ja taotled kustutamist aadressil 4200, võidakse kustutada kõik andmed aadresside 4096–8192 vahel. See tähendab, et heliandmed tuleb välkmällu kirjutada õige suurusega tükkidena.

### Ülesanne – välkmälu seadistamine

1. Loo PlatformIO abil täiesti uus Wio Terminali projekt. Pane projektile nimeks `smart-timer`. Lisa kood `setup` funktsiooni, et seadistada jadaport.

1. Lisa järgmised teegisõltuvused `platformio.ini` faili, et saada juurdepääs välkmälule:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Ava `main.cpp` fail ja lisa faili algusesse välkmälu teegi järgmine include-direktiiv:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD on lühend sõnadest Serial Flash Universal Driver. See on teek, mis on loodud töötama kõigi välkmälukiipidega

1. Lisa `setup` funktsiooni järgmine kood, et välkmälu teek seadistada:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    See tsükkel kordub, kuni SFUD teek on lähtestatud, ja seejärel lülitab sisse kiirlugemise. Sisseehitatud välkmälule pääseb ligi jadaliidese järjekorra kaudu (QSPI), SPI-kontrolleri tüüp, mis võimaldab järjekorra kaudu pidevat juurdepääsu, kasutades protsessorit minimaalselt. See kiirendab välkmälu lugemist ja kirjutamist.

1. Loo uus fail kausta `src` nimega `flash_writer.h`.

1. Lisa selle faili algusesse järgmine kood:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    See kaasab mõned vajalikud päisefailid, sealhulgas SFUD teegi päisefaili välkmäluga suhtlemiseks

1. Määra selles uues päisefailis klass nimega `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Lisa `private` jaotisesse järgmine kood:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    See määratleb mõned väljad puhvrile, mida kasutatakse andmete salvestamiseks enne nende välkmällu kirjutamist. Andmebaitide massiiv `_sfudBuffer`on koht, kuhu andmed kirjutatakse. Kui see saab täis, kirjutatakse andmed välkmällu. Väli `_sfudBufferPos` salvestab praeguse kirjutamiskoha selles puhvris ja `_sfudBufferWritePos` salvestab välkmälus asukoha, kuhu kirjutada. `_flash` on osuti välkmälule, kuhu kirjutada – mõnel mikrokontrolleril on mitu välkmälukiipi.

1. Lisa klassi `public` jaotisesse järgmine meetod selle lähtestamiseks:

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

    See seadistab Wio Terminali välkmälu kirjutamiseks ning määrab puhvrid välkmälu detailsusastme järgi. See toimub `init` meetodis, mitte konstruktoris, kuna see tuleb välja kutsuda pärast välkmälu seadistamist `setup` funktsioonis.

1. Lisa järgmine kood `public` jaotisesse:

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

    See kood määratleb meetodid baitide kirjutamiseks välkmälusüsteemi. Andmed kirjutatakse kõigepealt õigesse mõõtu mälupuhvrisse ja kui see saab täis, kirjutatakse selle sisu välkmällu, kustutades samas asukohas olevad varasemad andmed. Lisaks on olemas meetod `flushSfudBuffer` osalise puhvri kirjutamiseks, sest jäädvustatud andmete maht ei ole välkmälu detailsusastme täiskordne ja seetõttu tuleb andmete lõpuosa samuti kirjutada.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Ülesanne – heli jäädvustamise seadistamine

1. Loo uus fail kausta `src` nimega `config.h`.

1. Lisa selle faili algusesse järgmine kood:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    See kood määrab mõned heli jäädvustamiseks vajalikud konstandid.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Loo uus fail kausta `src` nimega `mic.h`.

1. Lisa selle faili algusesse järgmine kood:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    See kaasab mõned vajalikud päisefailid, sealhulgas `config.h` ja `FlashWriter` päisefailid.

1. Lisa järgmine kood, et määratleda `Mic` klass, mis saab mikrofonist heli jäädvustada:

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

    Praegu on selles klassis ainult paar välja, mis jälgivad, kas salvestamine on alanud ja kas salvestis on kasutamiseks valmis. Kui DMAC on seadistatud, kirjutab see pidevalt andmeid mälupuhvritesse, seega `_isRecording` lipp määrab, kas neid tuleb töödelda või eirata. `_isRecordingReady` lipp seatakse siis, kui vajalikud 4 sekundit heli on jäädvustatud. `_writer` välja kasutatakse heliandmete välkmällu salvestamiseks.

    A global variable is then declared for an instance of the `Mic` class.

1. Lisa järgmine kood `private` jaotisesse `Mic` klassis:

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

    See kood määratleb `configureDmaAdc` meetodi, mis seadistab DMAC-i, ühendab selle ADC-ga ja paneb selle täitma kahte vaheldumisi kasutatavat puhvrit: `_adc_buf_0` ja `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Lisa selle alla järgmine kood:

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

    See kood määratleb WAV-päise struktuurina, mis võtab mälus enda alla 44 baiti. Sinna kirjutatakse teave helifaili sageduse, suuruse ja kanalite arvu kohta. See päis kirjutatakse seejärel välkmällu

1. Lisa selle koodi alla järgmine kood, et deklareerida meetod, mida kutsutakse välja siis, kui helipuhvrid on töötlemiseks valmis:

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

    Helipuhvrid on 16-bitiste täisarvude massiivid, mis sisaldavad ADC-st saadud heli. ADC tagastab 12-bitiseid märgita väärtusi (0-1023), seega tuleb need teisendada 16-bitisteks märgiga väärtusteks ja seejärel kaheks baidiks, et neid toorandmetena salvestada.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Lisa `public` klassi `Mic` jaotisesse järgmine kood:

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

    DMAC kutsub selle koodi välja, et anda sinu koodile teada, et puhvreid tuleb töödelda. See kontrollib, kas töötlemist vajavad andmed on olemas, ja kutsub välja meetodi `audioCallback` koos vastava puhvriga.

1. Lisa väljaspool klassi, pärast deklaratsiooni `Mic mic;` järgmine kood:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    DMAC kutsub välja `DMAC_1_Handler` siis, kui puhvrid on töötlemiseks valmis. See funktsioon leitakse nime järgi, nii et selle väljakutsumiseks peab see lihtsalt olemas olema.

1. Lisa järgmised kaks meetodit `public` klassi `Mic` jaotisesse:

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

    Meetod `init` sisaldab koodi `Mic` klassi lähtestamiseks. See meetod seab mikrofoni viigule õige pinge, seadistab välkmälu kirjutaja, kirjutab WAV-faili päise ja seadistab DMAC-i. Meetod `reset` lähtestab välkmälu ja kirjutab päise uuesti pärast heli jäädvustamist ja kasutamist.

### Ülesanne – heli jäädvustamine

1. Lisa faili `main.cpp` include-direktiiv `mic.h` päisefaili jaoks:

    ```cpp
    #include "mic.h"
    ```

1. Funktsioonis `setup` lähtesta C-nupp. Heli jäädvustamine algab selle nupu vajutamisel ja kestab 4 sekundit:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Lähtesta selle all mikrofon ja väljasta seejärel konsooli teade, et heli on jäädvustamiseks valmis:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Määra funktsiooni `loop` kohale jäädvustatud heli töötlemiseks funktsioon. Praegu ei tee see midagi, kuid hiljem selles õppetunnis saadetakse selle abil kõne tekstiks teisendamiseks:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Lisa funktsiooni `loop` järgmine kood:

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

    See kood kontrollib C-nuppu. Kui nuppu vajutatakse ja salvestamine pole alanud, seatakse klassi `_isRecording` väli `Mic` väärtuseks true. Selle tulemusel salvestab klassi `audioCallback` meetod `Mic` heli, kuni 4 sekundit on jäädvustatud. Kui 4 sekundit heli on jäädvustatud, seatakse väli `_isRecording` väärtuseks false ja väli `_isRecordingReady` väärtuseks true. Seejärel kontrollitakse seda funktsioonis `loop` ja kui see on true, kutsutakse välja funktsioon `processAudio` , misjärel lähtestatakse mikrofoni klass.

1. Koosta see kood, laadi see oma Wio Terminali üles ja katseta seda jadapordi monitori kaudu. Vajuta C-nuppu (vasakul pool olevat nuppu, toitelülitile kõige lähemal)ja räägi. Jäädvustatakse 4 sekundit heli.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Selle koodi leiad [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) kaustast.

😀 Sinu helisalvestusprogramm õnnestus!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
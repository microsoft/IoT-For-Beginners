# Äänen tallentaminen – Wio Terminal

Tässä oppitunnin osassa kirjoitat koodia äänen tallentamiseen Wio Terminalilla. Äänen tallennusta ohjataan yhdellä Wio Terminalin yläosassa olevista painikkeista.

## Ohjelmoi laite tallentamaan ääntä

Voit tallentaa ääntä mikrofonista C++-koodilla. Wio Terminalissa on vain 192 kt RAM-muistia, mikä ei riitä kuin muutaman sekunnin äänen tallentamiseen. Siinä on kuitenkin myös 4 Mt flash-muistia, jota voidaan käyttää tähän tarkoitukseen tallentamalla ääni flash-muistiin.

Sisäänrakennettu mikrofoni tallentaa analogisen signaalin, joka muunnetaan digitaaliseksi signaaliksi, jota Wio Terminal voi käyttää. Ääntä tallennettaessa data on tallennettava oikeaan aikaan – esimerkiksi 16 kHz:n äänen tallentamiseksi ääni on tallennettava täsmälleen 16 000 kertaa sekunnissa tasaisin väliajoin. Sen sijaan, että käyttäisit tähän omaa koodiasi, voit käyttää suoramuistiyhteyden ohjainta (DMAC). Se on piiri, joka voi tallentaa signaalin jostakin ja kirjoittaa sen muistiin keskeyttämättä prosessorilla suoritettavaa koodiasi.

✅ Lue lisää DMA:sta [suoramuistiyhteyttä käsittelevältä Wikipedian sivulta](https://wikipedia.org/wiki/Direct_memory_access).

![Mikrofonista tuleva ääni kulkee ADC:n kautta DMAC:lle. Se kirjoittaa tiedot yhteen puskuriin. Kun puskuri on täynnä, se käsitellään ja DMAC kirjoittaa toiseen puskuriin](../../../../../translated_images/fi/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC voi tallentaa ääntä ADC:ltä kiintein väliajoin, esimerkiksi 16 000 kertaa sekunnissa 16 kHz:n ääntä varten. Se voi kirjoittaa tallennetut tiedot ennalta varattuun muistipuskuriin ja antaa sen koodisi käsiteltäväksi, kun puskuri on täynnä. Tämän muistin käyttäminen voi viivästyttää äänen tallennusta, mutta voit määrittää useita puskureita. DMAC kirjoittaa puskuriin 1 ja ilmoittaa koodillesi, kun se on täynnä, jotta koodisi voi käsitellä puskurin 1 sillä aikaa, kun DMAC kirjoittaa puskuriin 2. Kun puskuri 2 on täynnä, se ilmoittaa siitä koodillesi ja alkaa jälleen kirjoittaa puskuriin 1. Kunhan käsittelet kunkin puskurin nopeammin kuin sen täyttymiseen kuluu aikaa, et menetä dataa.

Kun kukin puskuri on tallennettu, sen voi kirjoittaa flash-muistiin. Flash-muistiin kirjoitettaessa on käytettävä määritettyjä osoitteita, jotka kertovat, mihin kirjoitetaan ja kuinka paljon, aivan kuten muistissa olevan tavutaulukon päivittämisessä. Flash-muistissa on lohkokoko, mikä tarkoittaa, että tyhjennys- ja kirjoitustoimintojen on oltava tietyn kokoisia ja kohdistuttava kyseisen koon mukaan. Jos lohkokoko on esimerkiksi 4096 tavua ja pyydät tyhjennystä osoitteessa 4200, se voi tyhjentää kaikki tiedot osoitteista 4096–8192. Siksi ääntä flash-muistiin kirjoitettaessa data on jaettava oikeankokoisiin osiin.

### Tehtävä – määritä flash-muisti

1. Luo kokonaan uusi Wio Terminal -projekti PlatformIOlla. Nimeä projekti `smart-timer`. Lisää koodia tiedoston `setup` funktioon sarjaportin määrittämiseksi.

1. Lisää seuraavat kirjastoriippuvuudet tiedostoon `platformio.ini` flash-muistin käyttöä varten:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Avaa tiedosto `main.cpp` ja lisää sen alkuun seuraava include-direktiivi flash-muistikirjastoa varten:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD on lyhenne sanoista Serial Flash Universal Driver. Se on kirjasto, joka on suunniteltu toimimaan kaikkien flash-muistipiirien kanssa

1. Lisää tiedoston `setup` funktioon seuraava koodi flash-tallennuskirjaston alustamiseksi:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Tämä suorittaa silmukkaa, kunnes SFUD-kirjasto on alustettu, ja ottaa sitten käyttöön nopeat lukuoperaatiot. Sisäänrakennettua flash-muistia voidaan käyttää Queued Serial Peripheral Interfacen (QSPI)kautta. Se on SPI-ohjain, joka mahdollistaa jatkuvan käytön jonon avulla ja kuormittaa prosessoria vain vähän. Näin flash-muistista lukeminen ja siihen kirjoittaminen on nopeampaa.

1. Luo uusi tiedosto kansioon `src` nimellä `flash_writer.h`.

1. Lisää tämän tiedoston alkuun seuraava:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Tämä sisällyttää tarvittavat otsikkotiedostot, kuten SFUD-kirjaston otsikkotiedoston, jota käytetään flash-muistin kanssa toimimiseen

1. Määritä tässä uudessa otsikkotiedostossa luokka nimeltä `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Lisää seuraava koodi `private` osioon:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Tässä määritellään kenttiä puskuriin, johon tiedot tallennetaan ennen niiden kirjoittamista flash-muistiin. Mukana on tavutaulukko, `_sfudBuffer`, johon tiedot kirjoitetaan. Kun taulukko on täynnä, tiedot kirjoitetaan flash-muistiin. Kenttä `_sfudBufferPos` tallentaa tämän puskurin nykyisen kirjoituskohdan, ja `_sfudBufferWritePos` tallentaa kirjoituskohdan flash-muistissa. `_flash` on osoitin flash-muistiin, johon kirjoitetaan – joissakin mikrokontrollereissa on useita flash-muistipiirejä.

1. Lisää seuraava metodi luokan `public` osioon luokan alustamista varten:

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

    Tämä määrittää Wio Terminalin flash-muistin kirjoituskohteen ja asettaa puskurit flash-muistin lohkokoon perusteella. Kyseessä on `init` metodi eikä konstruktori, sillä se on kutsuttava vasta sen jälkeen, kun flash-muisti on määritetty `setup` funktiossa.

1. Lisää seuraava koodi luokan `public` osioon:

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

    Tässä koodissa määritellään metodit, joilla tavuja kirjoitetaan flash-tallennusjärjestelmään. Koodi kirjoittaa ensin sopivankokoiseen flash-muistin kokoiseen muistipuskuriin. Kun puskuri on täynnä, se kirjoitetaan flash-muistiin ja kyseisen kohdan aiemmat tiedot poistetaan. Mukana on myös metodi `flushSfudBuffer` vajaan puskurin kirjoittamista varten, sillä tallennettava data ei ole täsmälleen lohkokoon monikerta. Siksi datan loppuosa on kirjoitettava erikseen.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Tehtävä – määritä äänen tallennus

1. Luo uusi tiedosto kansioon `src` nimellä `config.h`.

1. Lisää tämän tiedoston alkuun seuraava:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Tämä koodi määrittää joitakin äänen tallennukseen tarvittavia vakioita.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Luo uusi tiedosto kansioon `src` nimellä `mic.h`.

1. Lisää tämän tiedoston alkuun seuraava:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Tämä sisällyttää tarvittavat otsikkotiedostot, mukaan lukien `config.h` ja `FlashWriter` otsikkotiedostot.

1. Lisää seuraava koodi määrittämään `Mic` luokka, joka voi tallentaa ääntä mikrofonista:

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

    Tässä luokassa on tällä hetkellä vain muutama kenttä, joilla seurataan, onko tallennus aloitettu ja onko tallenne valmis käytettäväksi. Kun DMAC on määritetty, se kirjoittaa jatkuvasti muistipuskureihin, joten `_isRecording` lippu määrittää, käsitelläänkö vai ohitetaanko nämä puskurit. Lippu `_isRecordingReady` asetetaan, kun vaaditut 4 sekuntia ääntä on tallennettu. Kenttää `_writer` käytetään äänidatan tallentamiseen flash-muistiin.

    A global variable is then declared for an instance of the `Mic` class.

1. Lisää seuraava koodi tiedoston `private` osion `Mic` luokkaan:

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

    Tässä koodissa määritellään `configureDmaAdc` metodi, joka määrittää DMAC:n, yhdistää sen ADC:hen ja asettaa sen täyttämään vuorotellen kaksi eri puskuria, `_adc_buf_0` ja `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Lisää tämän alle seuraava koodi:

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

    Tässä koodissa WAV-otsake määritellään rakenteena, joka vie 44 tavua muistia. Siihen tallennetaan äänitiedoston näytteenottotaajuus, koko ja kanavien määrä. Otsake kirjoitetaan sitten flash-muistiin

1. Lisää tämän koodin alle seuraava koodi metodia varten, jota kutsutaan, kun äänipuskurit ovat valmiita käsiteltäviksi:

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

    Äänipuskurit ovat 16-bittisten kokonaislukujen taulukoita, jotka sisältävät ADC:ltä tulevan äänen. ADC palauttaa 12-bittisiä etumerkittömiä arvoja (0-1023), joten ne on muunnettava 16-bittisiksi etumerkillisiksi arvoiksi ja sitten kahdeksi tavuksi raakadatana tallennusta varten.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Lisää seuraava koodi luokan `public` osioon `Mic` :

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

    DMAC kutsuu tätä koodia pyytääkseen koodiasi käsittelemään puskurit. Koodi tarkistaa, onko käsiteltävää dataa, ja kutsuu metodia `audioCallback` asiaankuuluvan puskurin kanssa.

1. Lisää seuraava koodi luokan ulkopuolelle, `Mic mic;` määrittelyn jälkeen:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    DMAC kutsuu funktion `DMAC_1_Handler` kun puskurit ovat valmiita käsiteltäviksi. Funktio etsitään nimen perusteella, joten sen on vain oltava olemassa, jotta sitä voidaan kutsua.

1. Lisää seuraavat kaksi metodia luokan `public` osioon `Mic` :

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

    Metodin `init` koodi alustaa luokan `Mic` . Tämä metodi asettaa mikrofonin nastan oikean jännitteen, määrittää flash-muistin kirjoittajan, kirjoittaa WAV-tiedoston otsakkeen ja määrittää DMAC:n. Metodi `reset` tyhjentää flash-muistin ja kirjoittaa otsakkeen uudelleen, kun ääni on tallennettu ja käytetty.

### Tehtävä – tallenna ääntä

1. Lisää tiedostoon `main.cpp` include-direktiivi tiedoston `mic.h` otsikkotiedostoa varten:

    ```cpp
    #include "mic.h"
    ```

1. Alusta C-painike `setup` funktiossa. Äänen tallennus alkaa, kun tätä painiketta painetaan, ja jatkuu 4 sekuntia:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Alusta tämän alle mikrofoni ja tulosta sitten konsoliin ilmoitus, että äänen tallennus on valmis aloitettavaksi:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Lisää `loop` funktion yläpuolelle funktio tallennetun äänen käsittelyyn. Toistaiseksi se ei tee mitään, mutta myöhemmin tässä oppitunnissa sillä lähetetään puhe muunnettavaksi tekstiksi:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Lisää seuraava koodi `loop` funktioon:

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

    Tämä koodi tarkistaa C-painikkeen. Jos painiketta painetaan eikä tallennusta ole aloitettu, luokan `_isRecording` kentäksi `Mic` asetetaan true. Tällöin luokan `audioCallback` metodi `Mic` tallentaa ääntä, kunnes sitä on kertynyt 4 sekuntia. Kun 4 sekuntia ääntä on tallennettu, kentäksi `_isRecording` asetetaan false ja kentäksi `_isRecordingReady` asetetaan true. Tämä tarkistetaan sitten `loop` funktiossa. Kun arvo on true, `processAudio` funktio kutsutaan, minkä jälkeen mikrofoniluokka nollataan.

1. Käännä tämä koodi, lataa se Wio Terminaliin ja testaa sitä sarjamonitorin kautta. Paina C-painiketta (vasemmalla puolella olevaa painiketta, joka on lähimpänä virtakytkintä)ja puhu. Ääntä tallennetaan 4 sekuntia.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Löydät tämän koodin [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) kansiosta.

😀 Äänitysohjelmasi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
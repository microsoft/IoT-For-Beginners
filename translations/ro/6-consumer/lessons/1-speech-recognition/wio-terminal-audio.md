# Capturarea sunetului - Wio Terminal

În această parte a lecției, vei scrie cod pentru a captura sunetul pe Wio Terminal. Capturarea sunetului va fi controlată de unul dintre butoanele din partea de sus a dispozitivului Wio Terminal.

## Programează dispozitivul să captureze sunet

Poți captura sunetul de la microfon folosind cod C++. Wio Terminal are doar 192 KB de RAM, insuficient pentru a captura mai mult de câteva secunde de sunet. De asemenea, are 4 MB de memorie flash, care poate fi folosită în schimb pentru a salva sunetul capturat.

Microfonul încorporat capturează un semnal analogic, care este convertit într-un semnal digital pe care Wio Terminal îl poate folosi. La capturarea sunetului, datele trebuie preluate la momentul potrivit - de exemplu, pentru a captura sunet la 16 KHz, acesta trebuie prelevat exact de 16.000 de ori pe secundă, la intervale egale între fiecare eșantion. În loc să folosești codul pentru a face acest lucru, poți folosi controlerul de acces direct la memorie (DMAC). Acesta este un circuit care poate captura un semnal dintr-o sursă și îl poate scrie în memorie, fără a întrerupe codul care rulează pe procesor.

✅ Citește mai multe despre DMA pe [pagina Wikipedia despre accesul direct la memorie](https://wikipedia.org/wiki/Direct_memory_access).

![Sunetul de la microfon ajunge la un ADC, apoi la DMAC. Acesta scrie într-un buffer. Când bufferul este plin, conținutul său este procesat, iar DMAC scrie într-un al doilea buffer](../../../../../translated_images/ro/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC poate captura sunet de la ADC la intervale fixe, de exemplu de 16.000 de ori pe secundă pentru sunet la 16 KHz. Poate scrie datele capturate într-un buffer de memorie prealocat, iar când acesta se umple, îl poate pune la dispoziția codului tău pentru procesare. Utilizarea acestei memorii poate întârzia capturarea sunetului, dar poți configura mai multe buffere. DMAC scrie în bufferul 1, apoi, când acesta este plin, îți notifică codul să proceseze bufferul 1, în timp ce DMAC scrie în bufferul 2. Când bufferul 2 este plin, te notifică și revine la scrierea în bufferul 1. Astfel, atât timp cât procesezi fiecare buffer într-un timp mai scurt decât cel necesar pentru a-l umple, nu vei pierde date.

După capturarea fiecărui buffer, acesta poate fi scris în memoria flash. Scrierea în memoria flash trebuie făcută la adrese definite, specificând unde și cât de mult se scrie, similar cu actualizarea unui tablou de octeți din memorie. Memoria flash are o granularitate, ceea ce înseamnă că operațiile de ștergere și scriere depind nu doar de o dimensiune fixă, ci și de alinierea la acea dimensiune. De exemplu, dacă granularitatea este de 4096 de octeți și soliciți o ștergere la adresa 4200, pot fi șterse toate datele de la adresa 4096 până la 8192. Asta înseamnă că, atunci când scrii datele audio în memoria flash, trebuie să le împarți în blocuri de dimensiunea corectă.

### Sarcină - configurarea memoriei flash

1. Creează un proiect Wio Terminal complet nou folosind PlatformIO. Numește acest proiect `smart-timer`. Adaugă cod în `setup` funcție pentru a configura portul serial.

1. Adaugă următoarele dependențe de biblioteci în fișierul `platformio.ini` pentru a permite accesul la memoria flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Deschide fișierul `main.cpp` și adaugă în partea de sus a fișierului următoarea directivă include pentru biblioteca de memorie flash:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD este prescurtarea de la Serial Flash Universal Driver și este o bibliotecă concepută să funcționeze cu toate cipurile de memorie flash

1. În `setup` funcție, adaugă următorul cod pentru a configura biblioteca de stocare flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Acest cod rulează în buclă până când biblioteca SFUD este inițializată, apoi activează citirile rapide. Memoria flash încorporată poate fi accesată folosind o interfață serială periferică în coadă (QSPI), un tip de controler SPI care permite accesul continuu printr-o coadă, cu utilizare minimă a procesorului. Astfel, citirea și scrierea în memoria flash sunt mai rapide.

1. Creează un fișier nou în dosarul `src` numit `flash_writer.h`.

1. Adaugă următoarele în partea de sus a acestui fișier:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Acesta include câteva fișiere antet necesare, inclusiv fișierul antet al bibliotecii SFUD pentru a interacționa cu memoria flash

1. Definește o clasă în acest fișier antet nou, numită `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. În secțiunea `private` adaugă următorul cod:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Acesta definește câteva câmpuri pentru bufferul folosit la stocarea datelor înainte de scrierea lor în memoria flash. Există un tablou de octeți, `_sfudBuffer`, în care se scriu datele; când acesta este plin, datele sunt scrise în memoria flash. Câmpul `_sfudBufferPos` stochează poziția curentă de scriere în acest buffer, iar `_sfudBufferWritePos` stochează poziția din memoria flash în care se scrie. `_flash` este un indicator către memoria flash în care se scrie - unele microcontrolere au mai multe cipuri de memorie flash.

1. Adaugă următoarea metodă în secțiunea `public` pentru a inițializa această clasă:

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

    Aceasta configurează memoria flash în care va scrie Wio Terminal și configurează bufferele în funcție de dimensiunea granularității memoriei flash. Este o metodă `init` și nu un constructor, deoarece trebuie apelată după ce memoria flash a fost configurată în `setup` funcție.

1. Adaugă următorul cod în secțiunea `public` :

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

    Acest cod definește metode pentru scrierea octeților în sistemul de stocare flash. Acestea funcționează scriind într-un buffer din memorie, a cărui dimensiune corespunde celei necesare memoriei flash; când acesta este plin, este scris în memoria flash, ștergând orice date existente în acea locație. Există și o metodă `flushSfudBuffer` pentru a scrie un buffer incomplet, deoarece datele capturate nu vor avea o dimensiune multiplu exact al granularității, așa că partea finală a datelor trebuie scrisă.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Sarcină - configurarea capturării sunetului

1. Creează un fișier nou în dosarul `src` numit `config.h`.

1. Adaugă următoarele în partea de sus a acestui fișier:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Acest cod configurează câteva constante pentru capturarea sunetului.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Creează un fișier nou în dosarul `src` numit `mic.h`.

1. Adaugă următoarele în partea de sus a acestui fișier:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Acesta include câteva fișiere antet necesare, inclusiv fișierele antet `config.h` și `FlashWriter` .

1. Adaugă următorul cod pentru a defini o clasă `Mic` care poate captura sunet de la microfon:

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

    În prezent, această clasă are doar câteva câmpuri pentru a urmări dacă înregistrarea a început și dacă o înregistrare este gata de utilizare. Când DMAC este configurat, scrie continuu în bufferele de memorie, astfel că indicatorul `_isRecording` determină dacă acestea trebuie procesate sau ignorate. Indicatorul `_isRecordingReady` va fi setat când au fost capturate cele 4 secunde de sunet necesare. Câmpul `_writer` este folosit pentru a salva datele audio în memoria flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Adaugă următorul cod în secțiunea `private` a clasei `Mic` :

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

    Acest cod definește o metodă `configureDmaAdc` care configurează DMAC, îl conectează la ADC și îl setează să completeze alternativ două buffere diferite, `_adc_buf_0` și `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Mai jos, adaugă următorul cod:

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

    Acest cod definește antetul WAV ca o structură care ocupă 44 de octeți de memorie. În aceasta se scriu detalii despre rata audio a fișierului, dimensiune și numărul de canale. Apoi, acest antet este scris în memoria flash

1. Sub acest cod, adaugă următoarele pentru a declara o metodă care va fi apelată când bufferele audio sunt gata de procesare:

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

    Bufferele audio sunt tablouri de numere întregi pe 16 biți, care conțin sunetul de la ADC. ADC returnează valori nesemnate pe 12 biți (0-1023), așa că acestea trebuie convertite în valori semnate pe 16 biți, apoi în 2 octeți pentru a fi stocate ca date binare brute.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. În secțiunea `public` a clasei `Mic` , adaugă următorul cod:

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

    Acest cod va fi apelat de DMAC pentru a-i indica programului tău să proceseze bufferele. Verifică dacă există date de procesat și apelează metoda `audioCallback` cu bufferul corespunzător.

1. În afara clasei, după declarația `Mic mic;` , adaugă următorul cod:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Funcția `DMAC_1_Handler` va fi apelată de DMAC când bufferele sunt gata de procesare. Această funcție este găsită după nume, așa că trebuie doar să existe pentru a putea fi apelată.

1. Adaugă următoarele două metode în secțiunea `public` a clasei `Mic` :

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

    Metoda `init` conține cod pentru inițializarea clasei `Mic` . Această metodă setează tensiunea corectă pentru pinul Mic, configurează mecanismul de scriere în memoria flash, scrie antetul fișierului WAV și configurează DMAC. Metoda `reset` resetează memoria flash și rescrie antetul după ce sunetul a fost capturat și utilizat.

### Sarcină - capturarea sunetului

1. În fișierul `main.cpp` , adaugă o directivă include pentru fișierul antet `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. În funcția `setup` , inițializează butonul C. Capturarea sunetului va începe când apeși acest buton și va continua timp de 4 secunde:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Mai jos, inițializează microfonul, apoi afișează în consolă un mesaj că sunetul este gata de capturat:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Deasupra funcției `loop` , definește o funcție pentru a procesa sunetul capturat. Deocamdată nu face nimic, dar mai târziu, în această lecție, va trimite vorbirea pentru a fi convertită în text:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Adaugă următoarele în funcția `loop` :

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

    Acest cod verifică butonul C și, dacă este apăsat și înregistrarea nu a început, atunci câmpul `_isRecording` al clasei `Mic` este setat la true. Astfel, metoda `audioCallback` a clasei `Mic` va stoca sunet până când sunt capturate 4 secunde. După capturarea celor 4 secunde de sunet, câmpul `_isRecording` este setat la false, iar câmpul `_isRecordingReady` este setat la true. Acesta este apoi verificat în funcția `loop` , iar când este true, este apelată funcția `processAudio` , apoi clasa microfonului este resetată.

1. Compilează acest cod, încarcă-l pe Wio Terminal și testează-l folosind monitorul serial. Apasă butonul C (cel din partea stângă, cel mai apropiat de comutatorul de alimentare)și vorbește. Vor fi capturate 4 secunde de sunet.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Puteți găsi acest cod în [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) folderul.

😀 Programul tău de înregistrare audio a fost un succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Снимање звука — Wio Terminal

У овом делу лекције написаћете код за снимање звука на уређају Wio Terminal. Снимањем звука управљаће једно од дугмади на врху уређаја Wio Terminal.

## Програмирајте уређај за снимање звука

Звук са микрофона можете да снимате помоћу C++ кода. Wio Terminal има само 192 KB RAM меморије, што није довољно за снимање звука дуже од неколико секунди. Има и 4 MB флеш меморије, па она може да се користи уместо тога, тако што се снимљени звук чува у флеш меморији.

Уграђени микрофон снима аналогни сигнал, који се претвара у дигитални сигнал који Wio Terminal може да користи. Приликом снимања звука, подаци морају да се снимају у правом тренутку — на пример, за снимање звука на 16 KHz, звук се мора снимити тачно 16.000 пута у секунди, са једнаким размацима између сваког узорка. Уместо да то обављате својим кодом, можете да користите контролер директног приступа меморији (DMAC). То је склоп који може да ухвати сигнал са неког места и упише га у меморију, а да притом не прекида извршавање кода на процесору.

✅ Прочитајте више о DMA на [Википедијиној страници о директном приступу меморији](https://wikipedia.org/wiki/Direct_memory_access).

![Звук са микрофона иде до ADC-а, а затим до DMAC-а. Он уписује податке у један бафер. Када се бафер напуни, он се обрађује, а DMAC уписује податке у други бафер](../../../../../translated_images/sr/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC може да снима звук са ADC-а у фиксним интервалима, на пример 16.000 пута у секунди за звук на 16 KHz. Снимљене податке може да уписује у унапред додељени меморијски бафер, а када се он напуни, да га учини доступним вашем коду за обраду. Коришћење ове меморије може да успори снимање звука, али можете да подесите више бафера. DMAC уписује податке у бафер 1, а када се он напуни, обавештава ваш код да обради бафер 1, док DMAC уписује податке у бафер 2. Када се бафер 2 напуни, обавештава ваш код и враћа се уписивању у бафер 1. На тај начин нећете изгубити податке, све док обрадите сваки бафер за мање времена него што је потребно да се он напуни.

Када се сваки бафер напуни, његов садржај може да се упише у флеш меморију. У флеш меморију се уписује на одређене адресе, уз навођење места и количине података за упис, слично ажурирању низа бајтова у меморији. Флеш меморија има грануларност, што значи да операције брисања и уписивања зависе не само од фиксне величине, већ и од поравнања на ту величину. На пример, ако је грануларност 4096 бајтова и затражите брисање на адреси 4200, могли би да се обришу сви подаци од адресе 4096 до 8192. То значи да приликом уписивања звучних података у флеш меморију морате да их уписујете у деловима одговарајуће величине.

### Задатак — конфигурисање флеш меморије

1. Направите потпуно нови пројекат за Wio Terminal помоћу алатке PlatformIO. Назовите овај пројекат `smart-timer`. Додајте код у `setup` функцију да бисте конфигурисали серијски порт.

1. Додајте следеће зависности библиотека у `platformio.ini` датотеку да бисте омогућили приступ флеш меморији:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Отворите `main.cpp` датотеку и додајте на њен почетак следећу директиву include за библиотеку флеш меморије:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD је скраћеница за Serial Flash Universal Driver; то је библиотека намењена за рад са свим чиповима флеш меморије

1. У `setup` функцију додајте следећи код да бисте подесили библиотеку за складиштење у флеш меморији:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Овај код се извршава у петљи док се библиотека SFUD не иницијализује, а затим укључује брзо читање. Уграђеној флеш меморији може да се приступи помоћу серијског периферног интерфејса са редом захтева (QSPI), врсте SPI контролера који омогућава непрекидан приступ преко реда захтева уз минимално оптерећење процесора. То омогућава брже читање и уписивање у флеш меморију.

1. Направите нову датотеку у фасцикли `src` под називом `flash_writer.h`.

1. Додајте следеће на почетак ове датотеке:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Овим се укључује неколико неопходних датотека заглавља, укључујући датотеку заглавља библиотеке SFUD за рад са флеш меморијом

1. У овој новој датотеци заглавља дефинишите класу под називом `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. У одељак `private` додајте следећи код:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Овим се дефинишу нека поља за бафер који ће се користити за чување података пре њиховог уписивања у флеш меморију. Постоји низ бајтова, `_sfudBuffer`, у који се уписују подаци; када се он напуни, подаци се уписују у флеш меморију. Поље `_sfudBufferPos` чува тренутну локацију за упис у овај бафер, а поље `_sfudBufferWritePos` чува локацију у флеш меморији на коју треба уписивати. `_flash` је показивач на флеш меморију у коју треба уписивати — неки микроконтролери имају више чипова флеш меморије.

1. Додајте следећу методу у одељак `public` да бисте иницијализовали ову класу:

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

    Овим се конфигурише флеш меморија у уређају Wio Terminal за уписивање и подешавају бафери на основу величине блока флеш меморије. Ово је унутар методе `init` , а не конструктора, јер се ова метода мора позвати након подешавања флеш меморије у `setup` функцији.

1. Додајте следећи код у одељак `public` :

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

    Овим кодом се дефинишу методе за уписивање бајтова у систем за складиштење у флеш меморији. Подаци се уписују у меморијски бафер одговарајуће величине за флеш меморију, а када се он напуни, уписују се у флеш меморију, уз брисање постојећих података на тој локацији. Постоји и метода `flushSfudBuffer` за уписивање непотпуног бафера, јер снимљени подаци неће бити тачан умножак величине блока, па је потребно уписати и завршни део података.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Задатак — подешавање снимања звука

1. Направите нову датотеку у фасцикли `src` под називом `config.h`.

1. Додајте следеће на почетак ове датотеке:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Овим кодом се подешавају неке константе за снимање звука.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Направите нову датотеку у фасцикли `src` под називом `mic.h`.

1. Додајте следеће на почетак ове датотеке:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Овим се укључује неколико неопходних датотека заглавља, укључујући `config.h` и `FlashWriter` датотеке заглавља.

1. Додајте следећи код да бисте дефинисали класу `Mic` која може да снима звук са микрофона:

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

    Ова класа тренутно има само неколико поља за праћење тога да ли је снимање започето и да ли је снимак спреман за употребу. Када се DMAC подеси, непрекидно уписује податке у меморијске бафере, па поље `_isRecording` одређује да ли их треба обрадити или занемарити. Поље `_isRecordingReady` ће бити постављено када се сниме потребне 4 секунде звука. Поље `_writer` служи за чување звучних података у флеш меморији.

    A global variable is then declared for an instance of the `Mic` class.

1. Додајте следећи код у одељак `private` класе `Mic` :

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

    Овим кодом се дефинише метода `configureDmaAdc` која конфигурише DMAC, повезује га са ADC-ом и подешава тако да попуњава два наизменична бафера, `_adc_buf_0` и `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Испод овога додајте следећи код:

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

    Овим кодом се дефинише заглавље WAV датотеке као структура која заузима 44 бајта меморије. У њу се уписују подаци о брзини, величини и броју канала аудио датотеке. Ово заглавље се затим уписује у флеш меморију

1. Испод овог кода додајте следеће да бисте декларисали методу која ће бити позвана када аудио бафери буду спремни за обраду:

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

    Аудио бафери су низови 16-битних целих бројева који садрже звук са ADC-а. ADC враћа 12-битне неозначене вредности (0-1023), па их треба претворити у 16-битне означене вредности, а затим у два бајта за складиштење у облику сирових бинарних података.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. У одељак `public` класе `Mic` додајте следећи код:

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

    DMAC ће позвати овај код да би наложио вашем коду да обради бафере. Он проверава да ли има података за обраду и позива методу `audioCallback` са одговарајућим бафером.

1. Изван класе, након декларације `Mic mic;` додајте следећи код:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Функцију `DMAC_1_Handler` позваће DMAC када бафери буду спремни за обраду. Ова функција се проналази по имену, па је довољно да постоји како би могла да буде позвана.

1. Додајте следеће две методе у одељак `public` класе `Mic` :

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

    Метода `init` садржи код за иницијализацију класе `Mic` . Ова метода подешава одговарајући напон за пин микрофона, подешава програм за уписивање у флеш меморију, уписује заглавље WAV датотеке и конфигурише DMAC. Метода `reset` ресетује флеш меморију и поново уписује заглавље након што се звук сними и употреби.

### Задатак — снимање звука

1. У датотеци `main.cpp` додајте директиву include за датотеку заглавља `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. У функцији `setup` иницијализујте дугме C. Снимање звука ће почети када притиснете ово дугме и трајаће 4 секунде:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Испод овога иницијализујте микрофон, а затим испишите у конзолу да је снимање звука спремно за почетак:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Изнад функције `loop` дефинишите функцију за обраду снимљеног звука. За сада она не ради ништа, али ће касније у овој лекцији послати говор на претварање у текст:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Додајте следеће у функцију `loop` :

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

    Овај код проверава дугме C; ако је притиснуто, а снимање још није започето, поље `_isRecording` класе `Mic` поставља се на true. Тако ће метода `audioCallback` класе `Mic` чувати звук док се не сниме 4 секунде. Када се сниме 4 секунде звука, поље `_isRecording` поставља се на false, а поље `_isRecordingReady` поставља се на true. То се затим проверава у функцији `loop` и, ако је вредност true, позива се функција `processAudio` , а затим се класа микрофона ресетује.

1. Компилирајте овај код, отпремите га на Wio Terminal и тестирајте га преко серијског монитора. Притисните дугме C (оно са леве стране, најближе прекидачу за напајање)и говорите. Снимаће се 4 секунде звука.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Овај код можете пронаћи у [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) фасцикли.

😀 Ваш програм за снимање звука био је успешан!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Запис на звук – Wio Terminal

В тази част от урока ще напишете код за запис на звук на Wio Terminal. Записът на звук ще се управлява с един от бутоните в горната част на Wio Terminal.

## Настройте устройството да записва звук

Можете да записвате звук от микрофона с помощта на код на C++. Wio Terminal разполага само със 192 KB RAM, което не е достатъчно за запис на повече от няколко секунди звук. Освен това има 4 MB флаш памет, която може да се използва вместо това, като записаният звук се запазва във флаш паметта.

Вграденият микрофон улавя аналогов сигнал, който се преобразува в цифров сигнал, използваем от Wio Terminal. При запис на звук данните трябва да се улавят в точния момент — например, за да запишете звук с честота 16 KHz, звукът трябва да се улавя точно 16 000 пъти в секунда, през равни интервали. Вместо да използвате кода си за това, можете да използвате контролера за директен достъп до паметта (DMAC). Това е схема, която може да улавя сигнал от дадено място и да го записва в паметта, без да прекъсва изпълнението на кода от процесора.

✅ Научете повече за DMA на страницата за [директен достъп до паметта в Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![Звукът от микрофона постъпва в ADC, а след това в DMAC. Той записва данните в един буфер. Когато този буфер се запълни, данните се обработват и DMAC започва да записва във втори буфер](../../../../../translated_images/bg/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC може да улавя звук от ADC през фиксирани интервали, например 16 000 пъти в секунда за звук с честота 16 KHz. Той може да записва уловените данни в предварително заделен буфер в паметта и, когато той се запълни, да ги предоставя на кода ви за обработка. Използването на тази памет може да забави записа на звук, но можете да настроите няколко буфера. DMAC записва в буфер 1, след което, когато той се запълни, уведомява кода ви да обработи буфер 1, докато DMAC записва в буфер 2. Когато буфер 2 се запълни, той уведомява кода ви и започва отново да записва в буфер 1. Така, стига да обработвате всеки буфер за по-малко време, отколкото е нужно за запълването му, няма да загубите данни.

След като всеки буфер бъде запълнен, данните могат да се запишат във флаш паметта. Записът във флаш паметта трябва да се извършва на зададени адреси, като се посочват мястото и размерът на записа — подобно на актуализирането на масив от байтове в паметта. Флаш паметта има гранулярност, което означава, че операциите по изтриване и запис зависят не само от това размерът да е фиксиран, но и да е кратен на тази гранулярност. Например, ако гранулярността е 4096 байта и поискате изтриване на адрес 4200, може да бъдат изтрити всички данни от адрес 4096 до 8192. Това означава, че когато записвате аудиоданните във флаш паметта, те трябва да бъдат разделени на блокове с правилния размер.

### Задача – конфигуриране на флаш паметта

1. Създайте чисто нов проект за Wio Terminal с помощта на PlatformIO. Наречете проекта `smart-timer`. Добавете код във `setup` функцията, за да конфигурирате серийния порт.

1. Добавете следните зависимости към библиотеките във `platformio.ini` файла, за да осигурите достъп до флаш паметта:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Отворете `main.cpp` файла и добавете в началото му следната директива include за библиотеката за флаш памет:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD е съкращение от Serial Flash Universal Driver. Това е библиотека, създадена за работа с всички чипове за флаш памет

1. Във `setup` функцията добавете следния код, за да настроите библиотеката за флаш памет:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Този цикъл се изпълнява, докато библиотеката SFUD се инициализира, след което включва бързото четене. Достъпът до вградената флаш памет се осъществява чрез Queued Serial Peripheral Interface (QSPI), тип SPI контролер, който позволява непрекъснат достъп чрез опашка при минимално използване на процесора. Това ускорява четенето и записването във флаш паметта.

1. Създайте нов файл в папката `src` с име `flash_writer.h`.

1. Добавете следното в началото на този файл:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Това включва някои необходими заглавни файлове, включително заглавния файл на библиотеката SFUD за работа с флаш паметта

1. В този нов заглавен файл дефинирайте клас с име `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. В секцията `private` добавете следния код:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Тук се дефинират няколко полета за буфера, който ще съхранява данните преди записването им във флаш паметта. Има масив от байтове, `_sfudBuffer`, в който да се записват данните; когато той се запълни, данните се записват във флаш паметта. Полето `_sfudBufferPos` съхранява текущото място за запис в този буфер, а `_sfudBufferWritePos` съхранява мястото във флаш паметта, където да се записва. `_flash` е указател към флаш паметта, в която да се записва — някои микроконтролери имат няколко чипа за флаш памет.

1. Добавете следния метод към секцията `public` за инициализиране на този клас:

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

    Това конфигурира флаш паметта на Wio Terminal за запис и настройва буферите според размера на гранулата на флаш паметта. Методът е в `init` метод, а не в конструктор, тъй като трябва да бъде извикан след настройването на флаш паметта във `setup` функцията.

1. Добавете следния код към секцията `public` :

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

    Този код дефинира методи за запис на байтове във флаш паметта. Работата им се състои в записване в буфер в паметта, чийто размер съответства на размера на флаш паметта. Когато буферът се запълни, той се записва във флаш паметта, като всички съществуващи данни на това място се изтриват. Има и метод `flushSfudBuffer` за запис на непълен буфер, тъй като записваните данни няма да са точно кратни на размера на гранулата и затова крайната част от данните трябва да бъде записана.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Задача – настройване на записа на звук

1. Създайте нов файл в папката `src` с име `config.h`.

1. Добавете следното в началото на този файл:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Този код задава няколко константи за записа на звук.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Създайте нов файл в папката `src` с име `mic.h`.

1. Добавете следното в началото на този файл:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Това включва някои необходими заглавни файлове, включително `config.h` и `FlashWriter` заглавните файлове.

1. Добавете следното, за да дефинирате клас `Mic` за запис от микрофона:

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

    В момента този клас има само няколко полета, които указват дали записът е започнал и дали записът е готов за използване. Когато се настройва DMAC, той непрекъснато записва в буфери в паметта, затова флагът `_isRecording` определя дали тези буфери трябва да се обработват или да се игнорират. Флагът `_isRecordingReady` се задава, когато бъдат записани необходимите 4 секунди звук. Полето `_writer` се използва за записване на аудиоданните във флаш паметта.

    A global variable is then declared for an instance of the `Mic` class.

1. Добавете следния код към секцията `private` на класа `Mic` :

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

    Този код дефинира метод `configureDmaAdc` , който конфигурира DMAC, свързва го с ADC и го настройва да запълва два различни буфера последователно — `_adc_buf_0` и `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Под това добавете следния код:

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

    Този код дефинира заглавката WAV като структура, заемаща 44 байта памет. В нея се записват данни за честотата, размера и броя на каналите на аудиофайла. След това заглавката се записва във флаш паметта

1. Под този код добавете следното, за да декларирате метод, който да бъде извикан, когато аудиобуферите са готови за обработка:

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

    Аудиобуферите са масиви от 16-битови цели числа, съдържащи звука от ADC. ADC връща 12-битови беззнакови стойности (0-1023), затова те трябва да се преобразуват в 16-битови знакови стойности, а след това — в 2 байта, за да се съхранят като необработени двоични данни.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. В секцията `public` на класа `Mic` добавете следния код:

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

    Този код се извиква от DMAC, за да уведоми кода ви, че трябва да обработи буферите. Той проверява дали има данни за обработка и извиква метода `audioCallback` съответния буфер.

1. Извън класа, след декларацията `Mic mic;` добавете следния код:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Методът `DMAC_1_Handler` ще бъде извикан от DMAC, когато буферите са готови за обработка. Функцията се търси по име, така че трябва само да съществува, за да бъде извикана.

1. Добавете следните два метода към секцията `public` на класа `Mic` :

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

    Методът `init` съдържа код за инициализиране на класа `Mic` . Този метод задава правилното напрежение за извода на микрофона, настройва записващия модул за флаш паметта, записва заглавката на WAV файла и конфигурира DMAC. Методът `reset` нулира флаш паметта и записва отново заглавката, след като звукът е бил записан и използван.

### Задача – запис на звук

1. Във файла `main.cpp` добавете директива include за заглавния файл `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Във функцията `setup` инициализирайте бутона C. Записът на звук ще започне при натискането на този бутон и ще продължи 4 секунди:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Под това инициализирайте микрофона, а след това изведете в конзолата съобщение, че звукът е готов за запис:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Над функцията `loop` дефинирайте функция за обработка на записания звук. Засега тя не прави нищо, но по-късно в този урок ще изпрати речта за преобразуване в текст:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Добавете следното към функцията `loop` :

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

    Този код проверява бутона C. Ако той е натиснат и записът не е започнал, полето `_isRecording` на класа `Mic` се задава на true. Това кара метода `audioCallback` на класа `Mic` да съхранява звука, докато не бъдат записани 4 секунди. След като бъдат записани 4 секунди звук, полето `_isRecording` се задава на false, а полето `_isRecordingReady` се задава на true. След това това се проверява във функцията `loop` и, когато стойността е true, се извиква функцията `processAudio` , след което класът на микрофона се нулира.

1. Създайте този код, качете го на Wio Terminal и го изпробвайте чрез серийния монитор. Натиснете бутона C (този отляво, най-близо до превключвателя на захранването)и говорете. Ще бъдат записани 4 секунди звук.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Можете да намерите този код в [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) папка.

😀 Програмата ви за запис на звук беше успешна!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
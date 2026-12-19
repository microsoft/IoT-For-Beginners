# Захват звука — Wio Terminal

В этой части урока вы напишете код для захвата звука на Wio Terminal. Захватом звука будет управлять одна из кнопок на верхней панели Wio Terminal.

## Настройте устройство для захвата звука

С помощью кода на C++ можно захватывать звук с микрофона. В Wio Terminal всего 192 КБ оперативной памяти, чего недостаточно для захвата звука продолжительностью более пары секунд. Кроме того, у него есть 4 МБ флеш-памяти, которую можно использовать вместо оперативной памяти, сохраняя захваченный звук во флеш-памяти.

Встроенный микрофон захватывает аналоговый сигнал, который преобразуется в цифровой сигнал, пригодный для обработки Wio Terminal. При захвате звука данные нужно получать с правильной частотой — например, для записи звука с частотой 16 кГц необходимо захватывать данные ровно 16 000 раз в секунду через равные интервалы. Вместо того чтобы делать это в коде, можно использовать контроллер прямого доступа к памяти (DMAC). Это схема, которая может захватывать сигнал из источника и записывать его в память, не прерывая выполнение кода на процессоре.

✅ Подробнее о DMA читайте на [странице о прямом доступе к памяти в Википедии](https://wikipedia.org/wiki/Direct_memory_access).

![Звук с микрофона поступает в АЦП, а затем в DMAC. Данные записываются в один буфер. Когда он заполняется, его содержимое обрабатывается, а DMAC начинает запись во второй буфер](../../../../../translated_images/ru/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC может захватывать звук с АЦП через фиксированные интервалы, например 16 000 раз в секунду для звука с частотой 16 кГц. Захваченные данные можно записывать в заранее выделенный буфер памяти. Когда буфер заполнится, его можно передать вашему коду для обработки. Использование этой памяти может задержать захват звука, но можно настроить несколько буферов. DMAC записывает данные в буфер 1, а когда тот заполняется, сообщает вашему коду, что пора обработать буфер 1, пока сам записывает данные в буфер 2. Когда буфер 2 заполняется, DMAC сообщает об этом вашему коду и снова начинает запись в буфер 1. Поэтому данные не будут теряться, если вы будете обрабатывать каждый буфер быстрее, чем он заполняется.

После заполнения буфера его можно записать во флеш-память. Запись во флеш-память выполняется по заданным адресам с указанием места записи и объёма данных — примерно так же, как при обновлении массива байтов в памяти. Флеш-память имеет определённую гранулярность: операции стирания и записи должны выполняться блоками фиксированного размера и с выравниванием по этому размеру. Например, если гранулярность составляет 4096 байт и запрошено стирание по адресу 4200, могут быть стёрты все данные с адреса 4096 до 8192. Поэтому при записи звуковых данных во флеш-память их нужно разбивать на блоки правильного размера.

### Задание — настройка флеш-памяти

1. Создайте новый проект Wio Terminal с помощью PlatformIO. Назовите проект `smart-timer`. Добавьте код в `setup` функцию, чтобы настроить последовательный порт.

1. Добавьте следующие зависимости библиотек в `platformio.ini` файл, чтобы получить доступ к флеш-памяти:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Откройте `main.cpp` файл и добавьте в его начало следующую директиву include для библиотеки флеш-памяти:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD расшифровывается как Serial Flash Universal Driver. Эта библиотека предназначена для работы со всеми микросхемами флеш-памяти

1. В `setup` функцию добавьте следующий код для настройки библиотеки флеш-памяти:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Этот код выполняется в цикле, пока библиотека SFUD не будет инициализирована, а затем включает быстрый режим чтения. Доступ к встроенной флеш-памяти осуществляется через интерфейс последовательной периферии с очередью (QSPI)— разновидность контроллера SPI, которая обеспечивает непрерывный доступ с помощью очереди и минимальной нагрузкой на процессор. Благодаря этому чтение и запись во флеш-память выполняются быстрее.

1. Создайте новый файл в папке `src` с именем `flash_writer.h`.

1. Добавьте в начало этого файла следующий код:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Здесь подключаются необходимые заголовочные файлы, включая заголовочный файл библиотеки SFUD для работы с флеш-памятью

1. В этом новом заголовочном файле объявите класс с именем `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. В разделе `private` добавьте следующий код:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Здесь определяются поля буфера, используемого для хранения данных перед их записью во флеш-память. Это байтовый массив, `_sfudBuffer`, предназначенный для записи данных; когда он заполнится, данные будут записаны во флеш-память. Поле `_sfudBufferPos` хранит текущую позицию записи в этом буфере, а поле `_sfudBufferWritePos` хранит позицию во флеш-памяти, куда нужно записывать данные. `_flash` — указатель на флеш-память, куда нужно записывать данные. У некоторых микроконтроллеров есть несколько микросхем флеш-памяти.

1. Добавьте следующий метод в раздел `public` для инициализации этого класса:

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

    Этот код настраивает флеш-память Wio Terminal для записи и создаёт буферы с учётом размера блока флеш-памяти. Это выполняется в методе `init` , а не в конструкторе, поскольку метод нужно вызвать после настройки флеш-памяти в `setup` функции.

1. Добавьте следующий код в раздел `public` :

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

    Этот код определяет методы записи байтов во флеш-память. Данные сначала записываются в буфер в оперативной памяти подходящего для флеш-памяти размера. Когда буфер заполняется, его содержимое записывается во флеш-память, предварительно стирая данные по этому адресу. Также предусмотрен метод `flushSfudBuffer` для записи неполного буфера: захваченные данные не будут точно кратны размеру блока, поэтому оставшуюся часть данных тоже нужно записать.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Задание — настройка захвата звука

1. Создайте новый файл в папке `src` с именем `config.h`.

1. Добавьте в начало этого файла следующий код:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Этот код задаёт несколько констант для захвата звука.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Создайте новый файл в папке `src` с именем `mic.h`.

1. Добавьте в начало этого файла следующий код:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Здесь подключаются необходимые заголовочные файлы, в том числе `config.h` и `FlashWriter` заголовочные файлы.

1. Добавьте следующий код для объявления класса `Mic` , который будет захватывать звук с микрофона:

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

    Сейчас в этом классе есть всего пара полей, которые указывают, началась ли запись и готова ли запись к использованию. После настройки DMAC он непрерывно записывает данные в буферы памяти, поэтому флаг `_isRecording` определяет, нужно ли обрабатывать эти данные или игнорировать их. Флаг `_isRecordingReady` будет установлен, когда будут захвачены необходимые 4 секунды звука. Поле `_writer` используется для сохранения звуковых данных во флеш-память.

    A global variable is then declared for an instance of the `Mic` class.

1. Добавьте следующий код в раздел `private` класса `Mic` :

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

    Этот код определяет метод `configureDmaAdc` , который настраивает DMAC, подключает его к АЦП и задаёт чередование двух буферов: данные поочерёдно записываются в буферы `_adc_buf_0` и `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Ниже добавьте следующий код:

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

    Этот код определяет заголовок WAV как структуру размером 44 байта. В нём записываются сведения о частоте, размере и количестве каналов аудиофайла. Затем этот заголовок записывается во флеш-память

1. Ниже этого кода добавьте объявление метода, который будет вызываться, когда аудиобуферы будут готовы к обработке:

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

    Аудиобуферы представляют собой массивы 16-разрядных целых чисел, содержащие звук с АЦП. АЦП возвращает 12-разрядные беззнаковые значения (0-1023), поэтому их нужно преобразовать в 16-разрядные знаковые значения, а затем в два байта для хранения в виде необработанных двоичных данных.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. В разделе `public` класса `Mic` добавьте следующий код:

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

    Этот код будет вызываться DMAC, чтобы сообщить вашей программе, что пора обработать буферы. Он проверяет, есть ли данные для обработки, и вызывает метод `audioCallback` с соответствующим буфером.

1. За пределами класса, после объявления `Mic mic;` добавьте следующий код:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Функция `DMAC_1_Handler` будет вызываться DMAC, когда буферы будут готовы к обработке. Она вызывается по имени, поэтому достаточно просто определить эту функцию.

1. Добавьте следующие два метода в раздел `public` класса `Mic` :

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

    Метод `init` содержит код для инициализации класса `Mic` . Этот метод задаёт правильное напряжение для контакта микрофона, настраивает запись во флеш-память, записывает заголовок WAV-файла и настраивает DMAC. Метод `reset` сбрасывает флеш-память и повторно записывает заголовок после того, как звук был захвачен и использован.

### Задание — захват звука

1. В файле `main.cpp` добавьте директиву include для `mic.h` заголовочного файла:

    ```cpp
    #include "mic.h"
    ```

1. В функции `setup` инициализируйте кнопку C. Захват звука начнётся при нажатии этой кнопки и продолжится 4 секунды:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Ниже инициализируйте микрофон, а затем выведите в консоль сообщение о готовности к захвату звука:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Перед функцией `loop` определите функцию для обработки захваченного звука. Пока она ничего не делает, но позже в этом уроке с её помощью речь будет отправляться на преобразование в текст:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Добавьте следующий код в функцию `loop` :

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

    Этот код проверяет, нажата ли кнопка C и не началась ли уже запись. Если кнопка нажата и запись ещё не началась, поле `_isRecording` класса `Mic` устанавливается в значение true. Это приводит к тому, что метод `audioCallback` класса `Mic` сохраняет звук, пока не будут захвачены 4 секунды. После этого поле `_isRecording` устанавливается в значение false, а поле `_isRecordingReady` — в значение true. Затем это проверяется в функции `loop` , и если значение равно true, вызывается функция `processAudio` , после чего класс микрофона сбрасывается.

1. Соберите этот код, загрузите его на Wio Terminal и проверьте работу через монитор последовательного порта. Нажмите кнопку C (— ту, что расположена слева, ближе всего к выключателю питания), и говорите. Будут захвачены 4 секунды звука.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Этот код можно найти в [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) папке.

😀 Ваша программа записи звука успешно сработала!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
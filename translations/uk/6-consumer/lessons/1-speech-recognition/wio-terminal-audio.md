# Запис аудіо — Wio Terminal

У цій частині уроку ви напишете код для запису аудіо на Wio Terminal. Записом аудіо керуватиме одна з кнопок на верхній панелі Wio Terminal.

## Налаштуйте пристрій для запису аудіо

Записувати аудіо з мікрофона можна за допомогою коду C++. Wio Terminal має лише 192 КБ оперативної пам’яті — цього недостатньо, щоб записати більше ніж кілька секунд аудіо. Але він також має 4 МБ флеш-пам’яті, яку можна використати для збереження записаного аудіо.

Вбудований мікрофон захоплює аналоговий сигнал, який перетворюється на цифровий, придатний для використання Wio Terminal. Під час запису аудіо дані потрібно захоплювати з правильною частотою — наприклад, для запису аудіо з частотою 16 кГц дані потрібно захоплювати рівно 16 000 разів на секунду з однаковими інтервалами між відліками. Замість того щоб робити це за допомогою коду, можна скористатися контролером прямого доступу до пам’яті (DMAC). Це схема, яка може захоплювати сигнал із певного джерела та записувати його в пам’ять, не перериваючи виконання коду процесором.

✅ Докладніше про DMA читайте на [сторінці про прямий доступ до пам’яті у Вікіпедії](https://wikipedia.org/wiki/Direct_memory_access).

![Аудіосигнал із мікрофона надходить до АЦП, а потім до DMAC. Він записує дані в буфер. Коли буфер заповнюється, дані обробляються, а DMAC починає записувати в другий буфер](../../../../../translated_images/uk/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC може захоплювати аудіо з АЦП через фіксовані інтервали, наприклад 16 000 разів на секунду для аудіо з частотою 16 кГц. Він може записувати захоплені дані в заздалегідь виділений буфер пам’яті, а коли той заповниться — передати його вашому коду для обробки. Використання цієї пам’яті може затримати запис аудіо, але можна налаштувати кілька буферів. DMAC записує в буфер 1, а коли той заповнюється, повідомляє ваш код обробити буфер 1, тоді як сам DMAC записує в буфер 2. Коли заповнюється буфер 2, він повідомляє про це ваш код і знову починає записувати в буфер 1. Тож якщо ви обробляєте кожен буфер швидше, ніж він заповнюється, жодні дані не буде втрачено.

Після заповнення кожного буфера його можна записати у флеш-пам’ять. Для запису у флеш-пам’ять потрібно вказати адресу запису та обсяг даних, подібно до оновлення масиву байтів у пам’яті. Флеш-пам’ять має визначену гранулярність, тобто операції стирання та запису залежать від фіксованого розміру й вирівнювання за ним. Наприклад, якщо гранулярність становить 4096 байтів і ви запитаєте стирання за адресою 4200, можуть бути стерті всі дані від адреси 4096 до 8192. Це означає, що під час запису аудіоданих у флеш-пам’ять їх потрібно записувати блоками відповідного розміру.

### Завдання — налаштуйте флеш-пам’ять

1. Створіть новий проєкт Wio Terminal у PlatformIO. Назвіть його `smart-timer`. Додайте код у `setup` функцію, щоб налаштувати послідовний порт.

1. Додайте такі залежності бібліотек у `platformio.ini` файл, щоб отримати доступ до флеш-пам’яті:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Відкрийте `main.cpp` файл і додайте на його початок таку директиву include для бібліотеки флеш-пам’яті:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD — це скорочення від Serial Flash Universal Driver. Це бібліотека, розроблена для роботи з усіма мікросхемами флеш-пам’яті

1. У `setup` функцію додайте такий код для налаштування бібліотеки флеш-пам’яті:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Цей цикл виконується, доки бібліотеку SFUD не буде ініціалізовано, а потім вмикає швидке читання. Доступ до вбудованої флеш-пам’яті здійснюється через інтерфейс (QSPI), різновид контролера SPI, який завдяки черзі дає змогу безперервно отримувати доступ до даних із мінімальним використанням процесора. Це пришвидшує читання та запис у флеш-пам’ять.

1. Створіть новий файл у папці `src` з назвою `flash_writer.h`.

1. Додайте на початок цього файлу такий код:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Цей код підключає потрібні заголовкові файли, зокрема заголовковий файл бібліотеки SFUD для роботи з флеш-пам’яттю

1. У цьому новому заголовковому файлі визначте клас із назвою `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. У розділі `private` додайте такий код:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Тут визначено кілька полів для буфера, у якому дані зберігатимуться перед записом у флеш-пам’ять. Це масив байтів, `_sfudBuffer`, у який записуються дані; коли він заповнюється, дані записуються у флеш-пам’ять. Поле `_sfudBufferPos` зберігає поточну позицію запису в цьому буфері, а поле `_sfudBufferWritePos` зберігає позицію у флеш-пам’яті, куди потрібно записати дані. `_flash` — це вказівник на флеш-пам’ять, у яку потрібно записати дані; деякі мікроконтролери мають кілька мікросхем флеш-пам’яті.

1. Додайте такий метод у розділ `public` для ініціалізації цього класу:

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

    Цей код налаштовує флеш-пам’ять Wio Terminal для запису та налаштовує буфери відповідно до гранулярності флеш-пам’яті. Це метод `init` , а не конструктор, оскільки його потрібно викликати після налаштування флеш-пам’яті у `setup` функції.

1. Додайте такий код у розділ `public` :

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

    Цей код визначає методи для запису байтів у систему флеш-пам’яті. Він записує дані в буфер у пам’яті, розмір якого відповідає вимогам флеш-пам’яті, а коли буфер заповнюється, його вміст записується у флеш-пам’ять із попереднім стиранням наявних даних за цією адресою. Також є метод `flushSfudBuffer` для запису неповного буфера, оскільки обсяг записаних даних не буде точним кратним гранулярності, а отже, потрібно записати й останню частину даних.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Завдання — налаштуйте запис аудіо

1. Створіть новий файл у папці `src` з назвою `config.h`.

1. Додайте на початок цього файлу такий код:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Цей код задає кілька констант для запису аудіо.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Створіть новий файл у папці `src` з назвою `mic.h`.

1. Додайте на початок цього файлу такий код:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Цей код підключає потрібні заголовкові файли, зокрема `config.h` і `FlashWriter` заголовкові файли.

1. Додайте такий код, щоб визначити клас `Mic` , який може записувати звук із мікрофона:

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

    Наразі цей клас має лише кілька полів для відстеження того, чи розпочався запис і чи готовий запис для використання. Коли DMAC налаштовано, він безперервно записує дані в буфери пам’яті, тож прапорець `_isRecording` визначає, чи потрібно обробляти ці дані, чи ігнорувати їх. Прапорець `_isRecordingReady` встановлюється, коли буде записано потрібні 4 секунди аудіо. Поле `_writer` використовується для збереження аудіоданих у флеш-пам’яті.

    A global variable is then declared for an instance of the `Mic` class.

1. Додайте такий код у розділ `private` класу `Mic` :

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

    У цьому коді визначено метод `configureDmaAdc` , який налаштовує DMAC, підключає його до АЦП і задає почергове заповнення двох різних буферів: `_adc_buf_0` і `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Нижче додайте такий код:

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

    У цьому коді заголовок WAV визначено як структуру розміром 44 байти. У ній записуються дані про частоту аудіофайлу, його розмір і кількість каналів. Потім цей заголовок записується у флеш-пам’ять

1. Нижче цього коду додайте оголошення методу, який викликатиметься, коли аудіобуфери будуть готові до обробки:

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

    Аудіобуфери — це масиви 16-бітних цілих чисел, що містять аудіодані з АЦП. АЦП повертає 12-бітні беззнакові значення (0-1023), тому їх потрібно перетворити на 16-бітні знакові значення, а потім — на 2 байти для збереження як необроблених двійкових даних.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. У розділі `public` класу `Mic` додайте такий код:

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

    DMAC викликатиме цей код, щоб повідомити ваш код про необхідність обробити буфери. Він перевіряє, чи є дані для обробки, і викликає метод `audioCallback` з відповідним буфером.

1. За межами класу, після оголошення `Mic mic;` додайте такий код:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Метод `DMAC_1_Handler` викликатиметься DMAC, коли буфери будуть готові до обробки. Цю функцію шукають за назвою, тому достатньо, щоб вона існувала.

1. Додайте такі два методи в розділ `public` класу `Mic` :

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

    Метод `init` містить код для ініціалізації класу `Mic` . Цей метод задає правильну напругу для контакту мікрофона, налаштовує записувач у флеш-пам’ять, записує заголовок WAV-файлу та налаштовує DMAC. Метод `reset` скидає флеш-пам’ять і повторно записує заголовок після того, як аудіо записано й використано.

### Завдання — запишіть аудіо

1. У файлі `main.cpp` додайте директиву include для заголовкового файлу `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. У функції `setup` ініціалізуйте кнопку C. Запис аудіо почнеться після натискання цієї кнопки й триватиме 4 секунди:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Нижче ініціалізуйте мікрофон, а потім виведіть у консоль повідомлення про готовність до запису аудіо:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Над функцією `loop` визначте функцію для обробки записаного аудіо. Поки що вона нічого не робить, але пізніше в цьому уроці надсилатиме мовлення для перетворення на текст:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Додайте такий код у функцію `loop` :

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

    Цей код перевіряє кнопку C: якщо її натиснуто й запис ще не розпочався, поле `_isRecording` класу `Mic` встановлюється в значення true. Через це метод `audioCallback` класу `Mic` зберігатиме аудіо, доки не буде записано 4 секунди. Після запису 4 секунд аудіо поле `_isRecording` встановлюється в значення false, а поле `_isRecordingReady` — у значення true. Потім це перевіряється у функції `loop` , і якщо значення true, викликається функція `processAudio` , після чого клас мікрофона скидається.

1. Зберіть цей код, завантажте його на Wio Terminal і перевірте роботу через монітор послідовного порту. Натисніть кнопку C (ту, що ліворуч, найближче до перемикача живлення), і говоріть. Аудіо записуватиметься протягом 4 секунд.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Цей код можна знайти в [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) папці.

😀 Ваша програма для запису аудіо успішно запрацювала!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# التقاط الصوت - Wio Terminal

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لالتقاط الصوت على Wio Terminal. سيتحكم أحد الأزرار الموجودة أعلى Wio Terminal في التقاط الصوت.

## برمجة الجهاز لالتقاط الصوت

يمكنك التقاط الصوت من الميكروفون باستخدام تعليمات C++ البرمجية. لا يحتوي Wio Terminal إلا على 192KB من ذاكرة RAM، وهي سعة لا تكفي لالتقاط أكثر من بضع ثوانٍ من الصوت. كما أنه يحتوي على 4MB من ذاكرة الفلاش، لذا يمكن استخدامها بدلًا من ذلك، بحفظ الصوت الملتقط فيها.

يلتقط الميكروفون المدمج إشارة تناظرية، تُحوَّل إلى إشارة رقمية يمكن لـ Wio Terminal استخدامها. عند التقاط الصوت، يجب التقاط البيانات في الوقت الصحيح - فعلى سبيل المثال، لالتقاط الصوت بتردد 16KHz، يجب التقاط الصوت 16,000 مرة بالضبط في الثانية، مع فواصل زمنية متساوية بين كل عينة. وبدلًا من استخدام تعليماتك البرمجية للقيام بذلك، يمكنك استخدام وحدة التحكم في الوصول المباشر إلى الذاكرة (DMAC). وهي دائرة يمكنها التقاط إشارة من مصدر ما وكتابتها في الذاكرة، دون مقاطعة التعليمات البرمجية التي تعمل على المعالج.

✅ اقرأ المزيد عن DMA في [صفحة الوصول المباشر إلى الذاكرة على ويكيبيديا](https://wikipedia.org/wiki/Direct_memory_access).

![ينتقل الصوت من الميكروفون إلى ADC ثم إلى DMAC. وتكتب هذه الوحدة البيانات في مخزن مؤقت. عند امتلاء هذا المخزن، تتم معالجته وتكتب DMAC البيانات في مخزن مؤقت ثانٍ](../../../../../translated_images/ar/dmac-adc-buffers.4509aee49145c90b.webp)

يمكن لـ DMAC التقاط الصوت من ADC على فواصل زمنية ثابتة، مثل 16,000 مرة في الثانية للصوت بتردد 16KHz. ويمكنها كتابة البيانات الملتقطة إلى مخزن مؤقت مخصص مسبقًا في الذاكرة، وعندما يمتلئ، تتيحه لتعليماتك البرمجية لمعالجته. قد يؤدي استخدام هذه الذاكرة إلى تأخير التقاط الصوت، لكن يمكنك إعداد عدة مخازن مؤقتة. تكتب DMAC إلى المخزن المؤقت 1، ثم عندما يمتلئ، تُعلِم تعليماتك البرمجية لمعالجة المخزن المؤقت 1، بينما تكتب DMAC إلى المخزن المؤقت 2. وعندما يمتلئ المخزن المؤقت 2، تُعلِم تعليماتك البرمجية وتعود إلى الكتابة في المخزن المؤقت 1. وهكذا، ما دمت تعالج كل مخزن مؤقت في وقت أقل من الوقت اللازم لامتلائه، فلن تفقد أي بيانات.

بعد التقاط البيانات في كل مخزن مؤقت، يمكن كتابتها إلى ذاكرة الفلاش. يجب الكتابة إلى ذاكرة الفلاش باستخدام عناوين محددة، مع تحديد موضع الكتابة وحجم البيانات، على نحو يشبه تحديث مصفوفة من البايتات في الذاكرة. لذاكرة الفلاش درجة دقة، ما يعني أن عمليات المسح والكتابة لا بد أن تكون بحجم ثابت وأن تتوافق بدايتها مع ذلك الحجم. على سبيل المثال، إذا كانت درجة الدقة 4096 بايتًا وطلبت مسح البيانات عند العنوان 4200، فقد تُمسح جميع البيانات من العنوان 4096 إلى 8192. وهذا يعني أن كتابة بيانات الصوت إلى ذاكرة الفلاش يجب أن تتم على دفعات بالحجم الصحيح.

### مهمة - إعداد ذاكرة الفلاش

1. أنشئ مشروع Wio Terminal جديدًا تمامًا باستخدام PlatformIO. سمِّ هذا المشروع `smart-timer`. أضف تعليمات برمجية في `setup` الدالة لإعداد المنفذ التسلسلي.

1. أضف تبعيات المكتبة التالية إلى الملف `platformio.ini` لإتاحة الوصول إلى ذاكرة الفلاش:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. افتح الملف `main.cpp` وأضف توجيه التضمين التالي لمكتبة ذاكرة الفلاش في أعلى الملف:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 اختصار SFUD يعني Serial Flash Universal Driver، وهي مكتبة مصممة للعمل مع جميع شرائح ذاكرة الفلاش

1. في `setup` الدالة، أضف التعليمات البرمجية التالية لإعداد مكتبة تخزين الفلاش:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    تتكرر هذه العملية حتى تتم تهيئة مكتبة SFUD، ثم تفعّل القراءة السريعة. يمكن الوصول إلى ذاكرة الفلاش المدمجة باستخدام واجهة Serial Peripheral Interface ذات الطوابير (QSPI)، وهي نوع من وحدات التحكم في SPI يتيح الوصول المستمر عبر طابور مع الحد الأدنى من استخدام المعالج. وهذا يجعل القراءة من ذاكرة الفلاش والكتابة إليها أسرع.

1. أنشئ ملفًا جديدًا في المجلد `src` واسمه `flash_writer.h`.

1. أضف ما يلي إلى أعلى هذا الملف:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    يتضمن هذا بعض ملفات الترويسة اللازمة، ومنها ملف الترويسة الخاص بمكتبة SFUD للتفاعل مع ذاكرة الفلاش

1. عرّف فئة في ملف الترويسة الجديد هذا باسم `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. في القسم `private` أضف التعليمات البرمجية التالية:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    يعرّف هذا بعض الحقول للمخزن المؤقت المستخدم لتخزين البيانات قبل كتابتها إلى ذاكرة الفلاش. توجد مصفوفة بايتات، `_sfudBuffer`، تُكتب فيها البيانات، وعندما تمتلئ تُكتب البيانات إلى ذاكرة الفلاش. يخزن الحقل `_sfudBufferPos` الموضع الحالي الذي ستُكتب فيه البيانات في هذا المخزن المؤقت، ويخزن الحقل `_sfudBufferWritePos` الموضع في ذاكرة الفلاش الذي ستُكتب فيه البيانات. `_flash` هو مؤشر إلى ذاكرة الفلاش المراد الكتابة إليها - إذ تحتوي بعض المتحكمات الدقيقة على عدة شرائح لذاكرة الفلاش.

1. أضف الطريقة التالية إلى القسم `public` لتهيئة هذه الفئة:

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

    يهيئ هذا ذاكرة الفلاش في Wio Terminal للكتابة إليها، ويُعدّ المخازن المؤقتة وفقًا لحجم وحدة ذاكرة الفلاش. وهذه الطريقة هي `init` طريقة، وليست مُنشئًا، لأنها تحتاج إلى الاستدعاء بعد إعداد ذاكرة الفلاش في `setup` الدالة.

1. أضف التعليمات البرمجية التالية إلى القسم `public` :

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

    تعرّف هذه التعليمات البرمجية طرقًا لكتابة البايتات إلى نظام تخزين الفلاش. وتعمل بكتابة البيانات إلى مخزن مؤقت في الذاكرة بالحجم المناسب لذاكرة الفلاش، وعندما يمتلئ، يُكتب محتواه إلى ذاكرة الفلاش بعد مسح أي بيانات موجودة في ذلك الموضع. توجد أيضًا طريقة `flushSfudBuffer` لكتابة مخزن مؤقت غير مكتمل، لأن البيانات الملتقطة لن تكون من مضاعفات حجم وحدة الذاكرة بالضبط، لذا يجب كتابة الجزء الأخير من البيانات.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### مهمة - إعداد التقاط الصوت

1. أنشئ ملفًا جديدًا في المجلد `src` واسمه `config.h`.

1. أضف ما يلي إلى أعلى هذا الملف:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    تُعدّ هذه التعليمات البرمجية بعض الثوابت الخاصة بالتقاط الصوت.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. أنشئ ملفًا جديدًا في المجلد `src` واسمه `mic.h`.

1. أضف ما يلي إلى أعلى هذا الملف:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    يتضمن هذا بعض ملفات الترويسة اللازمة، ومنها ملفا الترويسة `config.h` و `FlashWriter` .

1. أضف ما يلي لتعريف فئة `Mic` يمكنها التقاط الصوت من الميكروفون:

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

    لا تحتوي هذه الفئة حاليًا إلا على حقلين لتتبّع ما إذا كان التسجيل قد بدأ، وما إذا كان التسجيل جاهزًا للاستخدام. عند إعداد DMAC، تكتب باستمرار إلى مخازن مؤقتة في الذاكرة، لذا يحدد العلم `_isRecording` ما إذا كان ينبغي معالجة هذه المخازن أو تجاهلها. ويُضبط العلم `_isRecordingReady` عند التقاط الثواني الأربع المطلوبة من الصوت. ويُستخدم الحقل `_writer` لحفظ بيانات الصوت في ذاكرة الفلاش.

    A global variable is then declared for an instance of the `Mic` class.

1. أضف التعليمات البرمجية التالية إلى القسم `private` من الفئة `Mic` :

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

    تعرّف هذه التعليمات البرمجية طريقة `configureDmaAdc` تُهيئ DMAC، وتوصلها بـ ADC وتضبطها لملء مخزنين مؤقتين مختلفين بالتناوب، `_adc_buf_0` و `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. أضف التعليمات البرمجية التالية أسفل هذا:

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

    تعرّف هذه التعليمات البرمجية ترويسة WAV كبنية تشغل 44 بايتًا من الذاكرة. وتكتب فيها تفاصيل معدل ملف الصوت وحجمه وعدد قنواته. ثم تُكتب هذه الترويسة في ذاكرة الفلاش

1. أضف أسفل هذه التعليمات البرمجية ما يلي لتعريف طريقة تُستدعى عندما تصبح مخازن الصوت المؤقتة جاهزة للمعالجة:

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

    مخازن الصوت المؤقتة هي مصفوفات من أعداد صحيحة ذات 16 بت تحتوي على الصوت القادم من ADC. يُرجع ADC قيمًا غير موقعة ذات 12 بت (0-1023)، لذا يجب تحويلها إلى قيم موقعة ذات 16 بت، ثم تحويلها إلى بايتين لتخزينها كبيانات ثنائية خام.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. في القسم `public` من الفئة `Mic` أضف التعليمات البرمجية التالية:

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

    ستستدعي DMAC هذه التعليمات البرمجية لإعلام تعليماتك البرمجية بضرورة معالجة المخازن المؤقتة. وهي تتحقق من وجود بيانات للمعالجة، ثم تستدعي الطريقة `audioCallback` باستخدام المخزن المؤقت المناسب.

1. خارج الفئة، بعد تعريف `Mic mic;` أضف التعليمات البرمجية التالية:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    سيتم استدعاء `DMAC_1_Handler` بواسطة DMAC عندما تصبح المخازن المؤقتة جاهزة للمعالجة. يُعثر على هذه الدالة بالاسم، لذا يكفي أن تكون موجودة كي تُستدعى.

1. أضف الطريقتين التاليتين إلى القسم `public` من الفئة `Mic` :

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

    تحتوي الطريقة `init` على تعليمات برمجية لتهيئة الفئة `Mic` . تضبط هذه الطريقة الجهد الصحيح لمنفذ الميكروفون، وتُعدّ كاتب ذاكرة الفلاش، وتكتب ترويسة ملف WAV، وتُهيئ DMAC. أما الطريقة `reset` فتعيد ضبط ذاكرة الفلاش وتكتب الترويسة من جديد بعد التقاط الصوت واستخدامه.

### مهمة - التقاط الصوت

1. في الملف `main.cpp` ، أضف توجيه تضمين لملف الترويسة `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. في الدالة `setup` ، هيّئ الزر C. سيبدأ التقاط الصوت عند الضغط على هذا الزر، وسيستمر لمدة 4 ثوانٍ:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. أسفل هذا، هيّئ الميكروفون، ثم اطبع في وحدة التحكم أن الصوت جاهز للالتقاط:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. فوق الدالة `loop` ، عرّف دالة لمعالجة الصوت الملتقط. لا تفعل هذه الدالة شيئًا في الوقت الحالي، لكنها سترسل الكلام لاحقًا في هذا الدرس لتحويله إلى نص:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. أضف ما يلي إلى الدالة `loop` :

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

    تتحقق هذه التعليمات البرمجية من الزر C، وإذا كان مضغوطًا ولم يبدأ التسجيل، فسيُضبط الحقل `_isRecording` من الفئة `Mic` على القيمة true. وهذا سيؤدي إلى أن تخزّن الطريقة `audioCallback` في الفئة `Mic` الصوت حتى التقاط 4 ثوانٍ. وبعد التقاط 4 ثوانٍ من الصوت، يُضبط الحقل `_isRecording` على القيمة false، ويُضبط الحقل `_isRecordingReady` على القيمة true. ثم يُتحقق من ذلك في الدالة `loop` ، وعندما تكون القيمة true، تُستدعى الدالة `processAudio` ، ثم يُعاد ضبط فئة الميكروفون.

1. ابنِ هذه التعليمات البرمجية، وحمّلها إلى Wio Terminal واختبرها باستخدام الشاشة التسلسلية. اضغط الزر C (الزر الموجود على الجانب الأيسر، الأقرب إلى مفتاح الطاقة)، وتحدث. سيتم التقاط 4 ثوانٍ من الصوت.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 يمكنك العثور على هذا الرمز في [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) مجلد.

😀 نجح برنامج تسجيل الصوت لديك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
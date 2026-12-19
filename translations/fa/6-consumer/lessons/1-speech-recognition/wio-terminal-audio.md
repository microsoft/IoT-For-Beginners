# ضبط صدا - Wio Terminal

در این بخش از درس، کدی می‌نویسید تا صدا را با Wio Terminal ضبط کنید. ضبط صدا با یکی از دکمه‌های بالای Wio Terminal کنترل می‌شود.

## برنامه‌ریزی دستگاه برای ضبط صدا

با استفاده از کد C++ می‌توانید صدا را از میکروفون ضبط کنید. Wio Terminal فقط ۱۹۲ کیلوبایت RAM دارد که برای ضبط بیش از چند ثانیه صدا کافی نیست. این دستگاه همچنین ۴ مگابایت حافظهٔ فلش دارد؛ بنابراین می‌توان از آن استفاده کرد و صدای ضبط‌شده را در حافظهٔ فلش ذخیره کرد.

میکروفون داخلی یک سیگنال آنالوگ ضبط می‌کند که به سیگنال دیجیتال تبدیل می‌شود تا Wio Terminal بتواند از آن استفاده کند. هنگام ضبط صدا، داده‌ها باید در زمان‌بندی درست ضبط شوند؛ برای مثال، برای ضبط صدا با نرخ ۱۶ کیلوهرتز، صدا باید دقیقاً ۱۶٬۰۰۰ بار در ثانیه و با فاصله‌های زمانی یکسان بین هر نمونه ضبط شود. به‌جای اینکه کدتان این کار را انجام دهد، می‌توانید از کنترل‌کنندهٔ دسترسی مستقیم به حافظه (DMAC)استفاده کنید. این مدار می‌تواند سیگنالی را از جایی دریافت و در حافظه ذخیره کند، بی‌آنکه اجرای کد شما روی پردازنده را مختل کند.

✅ دربارهٔ DMA بیشتر بخوانید در [صفحهٔ دسترسی مستقیم به حافظه در ویکی‌پدیا](https://wikipedia.org/wiki/Direct_memory_access).

![صدا از میکروفون به ADC و سپس به DMAC می‌رسد. این داده‌ها را در یک بافر می‌نویسد. وقتی بافر پر شود، پردازش می‌شود و DMAC در بافر دوم می‌نویسد](../../../../../translated_images/fa/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC می‌تواند صدا را در فاصله‌های زمانی ثابت از ADC دریافت کند؛ برای نمونه، برای صدای ۱۶ کیلوهرتزی، ۱۶٬۰۰۰ بار در ثانیه. این دستگاه می‌تواند داده‌های ضبط‌شده را در یک بافر حافظهٔ ازپیش‌تخصیص‌یافته بنویسد و وقتی بافر پر شد، آن را برای پردازش در اختیار کد شما قرار دهد. استفاده از این حافظه می‌تواند ضبط صدا را به تأخیر بیندازد، اما می‌توانید چند بافر راه‌اندازی کنید. DMAC در بافر ۱ می‌نویسد و سپس، وقتی بافر پر شد، به کد شما اطلاع می‌دهد تا بافر ۱ را پردازش کند؛ در همین حین DMAC در بافر ۲ می‌نویسد. وقتی بافر ۲ پر شد، به کد شما اطلاع می‌دهد و دوباره نوشتن در بافر ۱ را آغاز می‌کند. به این ترتیب، تا زمانی که هر بافر را در مدتی کمتر از زمان پر شدن آن پردازش کنید، هیچ داده‌ای از دست نخواهد رفت.

پس از ضبط هر بافر، می‌توان آن را در حافظهٔ فلش نوشت. نوشتن در حافظهٔ فلش باید با استفاده از نشانی‌های مشخص انجام شود؛ باید محل نوشتن و اندازهٔ دادهٔ قابل‌نوشتن را تعیین کنید، درست مانند به‌روزرسانی آرایه‌ای از بایت‌ها در حافظه. حافظهٔ فلش دارای دانه‌بندی است؛ یعنی عملیات پاک‌کردن و نوشتن نه‌تنها باید اندازهٔ ثابتی داشته باشند، بلکه باید با آن اندازه هم‌تراز شوند. برای مثال، اگر دانه‌بندی ۴۰۹۶ بایت باشد و درخواست پاک‌کردن در نشانی ۴۲۰۰ را بدهید، ممکن است همهٔ داده‌ها از نشانی ۴۰۹۶ تا ۸۱۹۲ پاک شوند. بنابراین هنگام نوشتن داده‌های صوتی در حافظهٔ فلش، باید آن‌ها را در قطعه‌هایی با اندازهٔ درست بنویسید.

### وظیفه - پیکربندی حافظهٔ فلش

1. با استفاده از PlatformIO یک پروژهٔ کاملاً جدید برای Wio Terminal بسازید. نام این پروژه را بگذارید `smart-timer`. در تابع `setup` کدی برای پیکربندی درگاه سریال اضافه کنید.

1. وابستگی‌های کتابخانه‌ای زیر را به فایل `platformio.ini` اضافه کنید تا امکان دسترسی به حافظهٔ فلش فراهم شود:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. فایل `main.cpp` را باز کنید و دستور include زیر را برای کتابخانهٔ حافظهٔ فلش در ابتدای فایل اضافه کنید:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD مخفف Serial Flash Universal Driver است و کتابخانه‌ای است که برای کار با همهٔ تراشه‌های حافظهٔ فلش طراحی شده است

1. در تابع `setup` کد زیر را برای راه‌اندازی کتابخانهٔ ذخیره‌سازی فلش اضافه کنید:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    این کار تا زمان راه‌اندازی کتابخانهٔ SFUD ادامه می‌یابد و سپس خواندن سریع را فعال می‌کند. دسترسی به حافظهٔ فلش داخلی از طریق رابط سریال جانبی صف‌بندی‌شده (QSPI)امکان‌پذیر است؛ این نوعی کنترل‌کنندهٔ SPI است که دسترسی پیوسته از طریق صف و با حداقل استفاده از پردازنده را فراهم می‌کند. به همین دلیل، خواندن و نوشتن در حافظهٔ فلش سریع‌تر می‌شود.

1. یک فایل جدید در پوشهٔ `src` با نام `flash_writer.h`.

1. ایجاد کنید. موارد زیر را در ابتدای این فایل اضافه کنید:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    این کد چند فایل سرآیند موردنیاز، ازجمله فایل سرآیند کتابخانهٔ SFUD برای تعامل با حافظهٔ فلش را وارد می‌کند

1. در این فایل سرآیند جدید، کلاسی با نام `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. تعریف کنید. در بخش `private` کد زیر را اضافه کنید:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    این کد چند فیلد برای بافری تعریف می‌کند که پیش از نوشتن در حافظهٔ فلش، داده‌ها را در خود نگه می‌دارد. یک آرایهٔ بایت وجود دارد، `_sfudBuffer`، تا داده‌ها در آن نوشته شوند؛ وقتی این آرایه پر شد، داده‌ها در حافظهٔ فلش نوشته می‌شوند. فیلد `_sfudBufferPos` محل فعلی نوشتن در این بافر را نگه می‌دارد و فیلد `_sfudBufferWritePos` محل نوشتن در حافظهٔ فلش را نگه می‌دارد. `_flash` اشاره‌گری به حافظهٔ فلشی است که قرار است در آن نوشته شود؛ بعضی ریزکنترل‌گرها چند تراشهٔ حافظهٔ فلش دارند.

1. متد زیر را به بخش `public` اضافه کنید تا این کلاس مقداردهی اولیه شود:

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

    این کد حافظهٔ فلش Wio Terminal را برای نوشتن پیکربندی می‌کند و بافرها را بر اساس اندازهٔ دانه‌بندی حافظهٔ فلش راه‌اندازی می‌کند. این کد در یک متد `init` قرار دارد، نه در سازنده، زیرا باید پس از راه‌اندازی حافظهٔ فلش در تابع `setup` فراخوانی شود.

1. کد زیر را به بخش `public` اضافه کنید:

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

    این کد متدهایی را برای نوشتن بایت‌ها در سامانهٔ ذخیره‌سازی فلش تعریف می‌کند. این کد با نوشتن در یک بافر درون‌حافظه‌ای با اندازهٔ مناسب برای حافظهٔ فلش کار می‌کند؛ وقتی بافر پر شد، داده‌ها در حافظهٔ فلش نوشته می‌شوند و داده‌های قبلی آن محل پاک می‌شوند. همچنین متدی `flushSfudBuffer` برای نوشتن بافر ناقص وجود دارد؛ چون داده‌های ضبط‌شده مضرب دقیقی از اندازهٔ دانه‌بندی نخواهند بود، بخش پایانی داده‌ها هم باید نوشته شود.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### وظیفه - راه‌اندازی ضبط صدا

1. یک فایل جدید در پوشهٔ `src` با نام `config.h`.

1. ایجاد کنید. موارد زیر را در ابتدای این فایل اضافه کنید:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    این کد چند ثابت را برای ضبط صدا تنظیم می‌کند.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. یک فایل جدید در پوشهٔ `src` با نام `mic.h`.

1. ایجاد کنید. موارد زیر را در ابتدای این فایل اضافه کنید:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    این کد چند فایل سرآیند موردنیاز، ازجمله فایل‌های `config.h` و `FlashWriter` را وارد می‌کند.

1. کد زیر را اضافه کنید تا یک کلاس `Mic` تعریف شود که بتواند صدا را از میکروفون ضبط کند:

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

    این کلاس فعلاً فقط چند فیلد دارد که مشخص می‌کنند آیا ضبط شروع شده است و آیا ضبط آمادهٔ استفاده است. وقتی DMAC راه‌اندازی می‌شود، پیوسته در بافرهای حافظه می‌نویسد؛ بنابراین پرچم `_isRecording` مشخص می‌کند که آیا این بافرها باید پردازش شوند یا نادیده گرفته شوند. پرچم `_isRecordingReady` وقتی ۴ ثانیهٔ موردنیاز صدا ضبط شود، تنظیم خواهد شد. فیلد `_writer` برای ذخیرهٔ داده‌های صوتی در حافظهٔ فلش استفاده می‌شود.

    A global variable is then declared for an instance of the `Mic` class.

1. کد زیر را به بخش `private` کلاس `Mic` اضافه کنید:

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

    این کد یک متد `configureDmaAdc` تعریف می‌کند که DMAC را پیکربندی می‌کند، آن را به ADC وصل می‌کند و تنظیم می‌کند تا به‌نوبت دو بافر متفاوت را پر کند، `_adc_buf_0` و `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. در ادامهٔ این بخش، کد زیر را اضافه کنید:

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

    این کد سرآیند WAV را به‌صورت ساختاری تعریف می‌کند که ۴۴ بایت از حافظه را اشغال می‌کند. در این سرآیند، اطلاعات مربوط به نرخ، اندازه و تعداد کانال‌های فایل صوتی نوشته می‌شود. سپس این سرآیند در حافظهٔ فلش نوشته می‌شود

1. در ادامهٔ این کد، موارد زیر را اضافه کنید تا متدی تعریف شود که هنگام آماده‌شدن بافرهای صوتی برای پردازش فراخوانی شود:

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

    بافرهای صوتی آرایه‌هایی از اعداد صحیح ۱۶بیتی هستند که صدای دریافتی از ADC را در خود دارند. ADC مقادیر بدون علامت ۱۲بیتی را برمی‌گرداند (0-1023)، بنابراین این مقادیر باید به مقادیر علامت‌دار ۱۶بیتی تبدیل شوند و سپس برای ذخیره‌شدن به‌صورت دادهٔ باینری خام، به ۲ بایت تبدیل شوند.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. در بخش `public` کلاس `Mic` کد زیر را اضافه کنید:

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

    DMAC این کد را فراخوانی می‌کند تا به کد شما بگوید بافرها را پردازش کند. این کد بررسی می‌کند که داده‌ای برای پردازش وجود دارد یا نه و متد `audioCallback` را با بافر مربوطه فراخوانی می‌کند.

1. بیرون از کلاس، پس از اعلان `Mic mic;` کد زیر را اضافه کنید:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    تابع `DMAC_1_Handler` وقتی بافرها آمادهٔ پردازش باشند، توسط DMAC فراخوانی می‌شود. این تابع بر اساس نام پیدا می‌شود؛ بنابراین کافی است وجود داشته باشد تا فراخوانی شود.

1. دو متد زیر را به بخش `public` کلاس `Mic` اضافه کنید:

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

    متد `init` حاوی کدی برای راه‌اندازی کلاس `Mic` است. این متد ولتاژ درست را برای پایهٔ Mic تنظیم می‌کند، نویسندهٔ حافظهٔ فلش را راه‌اندازی می‌کند، سرآیند فایل WAV را می‌نویسد و DMAC را پیکربندی می‌کند. متد `reset` پس از ضبط و استفاده از صدا، حافظهٔ فلش را بازنشانی می‌کند و سرآیند را دوباره می‌نویسد.

### وظیفه - ضبط صدا

1. در فایل `main.cpp` ، یک دستور include برای فایل سرآیند `mic.h` اضافه کنید:

    ```cpp
    #include "mic.h"
    ```

1. در تابع `setup` دکمهٔ C را مقداردهی اولیه کنید. ضبط صدا با فشردن این دکمه شروع می‌شود و به مدت ۴ ثانیه ادامه می‌یابد:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. در ادامهٔ این بخش، میکروفون را مقداردهی اولیه کنید و سپس در کنسول چاپ کنید که ضبط صدا آماده است:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. بالای تابع `loop` تابعی برای پردازش صدای ضبط‌شده تعریف کنید. فعلاً این تابع کاری انجام نمی‌دهد، اما بعداً در این درس گفتار را برای تبدیل به متن ارسال می‌کند:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. موارد زیر را به تابع `loop` اضافه کنید:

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

    این کد دکمهٔ C را بررسی می‌کند؛ اگر دکمه فشرده شده باشد و ضبط هنوز شروع نشده باشد، فیلد `_isRecording` کلاس `Mic` روی true تنظیم می‌شود. در نتیجه، متد `audioCallback` کلاس `Mic` صدا را ذخیره می‌کند تا ۴ ثانیه ضبط شود. پس از ضبط ۴ ثانیه صدا، فیلد `_isRecording` روی false و فیلد `_isRecordingReady` روی true تنظیم می‌شود. سپس این وضعیت در تابع `loop` بررسی می‌شود و اگر مقدار آن true باشد، تابع `processAudio` فراخوانی می‌شود و در ادامه کلاس میکروفون بازنشانی می‌شود.

1. این کد را بسازید، در Wio Terminal بارگذاری کنید و با نمایشگر سریال آن را آزمایش کنید. دکمهٔ C را فشار دهید (همان دکمه‌ای که در سمت چپ و نزدیک‌ترین دکمه به کلید روشن/خاموش است)و صحبت کنید. ۴ ثانیه صدا ضبط می‌شود.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 این کد را می‌توانید در [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) پوشه پیدا کنید.

😀 برنامه ضبط صدای شما با موفقیت انجام شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
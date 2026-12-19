# آڈیو ریکارڈ کریں - Wio Terminal

سبق کے اس حصے میں، آپ Wio Terminal پر آڈیو ریکارڈ کرنے کے لیے کوڈ لکھیں گے۔ آڈیو ریکارڈنگ کو Wio Terminal کے اوپری حصے کے بٹنوں میں سے ایک کے ذریعے کنٹرول کیا جائے گا۔

## آڈیو ریکارڈ کرنے کے لیے ڈیوائس پروگرام کریں

آپ C++ کوڈ استعمال کرتے ہوئے مائیکروفون سے آڈیو ریکارڈ کر سکتے ہیں۔ Wio Terminal میں صرف 192KB RAM ہے، جو چند سیکنڈ سے زیادہ آڈیو ریکارڈ کرنے کے لیے کافی نہیں۔ اس میں 4MB فلیش میموری بھی ہے، اس لیے اسے استعمال کیا جا سکتا ہے اور ریکارڈ شدہ آڈیو فلیش میموری میں محفوظ کیا جا سکتا ہے۔

بلٹ اِن مائیکروفون ایک اینالاگ سگنل ریکارڈ کرتا ہے، جسے ڈیجیٹل سگنل میں تبدیل کیا جاتا ہے جسے Wio Terminal استعمال کر سکتا ہے۔ آڈیو ریکارڈ کرتے وقت، ڈیٹا کو درست وقت پر ریکارڈ کرنا ضروری ہے - مثال کے طور پر، 16KHz پر آڈیو ریکارڈ کرنے کے لیے، اسے ہر سیکنڈ میں بالکل 16,000 مرتبہ، ہر نمونے کے درمیان یکساں وقفوں کے ساتھ ریکارڈ کرنا ہوگا۔ یہ کام اپنے کوڈ سے کرنے کے بجائے، آپ ڈائریکٹ میموری ایکسس کنٹرولر استعمال کر سکتے ہیں (DMAC)۔ یہ ایسا سرکٹ ہے جو کسی جگہ سے سگنل ریکارڈ کر کے میموری میں لکھ سکتا ہے، اور اس دوران پروسیسر پر چلنے والے آپ کے کوڈ میں مداخلت نہیں کرتا۔

DMA کے بارے میں مزید پڑھیں: [ویکیپیڈیا پر ڈائریکٹ میموری ایکسس کا صفحہ](https://wikipedia.org/wiki/Direct_memory_access).

![مائیکروفون سے آڈیو ADC تک، اور پھر DMAC تک جاتا ہے۔ یہ ڈیٹا ایک بفر میں لکھتا ہے۔ بفر بھرنے پر اس پر کارروائی کی جاتی ہے اور DMAC دوسرے بفر میں لکھتا ہے](../../../../../translated_images/ur/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC مقررہ وقفوں سے ADC سے آڈیو ریکارڈ کر سکتا ہے، مثلاً 16KHz آڈیو کے لیے ہر سیکنڈ میں 16,000 مرتبہ۔ یہ ریکارڈ شدہ ڈیٹا کو پہلے سے مختص کردہ میموری بفر میں لکھ سکتا ہے، اور بفر بھرنے پر اسے آپ کے کوڈ کے لیے دستیاب کر سکتا ہے تاکہ اس پر کارروائی کی جا سکے۔ اس میموری کو استعمال کرنے سے آڈیو ریکارڈ کرنے میں تاخیر ہو سکتی ہے، لیکن آپ متعدد بفرز ترتیب دے سکتے ہیں۔ DMAC بفر 1 میں لکھتا ہے، پھر اس کے بھرنے پر آپ کے کوڈ کو بفر 1 پر کارروائی کرنے کی اطلاع دیتا ہے، جبکہ DMAC بفر 2 میں لکھتا ہے۔ بفر 2 بھرنے پر، یہ آپ کے کوڈ کو اطلاع دیتا ہے اور دوبارہ بفر 1 میں لکھنا شروع کر دیتا ہے۔ اس طرح، جب تک آپ ہر بفر کو اسے بھرنے میں لگنے والے وقت سے کم وقت میں پروسیس کر لیتے ہیں، کوئی ڈیٹا ضائع نہیں ہوگا۔

ہر بفر ریکارڈ ہونے کے بعد اسے فلیش میموری میں لکھا جا سکتا ہے۔ فلیش میموری میں لکھنے کے لیے متعین پتے استعمال کرنا ضروری ہے، اور یہ بتانا ہوتا ہے کہ کہاں لکھنا ہے اور کتنا لکھنا ہے، بالکل اسی طرح جیسے میموری میں بائٹس کی ایک اَرے کو اپ ڈیٹ کیا جاتا ہے۔ فلیش میموری میں گرینیولیریٹی ہوتی ہے، یعنی مٹانے اور لکھنے کے عمل کا انحصار نہ صرف مقررہ سائز پر ہوتا ہے بلکہ اس سائز کے مطابق پتے کی حد بندی پر بھی ہوتا ہے۔ مثال کے طور پر، اگر گرینیولیریٹی 4096 بائٹس ہو اور آپ پتے 4200 پر مٹانے کی درخواست کریں، تو پتے 4096 سے 8192 تک کا تمام ڈیٹا مٹ سکتا ہے۔ اس کا مطلب ہے کہ آڈیو ڈیٹا فلیش میموری میں لکھتے وقت اسے درست سائز کے حصوں میں لکھنا ضروری ہے۔

### کام - فلیش میموری ترتیب دیں

1. PlatformIO استعمال کرتے ہوئے بالکل نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام رکھیں `smart-timer`میں کوڈ شامل کریں `setup` فنکشن تاکہ سیریل پورٹ ترتیب دی جا سکے۔

1. درج ذیل لائبریری انحصارات `platformio.ini` فائل میں شامل کریں تاکہ فلیش میموری تک رسائی حاصل ہو سکے:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. کھولیں `main.cpp` فائل اور فلیش میموری لائبریری کے لیے درج ذیل include directive فائل کے شروع میں شامل کریں:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD کا مطلب Serial Flash Universal Driver ہے، اور یہ ایک ایسی لائبریری ہے جسے ہر قسم کی فلیش میموری چپس کے ساتھ کام کرنے کے لیے بنایا گیا ہے

1. میں `setup` فنکشن، فلیش اسٹوریج لائبریری سیٹ اپ کرنے کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    یہ اس وقت تک لوپ کرتا ہے جب تک SFUD لائبریری ابتدا نہیں ہو جاتی، پھر تیز رفتار ریڈز فعال کرتا ہے۔ بلٹ اِن فلیش میموری تک Queued Serial Peripheral Interface کے ذریعے رسائی حاصل کی جا سکتی ہے (QSPI)، جو SPI کنٹرولر کی ایک قسم ہے اور پروسیسر کا کم سے کم استعمال کرتے ہوئے قطار کے ذریعے مسلسل رسائی کی سہولت دیتی ہے۔ اس سے فلیش میموری کو پڑھنا اور لکھنا تیز تر ہو جاتا ہے۔

1. میں ایک نئی فائل بنائیں `src` فولڈر اور اس کا نام رکھیں `flash_writer.h`.

1. اس فائل کے شروع میں درج ذیل شامل کریں:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    اس میں کچھ ضروری ہیڈر فائلیں شامل ہیں، جن میں فلیش میموری کے ساتھ کام کرنے کے لیے SFUD لائبریری کی ہیڈر فائل بھی شامل ہے

1. اس نئی ہیڈر فائل میں ایک کلاس متعین کریں جس کا نام ہو `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. کے `private` سیکشن میں درج ذیل کوڈ شامل کریں:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    یہ فلیش میموری میں لکھنے سے پہلے ڈیٹا محفوظ کرنے کے لیے بفر کے چند فیلڈز متعین کرتا ہے۔ اس میں ایک بائٹ اَرے ہے، `_sfudBuffer`، جس میں ڈیٹا لکھا جائے گا، اور اس کے بھرنے پر ڈیٹا فلیش میموری میں لکھ دیا جائے گا۔ `_sfudBufferPos` فیلڈ اس بفر میں لکھنے کی موجودہ جگہ محفوظ کرتا ہے، جبکہ `_sfudBufferWritePos` فلیش میموری میں لکھنے کی جگہ محفوظ کرتا ہے۔ `_flash` فلیش میموری میں لکھنے کے پتے کا ایک پوائنٹر ہے - کچھ مائیکروکنٹرولرز میں فلیش میموری کی متعدد چپس ہوتی ہیں۔

1. درج ذیل میتھڈ شامل کریں `public` اس کلاس کو ابتدا کرنے کے لیے سیکشن:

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

    یہ Wio Terminal کی فلیش میموری کو لکھنے کے لیے ترتیب دیتا ہے، اور فلیش میموری کے گرین سائز کی بنیاد پر بفر سیٹ اپ کرتا ہے۔ یہ ایک `init` میتھڈ ہے، کنسٹرکٹر نہیں، کیونکہ اسے فلیش میموری سیٹ اپ کرنے کے بعد `setup` فنکشن میں کال کرنا ضروری ہے۔

1. درج ذیل کوڈ شامل کریں `public` سیکشن:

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

    یہ کوڈ فلیش اسٹوریج سسٹم میں بائٹس لکھنے کے میتھڈز متعین کرتا ہے۔ یہ فلیش میموری کے درست سائز کے ان میموری بفر میں لکھتا ہے، اور بفر بھرنے پر اسے فلیش میموری میں لکھ دیتا ہے، ساتھ ہی اس جگہ پر موجود پرانا ڈیٹا مٹا دیتا ہے۔ اس میں ایک `flushSfudBuffer` نامکمل بفر لکھنے کے لیے بھی ہے، کیونکہ ریکارڈ کیا جانے والا ڈیٹا گرین سائز کے پورے مضارب میں نہیں ہوگا، اس لیے ڈیٹا کے آخری حصے کو بھی لکھنا ضروری ہے۔

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### کام - آڈیو ریکارڈنگ سیٹ اپ کریں

1. میں ایک نئی فائل بنائیں `src` فولڈر اور اس کا نام رکھیں `config.h`.

1. اس فائل کے شروع میں درج ذیل شامل کریں:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    یہ کوڈ آڈیو ریکارڈنگ کے لیے چند مستقل قدریں سیٹ کرتا ہے۔

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. میں ایک نئی فائل بنائیں `src` فولڈر اور اس کا نام رکھیں `mic.h`.

1. اس فائل کے شروع میں درج ذیل شامل کریں:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    اس میں کچھ ضروری ہیڈر فائلیں شامل ہیں، جن میں `config.h` اور `FlashWriter` ہیڈر فائلیں شامل ہیں۔

1. درج ذیل شامل کریں تاکہ ایک `Mic` کلاس متعین کی جا سکے جو مائیکروفون سے آڈیو ریکارڈ کر سکتی ہے:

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

    اس کلاس میں فی الحال صرف چند فیلڈز ہیں جو یہ ٹریک کرتے ہیں کہ ریکارڈنگ شروع ہوئی ہے یا نہیں، اور آیا ریکارڈنگ استعمال کے لیے تیار ہے۔ جب DMAC سیٹ اپ ہوتا ہے، تو یہ مسلسل میموری بفرز میں لکھتا رہتا ہے، اس لیے `_isRecording` فلیگ طے کرتا ہے کہ ان پر کارروائی کی جائے یا نظر انداز کیا جائے۔ `_isRecordingReady` فلیگ اس وقت سیٹ ہوگا جب مطلوبہ 4 سیکنڈ کی آڈیو ریکارڈ ہو چکی ہوگی۔ `_writer` فیلڈ آڈیو ڈیٹا کو فلیش میموری میں محفوظ کرنے کے لیے استعمال ہوتا ہے۔

    A global variable is then declared for an instance of the `Mic` class.

1. درج ذیل کوڈ شامل کریں `private` کے سیکشن میں `Mic` کلاس:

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

    یہ کوڈ ایک `configureDmaAdc` میتھڈ متعین کرتا ہے جو DMAC کو ترتیب دیتا ہے، اسے ADC سے جوڑتا ہے اور اسے باری باری دو مختلف بفرز بھرنے کے لیے سیٹ کرتا ہے، `_adc_buf_0` اور `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. اس کے نیچے درج ذیل کوڈ شامل کریں:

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

    یہ کوڈ WAV ہیڈر کو ایک ایسی struct کے طور پر متعین کرتا ہے جو میموری کے 44 بائٹس استعمال کرتی ہے۔ یہ اس میں آڈیو فائل کی شرح، سائز اور چینلز کی تعداد کی تفصیلات لکھتا ہے۔ پھر یہ ہیڈر فلیش میموری میں لکھا جاتا ہے

1. اس کوڈ کے نیچے، آڈیو بفرز کارروائی کے لیے تیار ہونے پر کال کیے جانے والے میتھڈ کو متعین کرنے کے لیے درج ذیل شامل کریں:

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

    آڈیو بفرز 16 بٹ انٹیجرز کی اَرے ہیں جن میں ADC سے حاصل کردہ آڈیو ہوتی ہے۔ ADC 12 بٹ غیر دستخط شدہ قدریں واپس کرتا ہے (0-1023)، اس لیے انہیں 16 بٹ دستخط شدہ قدروں میں تبدیل کرنا اور پھر خام بائنری ڈیٹا کے طور پر محفوظ کرنے کے لیے 2 بائٹس میں تبدیل کرنا ضروری ہے۔

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. کے `public` سیکشن میں `Mic` کلاس، درج ذیل کوڈ شامل کریں:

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

    DMAC اس کوڈ کو کال کرے گا تاکہ آپ کے کوڈ کو بفرز پر کارروائی کرنے کی اطلاع دے سکے۔ یہ جانچتا ہے کہ کارروائی کے لیے ڈیٹا موجود ہے یا نہیں، اور متعلقہ بفر کے ساتھ `audioCallback` میتھڈ کو کال کرتا ہے۔

1. کلاس کے باہر، `Mic mic;` اعلان کے بعد، درج ذیل کوڈ شامل کریں:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    کو `DMAC_1_Handler` DMAC اس وقت کال کرے گا جب بفرز کارروائی کے لیے تیار ہوں گے۔ اس فنکشن کو نام سے تلاش کیا جاتا ہے، اس لیے اسے کال کرنے کے لیے صرف اس کا موجود ہونا ضروری ہے۔

1. درج ذیل دو میتھڈز شامل کریں `public` کے `Mic` سیکشن میں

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

    یہ `init` میتھڈ میں `Mic` کلاس کو ابتدا کرنے کا کوڈ ہے۔ یہ میتھڈ Mic پن کے لیے درست وولٹیج سیٹ کرتا ہے، فلیش میموری رائٹر سیٹ اپ کرتا ہے، WAV فائل کا ہیڈر لکھتا ہے اور DMAC ترتیب دیتا ہے۔ `reset` میتھڈ آڈیو ریکارڈ اور استعمال کیے جانے کے بعد فلیش میموری کو ری سیٹ کرتا ہے اور ہیڈر دوبارہ لکھتا ہے۔

### کام - آڈیو ریکارڈ کریں

1. میں `main.cpp` فائل، اور `mic.h` ہیڈر فائل کے لیے ایک include directive شامل کریں:

    ```cpp
    #include "mic.h"
    ```

1. میں `setup` فنکشن، C بٹن کو ابتدا کریں۔ یہ بٹن دبانے پر آڈیو ریکارڈنگ شروع ہوگی اور 4 سیکنڈ تک جاری رہے گی:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. اس کے نیچے، مائیکروفون کو ابتدا کریں، پھر کنسول پر پیغام پرنٹ کریں کہ آڈیو ریکارڈ کرنے کے لیے تیار ہے:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. فنکشن کے اوپر `loop` ریکارڈ شدہ آڈیو پر کارروائی کرنے کے لیے ایک فنکشن متعین کریں۔ فی الحال یہ کچھ نہیں کرتا، لیکن بعد میں اس سبق میں یہ تقریر کو متن میں تبدیل کرنے کے لیے بھیجے گا:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. درج ذیل شامل کریں `loop` فنکشن میں:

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

    یہ کوڈ C بٹن کو چیک کرتا ہے، اور اگر اسے دبایا گیا ہو اور ریکارڈنگ شروع نہ ہوئی ہو، تو `_isRecording` فیلڈ کو `Mic` کلاس کا true پر سیٹ کیا جاتا ہے۔ اس سے `audioCallback` میتھڈ کو `Mic` کلاس کا کام آڈیو محفوظ کرنا ہوگا، یہاں تک کہ 4 سیکنڈ کی ریکارڈنگ مکمل ہو جائے۔ 4 سیکنڈ کی آڈیو ریکارڈ ہونے کے بعد، `_isRecording` فیلڈ false پر سیٹ ہو جاتا ہے، اور `_isRecordingReady` فیلڈ true پر سیٹ ہو جاتا ہے۔ پھر اسے `loop` فنکشن میں چیک کیا جاتا ہے، اور true ہونے پر `processAudio` فنکشن کو کال کیا جاتا ہے، پھر مائیکروفون کلاس کو ری سیٹ کیا جاتا ہے۔

1. یہ کوڈ بنائیں، اسے اپنے Wio Terminal پر اپ لوڈ کریں اور سیریل مانیٹر کے ذریعے آزمائیں۔ C بٹن دبائیں (یعنی بائیں جانب والا، پاور سوئچ کے سب سے قریب بٹن)، اور بولیں۔ 4 سیکنڈ کی آڈیو ریکارڈ ہو جائے گی۔

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 آپ کو یہ کوڈ [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) فولڈر میں مل سکتا ہے۔

😀 آپ کا آڈیو ریکارڈنگ پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
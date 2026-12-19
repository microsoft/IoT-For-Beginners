# অডিও ধারণ - Wio Terminal

পাঠের এই অংশে, আপনি Wio Terminal-এ অডিও ধারণ করার কোড লিখবেন। Wio Terminal-এর ওপরের দিকের একটি বোতাম দিয়ে অডিও ধারণ নিয়ন্ত্রণ করা হবে।

## অডিও ধারণ করার জন্য ডিভাইসটি প্রোগ্রাম করুন

C++ কোড ব্যবহার করে মাইক্রোফোন থেকে অডিও ধারণ করা যায়। Wio Terminal-এ মাত্র 192KB RAM আছে, যা কয়েক সেকেন্ডের বেশি অডিও ধারণ করার জন্য যথেষ্ট নয়। এতে 4MB ফ্ল্যাশ মেমরিও আছে, তাই এটি ব্যবহার করে ধারণ করা অডিও ফ্ল্যাশ মেমরিতে সংরক্ষণ করা যায়।

অন্তর্নির্মিত মাইক্রোফোন একটি অ্যানালগ সংকেত ধারণ করে, যা ডিজিটাল সংকেতে রূপান্তরিত হয় এবং Wio Terminal সেটি ব্যবহার করতে পারে। অডিও ধারণ করার সময়, সঠিক সময়ে ডেটা ধারণ করা দরকার—উদাহরণস্বরূপ, 16KHz-এ অডিও ধারণ করতে হলে প্রতি সেকেন্ডে ঠিক 16,000 বার, প্রতিটি নমুনার মধ্যে সমান ব্যবধানে অডিও ধারণ করতে হবে। আপনার কোড দিয়ে এটি করার পরিবর্তে, আপনি সরাসরি মেমরি অ্যাক্সেস নিয়ন্ত্রক ব্যবহার করতে পারেন (DMAC)। এটি এমন একটি সার্কিট, যা প্রসেসরে চলমান আপনার কোডে বাধা না দিয়ে কোথাও থেকে সংকেত ধারণ করে মেমরিতে লিখতে পারে।

DMA সম্পর্কে আরও পড়ুন [উইকিপিডিয়ার সরাসরি মেমরি অ্যাক্সেস পৃষ্ঠায়](https://wikipedia.org/wiki/Direct_memory_access).

![মাইক্রোফোন থেকে আসা অডিও ADC-তে যায়, তারপর DMAC-এ। এটি একটি বাফারে লেখে। বাফারটি পূর্ণ হলে, সেটি প্রক্রিয়াকরণ করা হয় এবং DMAC দ্বিতীয় বাফারে লেখে](../../../../../translated_images/bn/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC নির্দিষ্ট বিরতিতে ADC থেকে অডিও ধারণ করতে পারে, যেমন 16KHz অডিওর জন্য প্রতি সেকেন্ডে 16,000 বার। এটি ধারণ করা ডেটা আগে থেকে বরাদ্দ করা মেমরি বাফারে লিখতে পারে এবং বাফারটি পূর্ণ হলে প্রক্রিয়াকরণের জন্য আপনার কোডের কাছে উপলভ্য করে। এই মেমরি ব্যবহার করলে অডিও ধারণে বিলম্ব হতে পারে, তবে আপনি একাধিক বাফার সেট আপ করতে পারেন। DMAC বাফার 1-এ লেখে, তারপর সেটি পূর্ণ হলে আপনার কোডকে বাফার 1 প্রক্রিয়া করতে জানায়, আর একই সময়ে DMAC বাফার 2-এ লেখে। বাফার 2 পূর্ণ হলে, এটি আপনার কোডকে জানায় এবং আবার বাফার 1-এ লেখা শুরু করে। এভাবে, প্রতিটি বাফার পূর্ণ হতে যত সময় লাগে তার চেয়ে কম সময়ে আপনি সেটি প্রক্রিয়া করতে পারলে কোনো ডেটা হারাবে না।

প্রতিটি বাফার ধারণ করা হলে, সেটি ফ্ল্যাশ মেমরিতে লেখা যায়। ফ্ল্যাশ মেমরিতে লিখতে নির্দিষ্ট ঠিকানা ব্যবহার করতে হয়; কোথায় এবং কতটা লিখতে হবে তা উল্লেখ করতে হয়, মেমরিতে বাইটের অ্যারে হালনাগাদ করার মতোই। ফ্ল্যাশ মেমরির গ্র্যানুলারিটি থাকে, অর্থাৎ মুছে ফেলা ও লেখার কাজ নির্দিষ্ট আকারের হতে হয় এবং সেই আকারের সঙ্গে ঠিকানার সামঞ্জস্যও থাকতে হয়। উদাহরণস্বরূপ, গ্র্যানুলারিটি যদি 4096 বাইট হয় এবং আপনি 4200 ঠিকানায় মুছে ফেলার অনুরোধ করেন, তাহলে 4096 থেকে 8192 ঠিকানা পর্যন্ত সব ডেটা মুছে যেতে পারে। এর মানে, ফ্ল্যাশ মেমরিতে অডিও ডেটা লেখার সময় সঠিক আকারের খণ্ডে লিখতে হবে।

### কাজ - ফ্ল্যাশ মেমরি কনফিগার করুন

1. PlatformIO ব্যবহার করে একেবারে নতুন Wio Terminal প্রজেক্ট তৈরি করুন। এই প্রজেক্টের নাম দিন `smart-timer`এ কোড যোগ করুন `setup` সিরিয়াল পোর্ট কনফিগার করার ফাংশন।

1. নিম্নলিখিত লাইব্রেরি নির্ভরতাগুলো যোগ করুন `platformio.ini` ফ্ল্যাশ মেমরিতে প্রবেশাধিকার দেওয়ার জন্য ফাইল।

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. ফাইলটি খুলুন `main.cpp` এবং ফ্ল্যাশ মেমরি লাইব্রেরির জন্য নিচের include নির্দেশনাটি ফাইলের শুরুতে যোগ করুন:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD-এর পূর্ণরূপ Serial Flash Universal Driver। এটি সব ধরনের ফ্ল্যাশ মেমরি চিপের সঙ্গে কাজ করার জন্য তৈরি একটি লাইব্রেরি

1. এর `setup` ফাংশনে, ফ্ল্যাশ স্টোরেজ লাইব্রেরি সেট আপ করতে নিচের কোড যোগ করুন:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    এটি SFUD লাইব্রেরি চালু না হওয়া পর্যন্ত লুপ করে, তারপর দ্রুত রিড চালু করে। অন্তর্নির্মিত ফ্ল্যাশ মেমরিতে Queued Serial Peripheral Interface ব্যবহার করে প্রবেশ করা যায় (QSPI)—এটি এক ধরনের SPI কন্ট্রোলার, যা প্রসেসরের খুব কম ব্যবহার করে একটি কিউয়ের মাধ্যমে একটানা প্রবেশাধিকার দেয়। এতে ফ্ল্যাশ মেমরি থেকে পড়া ও তাতে লেখা দ্রুত হয়।

1. ফোল্ডারে `src` একটি নতুন ফাইল তৈরি করুন, যার নাম `flash_writer.h`.

1. এই ফাইলের শুরুতে নিচের কোড যোগ করুন:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    এতে প্রয়োজনীয় কিছু হেডার ফাইল যুক্ত করা হয়েছে, যার মধ্যে ফ্ল্যাশ মেমরির সঙ্গে কাজ করার জন্য SFUD লাইব্রেরির হেডার ফাইলটিও রয়েছে

1. এই নতুন হেডার ফাইলে একটি ক্লাস সংজ্ঞায়িত করুন, যার নাম `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. এর `private` বিভাগে, নিচের কোড যোগ করুন:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    এখানে ফ্ল্যাশ মেমরিতে লেখার আগে ডেটা সংরক্ষণের জন্য ব্যবহৃত বাফারের কিছু ফিল্ড সংজ্ঞায়িত করা হয়েছে। এখানে একটি বাইট অ্যারে আছে, `_sfudBuffer`যাতে ডেটা লেখা হবে; এটি পূর্ণ হলে ডেটা ফ্ল্যাশ মেমরিতে লেখা হয়। `_sfudBufferPos` ফিল্ডটি এই বাফারে লেখার বর্তমান অবস্থান সংরক্ষণ করে, আর `_sfudBufferWritePos` ফ্ল্যাশ মেমরিতে লেখার অবস্থান সংরক্ষণ করে। `_flash` হলো যে ফ্ল্যাশ মেমরিতে লিখতে হবে তার একটি পয়েন্টার—কিছু মাইক্রোকন্ট্রোলারে একাধিক ফ্ল্যাশ মেমরি চিপ থাকে।

1. নিচের মেথডটি যোগ করুন `public` এই ক্লাসটি চালু করার জন্য বিভাগে:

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

    এটি Wio Terminal-এর যে ফ্ল্যাশ মেমরিতে লিখতে হবে তা কনফিগার করে এবং ফ্ল্যাশ মেমরির গ্রেইন সাইজের ভিত্তিতে বাফার সেট আপ করে। এটি একটি `init` মেথড, কনস্ট্রাক্টর নয়, কারণ ফ্ল্যাশ মেমরি সেট আপ করার পরে এটি কল করতে হবে `setup` ফাংশনে।

1. নিচের কোডটি যোগ করুন `public` বিভাগে:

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

    এই কোডে ফ্ল্যাশ স্টোরেজ সিস্টেমে বাইট লেখার মেথডগুলো সংজ্ঞায়িত করা হয়েছে। এটি ফ্ল্যাশ মেমরির উপযুক্ত আকারের ইন-মেমরি বাফারে লেখে; বাফারটি পূর্ণ হলে সেটি ফ্ল্যাশ মেমরিতে লেখা হয় এবং ওই অবস্থানের বিদ্যমান ডেটা মুছে ফেলা হয়। এখানে একটি `flushSfudBuffer` অসম্পূর্ণ বাফার লেখার জন্যও রয়েছে, কারণ ধারণ করা ডেটার পরিমাণ গ্রেইন সাইজের পূর্ণ গুণিতক হবে না; তাই ডেটার শেষ অংশটিও লিখতে হবে।

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### কাজ - অডিও ধারণ সেট আপ করুন

1. ফোল্ডারে `src` একটি নতুন ফাইল তৈরি করুন, যার নাম `config.h`.

1. এই ফাইলের শুরুতে নিচের কোড যোগ করুন:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    এই কোডে অডিও ধারণের জন্য কয়েকটি ধ্রুবক সেট করা হয়েছে।

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. ফোল্ডারে `src` একটি নতুন ফাইল তৈরি করুন, যার নাম `mic.h`.

1. এই ফাইলের শুরুতে নিচের কোড যোগ করুন:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    এতে প্রয়োজনীয় কিছু হেডার ফাইল যুক্ত করা হয়েছে, যার মধ্যে রয়েছে `config.h` এবং `FlashWriter` হেডার ফাইল।

1. একটি সংজ্ঞায়িত করতে নিচের কোড যোগ করুন `Mic` ক্লাস, যা মাইক্রোফোন থেকে অডিও ধারণ করতে পারে:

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

    এই ক্লাসে আপাতত রেকর্ডিং শুরু হয়েছে কি না এবং রেকর্ডিং ব্যবহারের জন্য প্রস্তুত কি না, তা ট্র্যাক করার কয়েকটি ফিল্ড রয়েছে। DMAC সেট আপ হলে এটি একটানা মেমরি বাফারে লেখে, তাই `_isRecording` ফ্ল্যাগটি নির্ধারণ করে, এগুলো প্রক্রিয়া করা হবে নাকি উপেক্ষা করা হবে। `_isRecordingReady` ফ্ল্যাগটি প্রয়োজনীয় 4 সেকেন্ডের অডিও ধারণ হলে সেট করা হবে। `_writer` ফিল্ডটি ফ্ল্যাশ মেমরিতে অডিও ডেটা সংরক্ষণ করতে ব্যবহৃত হয়।

    A global variable is then declared for an instance of the `Mic` class.

1. নিচের কোডটি যোগ করুন `private` এর বিভাগে `Mic` ক্লাস:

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

    এই কোডে একটি `configureDmaAdc` মেথড সংজ্ঞায়িত করা হয়েছে, যা DMAC কনফিগার করে, এটিকে ADC-র সঙ্গে যুক্ত করে এবং দুটি পালাক্রমে ব্যবহৃত বাফার পূরণ করার জন্য সেট করে, `_adc_buf_0` এবং `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. এর নিচে, নিচের কোড যোগ করুন:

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

    এই কোডে WAV হেডারকে এমন একটি struct হিসেবে সংজ্ঞায়িত করা হয়েছে, যা মেমরিতে 44 বাইট জায়গা নেয়। এতে অডিও ফাইলের রেট, আকার এবং চ্যানেলের সংখ্যা সম্পর্কে তথ্য লেখা হয়। এরপর এই হেডারটি ফ্ল্যাশ মেমরিতে লেখা হয়

1. এই কোডের নিচে, অডিও বাফারগুলো প্রক্রিয়াকরণের জন্য প্রস্তুত হলে কল করা হবে এমন একটি মেথড ঘোষণা করতে নিচের কোড যোগ করুন:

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

    অডিও বাফারগুলো হলো ADC থেকে আসা অডিও ধারণ করা 16-বিট পূর্ণসংখ্যার অ্যারে। ADC 12-বিট আনসাইন্ড মান ফেরত দেয় (0-1023)তাই এগুলোকে 16-বিট সাইন্ড মানে রূপান্তর করতে হবে, তারপর কাঁচা বাইনারি ডেটা হিসেবে সংরক্ষণের জন্য 2 বাইটে রূপান্তর করতে হবে।

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. এর `public` বিভাগে `Mic` ক্লাস, নিচের কোড যোগ করুন:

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

    বাফারগুলো প্রক্রিয়া করতে আপনার কোডকে জানাতে DMAC এই কোডটি কল করবে। এটি প্রক্রিয়াকরণের জন্য কোনো ডেটা আছে কি না তা পরীক্ষা করে এবং উপযুক্ত বাফার দিয়ে `audioCallback` মেথডটি কল করে।

1. ক্লাসের বাইরে, `Mic mic;` ঘোষণার পরে, নিচের কোড যোগ করুন:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    -কে `DMAC_1_Handler` বাফারগুলো প্রক্রিয়াকরণের জন্য প্রস্তুত হলে DMAC কল করবে। এই ফাংশনটি নাম দিয়ে খুঁজে বের করা হয়, তাই কল করার জন্য শুধু এটি থাকতে হবে।

1. নিচের দুটি মেথড যোগ করুন `public` এর বিভাগে `Mic` ক্লাস:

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

    এখানে `init` মেথডে `Mic` ক্লাসটি চালু করার কোড রয়েছে। এই মেথডটি Mic পিনের জন্য সঠিক ভোল্টেজ সেট করে, ফ্ল্যাশ মেমরি রাইটার সেট আপ করে, WAV ফাইলের হেডার লেখে এবং DMAC কনফিগার করে। `reset` মেথডটি অডিও ধারণ ও ব্যবহার করার পরে ফ্ল্যাশ মেমরি রিসেট করে এবং হেডারটি আবার লেখে।

### কাজ - অডিও ধারণ করুন

1. ফাইলে `main.cpp` জন্য একটি include নির্দেশনা যোগ করুন `mic.h` হেডার ফাইল:

    ```cpp
    #include "mic.h"
    ```

1. এর `setup` ফাংশনে, C বোতামটি চালু করুন। এই বোতাম চাপলে অডিও ধারণ শুরু হবে এবং 4 সেকেন্ড ধরে চলবে:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. এর নিচে, মাইক্রোফোন চালু করুন, তারপর কনসোলে প্রিন্ট করুন যে অডিও ধারণের জন্য প্রস্তুত:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. এর ওপরে `loop` ফাংশন, ধারণ করা অডিও প্রক্রিয়া করার জন্য একটি ফাংশন সংজ্ঞায়িত করুন। আপাতত এটি কিছুই করে না, তবে পরে এই পাঠে এটি বক্তব্যকে টেক্সটে রূপান্তরের জন্য পাঠাবে:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. নিচের কোডটি যোগ করুন `loop` ফাংশন:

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

    এই কোডটি C বোতাম পরীক্ষা করে; বোতামটি চাপা হলে এবং রেকর্ডিং শুরু না হয়ে থাকলে, `_isRecording` ফিল্ডটি `Mic` ক্লাসের true-তে সেট করা হয়। এর ফলে `audioCallback` মেথডটি `Mic` ক্লাসের 4 সেকেন্ডের অডিও ধারণ না হওয়া পর্যন্ত অডিও সংরক্ষণ করে। 4 সেকেন্ডের অডিও ধারণ হয়ে গেলে, `_isRecording` ফিল্ডটি false-তে সেট হয় এবং `_isRecordingReady` ফিল্ডটি true-তে সেট হয়। এরপর এটি `loop` ফাংশনে পরীক্ষা করা হয়, এবং true হলে `processAudio` ফাংশনটি কল করা হয়, তারপর মাইক্রোফোন ক্লাসটি রিসেট করা হয়।

1. এই কোডটি বিল্ড করুন, আপনার Wio Terminal-এ আপলোড করুন এবং সিরিয়াল মনিটর দিয়ে পরীক্ষা করুন। C বোতাম চাপুন (পাওয়ার সুইচের সবচেয়ে কাছে, বাম পাশের বোতামটি)এবং কথা বলুন। 4 সেকেন্ডের অডিও ধারণ করা হবে।

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 এই কোডটি আপনি খুঁজে পাবেন [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ফোল্ডারে।

😀 আপনার অডিও রেকর্ডিং প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
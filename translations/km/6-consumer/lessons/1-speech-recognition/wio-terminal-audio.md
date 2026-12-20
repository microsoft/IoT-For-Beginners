# ចាប់យកសំឡេង - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីចាប់យកសំឡេងនៅលើ Wio Terminal របស់អ្នក។ ការចាប់យកសំឡេងនឹងត្រូវបានគ្រប់គ្រងដោយប៊ូតុងមួយនៅផ្នែកខាងលើនៃ Wio Terminal។

## កំណត់រចនាសម្ព័ន្ធឧបករណ៍ឱ្យចាប់យកសំឡេង

អ្នកអាចចាប់យកសំឡេងពីមីក្រូហ្វូនដោយប្រើកូដ C++។ Wio Terminal មាន RAM ត្រឹមតែ 192KB ប៉ុណ្ណោះ ដែលមិនគ្រប់គ្រាន់សម្រាប់ចាប់យកសំឡេងលើសពីពីរបីវិនាទីទេ។ វាក៏មានអង្គចងចាំ flash ទំហំ 4MB ផងដែរ ដូច្នេះអាចប្រើវាជំនួសបាន ដោយរក្សាទុកសំឡេងដែលបានចាប់យកទៅក្នុងអង្គចងចាំ flash។

មីក្រូហ្វូនដែលភ្ជាប់មកជាមួយចាប់យកសញ្ញាអាណាឡូក ដែលត្រូវបានបម្លែងទៅជាសញ្ញាឌីជីថលដែល Wio Terminal អាចប្រើបាន។ ពេលចាប់យកសំឡេង ទិន្នន័យត្រូវចាប់យកនៅពេលវេលាត្រឹមត្រូវ ឧទាហរណ៍ ដើម្បីចាប់យកសំឡេងនៅ 16KHz ត្រូវចាប់យកសំឡេងឱ្យបានច្បាស់លាស់ 16,000 ដងក្នុងមួយវិនាទី ដោយមានចន្លោះពេលស្មើគ្នារវាងសំណាកនីមួយៗ។ ជំនួសឱ្យការប្រើកូដរបស់អ្នកដើម្បីធ្វើដូច្នេះ អ្នកអាចប្រើឧបករណ៍បញ្ជាចូលប្រើអង្គចងចាំដោយផ្ទាល់ (DMAC)។ នេះជាសៀគ្វីដែលអាចចាប់យកសញ្ញាពីទីតាំងណាមួយ ហើយសរសេរវាទៅក្នុងអង្គចងចាំ ដោយមិនរំខានដល់កូដដែលកំពុងដំណើរការលើ processor។

✅ ស្វែងយល់បន្ថែមអំពី DMA នៅលើ [ទំព័រ direct memory access នៅ Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![សំឡេងពីមីក្រូហ្វូនទៅកាន់ ADC រួចបន្តទៅ DMAC។ វាសរសេរទៅក្នុងប៊ូហ្វ័រមួយ។ នៅពេលប៊ូហ្វ័រនេះពេញ វាត្រូវបានដំណើរការ ហើយ DMAC សរសេរទៅក្នុងប៊ូហ្វ័រទីពីរ](../../../../../translated_images/km/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC អាចចាប់យកសំឡេងពី ADC នៅចន្លោះពេលថេរ ដូចជា 16,000 ដងក្នុងមួយវិនាទី សម្រាប់សំឡេង 16KHz។ វាអាចសរសេរទិន្នន័យដែលបានចាប់យកនេះទៅក្នុងប៊ូហ្វ័រអង្គចងចាំដែលបានបម្រុងទុកជាមុន ហើយនៅពេលប៊ូហ្វ័រនេះពេញ វាធ្វើឱ្យកូដរបស់អ្នកអាចដំណើរការទិន្នន័យបាន។ ការប្រើអង្គចងចាំនេះអាចពន្យារពេលការចាប់យកសំឡេង ប៉ុន្តែអ្នកអាចកំណត់រចនាសម្ព័ន្ធប៊ូហ្វ័រច្រើន។ DMAC សរសេរទៅប៊ូហ្វ័រ 1 បន្ទាប់មកនៅពេលវាពេញ វាជូនដំណឹងទៅកូដរបស់អ្នកឱ្យដំណើរការប៊ូហ្វ័រ 1 ខណៈពេលដែល DMAC សរសេរទៅប៊ូហ្វ័រ 2។ នៅពេលប៊ូហ្វ័រ 2 ពេញ វាជូនដំណឹងទៅកូដរបស់អ្នក ហើយត្រឡប់ទៅសរសេរទៅប៊ូហ្វ័រ 1 វិញ។ ដូច្នេះ ដរាបណាអ្នកដំណើរការប៊ូហ្វ័រនីមួយៗលឿនជាងពេលដែលត្រូវការដើម្បីបំពេញប៊ូហ្វ័រមួយ អ្នកនឹងមិនបាត់បង់ទិន្នន័យណាមួយឡើយ។

បន្ទាប់ពីចាប់យកទិន្នន័យរបស់ប៊ូហ្វ័រនីមួយៗរួច វាអាចត្រូវបានសរសេរទៅក្នុងអង្គចងចាំ flash។ ការសរសេរទៅក្នុងអង្គចងចាំ flash ត្រូវប្រើអាសយដ្ឋានដែលបានកំណត់ ដោយបញ្ជាក់ទីតាំងដែលត្រូវសរសេរ និងទំហំដែលត្រូវសរសេរ ស្រដៀងនឹងការធ្វើបច្ចុប្បន្នភាពអារេនៃបៃក្នុងអង្គចងចាំ។ អង្គចងចាំ flash មានភាពជាកំណាត់ មានន័យថា ប្រតិបត្តិការលុប និងសរសេរមិនត្រឹមតែត្រូវមានទំហំថេរប៉ុណ្ណោះទេ ប៉ុន្តែត្រូវតម្រឹមទៅនឹងទំហំនោះផងដែរ។ ឧទាហរណ៍ ប្រសិនបើទំហំកំណាត់គឺ 4096 បៃ ហើយអ្នកស្នើសុំលុបនៅអាសយដ្ឋាន 4200 វាអាចលុបទិន្នន័យទាំងអស់ពីអាសយដ្ឋាន 4096 ដល់ 8192។ នេះមានន័យថា នៅពេលអ្នកសរសេរទិន្នន័យសំឡេងទៅក្នុងអង្គចងចាំ flash វាត្រូវតែសរសេរជាកំណាត់ដែលមានទំហំត្រឹមត្រូវ។

### កិច្ចការ - កំណត់រចនាសម្ព័ន្ធអង្គចងចាំ flash

1. បង្កើតគម្រោង Wio Terminal ថ្មីស្រឡាងដោយប្រើ PlatformIO។ ហៅគម្រោងនេះថា `smart-timer`. បន្ថែមកូដនៅក្នុង `setup` មុខងារ ដើម្បីកំណត់រចនាសម្ព័ន្ធច្រកសៀរៀល។

1. បន្ថែមភាពអាស្រ័យរបស់បណ្ណាល័យខាងក្រោមទៅក្នុង `platformio.ini` ឯកសារ ដើម្បីផ្តល់សិទ្ធិចូលប្រើអង្គចងចាំ flash៖

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. បើកឯកសារ `main.cpp` ហើយបន្ថែមសេចក្ដីណែនាំ include ខាងក្រោមសម្រាប់បណ្ណាល័យអង្គចងចាំ flash នៅផ្នែកខាងលើនៃឯកសារ៖

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD ជាអក្សរកាត់របស់ Serial Flash Universal Driver ហើយជាបណ្ណាល័យដែលត្រូវបានរចនាឡើងដើម្បីដំណើរការជាមួយបន្ទះឈីបអង្គចងចាំ flash គ្រប់ប្រភេទ

1. នៅក្នុង `setup` មុខងារ បន្ថែមកូដខាងក្រោមដើម្បីរៀបចំបណ្ណាល័យផ្ទុកទិន្នន័យ flash៖

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    វាធ្វើរង្វិលជុំរហូតដល់បណ្ណាល័យ SFUD ត្រូវបានចាប់ផ្ដើមរួច បន្ទាប់មកបើកការអានល្បឿនលឿន។ អង្គចងចាំ flash ដែលភ្ជាប់មកជាមួយអាចចូលប្រើបានតាមរយៈ Queued Serial Peripheral Interface (QSPI)ដែលជាប្រភេទឧបករណ៍បញ្ជា SPI ដែលអនុញ្ញាតឱ្យចូលប្រើជាបន្តបន្ទាប់តាមរយៈជួររង់ចាំ ដោយប្រើប្រាស់ processor តិចបំផុត។ វាធ្វើឱ្យការអាន និងសរសេរទៅអង្គចងចាំ flash កាន់តែលឿន។

1. បង្កើតឯកសារថ្មីមួយនៅក្នុងថត `src` ដែលមានឈ្មោះថា `flash_writer.h`.

1. បន្ថែមអ្វីខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារនេះ៖

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    វារួមបញ្ចូលឯកសារបឋមកថាមួយចំនួនដែលត្រូវការ រួមទាំងឯកសារបឋមកថារបស់បណ្ណាល័យ SFUD សម្រាប់ធ្វើអន្តរកម្មជាមួយអង្គចងចាំ flash

1. កំណត់ថ្នាក់មួយនៅក្នុងឯកសារបឋមកថាថ្មីនេះ ដែលមានឈ្មោះថា `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. នៅក្នុងផ្នែក `private` បន្ថែមកូដខាងក្រោម៖

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    វាកំណត់វាលមួយចំនួនសម្រាប់ប៊ូហ្វ័រដែលប្រើសម្រាប់រក្សាទុកទិន្នន័យ មុនពេលសរសេរទៅអង្គចងចាំ flash។ មានអារេបៃមួយ `_sfudBuffer`សម្រាប់សរសេរទិន្នន័យ ហើយនៅពេលវាពេញ ទិន្នន័យនឹងត្រូវសរសេរទៅអង្គចងចាំ flash។ វាល `_sfudBufferPos` រក្សាទុកទីតាំងបច្ចុប្បន្នដែលត្រូវសរសេរទៅក្នុងប៊ូហ្វ័រនេះ ហើយ `_sfudBufferWritePos` រក្សាទុកទីតាំងក្នុងអង្គចងចាំ flash ដែលត្រូវសរសេរទៅ។ `_flash` គឺជាទ្រនិចទៅកាន់អង្គចងចាំ flash ដែលត្រូវសរសេរទៅ — microcontroller ខ្លះមានបន្ទះឈីបអង្គចងចាំ flash ច្រើន។

1. បន្ថែម method ខាងក្រោមទៅក្នុងផ្នែក `public` ដើម្បីចាប់ផ្ដើមថ្នាក់នេះ៖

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

    វាកំណត់រចនាសម្ព័ន្ធអង្គចងចាំ flash នៅលើ Wio Terminal សម្រាប់សរសេរទៅ ហើយរៀបចំប៊ូហ្វ័រដោយផ្អែកលើទំហំគ្រាប់ចងចាំរបស់ flash។ វាស្ថិតនៅក្នុង method `init` ជំនួសឱ្យ constructor ព្រោះវាត្រូវហៅបន្ទាប់ពីរៀបចំអង្គចងចាំ flash រួចហើយនៅក្នុង `setup` មុខងារ។

1. បន្ថែមកូដខាងក្រោមទៅក្នុងផ្នែក `public` ៖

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

    កូដនេះកំណត់ methods សម្រាប់សរសេរបៃទៅប្រព័ន្ធផ្ទុកទិន្នន័យ flash។ វាដំណើរការដោយសរសេរទៅក្នុងប៊ូហ្វ័រនៅក្នុងអង្គចងចាំ ដែលមានទំហំសមស្របសម្រាប់អង្គចងចាំ flash ហើយនៅពេលប៊ូហ្វ័រនេះពេញ វាត្រូវបានសរសេរទៅអង្គចងចាំ flash ដោយលុបទិន្នន័យដែលមានស្រាប់នៅទីតាំងនោះ។ ក៏មាន method មួយផងដែរ `flushSfudBuffer` សម្រាប់សរសេរប៊ូហ្វ័រដែលមិនទាន់ពេញ ព្រោះទិន្នន័យដែលកំពុងចាប់យកនឹងមិនមានប្រវែងជាពហុគុណពិតប្រាកដនៃទំហំគ្រាប់ចងចាំទេ ដូច្នេះផ្នែកចុងក្រោយនៃទិន្នន័យត្រូវសរសេរផងដែរ។

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### កិច្ចការ - រៀបចំការចាប់យកសំឡេង

1. បង្កើតឯកសារថ្មីមួយនៅក្នុងថត `src` ដែលមានឈ្មោះថា `config.h`.

1. បន្ថែមអ្វីខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារនេះ៖

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    កូដនេះកំណត់ថេរមួយចំនួនសម្រាប់ការចាប់យកសំឡេង។

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. បង្កើតឯកសារថ្មីមួយនៅក្នុងថត `src` ដែលមានឈ្មោះថា `mic.h`.

1. បន្ថែមអ្វីខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារនេះ៖

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    វារួមបញ្ចូលឯកសារបឋមកថាមួយចំនួនដែលត្រូវការ រួមទាំង `config.h` និង `FlashWriter` ឯកសារបឋមកថា។

1. បន្ថែមអ្វីខាងក្រោម ដើម្បីកំណត់ `Mic` ថ្នាក់ដែលអាចចាប់យកសំឡេងពីមីក្រូហ្វូន៖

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

    បច្ចុប្បន្នថ្នាក់នេះមានតែវាលពីរបីប៉ុណ្ណោះ សម្រាប់តាមដានថាតើការថតបានចាប់ផ្ដើមឬនៅ និងថាតើការថតរួចរាល់សម្រាប់ប្រើឬនៅ។ នៅពេលរៀបចំ DMAC រួច វានឹងសរសេរទៅក្នុងប៊ូហ្វ័រអង្គចងចាំជាបន្តបន្ទាប់ ដូច្នេះទង់ `_isRecording` កំណត់ថាតើប៊ូហ្វ័រទាំងនេះគួរត្រូវបានដំណើរការ ឬមិនអើពើ។ ទង់ `_isRecordingReady` នឹងត្រូវបានកំណត់នៅពេលចាប់យកសំឡេង 4 វិនាទីដែលត្រូវការរួច។ វាល `_writer` ត្រូវបានប្រើដើម្បីរក្សាទុកទិន្នន័យសំឡេងទៅក្នុងអង្គចងចាំ flash។

    A global variable is then declared for an instance of the `Mic` class.

1. បន្ថែមកូដខាងក្រោមទៅក្នុងផ្នែក `private` របស់ថ្នាក់ `Mic` ៖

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

    កូដនេះកំណត់ method មួយឈ្មោះ `configureDmaAdc` ដែលកំណត់រចនាសម្ព័ន្ធ DMAC ដោយភ្ជាប់វាទៅនឹង ADC និងកំណត់ឱ្យវាបំពេញប៊ូហ្វ័រពីរផ្សេងគ្នាឆ្លាស់គ្នា គឺ `_adc_buf_0` និង `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោម៖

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

    កូដនេះកំណត់បឋមកថា WAV ជា struct ដែលប្រើទំហំអង្គចងចាំ 44 បៃ។ វាសរសេរព័ត៌មានអំពីអត្រា ទំហំ និងចំនួនឆានែលរបស់ឯកសារសំឡេង។ បន្ទាប់មកបឋមកថានេះត្រូវបានសរសេរទៅក្នុងអង្គចងចាំ flash

1. នៅខាងក្រោមកូដនេះ បន្ថែមអ្វីខាងក្រោម ដើម្បីប្រកាស method ដែលត្រូវហៅនៅពេលប៊ូហ្វ័រសំឡេងរួចរាល់សម្រាប់ដំណើរការ៖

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

    ប៊ូហ្វ័រសំឡេងជាអារេនៃចំនួនគត់ 16-bit ដែលផ្ទុកសំឡេងពី ADC។ ADC បញ្ជូនតម្លៃគ្មានសញ្ញា 12-bit (0-1023)ដូច្នេះ តម្លៃទាំងនេះត្រូវបម្លែងទៅជាតម្លៃមានសញ្ញា 16-bit ហើយបន្ទាប់មកបម្លែងទៅជាបៃ 2 ដើម្បីរក្សាទុកជាទិន្នន័យគោលពីរដើម។

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. នៅក្នុងផ្នែក `public` របស់ថ្នាក់ `Mic` បន្ថែមកូដខាងក្រោម៖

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

    DMAC នឹងហៅកូដនេះ ដើម្បីប្រាប់កូដរបស់អ្នកឱ្យដំណើរការប៊ូហ្វ័រ។ វាពិនិត្យថាតើមានទិន្នន័យសម្រាប់ដំណើរការឬអត់ ហើយហៅ method `audioCallback` ដោយប្រើប៊ូហ្វ័រដែលត្រូវគ្នា។

1. នៅខាងក្រៅថ្នាក់ បន្ទាប់ពីការប្រកាស `Mic mic;` បន្ថែមកូដខាងក្រោម៖

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    នឹងត្រូវបានហៅដោយ DMAC នៅពេលប៊ូហ្វ័ររួចរាល់សម្រាប់ដំណើរការ។ មុខងារនេះត្រូវបានស្វែងរកតាមឈ្មោះ ដូច្នេះគ្រាន់តែមានវត្តមានដើម្បីឱ្យអាចហៅបាន។ `DMAC_1_Handler` នឹងត្រូវបានហៅដោយ DMAC នៅពេលប៊ូហ្វ័ររួចរាល់សម្រាប់ដំណើរការ។ មុខងារនេះត្រូវបានស្វែងរកតាមឈ្មោះ ដូច្នេះគ្រាន់តែមានវត្តមានដើម្បីឱ្យអាចហៅបាន។

1. បន្ថែម methods ពីរខាងក្រោមទៅក្នុងផ្នែក `public` របស់ថ្នាក់ `Mic` ៖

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

    method `init` មានកូដសម្រាប់ចាប់ផ្ដើមថ្នាក់ `Mic` ។ method នេះកំណត់តង់ស្យុងត្រឹមត្រូវសម្រាប់ pin Mic រៀបចំកម្មវិធីសរសេរទៅអង្គចងចាំ flash សរសេរបឋមកថាឯកសារ WAV និងកំណត់រចនាសម្ព័ន្ធ DMAC។ method `reset` កំណត់អង្គចងចាំ flash ឡើងវិញ ហើយសរសេរបឋមកថាឡើងវិញ បន្ទាប់ពីចាប់យក និងប្រើសំឡេងរួច។

### កិច្ចការ - ចាប់យកសំឡេង

1. នៅក្នុងឯកសារ `main.cpp` បន្ថែមសេចក្ដីណែនាំ include សម្រាប់ `mic.h` ឯកសារបឋមកថា៖

    ```cpp
    #include "mic.h"
    ```

1. នៅក្នុងមុខងារ `setup` ចាប់ផ្ដើមប៊ូតុង C។ ការចាប់យកសំឡេងនឹងចាប់ផ្ដើមនៅពេលចុចប៊ូតុងនេះ ហើយបន្តរយៈពេល 4 វិនាទី៖

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. នៅខាងក្រោមនេះ ចាប់ផ្ដើមមីក្រូហ្វូន បន្ទាប់មកបោះពុម្ពសារទៅកុងសូលថាសំឡេងរួចរាល់សម្រាប់ចាប់យក៖

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. នៅខាងលើមុខងារ `loop` កំណត់មុខងារមួយដើម្បីដំណើរការសំឡេងដែលបានចាប់យក។ សម្រាប់ពេលនេះ វាមិនធ្វើអ្វីទេ ប៉ុន្តែនៅពេលក្រោយក្នុងមេរៀននេះ វានឹងផ្ញើសំឡេងនិយាយទៅបម្លែងជាអត្ថបទ៖

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. បន្ថែមអ្វីខាងក្រោមទៅក្នុងមុខងារ `loop` ៖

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

    កូដនេះពិនិត្យប៊ូតុង C ហើយប្រសិនបើបានចុច និងការថតមិនទាន់ចាប់ផ្ដើមទេ នោះវាល `_isRecording` របស់ថ្នាក់ `Mic` ត្រូវបានកំណត់ជា true។ វានឹងធ្វើឱ្យ method `audioCallback` របស់ថ្នាក់ `Mic` រក្សាទុកសំឡេងរហូតដល់ចាប់យកបាន 4 វិនាទី។ នៅពេលចាប់យកសំឡេង 4 វិនាទីរួច វាល `_isRecording` ត្រូវបានកំណត់ជា false ហើយវាល `_isRecordingReady` ត្រូវបានកំណត់ជា true។ បន្ទាប់មកវាត្រូវបានពិនិត្យនៅក្នុងមុខងារ `loop` ហើយនៅពេលមានតម្លៃ true មុខងារ `processAudio` ត្រូវបានហៅ បន្ទាប់មកថ្នាក់មីក្រូហ្វូនត្រូវបានកំណត់ឡើងវិញ។

1. បង្កើតកូដនេះ បញ្ចូលវាទៅក្នុង Wio Terminal របស់អ្នក ហើយសាកល្បងតាមរយៈ serial monitor។ ចុចប៊ូតុង C (ប៊ូតុងដែលនៅខាងឆ្វេងបំផុត និងនៅជិតកុងតាក់បើកបិទភ្លើងបំផុត)ហើយនិយាយ។ សំឡេងរយៈពេល 4 វិនាទីនឹងត្រូវបានចាប់យក។

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុង [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ថតឯកសារ។

😀 កម្មវិធីថតសំឡេងរបស់អ្នកបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
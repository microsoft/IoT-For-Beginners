# अडियो रेकर्ड गर्नुहोस् - Wio Terminal

यस पाठको यस भागमा, तपाईंले Wio Terminal मा अडियो रेकर्ड गर्न कोड लेख्नुहुनेछ। अडियो रेकर्डिङ Wio Terminal को माथिल्लो भागमा रहेको एउटा बटनद्वारा नियन्त्रित हुनेछ।

## अडियो रेकर्ड गर्न यन्त्रलाई प्रोग्राम गर्नुहोस्

तपाईं C++ कोड प्रयोग गरेर माइक्रोफोनबाट अडियो रेकर्ड गर्न सक्नुहुन्छ। Wio Terminal मा 192KB RAM मात्र छ, जुन केही सेकेन्डभन्दा बढीको अडियो रेकर्ड गर्न पर्याप्त छैन। यसमा 4MB फ्ल्यास मेमोरी पनि छ, त्यसैले यसलाई प्रयोग गरेर रेकर्ड गरिएको अडियो फ्ल्यास मेमोरीमा सुरक्षित गर्न सकिन्छ।

बिल्ट-इन माइक्रोफोनले एनालग सिग्नल रेकर्ड गर्छ, जसलाई Wio Terminal ले प्रयोग गर्न सक्ने डिजिटल सिग्नलमा रूपान्तरण गरिन्छ। अडियो रेकर्ड गर्दा, डेटा सही समयमा रेकर्ड गर्नुपर्छ — उदाहरणका लागि, 16KHz मा अडियो रेकर्ड गर्न, प्रत्येक नमुनाबीच समान अन्तराल राख्दै प्रति सेकेन्ड ठ्याक्कै 16,000 पटक अडियो रेकर्ड गर्नुपर्छ। यो काम गर्न आफ्नो कोड प्रयोग गर्नुको सट्टा, तपाईं प्रत्यक्ष मेमोरी पहुँच नियन्त्रक प्रयोग गर्न सक्नुहुन्छ (DMAC)। यो यस्तो सर्किटरी हो जसले प्रोसेसरमा चलिरहेको तपाईंको कोडलाई बाधा नपुर्‍याई कुनै ठाउँबाट सिग्नल रेकर्ड गरेर मेमोरीमा लेख्न सक्छ।

✅ DMA बारे थप पढ्नुहोस् [विकिपिडियाको प्रत्यक्ष मेमोरी पहुँच पृष्ठमा](https://wikipedia.org/wiki/Direct_memory_access).

![माइकबाट आएको अडियो ADC हुँदै DMAC मा जान्छ। यसले अडियोलाई एउटा बफरमा लेख्छ। यो बफर भरिएपछि, यसको प्रशोधन गरिन्छ र DMAC ले दोस्रो बफरमा लेख्छ](../../../../../translated_images/ne/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC ले ADC बाट निश्चित अन्तरालमा अडियो रेकर्ड गर्न सक्छ, जस्तै 16KHz अडियोका लागि प्रति सेकेन्ड 16,000 पटक। यसले रेकर्ड गरिएको डेटा पहिल्यै छुट्याइएको मेमोरी बफरमा लेख्न सक्छ। बफर भरिएपछि, यसलाई प्रशोधन गर्न तपाईंको कोडका लागि उपलब्ध गराउन सकिन्छ। यो मेमोरी प्रयोग गर्दा अडियो रेकर्ड गर्न ढिलाइ हुन सक्छ, तर तपाईंले धेरै बफरहरू सेटअप गर्न सक्नुहुन्छ। DMAC ले बफर 1 मा लेख्छ, अनि यो भरिएपछि तपाईंको कोडलाई बफर 1 प्रशोधन गर्न सूचित गर्छ, जबकि DMAC ले बफर 2 मा लेखिरहेको हुन्छ। बफर 2 भरिएपछि, यसले तपाईंको कोडलाई सूचित गर्छ र फेरि बफर 1 मा लेख्न थाल्छ। यसरी, प्रत्येक बफर भर्न लाग्ने समयभन्दा कम समयमा तपाईंले त्यसलाई प्रशोधन गर्नुभयो भने, कुनै पनि डेटा हराउने छैन।

प्रत्येक बफर रेकर्ड गरिसकेपछि, त्यसलाई फ्ल्यास मेमोरीमा लेख्न सकिन्छ। फ्ल्यास मेमोरीमा लेख्दा, कहाँ लेख्ने र कति डेटा लेख्ने भनेर निर्दिष्ट गर्दै निश्चित ठेगानाहरू प्रयोग गर्नुपर्छ। यो मेमोरीमा बाइटहरूको एरे अद्यावधिक गर्नेजस्तै हो। फ्ल्यास मेमोरीमा निश्चित आकारका एकाइहरू हुन्छन्, अर्थात् मेटाउने र लेख्ने कार्यहरू निश्चित आकारका हुनुका साथै त्यही आकारअनुसार मिलाइनुपर्छ। उदाहरणका लागि, यदि एकाइको आकार 4096 बाइट हो र तपाईंले ठेगाना 4200 बाट मेटाउन अनुरोध गर्नुभयो भने, यसले ठेगाना 4096 देखि 8192 सम्मको सबै डेटा मेटाउन सक्छ। यसको अर्थ, अडियो डेटा फ्ल्यास मेमोरीमा लेख्दा, त्यसलाई सही आकारका खण्डहरूमा लेख्नुपर्छ।

### कार्य - फ्ल्यास मेमोरी कन्फिगर गर्नुहोस्

1. PlatformIO प्रयोग गरेर नयाँ Wio Terminal परियोजना बनाउनुहोस्। यस परियोजनाको नाम `smart-timer`राख्नुहोस्। `setup` फङ्सनमा सिरियल पोर्ट कन्फिगर गर्न कोड थप्नुहोस्।

1. निम्न लाइब्रेरी निर्भरताहरू `platformio.ini` फाइलमा थप्नुहोस्, ताकि फ्ल्यास मेमोरीमा पहुँच गर्न सकियोस्:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. खोल्नुहोस् `main.cpp` फाइल र यसको सुरुमा फ्ल्यास मेमोरी लाइब्रेरीका लागि निम्न include निर्देशन थप्नुहोस्:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD को पूरा रूप Serial Flash Universal Driver हो। यो सबै फ्ल्यास मेमोरी चिपहरूसँग काम गर्न बनाइएको लाइब्रेरी हो

1. भित्रको `setup` फङ्सनमा, फ्ल्यास स्टोरेज लाइब्रेरी सेटअप गर्न निम्न कोड थप्नुहोस्:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    यसले SFUD लाइब्रेरी प्रारम्भ नभएसम्म लुप चलाउँछ, अनि छिटो पढ्ने सुविधा सक्रिय गर्छ। बिल्ट-इन फ्ल्यास मेमोरीलाई Queued Serial Peripheral Interface (QSPI)प्रयोग गरेर पहुँच गर्न सकिन्छ। यो SPI नियन्त्रकको यस्तो प्रकार हो, जसले प्रोसेसरको न्यूनतम प्रयोगमा क्यूमार्फत निरन्तर पहुँच दिन्छ। यसले फ्ल्यास मेमोरीबाट पढ्न र त्यसमा लेख्न छिटो बनाउँछ।

1. फोल्डरमा नयाँ फाइल `src` नामले बनाउनुहोस् `flash_writer.h`.

1. यस फाइलको सुरुमा निम्न कुरा थप्नुहोस्:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    यसमा फ्ल्यास मेमोरीसँग काम गर्न SFUD लाइब्रेरीको हेडर फाइलसहित आवश्यक केही हेडर फाइलहरू समावेश गरिएका छन्

1. यो नयाँ हेडर फाइलमा `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. नामको क्लास परिभाषित गर्नुहोस् `private` खण्डमा निम्न कोड थप्नुहोस्:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    यसले फ्ल्यास मेमोरीमा लेख्नुअघि डेटा राख्न प्रयोग गरिने बफरका केही फिल्डहरू परिभाषित गर्छ। यसमा बाइट एरे हुन्छ, `_sfudBuffer`मा डेटा लेखिन्छ र यो भरिएपछि डेटा फ्ल्यास मेमोरीमा लेखिन्छ। `_sfudBufferPos` फिल्डले यस बफरमा लेख्नुपर्ने हालको स्थान राख्छ, र `_sfudBufferWritePos` ले फ्ल्यास मेमोरीमा लेख्नुपर्ने स्थान राख्छ। `_flash` लेख्नुपर्ने फ्ल्यास मेमोरीको पोइन्टर हो — केही माइक्रोकन्ट्रोलरमा धेरैवटा फ्ल्यास मेमोरी चिप हुन्छन्।

1. क्लास प्रारम्भ गर्न निम्न मेथड `public` खण्डमा थप्नुहोस्:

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

    यसले Wio Terminal को फ्ल्यास मेमोरीमा लेख्ने व्यवस्था मिलाउँछ र फ्ल्यास मेमोरीको एकाइको आकारअनुसार बफरहरू सेटअप गर्छ। यो `init` मेथड हो, कन्स्ट्रक्टर होइन, किनभने यसलाई फ्ल्यास मेमोरी सेटअप गरिसकेपछि `setup` फङ्सनमा कल गर्नुपर्छ।

1. निम्न कोड `public` खण्डमा थप्नुहोस्:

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

    यो कोडले फ्ल्यास स्टोरेज प्रणालीमा बाइटहरू लेख्ने मेथडहरू परिभाषित गर्छ। यसले फ्ल्यास मेमोरीका लागि सही आकारको इन-मेमोरी बफरमा लेख्छ। बफर भरिएपछि, त्यस स्थानमा भएको कुनै पनि पुरानो डेटा मेटाएर डेटा फ्ल्यास मेमोरीमा लेखिन्छ। यसमा अपूर्ण बफर लेख्ने `flushSfudBuffer` मेथड पनि छ, किनभने रेकर्ड गरिएको डेटा एकाइको आकारको ठ्याक्कै गुणनफल नहुन सक्छ, त्यसैले डेटाको अन्तिम भाग पनि लेख्नुपर्छ।

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### कार्य - अडियो रेकर्डिङ सेटअप गर्नुहोस्

1. फोल्डरमा नयाँ फाइल `src` नामले बनाउनुहोस् `config.h`.

1. यस फाइलको सुरुमा निम्न कुरा थप्नुहोस्:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    यो कोडले अडियो रेकर्डिङका लागि केही स्थिरांकहरू सेटअप गर्छ।

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. फोल्डरमा नयाँ फाइल `src` नामले बनाउनुहोस् `mic.h`.

1. यस फाइलको सुरुमा निम्न कुरा थप्नुहोस्:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    यसमा आवश्यक केही हेडर फाइलहरू समावेश छन्, जसमा `config.h` र `FlashWriter` हेडर फाइलहरू पनि छन्।

1. माइक्रोफोनबाट अडियो रेकर्ड गर्न सक्ने `Mic` क्लास परिभाषित गर्न निम्न कुरा थप्नुहोस्:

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

    यो क्लासमा हाल रेकर्डिङ सुरु भएको छ कि छैन र रेकर्डिङ प्रयोगका लागि तयार छ कि छैन भनेर देखाउने केही फिल्ड मात्र छन्। DMAC सेटअप भएपछि, यसले मेमोरी बफरहरूमा निरन्तर लेखिरहन्छ, त्यसैले `_isRecording` फ्ल्यागले यी बफरहरू प्रशोधन गर्ने कि बेवास्ता गर्ने भनेर निर्धारण गर्छ। आवश्यक 4 सेकेन्डको अडियो रेकर्ड भएपछि `_isRecordingReady` फ्ल्याग सेट गरिन्छ। अडियो डेटा फ्ल्यास मेमोरीमा सुरक्षित गर्न `_writer` फिल्ड प्रयोग गरिन्छ।

    A global variable is then declared for an instance of the `Mic` class.

1. निम्न कोड `private` को `Mic` खण्डमा थप्नुहोस्:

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

    यो कोडले DMAC कन्फिगर गर्ने `configureDmaAdc` मेथड परिभाषित गर्छ। यसले DMAC लाई ADC सँग जोड्छ र पालैपालो प्रयोग हुने दुईवटा फरक बफर भर्न सेट गर्छ, `_adc_buf_0` र `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. यसको तल निम्न कोड थप्नुहोस्:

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

    यो कोडले WAV हेडरलाई 44 बाइट मेमोरी ओगट्ने struct का रूपमा परिभाषित गर्छ। यसमा अडियो फाइलको दर, आकार र च्यानलहरूको सङ्ख्याबारे विवरण लेखिन्छ। त्यसपछि यो हेडर फ्ल्यास मेमोरीमा लेखिन्छ

1. यस कोडको तल, अडियो बफरहरू प्रशोधनका लागि तयार हुँदा कल गरिने मेथड घोषणा गर्न निम्न कुरा थप्नुहोस्:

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

    अडियो बफरहरू ADC बाट आएको अडियो समावेश गर्ने 16-बिट पूर्णाङ्कहरूको एरे हुन्। ADC ले 12-बिट साइन नगरिएका मानहरू दिन्छ (0-1023)त्यसैले तिनलाई 16-बिट साइन गरिएका मानमा रूपान्तरण गर्नुपर्छ, अनि कच्चा बाइनरी डेटाका रूपमा भण्डारण गर्न 2 बाइटमा रूपान्तरण गर्नुपर्छ।

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. को `public` खण्डमा रहेको `Mic` क्लासमा निम्न कोड थप्नुहोस्:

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

    DMAC ले बफरहरू प्रशोधन गर्न तपाईंको कोडलाई सूचित गर्न यो कोड कल गर्छ। यसले प्रशोधन गर्न डेटा छ कि छैन जाँच्छ र उपयुक्त बफरसहित `audioCallback` मेथड कल गर्छ।

1. क्लासको बाहिर, `Mic mic;` घोषणापछि निम्न कोड थप्नुहोस्:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    लाई `DMAC_1_Handler` बफरहरू प्रशोधनका लागि तयार हुँदा DMAC ले कल गर्छ। यो फङ्सन नामका आधारमा फेला पारिन्छ, त्यसैले कल गर्नका लागि यो फङ्सनको अस्तित्व हुनु मात्र आवश्यक छ।

1. निम्न दुईवटा मेथडहरू `public` को `Mic` क्लासको खण्डमा थप्नुहोस्:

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

    ले `init` मेथडमा `Mic` क्लास प्रारम्भ गर्ने कोड हुन्छ। यो मेथडले Mic पिनका लागि सही भोल्टेज सेट गर्छ, फ्ल्यास मेमोरी राइटर सेटअप गर्छ, WAV फाइल हेडर लेख्छ र DMAC कन्फिगर गर्छ। `reset` मेथडले अडियो रेकर्ड गरी प्रयोग गरिसकेपछि फ्ल्यास मेमोरी रिसेट गर्छ र हेडर फेरि लेख्छ।

### कार्य - अडियो रेकर्ड गर्नुहोस्

1. को `main.cpp` फाइलमा, `mic.h` हेडर फाइलका लागि include निर्देशन थप्नुहोस्:

    ```cpp
    #include "mic.h"
    ```

1. को `setup` फङ्सनमा, C बटन प्रारम्भ गर्नुहोस्। यो बटन थिच्दा अडियो रेकर्डिङ सुरु हुनेछ र 4 सेकेन्डसम्म जारी रहनेछ:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. यसको तल, माइक्रोफोन प्रारम्भ गर्नुहोस्, अनि कन्सोलमा अडियो रेकर्ड गर्न तयार भएको सन्देश देखाउनुहोस्:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. को `loop` फङ्सनभन्दा माथि, रेकर्ड गरिएको अडियो प्रशोधन गर्न एउटा फङ्सन परिभाषित गर्नुहोस्। अहिलेका लागि यसले केही गर्दैन, तर यस पाठको पछि यसले वाणीलाई पाठमा रूपान्तरण गर्न पठाउनेछ:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. निम्न कुरा `loop` फङ्सनमा थप्नुहोस्:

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

    यो कोडले C बटन जाँच्छ। यदि यो थिचिएको छ र रेकर्डिङ सुरु भएको छैन भने, `_isRecording` फिल्डको `Mic` क्लासलाई true मा सेट गरिन्छ। यसले `audioCallback` मेथडलाई `Mic` क्लासको 4 सेकेन्डको अडियो रेकर्ड नभएसम्म अडियो भण्डारण गर्न लगाउँछ। 4 सेकेन्डको अडियो रेकर्ड भएपछि, `_isRecording` फिल्डलाई false मा र `_isRecordingReady` फिल्डलाई true मा सेट गरिन्छ। त्यसपछि `loop` फङ्सनमा यो जाँचिन्छ, र true भएमा `processAudio` फङ्सन कल गरिन्छ, अनि माइक क्लास रिसेट गरिन्छ।

1. यो कोड बिल्ड गरी आफ्नो Wio Terminal मा अपलोड गर्नुहोस् र सिरियल मोनिटरबाट परीक्षण गर्नुहोस्। C बटन थिच्नुहोस् (पावर स्विचको सबैभन्दा नजिक, बायाँपट्टि रहेको बटन)र बोल्नुहोस्। 4 सेकेन्डको अडियो रेकर्ड हुनेछ।

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 तपाईंले यो कोड [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको अडियो रेकर्ड गर्ने कार्यक्रम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
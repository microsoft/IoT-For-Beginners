# ऑडिओ कॅप्चर करा - Wio Terminal

या धड्याच्या या भागात, तुम्ही Wio Terminal वर ऑडिओ कॅप्चर करण्यासाठी कोड लिहाल. Wio Terminal च्या वरच्या बाजूला असलेल्या एका बटणाद्वारे ऑडिओ कॅप्चर नियंत्रित केले जाईल.

## ऑडिओ कॅप्चर करण्यासाठी डिव्हाइस प्रोग्राम करा

तुम्ही C++ कोड वापरून मायक्रोफोनमधून ऑडिओ कॅप्चर करू शकता. Wio Terminal मध्ये केवळ 192KB RAM आहे, जी काही सेकंदांपेक्षा जास्त ऑडिओ कॅप्चर करण्यासाठी पुरेशी नाही. त्यात 4MB फ्लॅश मेमरीही आहे, त्यामुळे कॅप्चर केलेला ऑडिओ फ्लॅश मेमरीमध्ये साठवण्यासाठी तिचा वापर करता येतो.

अंगभूत मायक्रोफोन अॅनालॉग सिग्नल कॅप्चर करतो, जो Wio Terminal वापरू शकेल अशा डिजिटल सिग्नलमध्ये रूपांतरित होतो. ऑडिओ कॅप्चर करताना, डेटा योग्य वेळी कॅप्चर करणे आवश्यक असते - उदाहरणार्थ, 16KHz ऑडिओ कॅप्चर करण्यासाठी, ऑडिओ दर सेकंदाला नेमका 16,000 वेळा, प्रत्येक नमुन्यामधील समान अंतर ठेवून कॅप्चर करावा लागतो. हे करण्यासाठी तुमचा कोड वापरण्याऐवजी, तुम्ही डायरेक्ट मेमरी अॅक्सेस कंट्रोलर वापरू शकता (DMAC). ही अशी सर्किटरी आहे जी प्रोसेसरवर चालणाऱ्या तुमच्या कोडमध्ये व्यत्यय न आणता, कुठूनतरी सिग्नल कॅप्चर करून तो मेमरीमध्ये लिहू शकते.

✅ DMA बद्दल अधिक वाचा: [विकिपीडियावरील डायरेक्ट मेमरी अॅक्सेस पृष्ठ](https://wikipedia.org/wiki/Direct_memory_access).

![मायक्रोफोनमधील ऑडिओ ADC कडे आणि नंतर DMAC कडे जातो. तो एका बफरमध्ये लिहिला जातो. हा बफर भरल्यावर त्यावर प्रक्रिया केली जाते आणि DMAC दुसऱ्या बफरमध्ये लिहितो](../../../../../translated_images/mr/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC ADC मधून ठरावीक अंतराने, उदाहरणार्थ 16KHz ऑडिओसाठी दर सेकंदाला 16,000 वेळा, ऑडिओ कॅप्चर करू शकतो. तो हा कॅप्चर केलेला डेटा आधीच राखून ठेवलेल्या मेमरी बफरमध्ये लिहू शकतो. बफर भरल्यावर तो तुमच्या कोडला प्रक्रिया करण्यासाठी उपलब्ध करून देतो. ही मेमरी वापरल्याने ऑडिओ कॅप्चरला विलंब होऊ शकतो, पण तुम्ही अनेक बफर सेट करू शकता. DMAC बफर 1 मध्ये लिहितो; तो भरल्यावर, DMAC बफर 2 मध्ये लिहित असताना, बफर 1 वर प्रक्रिया करण्यासाठी तो तुमच्या कोडला सूचित करतो. बफर 2 भरल्यावर तो तुमच्या कोडला सूचित करतो आणि पुन्हा बफर 1 मध्ये लिहू लागतो. अशा प्रकारे, प्रत्येक बफर भरण्यास लागणाऱ्या वेळेपेक्षा कमी वेळात तुम्ही त्यावर प्रक्रिया केली, तर कोणताही डेटा गमावणार नाही.

प्रत्येक बफर कॅप्चर झाल्यावर तो फ्लॅश मेमरीमध्ये लिहिता येतो. फ्लॅश मेमरीमध्ये लिहिताना ठरवलेले पत्ते वापरावे लागतात; कुठे लिहायचे आणि किती लिहायचे हे निर्दिष्ट करावे लागते. हे मेमरीमधील बाइट्सचा अॅरे अद्ययावत करण्यासारखे आहे. फ्लॅश मेमरीमध्ये ग्रॅन्युलॅरिटी असते; म्हणजे मिटवणे आणि लिहिण्याच्या क्रिया केवळ ठरावीक आकाराच्या नसून, त्या आकाराच्या सीमेशी संरेखितही असाव्या लागतात. उदाहरणार्थ, ग्रॅन्युलॅरिटी 4096 बाइट्स असल्यास आणि तुम्ही 4200 या पत्त्यावरून मिटवण्याची विनंती केली, तर 4096 ते 8192 या पत्त्यांमधील सर्व डेटा मिटवला जाऊ शकतो. याचा अर्थ ऑडिओ डेटा फ्लॅश मेमरीमध्ये लिहिताना तो योग्य आकाराच्या तुकड्यांमध्ये असणे आवश्यक आहे.

### कार्य - फ्लॅश मेमरी कॉन्फिगर करा

1. PlatformIO वापरून एक नवीन Wio Terminal प्रोजेक्ट तयार करा. या प्रोजेक्टला हे नाव द्या `smart-timer`. मध्ये कोड जोडा `setup` सीरियल पोर्ट कॉन्फिगर करण्यासाठी फंक्शन.

1. खालील लायब्ररी अवलंबित्वे जोडा `platformio.ini` फ्लॅश मेमरीचा प्रवेश मिळवण्यासाठी फाइल:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. फाइल उघडा `main.cpp` आणि फाइलच्या सुरुवातीला फ्लॅश मेमरी लायब्ररीसाठी खालील include निर्देश जोडा:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD म्हणजे Serial Flash Universal Driver. ही सर्व फ्लॅश मेमरी चिप्ससोबत काम करण्यासाठी तयार केलेली लायब्ररी आहे

1. मध्ये `setup` फ्लॅश स्टोरेज लायब्ररी सेट अप करण्यासाठी फंक्शनमध्ये खालील कोड जोडा:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    हा कोड SFUD लायब्ररी सुरू होईपर्यंत लूप चालवतो, त्यानंतर फास्ट रीड्स सुरू करतो. अंगभूत फ्लॅश मेमरीचा वापर Queued Serial Peripheral Interface द्वारे करता येतो (QSPI), हा SPI कंट्रोलरचा एक प्रकार आहे. तो प्रोसेसरचा कमीत कमी वापर करून, क्यूद्वारे सतत प्रवेश देतो. त्यामुळे फ्लॅश मेमरी वाचणे आणि लिहिणे जलद होते.

1. मध्ये एक नवीन फाइल तयार करा `src` फोल्डर, तिचे नाव ठेवा `flash_writer.h`.

1. या फाइलच्या सुरुवातीला खालील कोड जोडा:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    यात आवश्यक हेडर फाइल्स समाविष्ट केल्या आहेत. त्यात फ्लॅश मेमरीशी संवाद साधण्यासाठी SFUD लायब्ररीची हेडर फाइलही आहे

1. या नवीन हेडर फाइलमध्ये नावाचा वर्ग परिभाषित करा `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. मधील `private` विभागात खालील कोड जोडा:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    यात फ्लॅश मेमरीमध्ये लिहिण्यापूर्वी डेटा साठवण्यासाठी वापरल्या जाणाऱ्या बफरसाठी काही फील्ड परिभाषित केली आहेत. यात एक बाइट अॅरे आहे, `_sfudBuffer`, ज्यामध्ये डेटा लिहिला जातो. हा भरल्यावर डेटा फ्लॅश मेमरीमध्ये लिहिला जातो. या `_sfudBufferPos` फील्डमध्ये बफरमधील सध्याचे लेखन स्थान साठवले जाते, आणि `_sfudBufferWritePos` फ्लॅश मेमरीमधील लेखन स्थान साठवते. `_flash` हा लिहिण्यासाठी वापरल्या जाणाऱ्या फ्लॅश मेमरीचा पॉइंटर आहे - काही मायक्रोकंट्रोलरमध्ये अनेक फ्लॅश मेमरी चिप्स असतात.

1. खालील मेथड जोडा `public` या वर्गाची सुरुवात करण्यासाठी विभागात:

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

    हे Wio Terminal वरील फ्लॅश मेमरीमध्ये लिहिण्यासाठी कॉन्फिगर करते आणि फ्लॅश मेमरीच्या ग्रेन आकारावर आधारित बफर सेट अप करते. हे `init` मेथड आहे, कन्स्ट्रक्टर नाही; कारण फ्लॅश मेमरी सेट अप झाल्यानंतरच हे कॉल करणे आवश्यक आहे `setup` फंक्शन.

1. खालील कोड जोडा `public` विभाग:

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

    हा कोड फ्लॅश स्टोरेज सिस्टीममध्ये बाइट्स लिहिण्यासाठी मेथड परिभाषित करतो. फ्लॅश मेमरीच्या योग्य आकाराच्या इन-मेमरी बफरमध्ये डेटा लिहिला जातो. बफर भरल्यावर तो फ्लॅश मेमरीमध्ये लिहिला जातो आणि त्या ठिकाणचा आधीचा डेटा मिटवला जातो. अपूर्ण बफर लिहिण्यासाठी एक `flushSfudBuffer` देखील आहे; कारण कॅप्चर केला जाणारा डेटा ग्रेन आकाराच्या पूर्ण पटीत असेलच असे नाही, त्यामुळे डेटाचा शेवटचा भाग लिहिणे आवश्यक असते.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### कार्य - ऑडिओ कॅप्चर सेट अप करा

1. मध्ये एक नवीन फाइल तयार करा `src` फोल्डर, तिचे नाव ठेवा `config.h`.

1. या फाइलच्या सुरुवातीला खालील कोड जोडा:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    हा कोड ऑडिओ कॅप्चरसाठी काही कॉन्स्टंट सेट करतो.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. मध्ये एक नवीन फाइल तयार करा `src` फोल्डर, तिचे नाव ठेवा `mic.h`.

1. या फाइलच्या सुरुवातीला खालील कोड जोडा:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    यात आवश्यक हेडर फाइल्स समाविष्ट केल्या आहेत, त्यात `config.h` आणि `FlashWriter` हेडर फाइल्सचा समावेश आहे.

1. खालील कोड जोडा आणि असा वर्ग परिभाषित करा `Mic` जो मायक्रोफोनमधून ऑडिओ कॅप्चर करू शकेल:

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

    या वर्गात सध्या रेकॉर्डिंग सुरू झाले आहे का आणि रेकॉर्डिंग वापरण्यास तयार आहे का, हे तपासण्यासाठी फक्त दोन फील्ड आहेत. DMAC सेट अप केल्यावर तो सतत मेमरी बफरमध्ये लिहितो; त्यामुळे `_isRecording` फ्लॅगद्वारे त्यावर प्रक्रिया करायची की दुर्लक्ष करायचे हे ठरते. आवश्यक 4 सेकंदांचा ऑडिओ कॅप्चर झाल्यावर `_isRecordingReady` फ्लॅग सेट केला जाईल. ऑडिओ डेटा फ्लॅश मेमरीमध्ये साठवण्यासाठी `_writer` फील्ड वापरले जाते.

    A global variable is then declared for an instance of the `Mic` class.

1. खालील कोड जोडा `private` च्या विभागात `Mic` वर्ग:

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

    हा कोड एक `configureDmaAdc` मेथड परिभाषित करतो. ती DMAC कॉन्फिगर करून त्याला ADC शी जोडते आणि दोन पर्यायी बफरमध्ये डेटा भरण्यासाठी सेट करते, `_adc_buf_0` आणि `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. याच्या खाली, खालील कोड जोडा:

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

    हा कोड WAV हेडरला 44 बाइट मेमरी व्यापणारी struct म्हणून परिभाषित करतो. त्यात ऑडिओ फाइलचा दर, आकार आणि चॅनेलची संख्या यांचा तपशील लिहिला जातो. त्यानंतर हा हेडर फ्लॅश मेमरीमध्ये लिहिला जातो

1. या कोडच्या खाली, ऑडिओ बफरवर प्रक्रिया करण्यासाठी तयार झाल्यावर कॉल केली जाणारी मेथड घोषित करण्यासाठी खालील कोड जोडा:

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

    ऑडिओ बफर हे ADC मधून आलेला ऑडिओ असलेले 16-बिट पूर्णांकांचे अॅरे आहेत. ADC 12-बिट अनसाइन केलेली मूल्ये परत करतो (0-1023), त्यामुळे त्यांचे 16-बिट साइन केलेल्या मूल्यांमध्ये रूपांतर करावे लागते आणि नंतर रॉ बायनरी डेटा म्हणून साठवण्यासाठी त्यांचे 2 बाइट्समध्ये रूपांतर करावे लागते.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. च्या `public` विभागात `Mic` वर्गासाठी खालील कोड जोडा:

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

    बफरवर प्रक्रिया करण्यास सांगण्यासाठी DMAC हा कोड कॉल करेल. प्रक्रिया करण्यासाठी डेटा आहे का ते तो तपासतो आणि संबंधित बफरसह `audioCallback` मेथड कॉल करतो.

1. वर्गाच्या बाहेर, `Mic mic;` घोषणेनंतर खालील कोड जोडा:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    याला `DMAC_1_Handler` बफरवर प्रक्रिया करण्यासाठी तयार झाल्यावर DMAC कॉल करेल. हे फंक्शन नावाने शोधले जाते, त्यामुळे कॉल होण्यासाठी ते फक्त अस्तित्वात असणे आवश्यक आहे.

1. खालील दोन मेथड जोडा `public` च्या `Mic` वर्गातील विभाग:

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

    यातील `init` मेथडमध्ये `Mic` वर्ग सुरू करण्यासाठीचा कोड आहे. ही मेथड Mic पिनसाठी योग्य व्होल्टेज सेट करते, फ्लॅश मेमरी रायटर सेट अप करते, WAV फाइल हेडर लिहिते आणि DMAC कॉन्फिगर करते. ऑडिओ कॅप्चर करून वापरल्यानंतर `reset` मेथड फ्लॅश मेमरी रीसेट करते आणि हेडर पुन्हा लिहिते.

### कार्य - ऑडिओ कॅप्चर करा

1. मध्ये `main.cpp` फाइलमध्ये, साठी include निर्देश जोडा `mic.h` हेडर फाइल:

    ```cpp
    #include "mic.h"
    ```

1. मधील `setup` फंक्शनमध्ये C बटण सुरू करा. हे बटण दाबल्यावर ऑडिओ कॅप्चर सुरू होईल आणि 4 सेकंद सुरू राहील:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. याच्या खाली मायक्रोफोन सुरू करा, त्यानंतर ऑडिओ कॅप्चर करण्यासाठी तयार असल्याचा संदेश कन्सोलवर प्रिंट करा:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. च्या वर `loop` फंक्शन, कॅप्चर केलेल्या ऑडिओवर प्रक्रिया करण्यासाठी फंक्शन परिभाषित करा. सध्या हे काहीही करत नाही; पण या धड्याच्या पुढील भागात ते भाषण मजकुरात रूपांतरित करण्यासाठी पाठवेल:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. खालील कोड जोडा `loop` फंक्शन:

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

    हा कोड C बटण तपासतो. ते दाबले असल्यास आणि रेकॉर्डिंग सुरू झालेले नसल्यास, `_isRecording` फील्डचे `Mic` वर्ग true वर सेट केले जाते. त्यामुळे `audioCallback` मेथड `Mic` वर्गाची ऑडिओ कॅप्चर करून 4 सेकंद पूर्ण होईपर्यंत साठवेल. 4 सेकंदांचा ऑडिओ कॅप्चर झाल्यावर, `_isRecording` फील्ड false वर आणि `_isRecordingReady` फील्ड true वर सेट केले जाते. हे नंतर `loop` फंक्शनमध्ये तपासले जाते आणि true असल्यास `processAudio` फंक्शन कॉल केले जाते; त्यानंतर mic वर्ग रीसेट केला जातो.

1. हा कोड बिल्ड करा, तो तुमच्या Wio Terminal वर अपलोड करा आणि सीरियल मॉनिटरद्वारे तपासा. C बटण दाबा (पॉवर स्विचच्या सर्वात जवळ, डाव्या बाजूला असलेले बटण)आणि बोला. 4 सेकंदांचा ऑडिओ कॅप्चर केला जाईल.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 हा कोड तुम्हाला [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुमचा ऑडिओ रेकॉर्डिंग प्रोग्राम यशस्वी ठरला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
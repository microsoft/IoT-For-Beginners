# ऑडियो कैप्चर करें - Wio Terminal

पाठ के इस भाग में, आप अपने Wio Terminal पर ऑडियो कैप्चर करने के लिए कोड लिखेंगे। ऑडियो कैप्चर को Wio Terminal के ऊपर दिए गए बटनों में से एक द्वारा नियंत्रित किया जाएगा।

## डिवाइस को ऑडियो कैप्चर करने के लिए प्रोग्राम करें

आप C++ कोड का उपयोग करके माइक्रोफ़ोन से ऑडियो कैप्चर कर सकते हैं। Wio Terminal में केवल 192KB RAM है, जो कुछ सेकंड से अधिक ऑडियो कैप्चर करने के लिए पर्याप्त नहीं है। इसमें 4MB फ्लैश मेमोरी भी है, इसलिए इसका उपयोग इसके बजाय किया जा सकता है और कैप्चर किए गए ऑडियो को फ्लैश मेमोरी में सहेजा जा सकता है।

अंतर्निहित माइक्रोफ़ोन एक एनालॉग सिग्नल कैप्चर करता है, जिसे डिजिटल सिग्नल में बदला जाता है जिसका उपयोग Wio Terminal कर सकता है। ऑडियो कैप्चर करते समय, डेटा को सही समय पर कैप्चर करना आवश्यक है—उदाहरण के लिए, 16KHz पर ऑडियो कैप्चर करने के लिए, ऑडियो को हर सेकंड ठीक 16,000 बार, प्रत्येक नमूने के बीच समान अंतराल के साथ कैप्चर करना होगा। ऐसा करने के लिए अपने कोड का उपयोग करने के बजाय, आप डायरेक्ट मेमोरी एक्सेस (DMAC)नियंत्रक का उपयोग कर सकते हैं। यह एक सर्किटरी है जो प्रोसेसर पर चल रहे आपके कोड में बाधा डाले बिना, कहीं से सिग्नल कैप्चर करके उसे मेमोरी में लिख सकती है।

✅ DMA के बारे में और पढ़ें [विकिपीडिया के डायरेक्ट मेमोरी एक्सेस पेज पर](https://wikipedia.org/wiki/Direct_memory_access).

![माइक्रोफ़ोन से ऑडियो ADC में और फिर DMAC में जाता है। यह डेटा को एक बफ़र में लिखता है। जब यह बफ़र भर जाता है, तो इसे प्रोसेस किया जाता है और DMAC दूसरे बफ़र में लिखता है](../../../../../translated_images/hi/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC, ADC से निश्चित अंतराल पर ऑडियो कैप्चर कर सकता है, जैसे 16KHz ऑडियो के लिए प्रति सेकंड 16,000 बार। यह इस कैप्चर किए गए डेटा को पहले से आवंटित मेमोरी बफ़र में लिख सकता है और बफ़र भरने पर उसे आपके कोड के प्रोसेस करने के लिए उपलब्ध करा सकता है। इस मेमोरी का उपयोग करने से ऑडियो कैप्चर में देरी हो सकती है, लेकिन आप कई बफ़र सेट अप कर सकते हैं। DMAC बफ़र 1 में लिखता है, फिर उसके भर जाने पर आपके कोड को बफ़र 1 प्रोसेस करने के लिए सूचित करता है, जबकि DMAC बफ़र 2 में लिखता रहता है। जब बफ़र 2 भर जाता है, तो यह आपके कोड को सूचित करता है और फिर से बफ़र 1 में लिखना शुरू कर देता है। इस तरह, जब तक आप प्रत्येक बफ़र को उसे भरने में लगने वाले समय से कम समय में प्रोसेस करते हैं, तब तक कोई डेटा नहीं खोएगा।

हर बफ़र कैप्चर हो जाने के बाद, उसे फ्लैश मेमोरी में लिखा जा सकता है। फ्लैश मेमोरी में लिखने के लिए निर्धारित एड्रेस का उपयोग करना पड़ता है, जिसमें यह बताया जाता है कि कहाँ और कितना डेटा लिखना है—यह मेमोरी में बाइट्स की ऐरे को अपडेट करने जैसा है। फ्लैश मेमोरी की ग्रैन्युलैरिटी होती है, यानी मिटाने और लिखने की कार्रवाइयाँ न केवल निश्चित आकार की होनी चाहिए, बल्कि उस आकार के अनुरूप संरेखित भी होनी चाहिए। उदाहरण के लिए, यदि ग्रैन्युलैरिटी 4096 बाइट है और आप एड्रेस 4200 पर मिटाने का अनुरोध करते हैं, तो एड्रेस 4096 से 8192 तक का सारा डेटा मिट सकता है। इसका अर्थ है कि ऑडियो डेटा को फ्लैश मेमोरी में लिखते समय, उसे सही आकार के खंडों में लिखना होगा।

### कार्य - फ्लैश मेमोरी कॉन्फ़िगर करें

1. PlatformIO का उपयोग करके बिल्कुल नया Wio Terminal प्रोजेक्ट बनाएँ। इस प्रोजेक्ट का नाम रखें `smart-timer`. `setup` फ़ंक्शन में सीरियल पोर्ट कॉन्फ़िगर करने के लिए कोड जोड़ें।

1. निम्नलिखित लाइब्रेरी निर्भरताएँ जोड़ें `platformio.ini` फ्लैश मेमोरी तक पहुँच उपलब्ध कराने के लिए फ़ाइल में:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. फ़ाइल खोलें `main.cpp` और फ़ाइल के शीर्ष पर फ्लैश मेमोरी लाइब्रेरी के लिए निम्नलिखित include निर्देश जोड़ें:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD का अर्थ Serial Flash Universal Driver है। यह सभी फ्लैश मेमोरी चिप्स के साथ काम करने के लिए बनाई गई लाइब्रेरी है

1. में `setup` फ़ंक्शन में, फ्लैश स्टोरेज लाइब्रेरी सेट अप करने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    यह तब तक चलता है जब तक SFUD लाइब्रेरी प्रारंभ नहीं हो जाती, फिर तेज़ रीड चालू करता है। अंतर्निहित फ्लैश मेमोरी को Queued Serial Peripheral Interface (QSPI)का उपयोग करके एक्सेस किया जा सकता है। यह SPI कंट्रोलर का एक प्रकार है, जो प्रोसेसर का न्यूनतम उपयोग करते हुए क्यू के माध्यम से लगातार एक्सेस की अनुमति देता है। इससे फ्लैश मेमोरी को पढ़ना और लिखना तेज़ हो जाता है।

1. में एक नई फ़ाइल बनाएँ `src` फ़ोल्डर, जिसका नाम रखें `flash_writer.h`.

1. इस फ़ाइल के शीर्ष पर निम्नलिखित जोड़ें:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    इसमें कुछ आवश्यक हेडर फ़ाइलें शामिल हैं, जिनमें फ्लैश मेमोरी के साथ इंटरैक्ट करने के लिए SFUD लाइब्रेरी की हेडर फ़ाइल भी शामिल है

1. इस नई हेडर फ़ाइल में नाम की एक क्लास परिभाषित करें `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. के `private` सेक्शन में, निम्नलिखित कोड जोड़ें:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    यह फ्लैश मेमोरी में लिखने से पहले डेटा संग्रहीत करने के लिए बफ़र के कुछ फ़ील्ड परिभाषित करता है। इसमें एक बाइट ऐरे है, `_sfudBuffer`, जिसमें डेटा लिखा जाएगा। जब यह भर जाता है, तो डेटा फ्लैश मेमोरी में लिख दिया जाता है। `_sfudBufferPos` फ़ील्ड इस बफ़र में लिखने के लिए मौजूदा स्थान को संग्रहीत करता है, और `_sfudBufferWritePos` फ्लैश मेमोरी में लिखने के स्थान को संग्रहीत करता है। `_flash` फ्लैश मेमोरी में लिखने के लिए एक पॉइंटर है—कुछ माइक्रोकंट्रोलर में कई फ्लैश मेमोरी चिप्स होती हैं।

1. निम्नलिखित मेथड जोड़ें `public` इस क्लास को इनिशियलाइज़ करने के लिए सेक्शन में:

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

    यह Wio Terminal की फ्लैश मेमोरी को लिखने के लिए कॉन्फ़िगर करता है और फ्लैश मेमोरी के ग्रेन आकार के आधार पर बफ़र सेट अप करता है। यह एक `init` मेथड है, न कि कंस्ट्रक्टर, क्योंकि इसे फ्लैश मेमोरी सेट अप किए जाने के बाद `setup` फ़ंक्शन में कॉल करना आवश्यक है।

1. निम्नलिखित कोड जोड़ें `public` सेक्शन में:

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

    यह कोड फ्लैश स्टोरेज सिस्टम में बाइट लिखने के मेथड परिभाषित करता है। यह फ्लैश मेमोरी के सही आकार के इन-मेमोरी बफ़र में लिखता है। बफ़र भरने पर इसे फ्लैश मेमोरी में लिखा जाता है और उस स्थान पर मौजूद कोई भी डेटा मिटा दिया जाता है। अधूरे बफ़र को लिखने के लिए एक `flushSfudBuffer` भी है, क्योंकि कैप्चर किया जा रहा डेटा ग्रेन आकार के सटीक गुणजों में नहीं होगा, इसलिए डेटा के अंतिम हिस्से को भी लिखना आवश्यक है।

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### कार्य - ऑडियो कैप्चर सेट अप करें

1. में एक नई फ़ाइल बनाएँ `src` फ़ोल्डर, जिसका नाम रखें `config.h`.

1. इस फ़ाइल के शीर्ष पर निम्नलिखित जोड़ें:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    यह कोड ऑडियो कैप्चर के लिए कुछ कॉन्स्टेंट सेट करता है।

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. में एक नई फ़ाइल बनाएँ `src` फ़ोल्डर, जिसका नाम रखें `mic.h`.

1. इस फ़ाइल के शीर्ष पर निम्नलिखित जोड़ें:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    इसमें कुछ आवश्यक हेडर फ़ाइलें शामिल हैं, जिनमें `config.h` और `FlashWriter` हेडर फ़ाइलें शामिल हैं।

1. एक ऐसा `Mic` क्लास परिभाषित करने के लिए निम्नलिखित जोड़ें, जो माइक्रोफ़ोन से ऑडियो कैप्चर कर सके:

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

    इस क्लास में अभी केवल कुछ फ़ील्ड हैं, जो यह ट्रैक करते हैं कि रिकॉर्डिंग शुरू हुई है या नहीं और रिकॉर्डिंग उपयोग के लिए तैयार है या नहीं। DMAC सेट अप होने पर, यह लगातार मेमोरी बफ़र में लिखता रहता है, इसलिए `_isRecording` फ़्लैग यह तय करता है कि इन्हें प्रोसेस किया जाए या अनदेखा किया जाए। `_isRecordingReady` फ़्लैग तब सेट होगा जब आवश्यक 4 सेकंड का ऑडियो कैप्चर हो जाएगा। `_writer` फ़ील्ड का उपयोग ऑडियो डेटा को फ्लैश मेमोरी में सहेजने के लिए किया जाता है।

    A global variable is then declared for an instance of the `Mic` class.

1. निम्नलिखित कोड जोड़ें `private` के `Mic` क्लास के सेक्शन में:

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

    यह कोड एक `configureDmaAdc` मेथड परिभाषित करता है, जो DMAC को कॉन्फ़िगर करके उसे ADC से जोड़ता है और उसे दो अलग-अलग, बारी-बारी से उपयोग होने वाले बफ़र भरने के लिए सेट करता है, `_adc_buf_0` और `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. इसके नीचे, निम्नलिखित कोड जोड़ें:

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

    यह कोड WAV हेडर को एक ऐसे struct के रूप में परिभाषित करता है जो मेमोरी में 44 बाइट लेता है। इसमें ऑडियो फ़ाइल की दर, आकार और चैनलों की संख्या का विवरण लिखा जाता है। फिर इस हेडर को फ्लैश मेमोरी में लिखा जाता है

1. इस कोड के नीचे, ऑडियो बफ़र प्रोसेस होने के लिए तैयार होने पर कॉल किए जाने वाले मेथड को घोषित करने के लिए निम्नलिखित जोड़ें:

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

    ऑडियो बफ़र 16-बिट पूर्णांकों की ऐरे हैं, जिनमें ADC से प्राप्त ऑडियो होता है। ADC 12-बिट अहस्ताक्षरित मान देता है (0-1023)इसलिए इन्हें 16-बिट हस्ताक्षरित मानों में बदलना होगा, और फिर कच्चे बाइनरी डेटा के रूप में संग्रहीत करने के लिए 2 बाइट में बदलना होगा।

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. के `public` क्लास के `Mic` सेक्शन में, निम्नलिखित कोड जोड़ें:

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

    DMAC इस कोड को आपके कोड को बफ़र प्रोसेस करने के लिए कहने हेतु कॉल करेगा। यह जाँचता है कि प्रोसेस करने के लिए डेटा है या नहीं, और संबंधित बफ़र के साथ `audioCallback` मेथड को कॉल करता है।

1. क्लास के बाहर, `Mic mic;` घोषणा के बाद, निम्नलिखित कोड जोड़ें:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    को `DMAC_1_Handler` DMAC तब कॉल करेगा जब बफ़र प्रोसेस करने के लिए तैयार होंगे। यह फ़ंक्शन नाम से खोजा जाता है, इसलिए इसे कॉल किए जाने के लिए बस इसका मौजूद होना आवश्यक है।

1. निम्नलिखित दो मेथड जोड़ें `public` क्लास के `Mic` सेक्शन में:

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

    यह `init` मेथड में `Mic` क्लास को इनिशियलाइज़ करने का कोड है। यह मेथड Mic पिन के लिए सही वोल्टेज सेट करता है, फ्लैश मेमोरी राइटर सेट अप करता है, WAV फ़ाइल हेडर लिखता है और DMAC कॉन्फ़िगर करता है। `reset` मेथड ऑडियो कैप्चर और उपयोग हो जाने के बाद फ्लैश मेमोरी रीसेट करता है और हेडर को फिर से लिखता है।

### कार्य - ऑडियो कैप्चर करें

1. में `main.cpp` फ़ाइल, और `mic.h` हेडर फ़ाइल के लिए एक include निर्देश जोड़ें:

    ```cpp
    #include "mic.h"
    ```

1. में `setup` फ़ंक्शन, C बटन को इनिशियलाइज़ करें। यह बटन दबाने पर ऑडियो कैप्चर शुरू होगा और 4 सेकंड तक जारी रहेगा:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. इसके नीचे, माइक्रोफ़ोन को इनिशियलाइज़ करें, फिर कंसोल पर प्रिंट करें कि ऑडियो कैप्चर के लिए तैयार है:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. के ऊपर `loop` फ़ंक्शन, कैप्चर किए गए ऑडियो को प्रोसेस करने के लिए एक फ़ंक्शन परिभाषित करें। अभी यह कुछ नहीं करता, लेकिन बाद में इस पाठ में यह वाणी को टेक्स्ट में बदलने के लिए भेजेगा:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. निम्नलिखित जोड़ें `loop` फ़ंक्शन में:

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

    यह कोड C बटन की जाँच करता है। यदि इसे दबाया गया है और रिकॉर्डिंग शुरू नहीं हुई है, तो `_isRecording` फ़ील्ड को `Mic` क्लास का true पर सेट किया जाता है। इससे `audioCallback` मेथड `Mic` क्लास का 4 सेकंड का ऑडियो कैप्चर होने तक ऑडियो संग्रहीत करेगा। 4 सेकंड का ऑडियो कैप्चर हो जाने पर, `_isRecording` फ़ील्ड false पर सेट हो जाता है और `_isRecordingReady` फ़ील्ड true पर सेट हो जाता है। फिर इसकी जाँच `loop` फ़ंक्शन में की जाती है और true होने पर `processAudio` फ़ंक्शन को कॉल किया जाता है, फिर mic क्लास रीसेट किया जाता है।

1. इस कोड को बिल्ड करें, इसे अपने Wio Terminal पर अपलोड करें और सीरियल मॉनिटर के ज़रिए जाँचें। C बटन दबाएँ (बाईं ओर वाला, पावर स्विच के सबसे पास का बटन)और बोलें। 4 सेकंड का ऑडियो कैप्चर किया जाएगा।

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 आप यह कोड [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) फ़ोल्डर में पा सकते हैं।

😀 आपका ऑडियो रिकॉर्डिंग प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
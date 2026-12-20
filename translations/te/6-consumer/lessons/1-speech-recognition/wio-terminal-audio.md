# ఆడియోను క్యాప్చర్ చేయండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, మీ Wio Terminalలో ఆడియోను క్యాప్చర్ చేయడానికి కోడ్ రాస్తారు. Wio Terminal పైభాగంలో ఉన్న బటన్‌లలో ఒకటి ఆడియో క్యాప్చర్‌ను నియంత్రిస్తుంది.

## ఆడియోను క్యాప్చర్ చేయడానికి పరికరాన్ని ప్రోగ్రామ్ చేయండి

C++ కోడ్‌ను ఉపయోగించి మైక్రోఫోన్ నుంచి ఆడియోను క్యాప్చర్ చేయవచ్చు. Wio Terminalలో 192KB RAM మాత్రమే ఉంది; కొన్ని సెకన్ల కంటే ఎక్కువ ఆడియోను క్యాప్చర్ చేయడానికి ఇది సరిపోదు. దీనిలో 4MB ఫ్లాష్ మెమరీ కూడా ఉంది. కాబట్టి క్యాప్చర్ చేసిన ఆడియోను ఫ్లాష్ మెమరీలో సేవ్ చేయడానికి దాన్ని ఉపయోగించవచ్చు.

అంతర్నిర్మిత మైక్రోఫోన్ అనలాగ్ సిగ్నల్‌ను క్యాప్చర్ చేస్తుంది. అది Wio Terminal ఉపయోగించగల డిజిటల్ సిగ్నల్‌గా మార్చబడుతుంది. ఆడియోను క్యాప్చర్ చేసేటప్పుడు, సరైన సమయానికి డేటాను క్యాప్చర్ చేయాలి — ఉదాహరణకు 16KHz వద్ద ఆడియోను క్యాప్చర్ చేయాలంటే, సమాన విరామాలతో ప్రతి సెకనుకు ఖచ్చితంగా 16,000 సార్లు ఆడియోను క్యాప్చర్ చేయాలి. దీన్ని చేయడానికి మీ కోడ్‌ను ఉపయోగించే బదులు, మీరు డైరెక్ట్ మెమరీ యాక్సెస్ కంట్రోలర్‌ను ఉపయోగించవచ్చు (DMAC). ఇది ప్రాసెసర్‌పై నడుస్తున్న మీ కోడ్‌కు అంతరాయం కలిగించకుండా, ఒక చోటు నుంచి సిగ్నల్‌ను క్యాప్చర్ చేసి మెమరీలో రాయగల సర్క్యూట్రీ.

✅ DMA గురించి మరింత చదవండి: [వికీపీడియాలోని డైరెక్ట్ మెమరీ యాక్సెస్ పేజీ](https://wikipedia.org/wiki/Direct_memory_access).

![మైక్ నుంచి వచ్చే ఆడియో ADCకి, ఆ తర్వాత DMACకి వెళ్తుంది. ఇది ఒక బఫర్‌లో రాస్తుంది. ఆ బఫర్ నిండినప్పుడు, దాన్ని ప్రాసెస్ చేస్తుంది; DMAC రెండో బఫర్‌లో రాస్తుంది](../../../../../translated_images/te/dmac-adc-buffers.4509aee49145c90b.webp)

16KHz ఆడియో కోసం సెకనుకు 16,000 సార్లు వంటి స్థిర విరామాల్లో, DMAC ADC నుంచి ఆడియోను క్యాప్చర్ చేయగలదు. క్యాప్చర్ చేసిన ఈ డేటాను ముందుగా కేటాయించిన మెమరీ బఫర్‌లో రాయగలదు. ఆ బఫర్ నిండినప్పుడు, ప్రాసెస్ చేయడానికి మీ కోడ్‌కు అందుబాటులో ఉంచుతుంది. ఈ మెమరీని ఉపయోగించడం వల్ల ఆడియో క్యాప్చర్ ఆలస్యం కావచ్చు, అయితే మీరు అనేక బఫర్‌లను ఏర్పాటు చేయవచ్చు. DMAC బఫర్ 1లో రాస్తుంది; అది నిండినప్పుడు, DMAC బఫర్ 2లో రాస్తుండగా బఫర్ 1ను ప్రాసెస్ చేయమని మీ కోడ్‌కు తెలియజేస్తుంది. బఫర్ 2 నిండినప్పుడు, అది మీ కోడ్‌కు తెలియజేసి, మళ్లీ బఫర్ 1లో రాయడం ప్రారంభిస్తుంది. ఈ విధంగా, ఒక్కో బఫర్ నిండడానికి పట్టే సమయం కంటే తక్కువ సమయంలో మీరు దాన్ని ప్రాసెస్ చేస్తే, ఎలాంటి డేటా కోల్పోరు.

ప్రతి బఫర్ క్యాప్చర్ అయిన తర్వాత, దాన్ని ఫ్లాష్ మెమరీలో రాయవచ్చు. ఫ్లాష్ మెమరీలో రాయడానికి, ఎక్కడ రాయాలి, ఎంత పరిమాణంలో రాయాలి అనే విషయాలను పేర్కొంటూ నిర్దిష్ట చిరునామాలను ఉపయోగించాలి. ఇది మెమరీలోని బైట్‌ల అర్రేను అప్‌డేట్ చేయడాన్ని పోలి ఉంటుంది. ఫ్లాష్ మెమరీకి గ్రాన్యులారిటీ ఉంటుంది. అంటే ఎరేజ్, రైట్ ఆపరేషన్‌లు నిర్దిష్ట పరిమాణంలో ఉండటమే కాకుండా, ఆ పరిమాణానికి అనుగుణంగా సమలేఖనం కావాలి. ఉదాహరణకు, గ్రాన్యులారిటీ 4096 బైట్‌లు అనుకుందాం. మీరు చిరునామా 4200 వద్ద ఎరేజ్ చేయమని అడిగితే, అది చిరునామా 4096 నుంచి 8192 వరకు ఉన్న మొత్తం డేటాను ఎరేజ్ చేయవచ్చు. అంటే ఆడియో డేటాను ఫ్లాష్ మెమరీలో రాసేటప్పుడు, దాన్ని సరైన పరిమాణంలోని భాగాలుగా రాయాలి.

### పని - ఫ్లాష్ మెమరీని కాన్ఫిగర్ చేయండి

1. PlatformIO ఉపయోగించి సరికొత్త Wio Terminal ప్రాజెక్ట్‌ను సృష్టించండి. ఈ ప్రాజెక్ట్‌కు ఈ పేరు పెట్టండి `smart-timer`. లో కోడ్‌ను జోడించి `setup` ఫంక్షన్‌లో సీరియల్ పోర్ట్‌ను కాన్ఫిగర్ చేయండి.

1. కింది లైబ్రరీ డిపెండెన్సీలను `platformio.ini` ఫైల్‌కు జోడించి, ఫ్లాష్ మెమరీని యాక్సెస్ చేయండి:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. ఫైల్‌ను తెరిచి, ఫ్లాష్ మెమరీ లైబ్రరీ కోసం కింది include directiveను ఫైల్ ప్రారంభంలో జోడించండి: `main.cpp` ఫైల్

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD అంటే Serial Flash Universal Driver. ఇది అన్ని ఫ్లాష్ మెమరీ చిప్‌లతో పనిచేయడానికి రూపొందించిన లైబ్రరీ.

1. లో `setup` ఫ్లాష్ స్టోరేజ్ లైబ్రరీని సెటప్ చేయడానికి కింది కోడ్‌ను ఫంక్షన్‌లో జోడించండి:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    ఇది SFUD లైబ్రరీ ప్రారంభమయ్యే వరకు లూప్ చేస్తుంది; ఆ తర్వాత వేగవంతమైన రీడ్‌లను ప్రారంభిస్తుంది. అంతర్నిర్మిత ఫ్లాష్ మెమరీని Queued Serial Peripheral Interfaceను ఉపయోగించి యాక్సెస్ చేయవచ్చు (QSPI), ఇది తక్కువ ప్రాసెసర్ వినియోగంతో క్యూ ద్వారా నిరంతర యాక్సెస్‌ను అనుమతించే ఒక రకమైన SPI కంట్రోలర్. దీని వల్ల ఫ్లాష్ మెమరీ నుంచి చదవడం, దానికి రాయడం వేగంగా జరుగుతుంది.

1. లో కొత్త ఫైల్‌ను సృష్టించి `src` అని పేరు పెట్టండి `flash_writer.h`.

1. ఈ ఫైల్ ప్రారంభంలో కింది వాటిని జోడించండి:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    ఇది ఫ్లాష్ మెమరీతో పనిచేయడానికి SFUD లైబ్రరీ హెడర్ ఫైల్‌తో సహా అవసరమైన కొన్ని హెడర్ ఫైళ్లను చేర్చుతుంది

1. ఈ కొత్త హెడర్ ఫైల్‌లో `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. అనే క్లాస్‌ను నిర్వచించండి `private` విభాగంలో కింది కోడ్‌ను జోడించండి:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    ఫ్లాష్ మెమరీలో రాసే ముందు డేటాను నిల్వ చేయడానికి ఉపయోగించే బఫర్ కోసం ఇవి కొన్ని ఫీల్డ్‌లను నిర్వచిస్తాయి. ఇందులో బైట్ అర్రే ఉంది, `_sfudBuffer`ఇందులో డేటా రాయడానికి; ఇది నిండినప్పుడు, డేటా ఫ్లాష్ మెమరీలో రాయబడుతుంది. `_sfudBufferPos` ఫీల్డ్ ఈ బఫర్‌లో ప్రస్తుతం ఎక్కడ రాయాలో నిల్వ చేస్తుంది; `_sfudBufferWritePos` ఫ్లాష్ మెమరీలో ఎక్కడ రాయాలో నిల్వ చేస్తుంది. `_flash` అనేది రాయాల్సిన ఫ్లాష్ మెమరీకి పాయింటర్ — కొన్ని మైక్రోకంట్రోలర్‌లలో అనేక ఫ్లాష్ మెమరీ చిప్‌లు ఉంటాయి.

1. ఈ క్లాస్‌ను ప్రారంభించడానికి కింది మెథడ్‌ను `public` విభాగానికి జోడించండి:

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

    ఇది Wio Terminalలో రాయాల్సిన ఫ్లాష్ మెమరీని కాన్ఫిగర్ చేసి, ఫ్లాష్ మెమరీ గ్రెయిన్ పరిమాణం ఆధారంగా బఫర్‌లను సెటప్ చేస్తుంది. ఇది `init` ఫంక్షన్‌లో ఫ్లాష్ మెమరీ సెటప్ అయిన తర్వాత పిలవాల్సి ఉంటుంది కాబట్టి, కన్స్ట్రక్టర్‌కు బదులుగా ఒక `setup` మెథడ్.

1. కింది కోడ్‌ను `public` విభాగానికి జోడించండి:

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

    ఫ్లాష్ స్టోరేజ్ సిస్టమ్‌లో బైట్‌లను రాయడానికి అవసరమైన మెథడ్‌లను ఈ కోడ్ నిర్వచిస్తుంది. ఫ్లాష్ మెమరీకి సరైన పరిమాణం ఉన్న ఇన్-మెమరీ బఫర్‌లో రాయడం ద్వారా ఇది పనిచేస్తుంది. బఫర్ నిండినప్పుడు, ఆ స్థానంలో ఉన్న పాత డేటాను ఎరేజ్ చేసి, దాన్ని ఫ్లాష్ మెమరీలో రాస్తుంది. అలాగే, `flushSfudBuffer` అసంపూర్ణ బఫర్‌ను రాయడానికి కూడా ఉంది. ఎందుకంటే క్యాప్చర్ చేసిన డేటా గ్రెయిన్ పరిమాణానికి ఖచ్చితమైన గుణిజాల్లో ఉండదు; అందువల్ల డేటాలోని చివరి భాగాన్ని కూడా రాయాలి.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### పని - ఆడియో క్యాప్చర్‌ను సెటప్ చేయండి

1. లో కొత్త ఫైల్‌ను సృష్టించి `src` అని పేరు పెట్టండి `config.h`.

1. ఈ ఫైల్ ప్రారంభంలో కింది వాటిని జోడించండి:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    ఈ కోడ్ ఆడియో క్యాప్చర్ కోసం కొన్ని స్థిరాంకాలను సెటప్ చేస్తుంది.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. లో కొత్త ఫైల్‌ను సృష్టించి `src` అని పేరు పెట్టండి `mic.h`.

1. ఈ ఫైల్ ప్రారంభంలో కింది వాటిని జోడించండి:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    ఇది అవసరమైన కొన్ని హెడర్ ఫైళ్లను చేర్చుతుంది; వాటిలో `config.h` మరియు `FlashWriter` హెడర్ ఫైళ్లు ఉన్నాయి.

1. క్యాప్చర్ చేయగల `Mic` క్లాస్‌ను నిర్వచించడానికి కింది వాటిని జోడించండి:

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

    రికార్డింగ్ ప్రారంభమైందా, అలాగే రికార్డింగ్ ఉపయోగించడానికి సిద్ధంగా ఉందా అని ట్రాక్ చేయడానికి ఈ క్లాస్‌లో ప్రస్తుతం కొన్ని ఫీల్డ్‌లు మాత్రమే ఉన్నాయి. DMAC సెటప్ అయినప్పుడు, అది మెమరీ బఫర్‌లలో నిరంతరం రాస్తుంది. కాబట్టి `_isRecording` ఫ్లాగ్, వాటిని ప్రాసెస్ చేయాలా లేదా పట్టించుకోకుండా వదిలేయాలా అనేది నిర్ణయిస్తుంది. అవసరమైన 4 సెకన్ల ఆడియో క్యాప్చర్ అయినప్పుడు `_isRecordingReady` ఫ్లాగ్ సెట్ చేయబడుతుంది. `_writer` ఫీల్డ్ ఆడియో డేటాను ఫ్లాష్ మెమరీలో సేవ్ చేయడానికి ఉపయోగించబడుతుంది.

    A global variable is then declared for an instance of the `Mic` class.

1. కింది కోడ్‌ను `private` లోని `Mic` క్లాస్‌లోని విభాగానికి జోడించండి:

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

    ఈ కోడ్ ఒక `configureDmaAdc` మెథడ్‌ను నిర్వచిస్తుంది. ఇది DMACను కాన్ఫిగర్ చేసి, ADCకి కనెక్ట్ చేస్తుంది; అలాగే మారుతూ ఉండే రెండు వేర్వేరు బఫర్‌లను నింపేలా సెటప్ చేస్తుంది, `_adc_buf_0` మరియు `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. దీని కింద, కింది కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ WAV హెడర్‌ను 44 బైట్‌ల మెమరీని ఆక్రమించే structగా నిర్వచిస్తుంది. ఇది ఆడియో ఫైల్ రేట్, పరిమాణం, ఛానెళ్ల సంఖ్య గురించిన వివరాలను దానికి రాస్తుంది. ఆ తర్వాత ఈ హెడర్ ఫ్లాష్ మెమరీలో రాయబడుతుంది

1. ఈ కోడ్ కింద, ఆడియో బఫర్‌లు ప్రాసెస్ చేయడానికి సిద్ధమైనప్పుడు పిలవాల్సిన మెథడ్‌ను ప్రకటించడానికి కింది వాటిని జోడించండి:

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

    ఆడియో బఫర్‌లు ADC నుంచి వచ్చిన ఆడియోను కలిగి ఉన్న 16-బిట్ పూర్ణాంకాల అర్రేలు. ADC 12-బిట్ సంతకం లేని విలువలను అందిస్తుంది (0-1023), కాబట్టి వాటిని 16-బిట్ సంతకం ఉన్న విలువలుగా మార్చి, ఆపై ముడి బైనరీ డేటాగా నిల్వ చేయడానికి 2 బైట్‌లుగా మార్చాలి.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. లోని `public` క్లాస్‌లోని `Mic` విభాగానికి కింది కోడ్‌ను జోడించండి:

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

    బఫర్‌లను ప్రాసెస్ చేయమని మీ కోడ్‌కు తెలియజేయడానికి DMAC ఈ కోడ్‌ను పిలుస్తుంది. ప్రాసెస్ చేయడానికి డేటా ఉందో లేదో ఇది తనిఖీ చేసి, సంబంధిత బఫర్‌తో `audioCallback` మెథడ్‌ను పిలుస్తుంది.

1. క్లాస్ వెలుపల, `Mic mic;` డిక్లరేషన్ తర్వాత, కింది కోడ్‌ను జోడించండి:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ను `DMAC_1_Handler` బఫర్‌లు ప్రాసెస్ చేయడానికి సిద్ధమైనప్పుడు DMAC పిలుస్తుంది. ఈ ఫంక్షన్‌ను పేరుతో గుర్తిస్తారు; కాబట్టి పిలవబడటానికి ఇది ఉనికిలో ఉంటే చాలు.

1. కింది రెండు మెథడ్‌లను `public` క్లాస్‌లోని `Mic` విభాగానికి జోడించండి:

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

    మెథడ్‌లో `init` క్లాస్‌ను ప్రారంభించే కోడ్ ఉంటుంది. ఈ మెథడ్ Mic పిన్‌కు సరైన వోల్టేజ్‌ను సెట్ చేస్తుంది, ఫ్లాష్ మెమరీ రైటర్‌ను సెటప్ చేస్తుంది, WAV ఫైల్ హెడర్‌ను రాస్తుంది, అలాగే DMACను కాన్ఫిగర్ చేస్తుంది. `Mic` ఆడియో క్యాప్చర్ చేసి ఉపయోగించిన తర్వాత, మెథడ్ ఫ్లాష్ మెమరీని రీసెట్ చేసి హెడర్‌ను మళ్లీ రాస్తుంది. `reset` మెథడ్

### పని - ఆడియోను క్యాప్చర్ చేయండి

1. లోని `main.cpp` ఫైల్‌లో, `mic.h` హెడర్ ఫైల్ కోసం include directiveను జోడించండి:

    ```cpp
    #include "mic.h"
    ```

1. లోని `setup` ఫంక్షన్‌లో C బటన్‌ను ప్రారంభించండి. ఈ బటన్‌ను నొక్కినప్పుడు ఆడియో క్యాప్చర్ ప్రారంభమై, 4 సెకన్ల పాటు కొనసాగుతుంది:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. దీని కింద, మైక్రోఫోన్‌ను ప్రారంభించి, ఆడియో క్యాప్చర్ చేయడానికి సిద్ధంగా ఉందని కన్సోల్‌లో ప్రింట్ చేయండి:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. ఫంక్షన్‌కు `loop` పైన, క్యాప్చర్ చేసిన ఆడియోను ప్రాసెస్ చేయడానికి ఒక ఫంక్షన్‌ను నిర్వచించండి. ప్రస్తుతానికి ఇది ఏమీ చేయదు; కానీ ఈ పాఠంలో తర్వాత, మాటలను టెక్స్ట్‌గా మార్చడానికి పంపిస్తుంది:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. కింది వాటిని `loop` ఫంక్షన్‌కు జోడించండి:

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

    ఈ కోడ్ C బటన్‌ను తనిఖీ చేస్తుంది. బటన్ నొక్కి ఉంటే, అలాగే రికార్డింగ్ ప్రారంభం కాకపోతే, `_isRecording` క్లాస్‌లోని `Mic` ఫీల్డ్ trueగా సెట్ చేయబడుతుంది. దీనివల్ల `audioCallback` క్లాస్‌లోని `Mic` మెథడ్, 4 సెకన్ల ఆడియో క్యాప్చర్ అయ్యే వరకు ఆడియోను నిల్వ చేస్తుంది. 4 సెకన్ల ఆడియో క్యాప్చర్ అయిన తర్వాత, `_isRecording` ఫీల్డ్ falseగా, `_isRecordingReady` ఫీల్డ్ trueగా సెట్ చేయబడుతుంది. ఆ తర్వాత దీన్ని `loop` ఫంక్షన్‌లో తనిఖీ చేస్తారు. ఇది true అయినప్పుడు, `processAudio` ఫంక్షన్‌ను పిలిచి, ఆపై మైక్ క్లాస్‌ను రీసెట్ చేస్తారు.

1. ఈ కోడ్‌ను బిల్డ్ చేసి, మీ Wio Terminalకు అప్‌లోడ్ చేసి, సీరియల్ మానిటర్ ద్వారా పరీక్షించండి. C బటన్‌ను నొక్కండి (పవర్ స్విచ్‌కు అత్యంత దగ్గరగా, ఎడమవైపు ఉన్నది)మరియు మాట్లాడండి. 4 సెకన్ల ఆడియో క్యాప్చర్ అవుతుంది.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> ఈ కోడ్‌ను మీరు [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ ఆడియో రికార్డింగ్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
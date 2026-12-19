# ஒலியைப் பதிவுசெய்தல் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் Wio Terminal-இல் ஒலியைப் பதிவுசெய்யக் குறியீட்டை எழுதுவீர்கள். Wio Terminal-இன் மேற்புறத்தில் உள்ள பொத்தான்களில் ஒன்றின் மூலம் ஒலிப் பதிவு கட்டுப்படுத்தப்படும்.

## ஒலியைப் பதிவுசெய்ய சாதனத்தை நிரலாக்குதல்

C++ குறியீட்டைப் பயன்படுத்தி மைக்ரோஃபோனிலிருந்து ஒலியைப் பதிவுசெய்யலாம். Wio Terminal-இல் 192KB RAM மட்டுமே உள்ளது; இரண்டு விநாடிகளுக்கு மேல் ஒலியைப் பதிவுசெய்ய இது போதாது. மேலும், இதில் 4MB flash memory உள்ளது. ஆகவே, பதிவுசெய்த ஒலியை flash memory-இல் சேமித்து, அதைப் பயன்படுத்தலாம்.

உள்ளமைக்கப்பட்ட மைக்ரோஃபோன் ஒரு அனலாக் சிக்னலைப் பதிவுசெய்கிறது; அது Wio Terminal பயன்படுத்தக்கூடிய டிஜிட்டல் சிக்னலாக மாற்றப்படுகிறது. ஒலியைப் பதிவுசெய்யும்போது, சரியான நேர இடைவெளியில் தரவுப் பதிவுசெய்யப்பட வேண்டும். எடுத்துக்காட்டாக, 16KHz ஒலியைப் பதிவுசெய்ய, ஒவ்வொரு மாதிரிக்கும் இடையே சமமான இடைவெளியுடன், ஒவ்வொரு விநாடிக்கும் துல்லியமாக 16,000 முறை ஒலியைப் பதிவுசெய்ய வேண்டும். இதைச் செய்ய உங்கள் குறியீட்டைப் பயன்படுத்துவதற்குப் பதிலாக, நேரடி நினைவக அணுகல் கட்டுப்படுத்தியைப் பயன்படுத்தலாம் (DMAC). இது ஒரு சிக்னலை எங்கிருந்தாவது பதிவுசெய்து, செயலியில் இயங்கும் உங்கள் குறியீட்டிற்கு இடையூறு விளைவிக்காமல் நினைவகத்தில் எழுதக்கூடிய மின்சுற்று அமைப்பாகும்.

DMA பற்றி மேலும் அறிய, [விக்கிப்பீடியாவில் உள்ள நேரடி நினைவக அணுகல் பக்கத்தைப் படிக்கவும்](https://wikipedia.org/wiki/Direct_memory_access).

![மைக்ரோஃபோனிலிருந்து வரும் ஒலி ADC வழியாக DMAC-ஐ அடைகிறது. இது ஒரு இடையகத்தில் எழுதுகிறது. அந்த இடையகம் நிரம்பியதும், அது செயலாக்கப்பட்டு DMAC இரண்டாவது இடையகத்தில் எழுதுகிறது](../../../../../translated_images/ta/dmac-adc-buffers.4509aee49145c90b.webp)

16KHz ஒலிக்காக விநாடிக்கு 16,000 முறை போன்ற நிலையான இடைவெளிகளில், ADC-யிலிருந்து ஒலியை DMAC பதிவுசெய்ய முடியும். பதிவுசெய்யப்பட்ட இந்தத் தரவை முன்கூட்டியே ஒதுக்கப்பட்ட நினைவக இடையகத்தில் எழுதலாம். அது நிரம்பியதும், செயலாக்கத்திற்காக உங்கள் குறியீட்டுக்குக் கிடைக்கச் செய்யலாம். இந்த நினைவகத்தைப் பயன்படுத்துவது ஒலிப் பதிவைத் தாமதப்படுத்தக்கூடும்; ஆனால் பல இடையகங்களை அமைக்கலாம். DMAC இடையகம் 1-இல் எழுதும்; அது நிரம்பியதும், இடையகம் 1-ஐச் செயலாக்குமாறு உங்கள் குறியீட்டுக்கு அறிவிக்கும், அதேவேளையில் DMAC இடையகம் 2-இல் எழுதும். இடையகம் 2 நிரம்பியதும், அது உங்கள் குறியீட்டுக்கு அறிவித்துவிட்டு, மீண்டும் இடையகம் 1-இல் எழுதத் தொடங்கும். ஒவ்வொரு இடையகமும் நிரம்புவதற்கு எடுக்கும் நேரத்திற்குள் அதைச் செயலாக்கினால், எந்தத் தரவையும் இழக்கமாட்டீர்கள்.

ஒவ்வொரு இடையகமும் பதிவுசெய்யப்பட்டதும், அதை flash memory-இல் எழுதலாம். Flash memory-இல் எழுத, எழுத வேண்டிய இடத்தையும் அளவையும் குறிப்பிடும் வரையறுக்கப்பட்ட முகவரிகளைப் பயன்படுத்த வேண்டும்; இது நினைவகத்தில் உள்ள பைட்டுகளின் வரிசையைப் புதுப்பிப்பதைப் போன்றது. Flash memory-க்கு ஒரு அடிப்படை அளவு உண்டு. அதாவது, அழித்தல் மற்றும் எழுதுதல் செயல்பாடுகள் ஒரு குறிப்பிட்ட அளவைக் கொண்டிருப்பதுடன், அந்த அளவின் எல்லைகளுக்கும் பொருந்த வேண்டும். எடுத்துக்காட்டாக, அடிப்படை அளவு 4096 பைட்டுகள் என்றும், முகவரி 4200-இல் அழிக்குமாறு கேட்டால், முகவரி 4096 முதல் 8192 வரையிலான எல்லாத் தரவையும் அழிக்கக்கூடும். எனவே, ஒலித் தரவை flash memory-இல் எழுதும்போது, அதைச் சரியான அளவிலான துண்டுகளாக எழுத வேண்டும்.

### பணி - flash memory-ஐ உள்ளமைத்தல்

1. PlatformIO-ஐப் பயன்படுத்தி முற்றிலும் புதிய Wio Terminal திட்டத்தை உருவாக்கவும். இந்தத் திட்டத்திற்கு `smart-timer`என்று பெயரிடவும். இதில் `setup` செயல்பாட்டில், தொடர் துறைமுகத்தை உள்ளமைக்கும் குறியீட்டைச் சேர்க்கவும்.

1. flash memory-ஐ அணுகுவதற்கான பின்வரும் நூலகச் சார்புகளை `platformio.ini` கோப்பில் சேர்க்கவும்:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. கோப்பைத் திறந்து, flash memory நூலகத்திற்கான பின்வரும் include directive-ஐக் கோப்பின் தொடக்கத்தில் சேர்க்கவும்: `main.cpp` கோப்பு

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD என்பது Serial Flash Universal Driver என்பதன் சுருக்கம்; இது அனைத்து flash memory சில்லுகளுடனும் செயல்பட வடிவமைக்கப்பட்ட ஒரு நூலகமாகும்

1. செயல்பாட்டில், flash சேமிப்பக நூலகத்தை அமைக்கப் பின்வரும் குறியீட்டைச் சேர்க்கவும்: `setup` செயல்பாட்டில், flash சேமிப்பக நூலகத்தை அமைக்கப் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    இது SFUD நூலகம் தொடங்கும் வரை சுழன்று, பின்னர் வேகமான வாசிப்புகளைச் செயல்படுத்துகிறது. உள்ளமைக்கப்பட்ட flash memory-ஐ வரிசைப்படுத்தப்பட்ட புறச்சாதன இடைமுகம் மூலம் அணுகலாம் (QSPI), இது குறைந்தபட்ச செயலி பயன்பாட்டுடன் வரிசை மூலம் தொடர்ச்சியான அணுகலை வழங்கும் SPI கட்டுப்படுத்தியின் ஒரு வகையாகும். இதனால் flash memory-இல் வாசிப்பதும் எழுதுவதும் வேகமாகிறது.

1. கோப்புறையில் ஒரு புதிய கோப்பை உருவாக்கி, அதற்கு `src` என்று பெயரிடவும் `flash_writer.h`.

1. இந்தக் கோப்பின் தொடக்கத்தில் பின்வருவனவற்றைச் சேர்க்கவும்:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    இதில் தேவையான சில தலைப்புக் கோப்புகள் உள்ளடக்கப்படுகின்றன. அவற்றுள் flash memory-உடன் தொடர்புகொள்ளும் SFUD நூலகத்திற்கான தலைப்புக் கோப்பும் அடங்கும்

1. இந்தப் புதிய தலைப்புக் கோப்பில் `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. என்று பெயரிடப்பட்ட ஒரு வகுப்பை வரையறுக்கவும் `private` பிரிவில், பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    flash memory-இல் எழுதுவதற்கு முன் தரவைச் சேமிக்கப் பயன்படுத்தப்படும் இடையகத்திற்கான சில புலங்களை இது வரையறுக்கிறது. தரவை எழுதுவதற்கான ஒரு பைட் வரிசை உள்ளது; `_sfudBuffer`; இது நிரம்பியதும், தரவு flash memory-இல் எழுதப்படும். இதில் `_sfudBufferPos` புலம், இந்த இடையகத்தில் எழுத வேண்டிய தற்போதைய இடத்தைக் குறிக்கிறது; `_sfudBufferWritePos` என்பது flash memory-இல் எழுத வேண்டிய இடத்தைக் குறிக்கிறது. `_flash` என்பது எழுத வேண்டிய flash memory-க்கான சுட்டி ஆகும் - சில மைக்ரோகண்ட்ரோலர்களில் பல flash memory சில்லுகள் இருக்கலாம்.

1. இந்த வகுப்பைத் தொடங்குவதற்காக, `public` பிரிவில் பின்வரும் முறையைச் சேர்க்கவும்:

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

    இது Wio Terminal-இல் எழுத வேண்டிய flash memory-ஐ உள்ளமைத்து, அதன் அடிப்படை அளவைப் பொறுத்து இடையகங்களை அமைக்கிறது. இது `init` செயல்பாடு; இது கன்ஸ்ட்ரக்டருக்குப் பதிலாகப் பயன்படுத்தப்படுகிறது, ஏனெனில் flash memory-ஐ `setup` செயல்பாட்டில் அமைத்த பிறகே இதை அழைக்க வேண்டும்.

1. பின்வரும் குறியீட்டை `public` பிரிவில் சேர்க்கவும்:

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

    இந்தக் குறியீடு, flash சேமிப்பக அமைப்பில் பைட்டுகளை எழுதுவதற்கான முறைகளை வரையறுக்கிறது. Flash memory-க்கு ஏற்ற அளவிலான நினைவக இடையகத்தில் எழுதுவதன் மூலம் இது செயல்படுகிறது. இடையகம் நிரம்பியதும், அந்த இடத்தில் ஏற்கெனவே உள்ள தரவை அழித்து, இடையகத்தின் உள்ளடக்கம் flash memory-இல் எழுதப்படும். முழுமையடையாத இடையகத்தையும் எழுதுவதற்கான ஒரு முறையும் உள்ளது; `flushSfudBuffer` பதிவுசெய்யப்படும் தரவின் அளவு அடிப்படை அளவின் சரியான மடங்காக இருக்காது என்பதால், தரவின் இறுதிப் பகுதியையும் எழுத வேண்டும்.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### பணி - ஒலிப் பதிவை அமைத்தல்

1. கோப்புறையில் ஒரு புதிய கோப்பை உருவாக்கி, அதற்கு `src` என்று பெயரிடவும் `config.h`.

1. இந்தக் கோப்பின் தொடக்கத்தில் பின்வருவனவற்றைச் சேர்க்கவும்:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    இந்தக் குறியீடு ஒலிப் பதிவுக்கான சில மாறிலிகளை அமைக்கிறது.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. கோப்புறையில் ஒரு புதிய கோப்பை உருவாக்கி, அதற்கு `src` என்று பெயரிடவும் `mic.h`.

1. இந்தக் கோப்பின் தொடக்கத்தில் பின்வருவனவற்றைச் சேர்க்கவும்:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    இதில் தேவையான சில தலைப்புக் கோப்புகள் உள்ளடக்கப்படுகின்றன; அவற்றுள் `config.h` மற்றும் `FlashWriter` தலைப்புக் கோப்புகளும் அடங்கும்.

1. மைக்ரோஃபோனிலிருந்து ஒலியைப் பதிவுசெய்யக்கூடிய ஒரு `Mic` வகுப்பை வரையறுக்கப் பின்வருவனவற்றைச் சேர்க்கவும்:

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

    பதிவு தொடங்கியுள்ளதா, மேலும் ஒரு பதிவு பயன்படுத்தத் தயாராக உள்ளதா என்பதைக் கண்காணிக்க, இந்த வகுப்பில் தற்போது இரண்டு புலங்கள் மட்டுமே உள்ளன. DMAC அமைக்கப்பட்டதும், அது தொடர்ந்து நினைவக இடையகங்களில் எழுதும். எனவே, `_isRecording` கொடியானது அவற்றைச் செயலாக்க வேண்டுமா அல்லது புறக்கணிக்க வேண்டுமா என்பதைத் தீர்மானிக்கிறது. தேவையான 4 விநாடி ஒலி பதிவுசெய்யப்பட்டதும், `_isRecordingReady` கொடி அமைக்கப்படும். ஒலித் தரவை flash memory-இல் சேமிக்க `_writer` புலம் பயன்படுத்தப்படுகிறது.

    A global variable is then declared for an instance of the `Mic` class.

1. பின்வரும் குறியீட்டை `private` பிரிவில், `Mic` வகுப்பிற்குள் சேர்க்கவும்:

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

    இந்தக் குறியீடு DMAC-ஐ உள்ளமைக்கும் ஒரு `configureDmaAdc` முறையை வரையறுக்கிறது. இது DMAC-ஐ ADC-யுடன் இணைத்து, மாறிமாறிப் பயன்படுத்தப்படும் இரண்டு இடையகங்களிலும் தரவை நிரப்புமாறு அமைக்கிறது; அவை `_adc_buf_0` மற்றும் `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. இதற்குக் கீழே, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு WAV தலைப்பை 44 பைட் நினைவகத்தைப் பயன்படுத்தும் கட்டமைப்பாக வரையறுக்கிறது. ஒலி கோப்பின் வீதம், அளவு மற்றும் சேனல்களின் எண்ணிக்கை பற்றிய விவரங்களை அதில் எழுதுகிறது. பின்னர் இந்தத் தலைப்பு flash memory-இல் எழுதப்படும்

1. இந்தக் குறியீட்டிற்குக் கீழே, ஒலியிடையகங்கள் செயலாக்கத்திற்குத் தயாரானதும் அழைக்கப்பட வேண்டிய ஒரு முறையை அறிவிக்கப் பின்வருவனவற்றைச் சேர்க்கவும்:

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

    ஒலியிடையகங்கள், ADC-யிலிருந்து வரும் ஒலியைக் கொண்ட 16-பிட் முழு எண் வரிசைகள் ஆகும். ADC 12-பிட் குறியற்ற மதிப்புகளைத் தருகிறது (0-1023), எனவே அவற்றை 16-பிட் குறியிட்ட மதிப்புகளாகவும், பின்னர் மூல இருமத் தரவாகச் சேமிப்பதற்காக 2 பைட்டுகளாகவும் மாற்ற வேண்டும்.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. பிரிவில், `public` வகுப்பிற்குள், `Mic` பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இடையகங்களைச் செயலாக்குமாறு உங்கள் குறியீட்டுக்குத் தெரிவிக்க DMAC இந்தக் குறியீட்டை அழைக்கும். செயலாக்க வேண்டிய தரவு உள்ளதா எனச் சரிபார்த்து, தொடர்புடைய இடையகத்துடன் `audioCallback` முறையை அழைக்கிறது.

1. வகுப்பிற்கு வெளியே, `Mic mic;` அறிவிப்புக்குப் பிறகு, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    என்பது `DMAC_1_Handler` இடையகங்கள் செயலாக்கத்திற்குத் தயாரானதும் DMAC-ஆல் அழைக்கப்படும். இந்தச் செயல்பாடு பெயரைக் கொண்டு கண்டறியப்படுவதால், அழைக்கப்படுவதற்கு அது வரையறுக்கப்பட்டிருந்தால் போதும்.

1. பின்வரும் இரண்டு முறைகளை `public` பிரிவில், `Mic` வகுப்பிற்குள் சேர்க்கவும்:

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

    முறையில், `init` வகுப்பைத் தொடங்குவதற்கான குறியீடு உள்ளது. இந்த முறை மைக் பினுக்கான சரியான மின்னழுத்தத்தை அமைக்கிறது, flash memory எழுத்தியை அமைக்கிறது, WAV கோப்புத் தலைப்பை எழுதுகிறது, மேலும் DMAC-ஐ உள்ளமைக்கிறது. `Mic` முறையானது, ஒலி பதிவுசெய்யப்பட்டுப் பயன்படுத்தப்பட்ட பிறகு flash memory-ஐ மீட்டமைத்து, தலைப்பை மீண்டும் எழுதுகிறது. `reset` முறை

### பணி - ஒலியைப் பதிவுசெய்தல்

1. கோப்பில், `main.cpp` க்கான include directive-ஐயும் `mic.h` தலைப்புக் கோப்பையும் சேர்க்கவும்:

    ```cpp
    #include "mic.h"
    ```

1. செயல்பாட்டில், C பொத்தானைத் தொடங்கிவைக்கவும். இந்தப் பொத்தானை அழுத்தும்போது ஒலிப் பதிவு தொடங்கி, 4 விநாடிகள் தொடரும்: `setup` செயல்பாட்டில், C பொத்தானைத் தொடங்கிவைக்கவும். இந்தப் பொத்தானை அழுத்தும்போது ஒலிப் பதிவு தொடங்கி, 4 விநாடிகள் தொடரும்:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. இதற்குக் கீழே, மைக்ரோஃபோனைத் தொடங்கிவைத்து, ஒலியைப் பதிவுசெய்யத் தயாராக இருப்பதாக கன்சோலில் அச்சிடவும்:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. செயல்பாட்டிற்கு மேலே, `loop` பதிவுசெய்யப்பட்ட ஒலியைச் செயலாக்க ஒரு செயல்பாட்டை வரையறுக்கவும். இப்போதைக்கு இது எதையும் செய்யாது; ஆனால் பாடத்தின் பிற்பகுதியில், பேச்சை உரையாக மாற்றுவதற்காக அனுப்பும்:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. பின்வருவனவற்றை `loop` செயல்பாட்டில் சேர்க்கவும்:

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

    இந்தக் குறியீடு C பொத்தானைச் சரிபார்க்கிறது. அதை அழுத்தியிருந்தும் பதிவு தொடங்கவில்லை என்றால், `_isRecording` புலம் `Mic` வகுப்பில் true என அமைக்கப்படும். இதனால் `audioCallback` முறையானது `Mic` வகுப்பில் ஒலியைப் பதிவு செய்து, 4 விநாடி ஒலி பதிவுசெய்யப்படும் வரை சேமிக்கும். 4 விநாடி ஒலி பதிவுசெய்யப்பட்டதும், `_isRecording` புலம் false எனவும், `_isRecordingReady` புலம் true எனவும் அமைக்கப்படும். இதை `loop` செயல்பாட்டில் சரிபார்க்கும்; அது true என இருந்தால், `processAudio` செயல்பாடு அழைக்கப்படும், பின்னர் மைக் வகுப்பு மீட்டமைக்கப்படும்.

1. இந்தக் குறியீட்டை உருவாக்கி, உங்கள் Wio Terminal-இல் பதிவேற்றி, தொடர் கண்காணிப்பி மூலம் சோதித்துப் பாருங்கள். C பொத்தானை அழுத்தவும் (அதாவது, மின்சக்தி சுவிட்சுக்கு மிக அருகில், இடது பக்கத்தில் இருப்பது), பிறகு பேசவும். 4 விநாடி ஒலி பதிவுசெய்யப்படும்.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 இந்தக் குறியீட்டை [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் ஒலிப்பதிவு நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
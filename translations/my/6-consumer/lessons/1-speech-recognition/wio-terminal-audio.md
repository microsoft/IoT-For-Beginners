# အသံဖမ်းယူခြင်း - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် Wio Terminal ပေါ်တွင် အသံဖမ်းယူရန် ကုဒ်ရေးသားရမည်။ အသံဖမ်းယူခြင်းကို Wio Terminal ၏အပေါ်ဘက်ရှိ ခလုတ်တစ်ခုဖြင့် ထိန်းချုပ်မည်။

## အသံဖမ်းယူရန် စက်ကို ပရိုဂရမ်ရေးပါ

C++ ကုဒ်ကို အသုံးပြုပြီး မိုက်ခရိုဖုန်းမှ အသံဖမ်းယူနိုင်သည်။ Wio Terminal တွင် RAM 192KB သာရှိသောကြောင့် စက္ကန့်အနည်းငယ်ထက်ပိုသော အသံကို ဖမ်းယူရန် မလုံလောက်ပါ။ Flash memory 4MB လည်းပါရှိသဖြင့် ၎င်းကို အသုံးပြုကာ ဖမ်းယူထားသောအသံကို flash memory ထဲသို့ သိမ်းဆည်းနိုင်သည်။

တပ်ဆင်ထားသော မိုက်ခရိုဖုန်းသည် analog signal ကိုဖမ်းယူပြီး Wio Terminal အသုံးပြုနိုင်သော digital signal အဖြစ် ပြောင်းလဲပေးသည်။ အသံဖမ်းယူသောအခါ ဒေတာကို အချိန်မှန်ကန်စွာ ဖမ်းယူရန် လိုအပ်သည်။ ဥပမာ 16KHz ဖြင့် အသံဖမ်းယူရန် တစ်စက္ကန့်လျှင် အတိအကျ 16,000 ကြိမ်၊ နမူနာတစ်ခုနှင့်တစ်ခုအကြား တူညီသောအချိန်ခြားနားချက်ဖြင့် ဖမ်းယူရမည်။ ဤအလုပ်ကို သင့်ကုဒ်ဖြင့် လုပ်ဆောင်မည့်အစား direct memory access controller ကို အသုံးပြုနိုင်သည် (DMAC)။ ၎င်းသည် ပရိုဆက်ဆာပေါ်တွင် လုပ်ဆောင်နေသော ကုဒ်ကို မနှောင့်ယှက်ဘဲ တစ်နေရာမှ signal ကိုဖမ်းယူပြီး memory ထဲသို့ ရေးသားနိုင်သည့် ဆားကစ်ဖြစ်သည်။

✅ DMA အကြောင်း ပိုမိုဖတ်ရှုရန် [Wikipedia ရှိ direct memory access စာမျက်နှာကို ကြည့်ပါ](https://wikipedia.org/wiki/Direct_memory_access).

![မိုက်ခရိုဖုန်းမှ အသံသည် ADC သို့ရောက်ပြီးနောက် DMAC သို့ရောက်သည်။ ၎င်းသည် buffer တစ်ခုထဲသို့ ရေးသားသည်။ ဤ buffer ပြည့်သွားသောအခါ ၎င်းကို စီမံလုပ်ဆောင်ပြီး DMAC သည် ဒုတိယ buffer ထဲသို့ ရေးသားသည်](../../../../../translated_images/my/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC သည် ADC မှ အသံကို 16KHz အသံအတွက် တစ်စက္ကန့်လျှင် 16,000 ကြိမ်ကဲ့သို့ သတ်မှတ်ထားသော အချိန်ခြားနားချက်များဖြင့် ဖမ်းယူနိုင်သည်။ ဖမ်းယူထားသောဒေတာကို ကြိုတင်သတ်မှတ်ထားသော memory buffer ထဲသို့ ရေးသားနိုင်ပြီး ၎င်းပြည့်သွားသောအခါ သင့်ကုဒ်က စီမံလုပ်ဆောင်နိုင်ရန် အသင့်ပြုလုပ်ပေးသည်။ ဤ memory ကို အသုံးပြုခြင်းဖြင့် အသံဖမ်းယူမှု နှောင့်နှေးနိုင်သော်လည်း buffer အများအပြားကို သတ်မှတ်နိုင်သည်။ DMAC သည် buffer 1 ထဲသို့ ရေးသားပြီး ၎င်းပြည့်သွားသောအခါ buffer 1 ကို စီမံလုပ်ဆောင်ရန် သင့်ကုဒ်ကို အသိပေးကာ DMAC သည် buffer 2 ထဲသို့ ရေးသားသည်။ Buffer 2 ပြည့်သွားသောအခါ သင့်ကုဒ်ကို အသိပေးပြီး buffer 1 ထဲသို့ ပြန်လည်ရေးသားသည်။ ထို့ကြောင့် buffer တစ်ခု ပြည့်ရန်ကြာချိန်ထက်နည်းသော အချိန်အတွင်း buffer တစ်ခုစီကို စီမံလုပ်ဆောင်နိုင်သရွေ့ ဒေတာတစ်ခုမျှ ဆုံးရှုံးမည်မဟုတ်ပါ။

Buffer တစ်ခုစီကို ဖမ်းယူပြီးသောအခါ flash memory ထဲသို့ ရေးသားနိုင်သည်။ Flash memory ထဲသို့ ရေးသားရာတွင် သတ်မှတ်ထားသော လိပ်စာများကို အသုံးပြုရပြီး မည်သည့်နေရာတွင် ရေးသားမည်၊ မည်မျှအရွယ်အစား ရေးသားမည်ကို သတ်မှတ်ရသည်။ ၎င်းသည် memory ထဲရှိ byte array ကို ပြင်ဆင်ခြင်းနှင့် ဆင်တူသည်။ Flash memory တွင် granularity ရှိသောကြောင့် ဖျက်ခြင်းနှင့် ရေးသားခြင်းလုပ်ငန်းများသည် သတ်မှတ်ထားသော အရွယ်အစားဖြစ်ရုံသာမက ထိုအရွယ်အစားနှင့် ကိုက်ညီအောင် ချိန်ညှိရသည်။ ဥပမာ granularity သည် 4096 bytes ဖြစ်ပြီး လိပ်စာ 4200 မှစတင်ဖျက်ရန် တောင်းဆိုပါက လိပ်စာ 4096 မှ 8192 အထိရှိသော ဒေတာအားလုံးကို ဖျက်ပစ်နိုင်သည်။ ထို့ကြောင့် အသံဒေတာကို flash memory ထဲသို့ ရေးသားသောအခါ မှန်ကန်သောအရွယ်အစားရှိသည့် အပိုင်းများဖြင့် ရေးသားရမည်။

### လုပ်ငန်း - flash memory ကို ပြင်ဆင်သတ်မှတ်ပါ

1. PlatformIO ကို အသုံးပြုပြီး Wio Terminal ပရောဂျက်အသစ်တစ်ခု ဖန်တီးပါ။ ဤပရောဂျက်ကို `smart-timer`ဟု အမည်ပေးပါ။ `setup` လုပ်ဆောင်ချက်တွင် serial port ကို ပြင်ဆင်သတ်မှတ်ရန် ကုဒ်ထည့်ပါ။

1. အောက်ပါ library dependencies များကို `platformio.ini` ဖိုင်ထဲသို့ ထည့်ပြီး flash memory ကို အသုံးပြုနိုင်အောင် ပြုလုပ်ပါ-

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. ဖွင့်ပြီး `main.cpp` ဖိုင်၏ အပေါ်ဆုံးတွင် flash memory library အတွက် အောက်ပါ include directive ကို ထည့်ပါ-

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD ဆိုသည်မှာ Serial Flash Universal Driver ဖြစ်ပြီး flash memory ချစ်ပ်အားလုံးနှင့် အလုပ်လုပ်ရန် ရည်ရွယ်ထားသော library ဖြစ်သည်

1. ထဲရှိ `setup` လုပ်ဆောင်ချက်တွင် flash storage library ကို ပြင်ဆင်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    ဤကုဒ်သည် SFUD library ကို အစပြုမပြီးမချင်း ထပ်ခါတလဲလဲ လုပ်ဆောင်ပြီးနောက် မြန်ဆန်သောဖတ်ရှုမှုကို ဖွင့်ပေးသည်။ တပ်ဆင်ထားသော flash memory ကို Queued Serial Peripheral Interface ကို အသုံးပြု၍ ရယူနိုင်သည် (QSPI)၊ ၎င်းသည် ပရိုဆက်ဆာအသုံးပြုမှု အနည်းဆုံးဖြင့် queue မှတစ်ဆင့် ဆက်တိုက်ဝင်ရောက်နိုင်သည့် SPI controller အမျိုးအစားဖြစ်သည်။ ထို့ကြောင့် flash memory မှ ဖတ်ခြင်း၊ ရေးခြင်းတို့ကို ပိုမိုမြန်ဆန်စေသည်။

1. ဖိုင်အသစ်တစ်ခုကို `src` ဖိုလ်ဒါထဲတွင် ဖန်တီးပြီး `flash_writer.h`.

1. ဟု အမည်ပေးပါ။ ဤဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    ဤကုဒ်တွင် လိုအပ်သော header ဖိုင်အချို့ ပါဝင်သည်။ ၎င်းတို့ထဲတွင် flash memory နှင့် အပြန်အလှန်လုပ်ဆောင်ရန် SFUD library ၏ header ဖိုင်လည်း ပါဝင်သည်

1. ဤ header ဖိုင်အသစ်တွင် `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. ဟုခေါ်သော class တစ်ခုကို သတ်မှတ်ပါ။ `private` အပိုင်းတွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    ဤကုဒ်သည် flash memory ထဲသို့ မရေးမီ ဒေတာသိမ်းဆည်းရန် buffer အတွက် field အချို့ကို သတ်မှတ်ပေးသည်။ ဒေတာရေးရန် byte array တစ်ခုဖြစ်သော `_sfudBuffer`ပါရှိပြီး ၎င်းပြည့်သွားသောအခါ ဒေတာကို flash memory ထဲသို့ ရေးသားသည်။ `_sfudBufferPos` field သည် ဤ buffer ထဲတွင် နောက်တစ်ကြိမ် ရေးသားရမည့် လက်ရှိနေရာကို သိမ်းဆည်းထားပြီး `_sfudBufferWritePos` သည် flash memory ထဲတွင် ရေးသားရမည့်နေရာကို သိမ်းဆည်းထားသည်။ `_flash` သည် ရေးသားမည့် flash memory ကို ညွှန်ပြသော pointer ဖြစ်သည်။ အချို့ microcontroller များတွင် flash memory ချစ်ပ်များစွာ ရှိသည်။

1. ဤ class ကို အစပြုရန် အောက်ပါ method ကို `public` အပိုင်းတွင် ထည့်ပါ-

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

    ဤကုဒ်သည် Wio Terminal ရှိ flash memory ကို ရေးသားရန် ပြင်ဆင်သတ်မှတ်ပေးပြီး flash memory ၏ grain size ကို အခြေခံ၍ buffer များကို သတ်မှတ်ပေးသည်။ ၎င်းသည် `init` လုပ်ဆောင်ချက်တွင် flash memory ကို ပြင်ဆင်ပြီးနောက် ခေါ်ဆိုရန် လိုအပ်သောကြောင့် constructor အစား `setup` method ဖြစ်သည်။

1. အောက်ပါကုဒ်ကို `public` အပိုင်းတွင် ထည့်ပါ-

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

    ဤကုဒ်သည် flash storage system သို့ byte များရေးသားရန် method များကို သတ်မှတ်ပေးသည်။ ၎င်းသည် flash memory အတွက် သင့်လျော်သောအရွယ်အစားရှိ memory buffer ထဲသို့ ဒေတာကို ရေးသားပြီး buffer ပြည့်သွားသောအခါ ထိုနေရာရှိ ရှိပြီးသားဒေတာကို ဖျက်ကာ flash memory ထဲသို့ ရေးသားသည်။ ထို့အပြင် `flushSfudBuffer` လည်း ပါဝင်ပြီး ပြည့်မသွားသေးသော buffer ကို ရေးသားနိုင်သည်။ ဖမ်းယူထားသောဒေတာသည် grain size ၏ အဆတိအကျ မဖြစ်နိုင်သောကြောင့် ဒေတာ၏ နောက်ဆုံးအပိုင်းကိုလည်း ရေးသားရန် လိုအပ်သည်။

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### လုပ်ငန်း - အသံဖမ်းယူမှုကို ပြင်ဆင်ပါ

1. ဖိုင်အသစ်တစ်ခုကို `src` ဖိုလ်ဒါထဲတွင် ဖန်တီးပြီး `config.h`.

1. ဟု အမည်ပေးပါ။ ဤဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    ဤကုဒ်သည် အသံဖမ်းယူမှုအတွက် constant အချို့ကို သတ်မှတ်ပေးသည်။

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. ဖိုင်အသစ်တစ်ခုကို `src` ဖိုလ်ဒါထဲတွင် ဖန်တီးပြီး `mic.h`.

1. ဟု အမည်ပေးပါ။

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    ဤကုဒ်တွင် လိုအပ်သော header ဖိုင်အချို့ ပါဝင်ပြီး၊ `config.h` နှင့် `FlashWriter` header ဖိုင်များလည်း ပါဝင်သည်။

1. မိုက်ခရိုဖုန်းမှ အသံဖမ်းယူနိုင်သော `Mic` class တစ်ခုကို သတ်မှတ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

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

    ဤ class တွင် လက်ရှိ၌ အသံသွင်းခြင်း စတင်ပြီးမပြီးနှင့် အသံသွင်းချက်ကို အသုံးပြုရန် အသင့်ဖြစ်မဖြစ်ကို မှတ်သားထားသော field နှစ်ခုသာ ရှိသည်။ DMAC ကို ပြင်ဆင်သတ်မှတ်ပြီးသောအခါ ၎င်းသည် memory buffer များထဲသို့ အဆက်မပြတ် ရေးသားသောကြောင့် `_isRecording` flag သည် ၎င်းတို့ကို စီမံလုပ်ဆောင်သင့်သလား၊ လျစ်လျူရှုသင့်သလားကို သတ်မှတ်ပေးသည်။ လိုအပ်သော 4 စက္ကန့်စာ အသံကို ဖမ်းယူပြီးသောအခါ `_isRecordingReady` flag ကို သတ်မှတ်ပေးမည်။ `_writer` field ကို အသံဒေတာကို flash memory ထဲသို့ သိမ်းဆည်းရန် အသုံးပြုသည်။

    A global variable is then declared for an instance of the `Mic` class.

1. အောက်ပါကုဒ်ကို `private` အပိုင်း၊ `Mic` class ထဲတွင် ထည့်ပါ-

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

    ဤကုဒ်သည် `configureDmaAdc` method တစ်ခုကို သတ်မှတ်ပေးပြီး ၎င်းသည် DMAC-ийг ADC-тэй холбож, ээлжлэн ашиглах buffer хоёрт өгөгдөл байрлуулах байдлаар тохируулна `_adc_buf_0` နှင့် `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. အောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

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

    ဤကုဒ်သည် WAV header ကို memory 44 bytes နေရာယူသော struct အဖြစ် သတ်မှတ်ပေးသည်။ ၎င်းတွင် အသံဖိုင်၏ sample rate၊ အရွယ်အစားနှင့် channel အရေအတွက်ဆိုင်ရာ အသေးစိတ်များကို ရေးသားထားသည်။ ထို့နောက် ဤ header ကို flash memory ထဲသို့ ရေးသားသည်

1. ဤကုဒ်အောက်တွင် အသံ buffer များကို စီမံလုပ်ဆောင်ရန် အသင့်ဖြစ်သောအခါ ခေါ်ဆိုမည့် method ကို ကြေညာရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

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

    အသံ buffer များသည် ADC မှရရှိသော အသံပါဝင်သည့် 16-bit integer array များဖြစ်သည်။ ADC သည် 12-bit unsigned တန်ဖိုးများကို ပြန်ပေးသည် (0-1023)ထို့ကြောင့် ၎င်းတို့ကို 16-bit signed တန်ဖိုးများအဖြစ် ပြောင်းပြီး raw binary ဒေတာအဖြစ် သိမ်းဆည်းရန် 2 bytes အဖြစ် ပြောင်းရမည်။

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. ၏ `public` အပိုင်း၊ `Mic` class ထဲတွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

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

    ဤကုဒ်ကို DMAC က ခေါ်ဆိုပြီး buffer များကို စီမံလုပ်ဆောင်ရန် သင့်ကုဒ်ကို အသိပေးသည်။ ၎င်းသည် စီမံလုပ်ဆောင်ရန် ဒေတာရှိမရှိ စစ်ဆေးပြီး သက်ဆိုင်ရာ buffer ကို အသုံးပြု၍ `audioCallback` method ကို ခေါ်ဆိုသည်။

1. class ၏ အပြင်ဘက်တွင် `Mic mic;` ကြေညာချက်၏နောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ကို buffer များ စီမံလုပ်ဆောင်ရန် အသင့်ဖြစ်သောအခါ DMAC က ခေါ်ဆိုမည်ဖြစ်သည်။ ဤ function ကို အမည်ဖြင့် ရှာဖွေသောကြောင့် ခေါ်ဆိုနိုင်ရန် ရှိနေရုံသာ လိုအပ်သည်။ `DMAC_1_Handler` ကို DMAC က buffer များကို စီမံလုပ်ဆောင်ရန် အသင့်ဖြစ်သောအခါ ခေါ်ဆိုမည်ဖြစ်သည်။ ဤ function ကို အမည်ဖြင့် ရှာဖွေသောကြောင့် ခေါ်ဆိုနိုင်ရန် ရှိနေရုံသာ လိုအပ်သည်။

1. အောက်ပါ method နှစ်ခုကို `public` အပိုင်း၊ `Mic` class ထဲတွင် ထည့်ပါ-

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

    သည် `init` method တွင် `Mic` class ကို အစပြုရန် ကုဒ်ပါဝင်သည်။ ဤ method သည် Mic pin အတွက် သင့်လျော်သော voltage ကို သတ်မှတ်ပေးခြင်း၊ flash memory writer ကို ပြင်ဆင်ခြင်း၊ WAV ဖိုင် header ကို ရေးသားခြင်းနှင့် DMAC ကို ပြင်ဆင်ခြင်းတို့ကို လုပ်ဆောင်သည်။ `reset` method သည် အသံကို ဖမ်းယူပြီး အသုံးပြုပြီးနောက် flash memory ကို ပြန်လည်သတ်မှတ်ကာ header ကို ပြန်ရေးသားသည်။

### လုပ်ငန်း - အသံဖမ်းယူပါ

1. ဖိုင်ထဲတွင် `main.cpp` header ဖိုင်အတွက် include directive ကို ထည့်ပါ- `mic.h` ဖိုင်အတွက် include directive ကို ထည့်ပါ-

    ```cpp
    #include "mic.h"
    ```

1. လုပ်ဆောင်ချက်တွင် `setup` C ခလုတ်ကို အစပြုပါ။ ဤခလုတ်ကို နှိပ်သောအခါ အသံဖမ်းယူမှု စတင်ပြီး 4 စက္ကန့်ကြာ ဆက်လက်လုပ်ဆောင်မည်-

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. ဤအောက်တွင် မိုက်ခရိုဖုန်းကို အစပြုပြီး အသံဖမ်းယူရန် အသင့်ဖြစ်ကြောင်း console တွင် ပြသပါ-

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. လုပ်ဆောင်ချက်၏ အထက်တွင် `loop` ဖမ်းယူထားသောအသံကို စီမံလုပ်ဆောင်ရန် function တစ်ခု သတ်မှတ်ပါ။ လောလောဆယ် ဤ function သည် ဘာမျှလုပ်ဆောင်မည်မဟုတ်သော်လည်း ဤသင်ခန်းစာ၏ နောက်ပိုင်းတွင် အသံမှစာသားပြောင်းရန် စကားသံကို ပေးပို့မည်-

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. အောက်ပါကုဒ်ကို `loop` လုပ်ဆောင်ချက်ထဲတွင် ထည့်ပါ-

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

    ဤကုဒ်သည် C ခလုတ်ကို စစ်ဆေးပြီး ခလုတ်ကို နှိပ်ထားကာ အသံသွင်းခြင်း မစတင်ရသေးပါက `_isRecording` field ကို `Mic` class ၏ true ဟု သတ်မှတ်သည်။ ထို့ကြောင့် `audioCallback` method သည် `Mic` class ၏ method မှ 4 စက္ကန့်စာ အသံဖမ်းယူပြီးသည်အထိ အသံကို သိမ်းဆည်းမည်ဖြစ်သည်။ 4 စက္ကန့်စာ အသံဖမ်းယူပြီးသောအခါ `_isRecording` field ကို false ဟု သတ်မှတ်ပြီး `_isRecordingReady` field ကို true ဟု သတ်မှတ်သည်။ ထို့နောက် ၎င်းကို `loop` လုပ်ဆောင်ချက်တွင် စစ်ဆေးပြီး true ဖြစ်ပါက `processAudio` function ကို ခေါ်ဆိုကာ မိုက်ခရိုဖုန်း class ကို ပြန်လည်သတ်မှတ်သည်။

1. ဤကုဒ်ကို build လုပ်ပြီး Wio Terminal သို့ upload တင်ကာ serial monitor မှတစ်ဆင့် စမ်းသပ်ပါ။ C ခလုတ်ကို နှိပ်ပါ (ဘယ်ဘက်ခြမ်းရှိ၊ ပါဝါခလုတ်နှင့် အနီးဆုံးခလုတ်)ပြီးနောက် စကားပြောပါ။ 4 စက္ကန့်စာ အသံကို ဖမ်းယူမည်။

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> ဤကုဒ်ကို [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ဖိုလ်ဒါထဲတွင် ရှာတွေ့နိုင်သည်။

သင့်အသံဖမ်းပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
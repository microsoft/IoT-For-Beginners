# အသံဖမ်းခြင်း - Wio Terminal

ဤသင်ခန်းစာ၏ ဤအပိုင်းတွင် Wio Terminal ပေါ်၌ အသံဖမ်းယူရန် ကုဒ်ကို ရေးသားရမည်။ အသံဖမ်းယူမှုကို Wio Terminal ၏ အပေါ်ဘက်ရှိ ခလုတ်တစ်ခုဖြင့် ထိန်းချုပ်မည်။

## အသံဖမ်းယူရန် စက်ကို ပရိုဂရမ်ရေးသားပါ

C++ ကုဒ်ကို အသုံးပြု၍ မိုက်ခရိုဖုန်းမှ အသံကို ဖမ်းယူနိုင်သည်။ Wio Terminal တွင် RAM 192KB သာရှိပြီး၊ ၎င်းသည် စက္ကန့်အနည်းငယ်ထက်ပိုသော အသံကို ဖမ်းယူရန် မလုံလောက်ပါ။ ၎င်းတွင် flash memory 4MB လည်းရှိသဖြင့် ဖမ်းယူထားသောအသံကို flash memory ထဲသို့ သိမ်းဆည်းကာ ၎င်းကို အစားထိုးအသုံးပြုနိုင်သည်။

တပ်ဆင်ပါရှိသော မိုက်ခရိုဖုန်းသည် အန်နာလော့အချက်ပြမှုကို ဖမ်းယူပြီး၊ ၎င်းကို Wio Terminal အသုံးပြုနိုင်သည့် ဒစ်ဂျစ်တယ်အချက်ပြမှုအဖြစ် ပြောင်းလဲပေးသည်။ အသံဖမ်းယူသည့်အခါ ဒေတာကို သင့်လျော်သောအချိန်ကာလအတိုင်း ဖမ်းယူရန် လိုအပ်သည်။ ဥပမာ၊ 16KHz ဖြင့် အသံဖမ်းယူရန် တစ်စက္ကန့်လျှင် အတိအကျ 16,000 ကြိမ်၊ နမူနာတစ်ခုနှင့်တစ်ခုကြား အချိန်ညီမျှစွာ ဖမ်းယူရမည်။ ဤအလုပ်ကို သင့်ကုဒ်ဖြင့် လုပ်ဆောင်မည့်အစား၊ (DMAC)ကို အသုံးပြုနိုင်သည်။ ၎င်းသည် ပရိုဆက်ဆာပေါ်တွင် လုပ်ဆောင်နေသော ကုဒ်ကို မနှောင့်ယှက်ဘဲ တစ်နေရာမှ အချက်ပြမှုကို ဖမ်းယူပြီး မမ်မိုရီထဲသို့ ရေးသွင်းနိုင်သည့် ဆားကစ်ဖြစ်သည်။

DMA အကြောင်းကို ပိုမိုဖတ်ရှုရန် [Wikipedia ရှိ တိုက်ရိုက်မမ်မိုရီဝင်ရောက်မှု စာမျက်နှာ](https://wikipedia.org/wiki/Direct_memory_access).

![မိုက်ခရိုဖုန်းမှ အသံသည် ADC သို့ရောက်ပြီးနောက် DMAC သို့ ရောက်သည်။ ၎င်းသည် ဒေတာကို ဘာဖာတစ်ခုထဲသို့ ရေးသွင်းသည်။ ဤဘာဖာပြည့်သွားသောအခါ ၎င်းကို လုပ်ဆောင်ပြီး DMAC သည် ဒုတိယဘာဖာထဲသို့ ရေးသွင်းသည်](../../../../../translated_images/my/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC သည် အသံကို 16KHz ဖြင့် ဖမ်းယူရန် တစ်စက္ကန့်လျှင် 16,000 ကြိမ်ကဲ့သို့ သတ်မှတ်ထားသော အချိန်ကာလများအတိုင်း ADC မှ အသံကို ဖမ်းယူနိုင်သည်။ ဖမ်းယူထားသောဒေတာကို ကြိုတင်သတ်မှတ်ထားသော မမ်မိုရီဘာဖာထဲသို့ ရေးသွင်းနိုင်ပြီး၊ ထိုဘာဖာပြည့်သွားသောအခါ သင့်ကုဒ်က လုပ်ဆောင်နိုင်ရန် အသင့်ဖြစ်စေသည်။ ဤမမ်မိုရီကို အသုံးပြုခြင်းသည် အသံဖမ်းယူမှုကို နှောင့်နှေးစေနိုင်သော်လည်း ဘာဖာများစွာကို သတ်မှတ်နိုင်သည်။ DMAC သည် ဘာဖာ 1 ထဲသို့ ရေးသွင်းပြီး၊ ၎င်းပြည့်သွားသောအခါ ဘာဖာ 1 ကို လုပ်ဆောင်ရန် သင့်ကုဒ်ကို အသိပေးကာ DMAC သည် ဘာဖာ 2 ထဲသို့ ရေးသွင်းသည်။ ဘာဖာ 2 ပြည့်သွားသောအခါ သင့်ကုဒ်ကို အသိပေးပြီး ဘာဖာ 1 ထဲသို့ ပြန်လည်ရေးသွင်းသည်။ ထို့ကြောင့် ဘာဖာတစ်ခုဖြည့်ရန် ကြာချိန်ထက် ပိုတိုသောအချိန်အတွင်း ဘာဖာတစ်ခုစီကို လုပ်ဆောင်နိုင်သရွေ့ ဒေတာများ ဆုံးရှုံးမည်မဟုတ်ပါ။

ဘာဖာတစ်ခုစီကို ဖမ်းယူပြီးသည်နှင့် flash memory ထဲသို့ ရေးသွင်းနိုင်သည်။ Flash memory ထဲသို့ ရေးသွင်းရာတွင် သတ်မှတ်ထားသော လိပ်စာများကို အသုံးပြုပြီး၊ မည်သည့်နေရာတွင် ရေးမည်၊ မည်မျှအရွယ်အစား ရေးမည်ကို သတ်မှတ်ရသည်။ ၎င်းသည် မမ်မိုရီရှိ ဘိုက်များ၏ array တစ်ခုကို အပ်ဒိတ်လုပ်ခြင်းနှင့် ဆင်တူသည်။ Flash memory တွင် အနုစိတ်အရွယ်အစား သတ်မှတ်ချက်ရှိသဖြင့် ဖျက်ခြင်းနှင့် ရေးသွင်းခြင်းတို့သည် သတ်မှတ်အရွယ်အစားရှိရန်သာမက ထိုအရွယ်အစားနှင့် ကိုက်ညီစွာ ချိန်ညှိထားရန်လည်း လိုအပ်သည်။ ဥပမာ၊ အနုစိတ်အရွယ်အစားမှာ 4096 ဘိုက်ဖြစ်ပြီး လိပ်စာ 4200 တွင် ဖျက်ရန် တောင်းဆိုပါက လိပ်စာ 4096 မှ 8192 အထိရှိ ဒေတာအားလုံးကို ဖျက်ပစ်နိုင်သည်။ ထို့ကြောင့် အသံဒေတာကို flash memory ထဲသို့ ရေးသွင်းသောအခါ သင့်လျော်သော အရွယ်အစားရှိသည့် အပိုင်းများဖြင့် ရေးသွင်းရမည်။

### လုပ်ငန်း - flash memory ကို ပြင်ဆင်သတ်မှတ်ခြင်း

1. PlatformIO ကို အသုံးပြုပြီး Wio Terminal ပရောဂျက်အသစ်တစ်ခု ဖန်တီးပါ။ ဤပရောဂျက်ကို အမည်ပေးပါ `smart-timer`ထဲသို့ ကုဒ်ထည့်ပါ။ `setup` လုပ်ဆောင်ချက်တွင် serial port ကို ပြင်ဆင်သတ်မှတ်ရန်။

1. အောက်ပါ library dependencies များကို `platformio.ini` ဖိုင်ထဲသို့ ထည့်ပြီး flash memory ကို အသုံးပြုနိုင်အောင် ပြုလုပ်ပါ။

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. ဖိုင်ကို ဖွင့်ပြီး flash memory library အတွက် အောက်ပါ include directive ကို ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ။ `main.cpp` ဖိုင်ကို ဖွင့်ပြီး flash memory library အတွက် အောက်ပါ include directive ကို ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ။

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD သည် Serial Flash Universal Driver ၏ အတိုကောက်ဖြစ်ပြီး flash memory ချစ်ပ်အားလုံးနှင့် အလုပ်လုပ်ရန် ရည်ရွယ်ထားသော library ဖြစ်သည်။

1. လုပ်ဆောင်ချက်တွင် `setup` flash storage library ကို စတင်သတ်မှတ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    ဤကုဒ်သည် SFUD library ကို စတင်ပြင်ဆင်ပြီးသည်အထိ ထပ်ခါတလဲလဲ လုပ်ဆောင်ပြီးနောက် မြန်နှုန်းမြင့်ဖတ်ရှုခြင်းကို ဖွင့်ပေးသည်။ တပ်ဆင်ပါရှိသော flash memory ကို Queued Serial Peripheral Interface (QSPI)ကို အသုံးပြု၍ ရယူနိုင်သည်။ ၎င်းသည် ပရိုဆက်ဆာအသုံးပြုမှု အနည်းဆုံးဖြင့် queue မှတစ်ဆင့် ဆက်တိုက်ဝင်ရောက်နိုင်စေသော SPI controller အမျိုးအစားဖြစ်သည်။ ထိုသို့ပြုလုပ်ခြင်းကြောင့် flash memory ကို ဖတ်ရှုခြင်းနှင့် ရေးသွင်းခြင်း ပိုမိုမြန်ဆန်စေသည်။

1. ဖိုင်အသစ်တစ်ခုကို `src` ဖိုင်တွဲထဲတွင် ဖန်တီးပြီး အမည်ပေးပါ `flash_writer.h`.

1. ဤဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    ဤကုဒ်တွင် flash memory နှင့် အလုပ်လုပ်ရန် SFUD library ၏ header ဖိုင်အပါအဝင် လိုအပ်သော header ဖိုင်အချို့ကို ထည့်သွင်းထားသည်။

1. ဤ header ဖိုင်အသစ်တွင် အမည်ခေါ်ထားသော class တစ်ခုကို သတ်မှတ်ပါ `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. အပိုင်းတွင် `private` အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    ဤကုဒ်သည် flash memory ထဲသို့ မရေးသွင်းမီ ဒေတာကို သိမ်းဆည်းရန် ဘာဖာအတွက် field အချို့ကို သတ်မှတ်သည်။ ဘိုက် array တစ်ခုဖြစ်သော `_sfudBuffer`သည် ဒေတာရေးသွင်းရန် အသုံးပြုပြီး၊ ၎င်းပြည့်သွားသောအခါ ဒေတာကို flash memory ထဲသို့ ရေးသွင်းသည်။ `_sfudBufferPos` field သည် ဤဘာဖာထဲတွင် ရေးသွင်းမည့် လက်ရှိနေရာကို သိမ်းဆည်းပြီး၊ `_sfudBufferWritePos` သည် flash memory ထဲတွင် ရေးသွင်းမည့် နေရာကို သိမ်းဆည်းသည်။ `_flash` သည် ရေးသွင်းမည့် flash memory ကို ညွှန်ပြသော pointer ဖြစ်သည်။ မိုက်ခရိုကွန်ထရိုးလာအချို့တွင် flash memory ချစ်ပ်များစွာ ရှိနိုင်သည်။

1. ဤ class ကို စတင်ပြင်ဆင်ရန် အောက်ပါ method ကို `public` အပိုင်းထဲသို့ ထည့်ပါ။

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

    ဤကုဒ်သည် Wio Terminal ပေါ်ရှိ ရေးသွင်းမည့် flash memory ကို ပြင်ဆင်သတ်မှတ်ပြီး flash memory ၏ အနုစိတ်အရွယ်အစားအပေါ် မူတည်၍ ဘာဖာများကို သတ်မှတ်ပေးသည်။ ၎င်းကို `init` လုပ်ဆောင်ချက်တွင် flash memory ကို ပြင်ဆင်ပြီးမှသာ ခေါ်ယူရန် လိုအပ်သောကြောင့် constructor အစား `setup` method အဖြစ် သတ်မှတ်ထားသည်။

1. အောက်ပါကုဒ်ကို `public` အပိုင်းထဲသို့ ထည့်ပါ။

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

    ဤကုဒ်သည် flash storage စနစ်သို့ ဘိုက်များရေးသွင်းရန် method များကို သတ်မှတ်သည်။ ၎င်းသည် flash memory အတွက် သင့်လျော်သောအရွယ်အစားရှိ မမ်မိုရီအတွင်း ဘာဖာထဲသို့ ရေးသွင်းပြီး၊ ဘာဖာပြည့်သွားသောအခါ ထိုနေရာရှိ ရှိပြီးသားဒေတာကို ဖျက်ကာ flash memory ထဲသို့ ရေးသွင်းသည်။ ထို့အပြင် `flushSfudBuffer` မပြည့်သေးသော ဘာဖာကို ရေးသွင်းရန်လည်း အသုံးပြုသည်။ ဖမ်းယူထားသောဒေတာသည် အနုစိတ်အရွယ်အစား၏ အမြှောက်ကိန်းအတိအကျ မဖြစ်နိုင်သဖြင့် ဒေတာ၏ နောက်ဆုံးအပိုင်းကိုလည်း ရေးသွင်းရန် လိုအပ်သည်။

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### လုပ်ငန်း - အသံဖမ်းယူမှုကို ပြင်ဆင်သတ်မှတ်ခြင်း

1. ဖိုင်အသစ်တစ်ခုကို `src` ဖိုင်တွဲထဲတွင် ဖန်တီးပြီး အမည်ပေးပါ `config.h`.

1. ဤဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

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

1. ဖိုင်အသစ်တစ်ခုကို `src` ဖိုင်တွဲထဲတွင် ဖန်တီးပြီး အမည်ပေးပါ `mic.h`.

1. ဤဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    ဤကုဒ်တွင် လိုအပ်သော header ဖိုင်အချို့ကို ထည့်သွင်းထားပြီး၊ `config.h` နှင့် `FlashWriter` header ဖိုင်များလည်း ပါဝင်သည်။

1. မိုက်ခရိုဖုန်းမှ အသံဖမ်းယူနိုင်သော `Mic` class တစ်ခုကို သတ်မှတ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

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

    ဤ class တွင် လက်ရှိအချိန်၌ အသံဖမ်းယူမှု စတင်ပြီးပြီလား၊ ဖမ်းယူထားသောအသံကို အသုံးပြုရန် အသင့်ဖြစ်ပြီလားဆိုသည်ကို မှတ်သားရန် field နှစ်ခုသာ ရှိသည်။ DMAC ကို ပြင်ဆင်သတ်မှတ်ပြီးသောအခါ ၎င်းသည် မမ်မိုရီဘာဖာများထဲသို့ ဆက်တိုက်ရေးသွင်းနေသဖြင့် `_isRecording` flag သည် ၎င်းတို့ကို လုပ်ဆောင်မည်လား၊ လျစ်လျူရှုမည်လားကို သတ်မှတ်ပေးသည်။ `_isRecordingReady` flag ကို လိုအပ်သော အသံ ၄ စက္ကန့်ကို ဖမ်းယူပြီးသောအခါ သတ်မှတ်မည်။ `_writer` field ကို အသံဒေတာကို flash memory ထဲသို့ သိမ်းဆည်းရန် အသုံးပြုသည်။

    A global variable is then declared for an instance of the `Mic` class.

1. အောက်ပါကုဒ်ကို `private` ၏ `Mic` အပိုင်းထဲသို့ ထည့်ပါ။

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

    ဤကုဒ်သည် `configureDmaAdc` DMAC ကို ပြင်ဆင်သတ်မှတ်ပြီး ADC နှင့် ချိတ်ဆက်ကာ အလှည့်ကျအသုံးပြုမည့် ဘာဖာနှစ်ခုတွင် ဒေတာဖြည့်သွင်းရန် သတ်မှတ်ပေးသော method ကို သတ်မှတ်သည်။ `_adc_buf_0` နှင့် `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. ဤအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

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

    ဤကုဒ်သည် WAV header ကို မမ်မိုရီ 44 ဘိုက် အသုံးပြုသည့် struct အဖြစ် သတ်မှတ်သည်။ ၎င်းထဲတွင် အသံဖိုင်ын sample rate၊ အရွယ်အစားနှင့် channel အရေအတွက်ဆိုင်ရာ အသေးစိတ်များကို ရေးသွင်းသည်။ ထို့နောက် ဤ header ကို flash memory ထဲသို့ ရေးသွင်းသည်။

1. ဤကုဒ်အောက်တွင် အသံဘာဖာများကို လုပ်ဆောင်ရန် အသင့်ဖြစ်သောအခါ ခေါ်ယူမည့် method ကို ကြေညာရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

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

    အသံဘာဖာများသည် ADC မှရရှိသော အသံပါဝင်သည့် 16-bit ကိန်းပြည့် array များဖြစ်သည်။ ADC သည် 12-bit unsigned တန်ဖိုးများကို ပြန်ပေးသည် (0-1023)ထို့ကြောင့် ၎င်းတို့ကို 16-bit signed တန်ဖိုးများအဖြစ် ပြောင်းလဲပြီး၊ raw binary ဒေတာအဖြစ် သိမ်းဆည်းရန် 2 ဘိုက်စီသို့ ပြောင်းလဲရမည်။

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. ၏ `public` class ၏ `Mic` အပိုင်းထဲသို့ အောက်ပါကုဒ်ကို ထည့်ပါ။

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

    ဤကုဒ်ကို DMAC က ခေါ်ယူပြီး ဘာဖာများကို လုပ်ဆောင်ရန် သင့်ကုဒ်အား အသိပေးမည်။ ၎င်းသည် လုပ်ဆောင်ရန် ဒေတာရှိမရှိ စစ်ဆေးပြီး သက်ဆိုင်ရာ ဘာဖာကို အသုံးပြု၍ `audioCallback` method ကို ခေါ်ယူသည်။

1. class ၏ အပြင်ဘက်၊ `Mic mic;` ကြေညာချက်နောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ကို `DMAC_1_Handler` ဘာဖာများကို လုပ်ဆောင်ရန် အသင့်ဖြစ်သောအခါ DMAC က ခေါ်ယူမည်။ ဤ function ကို အမည်ဖြင့် ရှာဖွေသောကြောင့် ခေါ်ယူနိုင်ရန် ၎င်းရှိနေရုံသာ လိုအပ်သည်။

1. အောက်ပါ method နှစ်ခုကို `public` ၏ `Mic` အပိုင်းထဲသို့ ထည့်ပါ။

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

    method တွင် `init` class ကို စတင်ပြင်ဆင်ရန် ကုဒ်ပါဝင်သည်။ ဤ method သည် Mic pin အတွက် မှန်ကန်သော ဗို့အားကို သတ်မှတ်ပြီး၊ flash memory writer ကို ပြင်ဆင်သတ်မှတ်ကာ WAV ဖိုင် header ကို ရေးသွင်းပြီး DMAC ကို ပြင်ဆင်သတ်မှတ်သည်။ `Mic` method တွင် အသံကို ဖမ်းယူပြီး အသုံးပြုပြီးနောက် flash memory ကို ပြန်လည်သတ်မှတ်ကာ header ကို ပြန်ရေးသွင်းသည်။ `reset` အသံကို ဖမ်းယူပြီး အသုံးပြုပြီးနောက် flash memory ကို ပြန်လည်သတ်မှတ်ကာ header ကို ပြန်ရေးသွင်းသည်။

### လုပ်ငန်း - အသံဖမ်းယူခြင်း

1. ဖိုင်တွင် `main.cpp` အတွက် include directive တစ်ခုကို ထည့်ပြီး `mic.h` header ဖိုင်ကို ထည့်သွင်းပါ။

    ```cpp
    #include "mic.h"
    ```

1. လုပ်ဆောင်ချက်တွင် `setup` C ခလုတ်ကို စတင်ပြင်ဆင်ပါ။ ဤခလုတ်ကို နှိပ်သောအခါ အသံဖမ်းယူမှု စတင်ပြီး ၄ စက္ကန့်ကြာ ဆက်လက်လုပ်ဆောင်မည်။

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. ဤအောက်တွင် မိုက်ခရိုဖုန်းကို စတင်ပြင်ဆင်ပြီး အသံဖမ်းယူရန် အသင့်ဖြစ်ကြောင်း console တွင် ရိုက်ထုတ်ပါ။

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. လုပ်ဆောင်ချက်၏ `loop` အပေါ်တွင် ဖမ်းယူထားသောအသံကို လုပ်ဆောင်ရန် function တစ်ခု သတ်မှတ်ပါ။ ယခုအချိန်တွင် ၎င်းသည် ဘာမှမလုပ်သော်လည်း နောက်ပိုင်းတွင် ဤသင်ခန်းစာ၌ အသံကို စာသားအဖြစ် ပြောင်းလဲရန် ပေးပို့မည်။

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. အောက်ပါကုဒ်ကို `loop` လုပ်ဆောင်ချက်ထဲသို့ ထည့်ပါ။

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

    ဤကုဒ်သည် C ခလုတ်ကို စစ်ဆေးသည်။ ၎င်းကို နှိပ်ထားပြီး အသံဖမ်းယူမှု မစတင်ရသေးပါက `_isRecording` ၏ `Mic` class ၏ field ကို true ဟု သတ်မှတ်သည်။ ထို့ကြောင့် `audioCallback` method သည် `Mic` class ၏ အသံ ၄ စက္ကန့် ဖမ်းယူပြီးသည်အထိ အသံကို သိမ်းဆည်းမည်။ အသံ ၄ စက္ကန့်ကို ဖမ်းယူပြီးသောအခါ `_isRecording` field ကို false ဟု သတ်မှတ်ပြီး `_isRecordingReady` field ကို true ဟု သတ်မှတ်သည်။ ထို့နောက် ၎င်းကို `loop` လုပ်ဆောင်ချက်တွင် စစ်ဆေးပြီး true ဖြစ်ပါက `processAudio` function ကို ခေါ်ယူကာ မိုက်ခရိုဖုန်း class ကို ပြန်လည်သတ်မှတ်သည်။

1. ဤကုဒ်ကို build လုပ်ပြီး သင့် Wio Terminal ထဲသို့ upload လုပ်ကာ serial monitor မှတစ်ဆင့် စမ်းသပ်ကြည့်ပါ။ C ခလုတ်ကို နှိပ်ပါ (ပါဝါခလုတ်နှင့် အနီးဆုံး၊ ဘယ်ဘက်ခြမ်းရှိ ခလုတ်)ပြီးနောက် စကားပြောပါ။ အသံကို ၄ စက္ကန့်ကြာ ဖမ်းယူမည်။

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 ဒီကုဒ်ကို ရှာတွေ့နိုင်တဲ့ [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) ဖိုလ်ဒါထဲမှာ။

😀 သင့်အသံဖမ်းယူရေး ပရိုဂရမ် အောင်မြင်ခဲ့ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
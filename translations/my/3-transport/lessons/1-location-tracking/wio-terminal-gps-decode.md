# GPS ဒေတာကို Decode လုပ်ခြင်း - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် Wio Terminal က GPS အာရုံခံကိရိယာမှ ဖတ်ယူထားသော NMEA မက်ဆေ့ချ်များကို decode လုပ်ပြီး လတ္တီတွဒ်နှင့် လောင်ဂျီတွဒ်ကို ထုတ်ယူပါမည်။

## GPS ဒေတာကို Decode လုပ်ခြင်း

Serial port မှ raw NMEA ဒေတာကို ဖတ်ယူပြီးသည်နှင့် open source NMEA library ကို အသုံးပြု၍ decode လုပ်နိုင်သည်။

### လုပ်ဆောင်ရန် - GPS ဒေတာကို decode လုပ်ခြင်း

GPS ဒေတာကို decode လုပ်ရန် စက်ကို ပရိုဂရမ်ရေးပါ။

1. ဖွင့်ပါ `gps-sensor` မဖွင့်ရသေးပါက အက်ပ်ပရောဂျက်ကို

1. အောက်ပါအတွက် library dependency တစ်ခု ထည့်ပါ [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) library ကို ပရောဂျက်၏ `platformio.ini` ဖိုင်ထဲသို့ ထည့်ပါ။ ဤ library တွင် NMEA ဒေတာကို decode လုပ်ရန် ကုဒ်ပါရှိသည်။

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. အတွင်း `main.cpp`တွင် TinyGPSPlus library အတွက် include directive တစ်ခု ထည့်ပါ-

    ```cpp
    #include <TinyGPS++.h>
    ```

1. ၏ ကြေညာချက်အောက်တွင် `Serial3`NMEA စာကြောင်းများကို လုပ်ဆောင်ရန် TinyGPSPlus object တစ်ခုကို ကြေညာပါ-

    ```cpp
    TinyGPSPlus gps;
    ```

1. ၏ အကြောင်းအရာများကို ပြောင်းလဲပါ `printGPSData` function ကို အောက်ပါအတိုင်း ပြောင်းလဲပါ-

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    ဤကုဒ်သည် UART serial port မှ နောက်စာလုံးကို ဖတ်ယူပြီး `gps` NMEA decoder ထဲသို့ ထည့်ပေးသည်။ စာလုံးတစ်လုံးစီပြီးနောက် decoder က မှန်ကန်သော စာကြောင်းတစ်ကြောင်းကို ဖတ်ပြီးပြီလား စစ်ဆေးပြီး၊ ထို့နောက် မှန်ကန်သော တည်နေရာကို ဖတ်ပြီးပြီလား စစ်ဆေးသည်။ တည်နေရာသည် မှန်ကန်ပါက၊ ထိုတည်နေရာကို ရှာဖွေရာတွင် အထောက်အကူပြုခဲ့သော ဂြိုဟ်တုအရေအတွက်နှင့်အတူ serial monitor သို့ ပေးပို့သည်။

1. ကုဒ်ကို build လုပ်ပြီး Wio Terminal သို့ upload လုပ်ပါ။

1. Upload လုပ်ပြီးသည်နှင့် serial monitor ကို အသုံးပြု၍ GPS တည်နေရာဒေတာကို စောင့်ကြည့်နိုင်သည်။

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ဤကုဒ်ကို [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 ဒေတာကို decode လုပ်သည့် သင်၏ GPS အာရုံခံကိရိယာ ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
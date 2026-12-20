# အချိန်တိုင်းကိရိယာတစ်ခု သတ်မှတ်ခြင်း - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် စကားသံကို နားလည်ရန် သင်၏ serverless ကုဒ်ကို ခေါ်ဆိုပြီး၊ ရလဒ်များအပေါ်မူတည်၍ သင်၏ Wio Terminal တွင် အချိန်တိုင်းကိရိယာတစ်ခု သတ်မှတ်မည်ဖြစ်သည်။

## အချိန်တိုင်းကိရိယာတစ်ခု သတ်မှတ်ခြင်း

speech to text ခေါ်ဆိုမှုမှ ပြန်လာသောစာသားကို LUIS ဖြင့် လုပ်ဆောင်ကာ အချိန်တိုင်းကိရိယာအတွက် စက္ကန့်အရေအတွက်ကို ရယူရန် သင်၏ serverless ကုဒ်ထံ ပေးပို့ရမည်။ ဤစက္ကန့်အရေအတွက်ကို အချိန်တိုင်းကိရိယာ သတ်မှတ်ရန် အသုံးပြုနိုင်သည်။

Arduino တွင် microcontroller များ၌ thread အများအပြားအတွက် မူလထောက်ပံ့မှုမရှိသောကြောင့် Python သို့မဟုတ် အဆင့်မြင့်ဘာသာစကားများဖြင့် ကုဒ်ရေးရာတွင် တွေ့ရသည့် ပုံမှန် timer class များ မရှိပါ။ ၎င်းအစား ကြာသွားသောအချိန်ကို တိုင်းတာသည့် `loop` function ကို အသုံးပြုပြီး အချိန်ပြည့်သည့်အခါ function များကို ခေါ်ဆိုနိုင်သော timer library များကို အသုံးပြုနိုင်သည်။

### လုပ်ငန်း - စာသားကို serverless function သို့ ပေးပို့ခြင်း

1. မဖွင့်ရသေးပါက `smart-timer` project ကို VS Code တွင် ဖွင့်ပါ။

1. ဖွင့်ပြီး `config.h` header file တွင် သင်၏ function app အတွက် URL ကို ထည့်ပါ။

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    အစားထိုးပါ `<URL>` ပြီးခဲ့သည့် သင်ခန်းစာ၏ နောက်ဆုံးအဆင့်တွင် ရရှိခဲ့သော သင်၏ function app URL ဖြင့် အစားထိုးပါ။ ၎င်းသည် function app ကို လုပ်ဆောင်နေသော သင့်စက်၏ IP လိပ်စာကို ညွှန်ပြရမည်။

1. ဖိုင်အသစ်တစ်ခုကို `src` ဖိုဒါတွင် ဖန်တီးပြီး ၎င်းကို `language_understanding.h`ဟု အမည်ပေးပါ။ ၎င်းကို LUIS ကို အသုံးပြု၍ အသိအမှတ်ပြုထားသော စကားသံကို စက္ကန့်အရေအတွက်အဖြစ် ပြောင်းလဲရန် function app သို့ ပေးပို့မည့် class ကို သတ်မှတ်ရာတွင် အသုံးပြုမည်။

1. ဤဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါတို့ကို ထည့်ပါ။

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    ၎င်းတွင် လိုအပ်သော header file အချို့ ပါဝင်သည်။

1. အမည် `LanguageUnderstanding`ရှိသော class တစ်ခုကို သတ်မှတ်ပြီး၊ ဤ class ၏ instance တစ်ခုကို ကြေညာပါ။

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. သင်၏ functions app ကို ခေါ်ဆိုရန် WiFi client တစ်ခုကို ကြေညာရန် လိုအပ်သည်။ အောက်ပါတို့ကို class ၏ `private` အပိုင်းတွင် ထည့်ပါ။

    ```cpp
    WiFiClient _client;
    ```

1. class ၏ `public` အပိုင်းတွင် functions app ကို ခေါ်ဆိုရန် `GetTimerDuration` အမည်ရှိ method တစ်ခုကို ကြေညာပါ။

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. class ၏ `GetTimerDuration` method တွင် functions app သို့ ပေးပို့မည့် JSON ကို တည်ဆောက်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ဤကုဒ်သည် `GetTimerDuration` method သို့ ပေးပို့ထားသော စာသားကို အောက်ပါ JSON အဖြစ် ပြောင်းပေးသည်။

    ```json
    {
        "text" : "<text>"
    }
    ```

    ဤနေရာတွင် `<text>` သည် function သို့ ပေးပို့ထားသော စာသားဖြစ်သည်။

1. ဤအောက်တွင် functions app ကို ခေါ်ဆိုရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ၎င်းသည် JSON body ကို ပေးပို့ပြီး response code ကို ရယူကာ functions app သို့ POST request တစ်ခု ပေးပို့သည်။

1. ဤအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    ဤကုဒ်သည် response code ကို စစ်ဆေးသည်။ ၎င်းသည် 200 ဖြစ်ပြီး (အောင်မြင်မှု)ဖြစ်ပါက အချိန်အတွက် စက္ကန့်အရေအတွက်ကို response body မှ ရယူသည်။ မဟုတ်ပါက serial monitor သို့ အမှားတစ်ခု ပေးပို့ပြီး စက္ကန့်အရေအတွက်ကို 0 သတ်မှတ်သည်။

1. HTTP ချိတ်ဆက်မှုကို ပိတ်ပြီး စက္ကန့်အရေအတွက်ကို ပြန်ပေးရန် ဤ method ၏ အဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. ဖိုင် `main.cpp` တွင် ဤ header အသစ်ကို ထည့်သွင်းပါ။

    ```cpp
    #include "speech_to_text.h"
    ```

1. ၏ အဆုံးတွင် `processAudio` function ကို ခေါ်ဆိုပြီး timer ကြာချိန်ကို ရယူရန် `GetTimerDuration` method ကို ခေါ်ပါ။

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    ဤကုဒ်သည် `SpeechToText` class သို့ ခေါ်ဆိုမှုမှ ရရှိသောစာသားကို timer အတွက် စက္ကန့်အရေအတွက်အဖြစ် ပြောင်းပေးသည်။

### လုပ်ငန်း - အချိန်တိုင်းကိရိယာ သတ်မှတ်ခြင်း

စက္ကန့်အရေအတွက်ကို အသုံးပြု၍ အချိန်တိုင်းကိရိယာတစ်ခု သတ်မှတ်နိုင်သည်။

1. အောက်ပါ library dependency ကို `platformio.ini` ဖိုင်တွင် ထည့်၍ timer သတ်မှတ်ရန် library တစ်ခု ထည့်ပါ။

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. ဤ library အတွက် include directive ကို `main.cpp` ဖိုင်တွင် ထည့်ပါ။

    ```cpp
    #include <arduino-timer.h>
    ```

1. function ၏ အပေါ်တွင် `processAudio` အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    auto timer = timer_create_default();
    ```

    ဤကုဒ်သည် `timer`.

1. ဟုခေါ်သော timer တစ်ခုကို ကြေညာသည်။

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    ဤ `say` function သည် နောက်ပိုင်းတွင် စာသားကို speech အဖြစ် ပြောင်းပေးမည်ဖြစ်သော်လည်း ယခုအခါ ပေးပို့ထားသောစာသားကို serial monitor တွင်သာ ရေးပြမည်ဖြစ်သည်။

1. function ၏ အောက်တွင် `say` အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    ဤသည် timer သက်တမ်းကုန်ဆုံးသည့်အခါ ခေါ်ဆိုမည့် callback function ဖြစ်သည်။ Timer သက်တမ်းကုန်ဆုံးသည့်အခါ ပြောရန် message တစ်ခုကို ၎င်းထံ ပေးပို့သည်။ Timer များကို ထပ်ခါတလဲလဲ လုပ်ဆောင်စေနိုင်ပြီး ၎င်းကို ဤ callback ၏ return value ဖြင့် ထိန်းချုပ်နိုင်သည်။ ဤ callback သည် `false`ကို return ပြန်ပေးကာ timer ကို ထပ်မံမလုပ်ဆောင်ရန် ညွှန်ပြသည်။

1. function ၏ အဆုံးတွင် `processAudio` အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    ဤကုဒ်သည် စုစုပေါင်းစက္ကန့်အရေအတွက်ကို စစ်ဆေးပြီး 0 ဖြစ်ပါက function ခေါ်ဆိုမှုမှ ပြန်ထွက်ကာ timer များကို မသတ်မှတ်စေပါ။ ထို့နောက် စုစုပေါင်းစက္ကန့်အရေအတွက်ကို မိနစ်နှင့် စက္ကန့်များအဖြစ် ပြောင်းပေးသည်။

1. ဤကုဒ်၏ အောက်တွင် timer စတင်သည့်အခါ ပြောရန် message တစ်ခု ဖန်တီးရန် အောက်ပါတို့ကို ထည့်ပါ။

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. ဤအောက်တွင် timer သက်တမ်းကုန်ဆုံးသည့်အခါ ပြောရန် message တစ်ခုကို အလားတူကုဒ်ဖြင့် ဖန်တီးပါ။

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. ၎င်းနောက် timer စတင်ကြောင်း ပြောသည့် message ကို ပြောပါ။

    ```cpp
    say(begin_message);
    ```

1. ဤ function ၏ အဆုံးတွင် timer ကို စတင်ပါ။

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    ဤကုဒ်သည် timer ကို စတင်စေသည်။ Timer ကို မီလီစက္ကန့်ဖြင့် သတ်မှတ်သောကြောင့် စုစုပေါင်းစက္ကန့်အရေအတွက်ကို 1,000 ဖြင့် မြှောက်၍ မီလီစက္ကန့်သို့ ပြောင်းသည်။ `timerExpired` function ကို callback အဖြစ် ပေးပို့ပြီး `end_message` ကို callback သို့ ပေးပို့မည့် argument အဖြစ် ပေးပို့သည်။ ဤ callback သည် `void *` ခုသာ လက်ခံသောကြောင့် string ကို သင့်လျော်သည့်ပုံစံသို့ ပြောင်းပေးသည်။

1. နောက်ဆုံးအနေဖြင့် timer သည် *tick*, လုပ်ရန် လိုအပ်ပြီး ၎င်းကို `loop` function တွင် လုပ်ဆောင်သည်။ `loop` function ၏ အဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    timer.tick();
    ```

1. ဤကုဒ်ကို build လုပ်ပြီး သင်၏ Wio Terminal သို့ upload လုပ်ကာ serial monitor မှတစ်ဆင့် စမ်းသပ်ပါ။ serial monitor တွင် `Ready` ကို မြင်ရသည်နှင့် C ခလုတ်ကို နှိပ်ပါ။ (၎င်းသည် ဘယ်ဘက်ခြမ်းတွင်ရှိပြီး power switch နှင့် အနီးဆုံးဖြစ်သော ခလုတ်ဖြစ်သည်။)ထို့နောက် စကားပြောပါ။ အသံ 4 စက္ကန့်ကို ဖမ်းယူပြီး စာသားအဖြစ် ပြောင်းလဲကာ သင်၏ function app သို့ ပေးပို့ပြီး timer တစ်ခု သတ်မှတ်မည်ဖြစ်သည်။ သင်၏ functions app သည် စက်တွင်းတွင် လုပ်ဆောင်နေကြောင်း သေချာပါစေ။

    Timer စတင်သည့်အချိန်နှင့် ပြီးဆုံးသည့်အချိန်ကို သင်မြင်ရမည်။

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 ဤကုဒ်ကို [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) ဖိုဒါတွင် တွေ့နိုင်သည်။

😀 သင်၏ timer ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
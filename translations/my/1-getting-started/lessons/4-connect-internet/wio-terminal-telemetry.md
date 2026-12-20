# အင်တာနက်မှတစ်ဆင့် သင့်ညမီးကို ထိန်းချုပ်ပါ - Wio Terminal

ဤသင်ခန်းစာ၏ အပိုင်းတွင် Wio Terminal မှ အလင်းအဆင့်ဆိုင်ရာ telemetry ကို MQTT broker သို့ ပို့မည်ဖြစ်သည်။

## JSON Arduino libraries များကို ထည့်သွင်းပါ

MQTT မှတစ်ဆင့် မက်ဆေ့ချ်များ ပို့ရန် လူကြိုက်များသောနည်းလမ်းတစ်ခုမှာ JSON ကို အသုံးပြုခြင်းဖြစ်သည်။ JSON စာရွက်စာတမ်းများကို ဖတ်ရှုခြင်းနှင့် ရေးသားခြင်း ပိုမိုလွယ်ကူစေသည့် Arduino library တစ်ခု ရှိသည်။

### လုပ်ဆောင်ရန်

Arduino JSON library ကို ထည့်သွင်းပါ။

1. VS Code တွင် nightlight project ကို ဖွင့်ပါ။

1. အောက်ပါတို့ကို `lib_deps` စာရင်းထဲရှိ `platformio.ini` ဖိုင်တွင် ထပ်ဆောင်းစာကြောင်းအဖြစ် ထည့်ပါ။

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ဤသည် [ArduinoJson](https://arduinojson.org)ကို import လုပ်သည်၊ ၎င်းသည် Arduino JSON library တစ်ခုဖြစ်သည်။

## Telemetry ကို ထုတ်လွှင့်ပါ

နောက်တစ်ဆင့်မှာ telemetry ပါဝင်သော JSON စာရွက်စာတမ်းတစ်ခု ဖန်တီးပြီး MQTT broker သို့ ပို့ခြင်းဖြစ်သည်။

### လုပ်ဆောင်ရန် - telemetry ထုတ်လွှင့်ခြင်း

Telemetry ကို MQTT broker သို့ ထုတ်လွှင့်ပါ။

1. အောက်ပါကုဒ်ကို `config.h` ဖိုင်၏အောက်ဆုံးတွင် ထည့်ပြီး MQTT broker အတွက် telemetry topic အမည်ကို သတ်မှတ်ပါ။

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    ဆိုသည်မှာ `CLIENT_TELEMETRY_TOPIC` စက်ပစ္စည်းက အလင်းအဆင့်များကို ထုတ်လွှင့်မည့် topic ဖြစ်သည်။

1. ဖွင့်ရန် `main.cpp` ဖိုင်ကို

1. အောက်ပါ `#include` ညွှန်ကြားချက်ကို ဖိုင်၏အစတွင် ထည့်ပါ။

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. အောက်ပါကုဒ်ကို `loop` လုပ်ဆောင်ချက်အတွင်း၊ `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    ဤကုဒ်သည် အလင်းအဆင့်ကို ဖတ်ရှုပြီး ArduinoJson ကို အသုံးပြုကာ ထိုအဆင့်ပါဝင်သည့် JSON စာရွက်စာတမ်းတစ်ခုကို ဖန်တီးသည်။ ထို့နောက် ၎င်းကို string တစ်ခုအဖြစ် serialize လုပ်ပြီး MQTT client က telemetry MQTT topic ပေါ်တွင် ထုတ်လွှင့်သည်။

1. ကုဒ်ကို Wio Terminal သို့ တင်ပြီး အလင်းအဆင့်များကို MQTT broker သို့ ပို့နေသည်ကို Serial Monitor တွင် ကြည့်ရှုပါ။

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 ဤကုဒ်ကို [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) ဖိုင်တွဲတွင် တွေ့နိုင်သည်။

😀 သင့်စက်ပစ္စည်းမှ telemetry ကို အောင်မြင်စွာ ပို့ပြီးပါပြီ။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
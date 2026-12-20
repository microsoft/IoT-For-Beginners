# အင်တာနက်မှတစ်ဆင့် သင့်ညအလင်းမီးကို ထိန်းချုပ်ပါ - Wio Terminal

IoT စက်ကို ဆက်သွယ်ပြောဆိုနိုင်ရန် ကုဒ်ရေးသားရမည် *test.mosquitto.org* အလင်းအာရုံခံကိရိယာမှ ဖတ်ရှုချက်ပါဝင်သော telemetry တန်ဖိုးများကို ပို့ရန်နှင့် LED ကို ထိန်းချုပ်သည့် command များကို လက်ခံရန် MQTT ကို အသုံးပြုပါ။

ဤသင်ခန်းစာ၏ အပိုင်းတွင် Wio Terminal ကို MQTT broker တစ်ခုနှင့် ချိတ်ဆက်ပါမည်။

## WiFi နှင့် MQTT Arduino libraries များကို ထည့်သွင်းပါ

MQTT broker နှင့် ဆက်သွယ်ရန်၊ Wio Terminal ရှိ WiFi ချစ်ပ်ကို အသုံးပြုရန်နှင့် MQTT နှင့် ဆက်သွယ်ရန် Arduino libraries အချို့ကို ထည့်သွင်းရန် လိုအပ်သည်။ Arduino စက်များအတွက် ဖန်တီးရာတွင် open-source ကုဒ်များပါဝင်ပြီး လုပ်ဆောင်နိုင်စွမ်းမျိုးစုံကို ပံ့ပိုးပေးသော libraries အမြောက်အမြားကို အသုံးပြုနိုင်သည်။ Seeed သည် Wio Terminal ကို WiFi မှတစ်ဆင့် ဆက်သွယ်နိုင်စေသော libraries များကို ထုတ်ဝေထားသည်။ အခြား developer များက MQTT broker များနှင့် ဆက်သွယ်ရန် libraries များကို ထုတ်ဝေထားပြီး၊ သင့်စက်တွင် ၎င်းတို့ကို အသုံးပြုပါမည်။

ဤ libraries များကို PlatformIO ထဲသို့ အလိုအလျောက် ထည့်သွင်းနိုင်ပြီး သင့်စက်အတွက် compile လုပ်နိုင်သည့် source code အဖြစ် ပံ့ပိုးထားသည်။ ဤနည်းဖြင့် စက်တွင် ထို library အတွက် လိုအပ်သော သီးခြား hardware ရှိသည်ဟု ယူဆပါက Arduino framework ကို ပံ့ပိုးသည့် မည်သည့်စက်တွင်မဆို Arduino libraries များ အလုပ်လုပ်မည်ဖြစ်သည်။ Seeed WiFi libraries ကဲ့သို့သော အချို့ libraries များသည် သီးခြား hardware များအတွက်သာ ဖြစ်သည်။

Libraries များကို ကမ္ဘာလုံးဆိုင်ရာအနေဖြင့် ထည့်သွင်းပြီး လိုအပ်ပါက compile လုပ်နိုင်သကဲ့သို့ သီးခြား project တစ်ခုအတွင်းသို့လည်း ထည့်သွင်းနိုင်သည်။ ဤတာဝန်အတွက် libraries များကို project အတွင်းသို့ ထည့်သွင်းပါမည်။

Library များကို စီမံခန့်ခွဲခြင်းနှင့် ၎င်းတို့ကို ရှာဖွေ၊ ထည့်သွင်းနည်းတို့အကြောင်း ပိုမိုလေ့လာနိုင်သည် [PlatformIO library documentation](https://docs.platformio.org/en/latest/librarymanager/index.html).

### လုပ်ဆောင်ရန် - WiFi နှင့် MQTT Arduino libraries များကို ထည့်သွင်းပါ

Arduino libraries များကို ထည့်သွင်းပါ။

1. VS Code တွင် nightlight project ကို ဖွင့်ပါ။

1. အောက်ပါအကြောင်းအရာကို အဆုံးတွင် ထည့်ပါ `platformio.ini` ဖိုင်ထဲသို့-

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    ဤသည် Seeed WiFi libraries များကို import လုပ်သည်။ `@ <number>` syntax သည် library ၏ သတ်မှတ်ထားသော version နံပါတ်ကို ရည်ညွှန်းသည်။

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. အောက်ပါအကြောင်းအရာကို ထည့်ပါ `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    ဤသည်ကို import လုပ်သည် [PubSubClient](https://github.com/knolleary/pubsubclient)ဖြစ်ပြီး Arduino MQTT client တစ်ခုဖြစ်သည်

## WiFi နှင့် ချိတ်ဆက်ပါ

ယခုအခါ Wio Terminal ကို WiFi နှင့် ချိတ်ဆက်နိုင်ပါပြီ။

### လုပ်ဆောင်ရန် - WiFi နှင့် ချိတ်ဆက်ပါ

Wio Terminal ကို WiFi နှင့် ချိတ်ဆက်ပါ။

1. ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ `src` ဖိုလ်ဒါထဲတွင် အမည်ပေးပါ `config.h`ဤသို့ပြုလုပ်ရန် `src` ဖိုလ်ဒါကို ရွေးချယ်နိုင်သည်၊ သို့မဟုတ် အတွင်းရှိ `main.cpp` ဖိုင်ကို ရွေးချယ်ပြီး Explorer မှ **New file** ခလုတ်ကို ရွေးချယ်ပါ။ ဤခလုတ်သည် သင့် cursor ကို Explorer ပေါ်တွင် ရွှေ့ထားသည့်အခါမှသာ ပေါ်လာသည်။

    ![ဖိုင်အသစ်ခလုတ်](../../../../../translated_images/my/vscode-new-file-button.182702340fe6723c.webp)

1. သင့် WiFi အထောက်အထားအချက်အလက်များအတွက် constant များ သတ်မှတ်ရန် ဤဖိုင်ထဲသို့ အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    အစားထိုးပါ `<SSID>` သင့် WiFi ၏ SSID ဖြင့်။ အစားထိုးပါ `<PASSWORD>` သင့် WiFi စကားဝှက်ဖြင့်။

1. ဖွင့်ပါ `main.cpp` ဖိုင်ကို

1. အောက်ပါတို့ကို ထည့်ပါ `#include` ဖိုင်၏ ထိပ်ဆုံးတွင် directives များ-

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    ဤသည်မှာ သင်အစောပိုင်းက ထည့်သွင်းခဲ့သော libraries များအတွက် header ဖိုင်များအပြင် config header ဖိုင်ကိုပါ ထည့်သွင်းပေးသည်။ PlatformIO က libraries များမှ ကုဒ်ကို ထည့်သွင်းရန် ဤ header ဖိုင်များ လိုအပ်သည်။ ဤ header ဖိုင်များကို တိတိကျကျ ထည့်သွင်းမထားပါက အချို့ကုဒ်များကို compile လုပ်မည်မဟုတ်ဘဲ compiler အမှားများ ဖြစ်ပေါ်မည်။

1. အောက်ပါကုဒ်ကို အပေါ်တွင် ထည့်ပါ `setup` function ၏-

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    ဤကုဒ်သည် စက်က WiFi နှင့် မချိတ်ဆက်ရသေးသရွေ့ ထပ်ခါတလဲလဲ လုပ်ဆောင်ပြီး config header ဖိုင်မှ SSID နှင့် စကားဝှက်ကို အသုံးပြုကာ ချိတ်ဆက်ရန် ကြိုးစားသည်။

1. ဤ function ကို ခေါ်သည့်ကုဒ်ကို အောက်ခြေတွင် ထည့်ပါ `setup` pin များကို သတ်မှတ်ပြီးနောက် function ၏။

    ```cpp
    connectWiFi();
    ```

1. WiFi ချိတ်ဆက်မှု အလုပ်လုပ်ကြောင်း စစ်ဆေးရန် ဤကုဒ်ကို သင့်စက်ထဲသို့ Upload လုပ်ပါ။ Serial Monitor တွင် ဤအရာကို မြင်ရပါမည်။

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT နှင့် ချိတ်ဆက်ပါ

Wio Terminal သည် WiFi နှင့် ချိတ်ဆက်ပြီးသည်နှင့် MQTT broker နှင့် ချိတ်ဆက်နိုင်ပါပြီ။

### လုပ်ဆောင်ရန် - MQTT နှင့် ချိတ်ဆက်ပါ

MQTT broker နှင့် ချိတ်ဆက်ပါ။

1. အောက်ပါကုဒ်ကို အောက်ခြေတွင် ထည့်ပါ `config.h` MQTT broker အတွက် ချိတ်ဆက်မှုအသေးစိတ်များကို သတ်မှတ်ရန် ဖိုင်ထဲသို့-

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    အစားထိုးပါ `<ID>` ဤစက်၏ client အမည်အဖြစ်နှင့် နောက်ပိုင်းတွင် စက်က publish နှင့် subscribe လုပ်မည့် topic များအတွက် အသုံးပြုမည့် ထူးခြားသော ID တစ်ခုဖြင့်။ *test.mosquitto.org* broker သည် အများသုံးဖြစ်ပြီး ဤတာဝန်ကို လုပ်ဆောင်နေသော အခြားကျောင်းသားများအပါအဝင် လူများစွာက အသုံးပြုကြသည်။ ထူးခြားသော MQTT client အမည်နှင့် topic အမည်များ ရှိခြင်းက သင့်ကုဒ်သည် အခြားသူ၏ကုဒ်နှင့် မတိုက်ဆိုင်စေရန် သေချာစေသည်။ ဤတာဝန်၏ နောက်ပိုင်းတွင် server ကုဒ်ကို ဖန်တီးရာ၌လည်း ဤ ID ကို လိုအပ်ပါမည်။

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. ဖွင့်ပါ `main.cpp` ဖိုင်ကို၊ အောက်ပါကုဒ်ကို ထည့်ပါ `connectWiFi` function ၏အောက်နှင့် `setup` function ၏အပေါ်တွင်-

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    ဤကုဒ်သည် Wio Terminal WiFi libraries များကို အသုံးပြု၍ WiFi client တစ်ခုကို ဖန်တီးပြီး ၎င်းကိုအသုံးပြုကာ MQTT client တစ်ခုကို ဖန်တီးသည်။

1. ဤကုဒ်၏အောက်တွင် အောက်ပါအရာကို ထည့်ပါ-

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    ဤ function သည် MQTT broker နှင့် ချိတ်ဆက်မှုကို စမ်းသပ်ပြီး ချိတ်ဆက်မထားပါက ပြန်လည်ချိတ်ဆက်သည်။ ချိတ်ဆက်မထားသရွေ့ အချိန်တိုင်း ထပ်ခါတလဲလဲ လုပ်ဆောင်ကာ config header ဖိုင်တွင် သတ်မှတ်ထားသော ထူးခြားသည့် client အမည်ကို အသုံးပြု၍ ချိတ်ဆက်ရန် ကြိုးစားသည်။

    If the connection fails, it retries after 5 seconds.

1. အောက်ပါကုဒ်ကို အောက်တွင် ထည့်ပါ `reconnectMQTTClient` function ၏-

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    ဤကုဒ်သည် client အတွက် MQTT broker ကို သတ်မှတ်ပေးပြီး message တစ်ခု လက်ခံရရှိသည့်အခါ ခေါ်ယူမည့် callback ကိုလည်း စီစဉ်ပေးသည်။ ထို့နောက် broker နှင့် ချိတ်ဆက်ရန် ကြိုးစားသည်။

1. ခေါ်ပါ `createMQTTClient` function ကို `setup` WiFi ချိတ်ဆက်ပြီးနောက် function အတွင်းတွင်။

1. တစ်ခုလုံးကို အစားထိုးပါ `loop` အောက်ပါအရာဖြင့်-

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    ဤကုဒ်သည် MQTT broker နှင့် ပြန်လည်ချိတ်ဆက်ခြင်းဖြင့် စတင်သည်။ ဤချိတ်ဆက်မှုများသည် အလွယ်တကူ ပြတ်တောက်နိုင်သောကြောင့် ပုံမှန်စစ်ဆေးပြီး လိုအပ်ပါက ပြန်လည်ချိတ်ဆက်သင့်သည်။ ထို့နောက် ၎င်းသည် `loop` subscribe လုပ်ထားသော topic မှ ဝင်လာသည့် message များကို ကိုင်တွယ်ရန် MQTT client ပေါ်ရှိ method ကို ခေါ်သည်။ ဤ app သည် single-threaded ဖြစ်သောကြောင့် နောက်ခံ thread တစ်ခုတွင် message များကို လက်ခံ၍မရပါ။ ထို့ကြောင့် network connection တွင် စောင့်ဆိုင်းနေသော message များကို ကိုင်တွယ်ရန် main thread ၏အချိန်ကို ခွဲဝေပေးရသည်။

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. ကုဒ်ကို သင့် Wio Terminal ထဲသို့ Upload လုပ်ပြီး စက်က WiFi နှင့် MQTT သို့ ချိတ်ဆက်နေသည်ကို Serial Monitor တွင် ကြည့်ရှုပါ။

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> ဤကုဒ်ကို အောက်ပါနေရာတွင် ရှာနိုင်သည် [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ဖိုလ်ဒါ။

😀 သင့်စက်ကို MQTT broker တစ်ခုနှင့် အောင်မြင်စွာ ချိတ်ဆက်နိုင်ပါပြီ။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
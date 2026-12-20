# အင်တာနက်မှတစ်ဆင့် သင့်ညမီးကို ထိန်းချုပ်ပါ - Wio Terminal

ဤသင်ခန်းစာ၏ အပိုင်းတွင် MQTT broker မှ သင့် Wio Terminal သို့ ပေးပို့သော command များကို subscribe လုပ်ပါမည်။

## command များကို subscribe လုပ်ခြင်း

နောက်တစ်ဆင့်မှာ MQTT broker မှ ပေးပို့သော command များကို subscribe လုပ်ပြီး ၎င်းတို့ကို တုံ့ပြန်ရန်ဖြစ်သည်။

### လုပ်ဆောင်ရန်

command များကို subscribe လုပ်ပါ။

1. VS Code တွင် ညမီးပရောဂျက်ကို ဖွင့်ပါ။

1. အောက်ပါကုဒ်ကို `config.h` ဖိုင်၏အောက်ဆုံးတွင် ထည့်ပြီး command များအတွက် topic အမည်ကို သတ်မှတ်ပါ။

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    ဤ `SERVER_COMMAND_TOPIC` သည် LED command များကို လက်ခံရရှိရန် device က subscribe လုပ်မည့် topic ဖြစ်သည်။

1. အောက်ပါစာကြောင်းကို `reconnectMQTTClient` function ၏အဆုံးတွင် ထည့်ပြီး MQTT client ပြန်လည်ချိတ်ဆက်သောအခါ command topic ကို subscribe လုပ်ပါ။

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. အောက်ပါကုဒ်ကို `reconnectMQTTClient` function အောက်တွင် ထည့်ပါ။

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    server မှ message တစ်ခု လက်ခံရရှိသောအခါ MQTT client က ခေါ်ယူမည့် callback function သည် ဤ function ဖြစ်သည်။

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. အောက်ပါကုဒ်ကို `createMQTTClient` function တွင် ထည့်ပါ။

    ```cpp
    client.setCallback(clientCallback);
    ```

    ဤကုဒ်သည် `clientCallback` ကို MQTT broker မှ message တစ်ခု လက်ခံရရှိသောအခါ ခေါ်ယူမည့် callback အဖြစ် သတ်မှတ်သည်။

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. ကုဒ်ကို သင့် Wio Terminal သို့ upload လုပ်ပြီး MQTT broker သို့ ပေးပို့နေသော အလင်းရောင်အဆင့်များကို Serial Monitor တွင် ကြည့်ပါ။

1. သင့်ရုပ်ပိုင်းဆိုင်ရာ သို့မဟုတ် virtual device က သိရှိသော အလင်းရောင်အဆင့်များကို ချိန်ညှိပါ။ Terminal တွင် message များ လက်ခံရရှိပြီး command များ ပေးပို့နေသည်ကို မြင်ရပါမည်။ အလင်းရောင်အဆင့်ပေါ်မူတည်၍ LED ကို အဖွင့်အပိတ်လုပ်နေသည်ကိုလည်း မြင်ရပါမည်။

> 💁 ဤကုဒ်ကို [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) ဖိုဒါတွင် တွေ့နိုင်သည်။

😀 သင့် device ကို MQTT broker မှ command များကို တုံ့ပြန်စေရန် ကုဒ်ရေးသားခြင်း အောင်မြင်စွာ ပြီးဆုံးပါပြီ။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# အင်တာနက်မှတစ်ဆင့် သင့်ညမီးကို ထိန်းချုပ်ပါ - Virtual IoT Hardware နှင့် Raspberry Pi

ဤသင်ခန်းစာအပိုင်းတွင် MQTT broker မှ သင့် Raspberry Pi သို့မဟုတ် virtual IoT စက်ထံ ပေးပို့သော command များကို subscribe လုပ်ပါမည်။

## Command များကို subscribe လုပ်ခြင်း

နောက်တစ်ဆင့်မှာ MQTT broker မှ ပေးပို့သော command များကို subscribe လုပ်ပြီး ၎င်းတို့ကို တုံ့ပြန်ရန်ဖြစ်သည်။

### လုပ်ဆောင်ရန်

Command များကို subscribe လုပ်ပါ။

1. VS Code တွင် nightlight ပရောဂျက်ကို ဖွင့်ပါ။

1. virtual IoT စက်ကို အသုံးပြုနေပါက terminal တွင် virtual environment လည်ပတ်နေကြောင်း သေချာပါစေ။ Raspberry Pi ကို အသုံးပြုနေပါက virtual environment ကို အသုံးပြုမည်မဟုတ်ပါ။

1. အောက်ပါကုဒ်ကို သတ်မှတ်ချက်များ၏ `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    အဆိုပါ `server_command_topic` သည် LED command များကို လက်ခံရရှိရန် စက်က subscribe လုပ်မည့် MQTT topic ဖြစ်သည်။

1. အောက်ပါကုဒ်ကို main loop ၏အပေါ်၊ `mqtt_client.loop_start()` လိုင်း၏နောက်တွင် ထည့်ပါ။

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    ဤကုဒ်သည် `handle_command`ဟူသော function တစ်ခုကို သတ်မှတ်ထားပြီး၊ ၎င်းသည် message တစ်ခုကို JSON document အဖြစ်ဖတ်ကာ `led_on` property ၏တန်ဖိုးကို ရှာဖွေသည်။ ၎င်းကို `True` ဟု သတ်မှတ်ထားပါက LED ကို ဖွင့်မည်၊ မဟုတ်ပါက ပိတ်မည်။

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. တာဝန်၏ ယခင်အပိုင်းမှ ကုဒ်ကို လုပ်ဆောင်ခဲ့သည့်နည်းအတိုင်း ဤကုဒ်ကို လုပ်ဆောင်ပါ။ virtual IoT စက်ကို အသုံးပြုနေပါက CounterFit app လည်ပတ်နေပြီး အလင်းအာရုံခံကိရိယာနှင့် LED ကို မှန်ကန်သော pin များတွင် ဖန်တီးထားကြောင်း သေချာပါစေ။

1. သင့်ရုပ်ပိုင်းဆိုင်ရာ သို့မဟုတ် virtual စက်က သိရှိသည့် အလင်းအဆင့်များကို ပြောင်းလဲပါ။ လက်ခံရရှိသော message များနှင့် ပေးပို့သော command များကို terminal တွင် ရေးသားဖော်ပြမည်။ အလင်းအဆင့်ပေါ်မူတည်၍ LED ကိုလည်း ဖွင့်ပိတ်လုပ်မည်။

> 💁 ဤကုဒ်ကို [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ဖိုလ်ဒါ သို့မဟုတ် [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 MQTT broker မှ command များကို တုံ့ပြန်ရန် သင့်စက်ကို အောင်မြင်စွာ ကုဒ်ရေးသားပြီးပါပြီ။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
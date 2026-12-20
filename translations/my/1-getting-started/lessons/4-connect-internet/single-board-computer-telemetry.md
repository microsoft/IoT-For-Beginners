# သင်၏ ညမီးကို အင်တာနက်မှတစ်ဆင့် ထိန်းချုပ်ခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

ဤသင်ခန်းစာအပိုင်းတွင် သင်၏ Raspberry Pi သို့မဟုတ် virtual IoT စက်မှ အလင်းရောင်အဆင့်များပါဝင်သော telemetry ကို MQTT broker သို့ ပေးပို့မည်။

## Telemetry ထုတ်လွှင့်ခြင်း

နောက်တစ်ဆင့်မှာ telemetry ပါဝင်သည့် JSON စာရွက်စာတမ်းတစ်ခု ဖန်တီးပြီး MQTT broker သို့ ပေးပို့ရန်ဖြစ်သည်။

### လုပ်ဆောင်ရန်

MQTT broker သို့ telemetry ထုတ်လွှင့်ပါ။

1. VS Code တွင် nightlight ပရောဂျက်ကို ဖွင့်ပါ။

1. virtual IoT စက်ကို အသုံးပြုနေပါက terminal တွင် virtual environment လုပ်ဆောင်နေကြောင်း သေချာပါစေ။ Raspberry Pi ကို အသုံးပြုနေပါက virtual environment ကို အသုံးပြုမည်မဟုတ်ပါ။

1. အောက်ပါ import ကို `app.py` ဖိုင်၏ ထိပ်ဆုံးတွင် ထည့်ပါ:

    ```python
    import json
    ```

    အဆိုပါ `json` စာကြည့်တိုက်ကို telemetry ကို JSON စာရွက်စာတမ်းအဖြစ် ကုဒ်ပြောင်းရန် အသုံးပြုသည်။

1. အောက်ပါကို `client_name` ကြေညာချက်၏နောက်တွင် ထည့်ပါ:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    အဆိုပါ `client_telemetry_topic` သည် စက်က အလင်းရောင်အဆင့်များကို ထုတ်လွှင့်မည့် MQTT topic ဖြစ်သည်။

1. ဖိုင်၏အဆုံးရှိ `while True:` loop ၏ အကြောင်းအရာကို အောက်ပါအတိုင်း အစားထိုးပါ:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    ဤကုဒ်သည် အလင်းရောင်အဆင့်ကို JSON စာရွက်စာတမ်းတစ်ခုအဖြစ် ထုပ်ပိုးပြီး MQTT broker သို့ ထုတ်လွှင့်သည်။ ထို့နောက် မက်ဆေ့ချ်များ ပေးပို့သည့် အကြိမ်ရေကို လျှော့ချရန် ခဏစောင့်သည်။

1. တာဝန်၏ ယခင်အပိုင်းမှ ကုဒ်ကို လုပ်ဆောင်ခဲ့သည့်အတိုင်း ဤကုဒ်ကို လုပ်ဆောင်ပါ။ virtual IoT စက်ကို အသုံးပြုနေပါက CounterFit အက်ပ်သည် လုပ်ဆောင်နေပြီး အလင်းအာရုံခံကိရိယာနှင့် LED ကို မှန်ကန်သော pin များတွင် ဖန်တီးထားကြောင်း သေချာပါစေ။

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 ဤကုဒ်ကို [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ဖိုင်တွဲ သို့မဟုတ် [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) ဖိုင်တွဲတွင် တွေ့နိုင်သည်။

😀 သင်၏စက်မှ telemetry ကို အောင်မြင်စွာ ပေးပို့နိုင်ပါပြီ။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
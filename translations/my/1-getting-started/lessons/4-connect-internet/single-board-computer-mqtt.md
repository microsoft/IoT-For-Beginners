# အင်တာနက်မှတစ်ဆင့် သင့်ညမီးကို ထိန်းချုပ်ပါ - Virtual IoT Hardware နှင့် Raspberry Pi

IoT စက်ပစ္စည်းသည် ဆက်သွယ်ရန် ကုဒ်ရေးသားထားရန် လိုအပ်သည် *test.mosquitto.org* ထံသို့ MQTT ကို အသုံးပြု၍ အလင်းအာရုံခံကိရိယာမှ ဖတ်ရှုချက်ပါဝင်သော telemetry တန်ဖိုးများကို ပို့ပြီး LED ကို ထိန်းချုပ်ရန် command များကို လက်ခံပါ။

ဤသင်ခန်းစာအပိုင်းတွင် သင့် Raspberry Pi သို့မဟုတ် virtual IoT စက်ပစ္စည်းကို MQTT broker တစ်ခုနှင့် ချိတ်ဆက်မည်။

## MQTT client package ကို ထည့်သွင်းပါ

MQTT broker နှင့် ဆက်သွယ်ရန်၊ သင့် Pi တွင်ဖြစ်စေ virtual စက်ပစ္စည်းကို အသုံးပြုပါက သင့် virtual environment တွင်ဖြစ်စေ MQTT library pip package တစ်ခုကို ထည့်သွင်းရန် လိုအပ်သည်။

### လုပ်ဆောင်ရန်

pip package ကို ထည့်သွင်းပါ

1. VS Code တွင် nightlight project ကို ဖွင့်ပါ။

1. virtual IoT စက်ပစ္စည်းကို အသုံးပြုပါက terminal သည် virtual environment ကို အသုံးပြုနေကြောင်း သေချာပါစေ။ Raspberry Pi ကို အသုံးပြုပါက virtual environment ကို အသုံးပြုမည်မဟုတ်ပါ။

1. MQTT pip package ကို ထည့်သွင်းရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ။

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## စက်ပစ္စည်းအတွက် ကုဒ်ရေးပါ

စက်ပစ္စည်းအတွက် ကုဒ်ရေးရန် အသင့်ဖြစ်ပါပြီ။

### လုပ်ဆောင်ရန်

စက်ပစ္စည်းကုဒ်ကို ရေးပါ။

1. အောက်ပါ import ကို `app.py` ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ။

    ```python
    import paho.mqtt.client as mqtt
    ```

    ဤ `paho.mqtt.client` library သည် သင့် app ကို MQTT မှတစ်ဆင့် ဆက်သွယ်နိုင်စေသည်။

1. အလင်းအာရုံခံကိရိယာနှင့် LED ကို သတ်မှတ်ထားသည့်နေရာများ၏နောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    အစားထိုးပါ `<ID>` ကို ဤစက်ပစ္စည်း client အမည်အဖြစ် အသုံးပြုမည့် ထူးခြားသော ID တစ်ခုဖြင့် အစားထိုးပြီး၊ နောက်ပိုင်းတွင် ဤစက်ပစ္စည်းက ထုတ်ဝေမည့်နှင့် စာရင်းသွင်းမည့် topic များအတွက်လည်း အသုံးပြုပါ။ *test.mosquitto.org* broker သည် အများပြည်သူသုံးဖြစ်ပြီး ဤတာဝန်ကို လုပ်ဆောင်နေသော အခြားကျောင်းသားများအပါအဝင် လူအများက အသုံးပြုကြသည်။ ထူးခြားသော MQTT client အမည်နှင့် topic အမည်များကို သတ်မှတ်ခြင်းဖြင့် သင့်ကုဒ်သည် အခြားသူများ၏ကုဒ်နှင့် မရောထွေးစေပါ။ ဤတာဝန်၏ နောက်ပိုင်းတွင် server ကုဒ်ကို ဖန်တီးရာ၌လည်း ဤ ID ကို လိုအပ်မည်။

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. MQTT client object တစ်ခု ဖန်တီးပြီး MQTT broker သို့ ချိတ်ဆက်ရန် ဤကုဒ်အသစ်၏အောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    ဤကုဒ်သည် Paho ၏ version 2 callback API ကို အသုံးပြု၍ client object ကို ဖန်တီးပြီး `client_id` ကို သင့်ထူးခြားသော client အမည်အဖြစ် သတ်မှတ်သည်။ ၎င်းသည် အများသုံး MQTT broker သို့ ချိတ်ဆက်ပြီး စာရင်းသွင်းထားသည့် topic များမှ message များကို နားထောင်နေသော processing loop ကို နောက်ခံ thread တစ်ခုတွင် စတင်လုပ်ဆောင်စေသည်။ Paho 2 အတွက် Python 3.7 သို့မဟုတ် နောက်ပိုင်းဗားရှင်း လိုအပ်သည်။ လက်ရှိ ပံ့ပိုးပေးထားသော Python ဗားရှင်းကို အသုံးပြုပါ။

1. တာဝန်၏ ယခင်အပိုင်းမှ ကုဒ်ကို လုပ်ဆောင်ခဲ့သည့်နည်းအတိုင်း ဤကုဒ်ကို လုပ်ဆောင်ပါ။ virtual IoT စက်ပစ္စည်းကို အသုံးပြုပါက CounterFit app ကို လုပ်ဆောင်နေကြောင်းနှင့် အလင်းအာရုံခံကိရိယာနှင့် LED ကို မှန်ကန်သော pin များတွင် ဖန်တီးထားကြောင်း သေချာပါစေ။

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 ဤကုဒ်ကို [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) ဖိုင်တွဲတွင်ဖြစ်စေ၊ [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) ဖိုင်တွဲတွင်ဖြစ်စေ ရှာတွေ့နိုင်သည်။

😀 သင့်စက်ပစ္စည်းကို MQTT broker တစ်ခုသို့ အောင်မြင်စွာ ချိတ်ဆက်ပြီးပါပြီ။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
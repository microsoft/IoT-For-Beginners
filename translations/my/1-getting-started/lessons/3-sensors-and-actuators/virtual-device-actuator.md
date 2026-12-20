# ညမီးတစ်ခု တည်ဆောက်ခြင်း - Virtual IoT Hardware

ဤသင်ခန်းစာအပိုင်းတွင် သင်သည် သင်၏ virtual IoT စက်တွင် LED တစ်ခု ထည့်သွင်းပြီး ညမီးတစ်ခု ဖန်တီးရန် ၎င်းကို အသုံးပြုမည်ဖြစ်သည်။

## Virtual Hardware

ညမီးအတွက် CounterFit အက်ပ်တွင် ဖန်တီးထားသော actuator တစ်ခု လိုအပ်သည်။

actuator သည် **LED**. ရုပ်ပိုင်းဆိုင်ရာ IoT စက်တစ်ခုတွင် ၎င်းသည် [အလင်းထုတ်လွှတ်ဒိုင်အုတ်](https://wikipedia.org/wiki/Light-emitting_diode) ဖြစ်ပြီး လျှပ်စီးကြောင်း စီးဆင်းသောအခါ အလင်းထုတ်လွှတ်သည်။ ၎င်းသည် အခြေအနေ ၂ မျိုးဖြစ်သော ဖွင့်ခြင်းနှင့် ပိတ်ခြင်းတို့ကိုသာ ရှိသည့် ဒစ်ဂျစ်တယ် actuator တစ်ခုဖြစ်သည်။ တန်ဖိုး 1 ပေးပို့လျှင် LED ကို ဖွင့်ပြီး 0 ပေးပို့လျှင် ပိတ်သည်။

ညမီး၏ pseudo-code ယုတ္တိမှာ -

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### CounterFit တွင် actuator ထည့်သွင်းခြင်း

virtual LED တစ်ခုကို အသုံးပြုရန် ၎င်းကို CounterFit အက်ပ်တွင် ထည့်သွင်းရမည်

#### လုပ်ငန်း - CounterFit တွင် actuator ထည့်သွင်းခြင်း

CounterFit အက်ပ်တွင် LED ကို ထည့်သွင်းပါ။

1. ဤတာဝန်၏ ယခင်အပိုင်းမှ CounterFit ဝဘ်အက်ပ် အလုပ်လုပ်နေကြောင်း သေချာပါစေ။ မလုပ်ဆောင်နေပါက ၎င်းကို စတင်ပြီး အလင်းအာရုံခံကိရိယာကို ထပ်ထည့်ပါ။

1. LED တစ်ခု ဖန်တီးပါ-

    1. ရှိ *Create actuator* အကွက်တွင် *Actuator* အကန့်ရှိ *Actuator type* အကွက်ကို ဖွင့်ချပြီး *LED*.

    1. သတ်မှတ်ပါ *Pin* အဖြစ် *5*

    1. ကို ရွေးချယ်ပါ **Add** ခလုတ်ကို နှိပ်၍ Pin 5 တွင် LED ကို ဖန်တီးပါ

    ![LED ဆက်တင်များ](../../../../../translated_images/my/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED ကို ဖန်တီးပြီး actuator စာရင်းတွင် ပြသပါလိမ့်မည်။

    ![ဖန်တီးထားသော LED](../../../../../translated_images/my/counterfit-led.c0ab02de6d256ad8.webp)

    LED ကို ဖန်တီးပြီးနောက်၊ *Color* ရွေးချယ်ကိရိယာကို အသုံးပြု၍ အရောင်ကို ပြောင်းလဲနိုင်သည်။ **Set** အရောင်ကို ရွေးချယ်ပြီးနောက် ပြောင်းလဲရန် ခလုတ်ကို နှိပ်ပါ။

### ညမီးကို ပရိုဂရမ်ရေးသားခြင်း

ယခုအခါ CounterFit အလင်းအာရုံခံကိရိယာနှင့် LED ကို အသုံးပြု၍ ညမီးကို ပရိုဂရမ်ရေးသားနိုင်ပါပြီ။

#### လုပ်ငန်း - ညမီးကို ပရိုဂရမ်ရေးသားခြင်း

ညမီးကို ပရိုဂရမ်ရေးသားပါ။

1. ဤတာဝန်၏ ယခင်အပိုင်းတွင် ဖန်တီးခဲ့သော ညမီးပရောဂျက်ကို VS Code တွင် ဖွင့်ပါ။ လိုအပ်ပါက virtual environment ကို အသုံးပြုနေကြောင်း သေချာစေရန် terminal ကို ပိတ်ပြီး အသစ်ပြန်ဖွင့်ပါ။

1. ကို ဖွင့်ပါ `app.py` ဖိုင်

1. အောက်ပါကုဒ်ကို `app.py` ဖိုင်တွင် ထည့်ပြီး လိုအပ်သော library ကို import လုပ်ရန် ချိတ်ဆက်ပါ။ ၎င်းကို အပေါ်ဆုံးတွင်၊ အခြား `import` စာကြောင်းများအောက်၌ ထည့်သွင်းပါ။

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    ဤ `from counterfit_shims_grove.grove_led import GroveLed` statement သည် `GroveLed` ကို CounterFit Grove shim Python libraries မှ import လုပ်သည်။ ဤ library တွင် CounterFit အက်ပ်၌ ဖန်တီးထားသော LED နှင့် အပြန်အလှန်လုပ်ဆောင်ရန် ကုဒ်ပါရှိသည်။

1. အောက်ပါကုဒ်ကို `light_sensor` ကြေညာချက်နောက်တွင် ထည့်၍ LED ကို စီမံခန့်ခွဲသည့် class ၏ instance တစ်ခု ဖန်တီးပါ-

    ```python
    led = GroveLed(5)
    ```

    ဤစာကြောင်းသည် `led = GroveLed(5)` ၏ instance တစ်ခုကို ဖန်တီးပြီး ၎င်းကို `GroveLed` class နှင့် ချိတ်ဆက်ပေးသည်။ ၎င်းသည် LED ချိတ်ဆက်ထားသော CounterFit Grove pin ဖြစ်သည်။ **5** - LED ချိတ်ဆက်ထားသော CounterFit Grove pin ဖြစ်သည်။

1. အတွင်းတွင် စစ်ဆေးချက်တစ်ခု ထည့်ပါ `while` loop ထဲရှိ `time.sleep` မတိုင်မီ၊ အလင်းအဆင့်ကို စစ်ဆေးပြီး LED ကို ဖွင့်ရန် သို့မဟုတ် ပိတ်ရန်-

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    ဤကုဒ်သည် `light` တန်ဖိုးကို စစ်ဆေးသည်။ ၎င်းသည် 300 ထက်ငယ်ပါက `on` method ကို ခေါ်ပြီး `GroveLed` class သည် LED သို့ ဒစ်ဂျစ်တယ်တန်ဖိုး 1 ပေးပို့ကာ ၎င်းကို ဖွင့်သည်။ အလင်းတန်ဖိုးသည် 300 ထက်ကြီးခြင်း သို့မဟုတ် 300 နှင့်ညီပါက `off` method ကို ခေါ်ကာ ဒစ်ဂျစ်တယ်တန်ဖိုး 0 ပေးပို့ပြီး LED ကို ပိတ်သည်။

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. VS Code Terminal မှ သင်၏ Python အက်ပ်ကို လုပ်ဆောင်ရန် အောက်ပါအမိန့်ကို run ပါ-

    ```sh
    python3 app.py
    ```

    အလင်းတန်ဖိုးများကို console တွင် ပြသပါလိမ့်မည်။

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. ကို ပြောင်းလဲပါ *Value* သို့မဟုတ် *Random* ဆက်တင်များကို ပြောင်းလဲပြီး အလင်းအဆင့်ကို 300 အထက်နှင့် အောက်သို့ ချိန်ညှိပါ။ LED သည် အဖွင့်အပိတ် ဖြစ်ပါလိမ့်မည်။

![အလင်းအဆင့် ပြောင်းလဲသည့်အခါ CounterFit အက်ပ်ရှိ LED အဖွင့်အပိတ်ဖြစ်ပုံ](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 ဤကုဒ်ကို [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 သင်၏ ညမီးပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# အချိန်မှတ်စက် သတ်မှတ်ခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

ဤသင်ခန်းစာ၏ အပိုင်းတွင် စကားပြောကို နားလည်ရန် သင့် serverless code ကို ခေါ်ယူပြီး၊ ရလဒ်များအပေါ်အခြေခံ၍ သင့် virtual IoT device သို့မဟုတ် Raspberry Pi တွင် အချိန်မှတ်စက်တစ်ခု သတ်မှတ်ပါမည်။

## အချိန်မှတ်စက် သတ်မှတ်ခြင်း

speech to text ခေါ်ဆိုမှုမှ ပြန်လာသော စာသားကို LUIS က လုပ်ဆောင်နိုင်ရန် သင့် serverless code သို့ ပေးပို့ရပါမည်။ ထိုမှ အချိန်မှတ်စက်အတွက် စက္ကန့်အရေအတွက်ကို ပြန်လည်ရယူပါမည်။ ဤစက္ကန့်အရေအတွက်ကို အချိန်မှတ်စက် သတ်မှတ်ရန် အသုံးပြုနိုင်သည်။

Python `threading.Timer` class ကို အသုံးပြု၍ အချိန်မှတ်စက်များကို သတ်မှတ်နိုင်သည်။ ဤ class သည် နှောင့်နှေးချိန်နှင့် function တစ်ခုကို လက်ခံပြီး၊ နှောင့်နှေးချိန်ပြည့်သွားသောအခါ function ကို လုပ်ဆောင်သည်။

### လုပ်ဆောင်ရန် - စာသားကို serverless function သို့ ပေးပို့ခြင်း

1. ဖွင့်ပါ `smart-timer` ပရောဂျက်ကို VS Code တွင်ဖွင့်ပြီး၊ virtual IoT device ကို အသုံးပြုနေပါက terminal တွင် virtual environment ကို ဖွင့်ထားကြောင်း သေချာပါစေ။

1. အပေါ်တွင် `process_text` function ၏အပေါ်တွင်၊ သင်ဖန်တီးထားသော REST endpoint ကို ခေါ်ရန် `get_timer_time` ဟုခေါ်သော function တစ်ခုကို ကြေညာပါ-

    ```python
    def get_timer_time(text):
    ```

1. ခေါ်ဆိုမည့် URL ကို သတ်မှတ်ရန် အောက်ပါကုဒ်ကို ဤ function ထဲသို့ ထည့်ပါ-

    ```python
    url = '<URL>'
    ```

    အစားထိုးပါ `<URL>` ပြီးခဲ့သည့်သင်ခန်းစာတွင် တည်ဆောက်ခဲ့သော rest endpoint ၏ URL ဖြင့်။ ၎င်းသည် သင့်ကွန်ပျူတာပေါ်တွင်ဖြစ်စေ cloud ပေါ်တွင်ဖြစ်စေ ဖြစ်နိုင်သည်။

1. ခေါ်ဆိုမှုသို့ JSON အဖြစ် ပေးပို့မည့် property တစ်ခုအဖြစ် စာသားကို သတ်မှတ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. ဤအောက်တွင်၊ တုံ့ပြန်မှု payload မှ `seconds` ကို ရယူပြီး၊ ခေါ်ဆိုမှု မအောင်မြင်ပါက 0 ကို ပြန်ပေးပါ-

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    အောင်မြင်သော HTTP ခေါ်ဆိုမှုများသည် 200 အပိုင်းအခြားအတွင်းရှိ status code ကို ပြန်ပေးသည်။ သင့် serverless code သည် စာသားကို လုပ်ဆောင်ပြီး set timer intent အဖြစ် အသိအမှတ်ပြုပါက 200 ကို ပြန်ပေးသည်။

### လုပ်ဆောင်ရန် - နောက်ခံ thread တွင် အချိန်မှတ်စက် သတ်မှတ်ခြင်း

1. threading Python library ကို ထည့်သွင်းရန် ဖိုင်၏ထိပ်တွင် အောက်ပါ import ကြေညာချက်ကို ထည့်ပါ-

    ```python
    import threading
    ```

1. အပေါ်တွင် `process_text` function ၏အပေါ်တွင်၊ တုံ့ပြန်မှုတစ်ခုကို ပြောပြရန် function တစ်ခုထည့်ပါ။ ယခုအချိန်တွင် ၎င်းသည် console သို့သာ ရေးသားမည်ဖြစ်သော်လည်း၊ ဤသင်ခန်းစာ၏ နောက်ပိုင်းတွင် စာသားကို ပြောပြမည်ဖြစ်သည်။

    ```python
    def say(text):
        print(text)
    ```

1. ဤအောက်တွင် အချိန်မှတ်စက် ပြီးဆုံးကြောင်း ကြေညာရန် အချိန်မှတ်စက်က ခေါ်မည့် function တစ်ခုကို ထည့်ပါ-

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    ဤ function သည် အချိန်မှတ်စက်အတွက် မိနစ်နှင့် စက္ကန့်အရေအတွက်ကို လက်ခံကာ အချိန်မှတ်စက် ပြီးဆုံးကြောင်း ပြောမည့် ဝါကျတစ်ခုကို တည်ဆောက်သည်။ ၎င်းသည် မိနစ်နှင့် စက္ကန့်အရေအတွက်ကို စစ်ဆေးပြီး တန်ဖိုးရှိသော အချိန်ယူနစ်တစ်ခုချင်းစီကိုသာ ထည့်သွင်းမည်ဖြစ်သည်။ ဥပမာ၊ မိနစ်အရေအတွက်သည် 0 ဖြစ်ပါက စက္ကန့်ကိုသာ မက်ဆေ့ချ်တွင် ထည့်သွင်းမည်ဖြစ်သည်။ ထို့နောက် ဤဝါကျကို `say` function သို့ ပေးပို့သည်။

1. ဤအောက်တွင်၊ အောက်ပါ `create_timer` အချိန်မှတ်စက်တစ်ခု ဖန်တီးရန် function ကို ထည့်ပါ-

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    ဤ function သည် command တွင် ပေးပို့မည့် အချိန်မှတ်စက်အတွက် စုစုပေါင်းစက္ကန့်အရေအတွက်ကို လက်ခံပြီး၊ ၎င်းကို မိနစ်နှင့် စက္ကန့်အဖြစ် ပြောင်းလဲသည်။ ထို့နောက် စုစုပေါင်းစက္ကန့်အရေအတွက်ကို အသုံးပြု၍ အချိန်မှတ်စက် object တစ်ခုကို ဖန်တီးကာ စတင်ပြီး၊ `announce_timer` function နှင့် မိနစ်၊ စက္ကန့်ပါဝင်သော list တစ်ခုကို ပေးပို့သည်။ အချိန်မှတ်စက် သတ်မှတ်ချိန်ပြည့်သွားသောအခါ ၎င်းသည် `announce_timer` function ကို ခေါ်ပြီး၊ ဤ list ၏ပါဝင်သည့်အရာများကို parameter များအဖြစ် ပေးပို့သည်။ ထို့ကြောင့် list ထဲရှိ ပထမအရာကို `minutes` parameter အဖြစ်၊ ဒုတိယအရာကို `seconds` parameter အဖြစ် ပေးပို့သည်။

1. ၏အဆုံးတွင် `create_timer` function သို့၊ အချိန်မှတ်စက် စတင်နေကြောင်း ကြေညာရန် အသုံးပြုသူအား ပြောမည့် မက်ဆေ့ချ်တစ်ခု တည်ဆောက်ရန် ကုဒ်အချို့ကို ထည့်ပါ-

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    ဤတွင်လည်း တန်ဖိုးရှိသော အချိန်ယူနစ်ကိုသာ ထည့်သွင်းသည်။ ထို့နောက် ဤဝါကျကို `say` function သို့ ပေးပို့သည်။

1. ၏အဆုံးတွင် အောက်ပါအရာကို ထည့်ပါ `process_text` function သို့ စာသားမှ အချိန်မှတ်စက်အတွက် အချိန်ကို ရယူပြီး၊ ထို့နောက် အချိန်မှတ်စက်ကို ဖန်တီးရန်-

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    စက္ကန့်အရေအတွက်သည် 0 ထက်ကြီးမှသာ အချိန်မှတ်စက်ကို ဖန်တီးသည်။

1. အက်ပ်ကို လုပ်ဆောင်ပြီး function app လည်း လုပ်ဆောင်နေကြောင်း သေချာပါစေ။ အချိန်မှတ်စက်အချို့ သတ်မှတ်ပါ။ အချိန်မှတ်စက် သတ်မှတ်နေကြောင်း၊ ထို့နောက် သတ်မှတ်ချိန်ပြည့်သွားကြောင်း output တွင် ပြသပါလိမ့်မည်-

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 ဤကုဒ်ကို [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) သို့မဟုတ် [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 သင့်အချိန်မှတ်စက် ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
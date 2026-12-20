# စာမှတ်သားမှုအဖြစ် ပြောင်းလဲခြင်း - Virtual IoT စက်

ဤသင်ခန်းစာအပိုင်းတွင် မိုက်ခရိုဖုန်းမှ ဖမ်းယူထားသော အသံကို speech service ကို အသုံးပြု၍ စာသားအဖြစ် ပြောင်းလဲရန် ကုဒ်ရေးသားရပါမည်။

## အသံကို စာသားအဖြစ် ပြောင်းလဲခြင်း

Windows၊ Linux နှင့် macOS တွင် speech services Python SDK ကို အသုံးပြု၍ မိုက်ခရိုဖုန်းမှ အသံကို နားထောင်ကာ တွေ့ရှိသည့် မည်သည့်စကားသံကိုမဆို စာသားအဖြစ် ပြောင်းလဲနိုင်သည်။ ၎င်းသည် အဆက်မပြတ် နားထောင်နေပြီး အသံအဆင့်များကို စစ်ဆေးကာ အသံအဆင့်ကျသွားသည့်အခါ၊ ဥပမာ စကားတစ်ပိုဒ် ပြောပြီးဆုံးသည့်အခါ၊ အသံကို စာသားအဖြစ် ပြောင်းလဲရန် ပေးပို့မည်ဖြစ်သည်။

### လုပ်ဆောင်ရန် - အသံကို စာသားအဖြစ် ပြောင်းလဲခြင်း

1. သင့်ကွန်ပျူတာတွင် Python app အသစ်တစ်ခုကို `smart-timer` ဖိုင်တစ်ခုတည်းပါဝင်ပြီး `app.py` Python virtual environment တစ်ခုပါရှိသော

1. speech services အတွက် Pip package ကို ထည့်သွင်းပါ။ virtual environment ကို activate လုပ်ထားသည့် terminal မှ ဤ package ကို ထည့်သွင်းနေကြောင်း သေချာစေပါ။

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ အောက်ပါ error ကို ရရှိပါက -
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Pip ကို အပ်ဒိတ်လုပ်ရန် လိုအပ်ပါမည်။ အောက်ပါ command ကို အသုံးပြု၍ အပ်ဒိတ်လုပ်ပြီးနောက် package ကို ထပ်မံထည့်သွင်းကြည့်ပါ။
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. အောက်ပါ import များကို `app.py` ဖိုင်ထဲသို့ ထည့်ပါ။

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    ဤအရာက အသံကို မှတ်မိရန် အသုံးပြုသည့် class အချို့ကို import လုပ်သည်။

1. configuration အချို့ကို ကြေညာရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    အစားထိုးပါ `<key>` သင့် speech service အတွက် API key ဖြင့် အစားထိုးပါ။ အစားထိုးပါ `<location>` speech service resource ကို ဖန်တီးစဉ် အသုံးပြုခဲ့သော တည်နေရာဖြင့်။

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. speech recognizer တစ်ခု ဖန်တီးရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. speech recognizer သည် နောက်ခံ thread တစ်ခုတွင် အလုပ်လုပ်ပြီး အသံကို နားထောင်ကာ ထိုအသံထဲရှိ စကားသံများကို စာသားအဖြစ် ပြောင်းလဲပေးသည်။ callback function တစ်ခုကို အသုံးပြု၍ စာသားကို ရယူနိုင်သည်။ ၎င်းသည် သင်သတ်မှတ်ပြီး recognizer သို့ ပေးပို့သည့် function ဖြစ်သည်။ စကားသံကို တွေ့ရှိတိုင်း callback ကို ခေါ်ဆိုမည်ဖြစ်သည်။ callback တစ်ခုကို သတ်မှတ်ပြီး recognizer သို့ ပေးပို့ရန်၊ ထို့ပြင် စာသားကို လုပ်ဆောင်ကာ console သို့ ရေးပေးမည့် function တစ်ခုကို သတ်မှတ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. recognizer သည် သင်ကိုယ်တိုင် စတင်ပေးမှသာ နားထောင်ခြင်းကို စတင်သည်။ မှတ်သားမှုကို စတင်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။ ၎င်းသည် နောက်ခံတွင် အလုပ်လုပ်သောကြောင့် သင့် application ဆက်လက်လည်ပတ်နေစေရန် ခဏအိပ်စေသည့် အဆုံးမရှိ loop တစ်ခုလည်း လိုအပ်မည်ဖြစ်သည်။

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. ဤ app ကို run လုပ်ပါ။ မိုက်ခရိုဖုန်းထဲသို့ စကားပြောပါ၊ အသံကို စာသားအဖြစ် ပြောင်းလဲထားသည့် ရလဒ်ကို console တွင် ပြသမည်ဖြစ်သည်။

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    ဝါကျအမျိုးမျိုးကို စမ်းသပ်ပြောကြည့်ပါ။ အသံတူသော်လည်း အဓိပ္ပာယ်မတူသည့် စကားလုံးများပါသော ဝါကျများကိုလည်း စမ်းပြောပါ။ ဥပမာ၊ အင်္ဂလိပ်လို ပြောနေပါက 'ငှက်ပျောသီးနှစ်လုံး ဝယ်ချင်တယ်၊ ပန်းသီးတစ်လုံးလည်း ဝယ်ချင်တယ်' ဟု ပြောကြည့်ပါ။ စကားလုံးများ၏ အသံကိုသာ မကြည့်ဘဲ အကြောင်းအရာအပေါ် မူတည်၍ to၊ two နှင့် too တို့အနက် မှန်ကန်သည့် စကားလုံးကို အသုံးပြုပုံကို သတိပြုပါ။

> ဤကုဒ်ကို [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်ပါသည်။

😀 သင့်အသံမှ စာသားပြောင်းလဲသည့် ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
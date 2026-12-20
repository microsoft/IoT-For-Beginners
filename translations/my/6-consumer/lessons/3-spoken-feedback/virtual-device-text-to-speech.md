# စာသားမှ စကားသံသို့ - Virtual IoT စက်

ဤသင်ခန်းစာအပိုင်းတွင် speech service ကို အသုံးပြုပြီး စာသားကို စကားသံအဖြစ် ပြောင်းလဲရန် ကုဒ်ရေးသားပါမည်။

## စာသားကို စကားသံအဖြစ် ပြောင်းလဲခြင်း

ပြီးခဲ့သည့်သင်ခန်းစာတွင် စကားသံကို စာသားအဖြစ် ပြောင်းလဲရန် သင်အသုံးပြုခဲ့သော speech services SDK ကို စာသားကို စကားသံအဖြစ် ပြန်လည်ပြောင်းလဲရန်လည်း အသုံးပြုနိုင်သည်။ စကားသံကို တောင်းဆိုသည့်အခါ အသုံးပြုမည့် voice ကို သတ်မှတ်ပေးရန် လိုအပ်သည်၊ အကြောင်းမှာ စကားသံကို မတူညီသော voice အမျိုးမျိုးဖြင့် ထုတ်လုပ်နိုင်သောကြောင့်ဖြစ်သည်။

ဘာသာစကားတစ်ခုစီတွင် မတူညီသော voice အမျိုးမျိုး ရှိပြီး၊ ဘာသာစကားတစ်ခုစီအတွက် ပံ့ပိုးထားသော voice များစာရင်းကို speech services SDK မှ ရယူနိုင်သည်။

### လုပ်ဆောင်ရန် - စာသားကို စကားသံအဖြစ် ပြောင်းလဲခြင်း

1. ဖွင့်ပါ `smart-timer` ပရောဂျက်ကို VS Code တွင် ဖွင့်ပြီး terminal တွင် virtual environment ကို အသက်ဝင်နေကြောင်း သေချာစေပါ။

1. ထည့်သွင်းပါ `SpeechSynthesizer` မှ `azure.cognitiveservices.speech` package ကို ရှိပြီးသား imports များထဲသို့ ထည့်ခြင်းဖြင့် ထည့်သွင်းပါ -

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. ၏ အပေါ်တွင် `say` function အတွက် speech synthesizer နှင့် အသုံးပြုမည့် speech configuration တစ်ခု ဖန်တီးပါ -

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    ဤနေရာတွင် recognizer အတွက် အသုံးပြုခဲ့သော API key၊ တည်နေရာနှင့် ဘာသာစကားတို့ကိုပင် အသုံးပြုထားသည်။

1. ၎င်းအောက်တွင် voice တစ်ခုရယူပြီး speech config တွင် သတ်မှတ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ -

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    ဤလုပ်ဆောင်ချက်သည် ရရှိနိုင်သော voice အားလုံးစာရင်းကို ရယူပြီး၊ အသုံးပြုနေသော ဘာသာစကားနှင့် ကိုက်ညီသည့် ပထမဆုံး voice ကို ရှာဖွေသည်။

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. အကြောင်းအရာကို အပ်ဒိတ်လုပ်ပါ `say` တုံ့ပြန်ချက်အတွက် SSML ဖန်တီးရန် function ကို ပြင်ဆင်ပါ -

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. ၎င်းအောက်တွင် speech recognition ကို ရပ်ပါ၊ SSML ကို အသံထွက်ဖတ်ပါ၊ ထို့နောက် recognition ကို ပြန်စပါ -

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    စာသားကို အသံထွက်ဖတ်နေစဉ် recognition ကို ရပ်ထားခြင်းဖြင့် timer စတင်ကြောင်း ကြေညာသည့်အသံကို ဖမ်းယူမိခြင်း၊ LUIS သို့ ပို့ခြင်းနှင့် timer အသစ်သတ်မှတ်ရန် တောင်းဆိုချက်အဖြစ် အဓိပ္ပာယ်ကောက်ယူမိခြင်းတို့ကို ကာကွယ်သည်။

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. အက်ပ်ကို လုပ်ဆောင်ပြီး function app ကိုလည်း လုပ်ဆောင်နေကြောင်း သေချာစေပါ။ timer အချို့ သတ်မှတ်ပါ။ timer သတ်မှတ်ပြီးကြောင်း ပြောသည့် အသံတုံ့ပြန်ချက်ကို ကြားရမည်ဖြစ်ပြီး၊ timer ပြီးဆုံးသည့်အခါ နောက်ထပ် အသံတုံ့ပြန်ချက်ကို ကြားရပါမည်။

> ဤကုဒ်ကို [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 သင့် timer ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
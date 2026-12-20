# စကားပြောကို ဘာသာပြန်ခြင်း - Virtual IoT Device

ဤသင်ခန်းစာ၏ ဤအပိုင်းတွင်၊ speech service ကို အသုံးပြု၍ စကားပြောကို စာသားအဖြစ် ပြောင်းလဲရာ၌ ဘာသာပြန်ရန်၊ ထို့နောက် စကားပြောဖြင့် တုံ့ပြန်ချက်ထုတ်ပေးမီ Translator service ကို အသုံးပြု၍ စာသားကို ဘာသာပြန်ရန် ကုဒ်ရေးသားပါမည်။

## စကားပြောကို ဘာသာပြန်ရန် speech service ကို အသုံးပြုခြင်း

speech service သည် စကားပြောကို လက်ခံပြီး တူညီသောဘာသာစကားဖြင့် စာသားအဖြစ် ပြောင်းလဲပေးနိုင်ရုံသာမက၊ ရလဒ်ကို အခြားဘာသာစကားများသို့လည်း ဘာသာပြန်ပေးနိုင်သည်။

### လုပ်ဆောင်ရန် - စကားပြောကို ဘာသာပြန်ရန် speech service ကို အသုံးပြုခြင်း

1. ဖွင့်ပါ `smart-timer` ပရောဂျက်ကို VS Code တွင်ဖွင့်ပြီး terminal တွင် virtual environment ကို ဖွင့်ထားကြောင်း သေချာပါစေ။

1. ရှိပြီးသား import များ၏အောက်တွင် အောက်ပါ import ကြေညာချက်များကို ထည့်ပါ-

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    ဤအရာက စကားပြောကို ဘာသာပြန်ရန် အသုံးပြုသည့် class များနှင့် `requests` ဤသင်ခန်းစာနောက်ပိုင်းတွင် Translator service ကို ခေါ်ဆိုရန် အသုံးပြုမည့် library ကို import လုပ်သည်။

1. သင့် smart timer တွင် ဘာသာစကား ၂ မျိုး သတ်မှတ်ထားမည်ဖြစ်သည် - LUIS ကို လေ့ကျင့်ရန် အသုံးပြုခဲ့သော ဆာဗာ၏ ဘာသာစကား (အသုံးပြုသူအား ပြောမည့် မက်ဆေ့ချ်များကို ဖန်တီးရာတွင်လည်း ထိုဘာသာစကားကို အသုံးပြုသည်)နှင့် အသုံးပြုသူ ပြောဆိုသည့် ဘာသာစကားတို့ ဖြစ်သည်။ `language` ပြောင်းလဲမှုကို အသုံးပြုသူ ပြောဆိုမည့် ဘာသာစကားအဖြစ် သတ်မှတ်ပြီး၊ LUIS ကို လေ့ကျင့်ရန် အသုံးပြုသည့် ဘာသာစကားအတွက် `server_language` အမည်ရှိသော variable အသစ်တစ်ခု ထည့်ပါ-

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    အစားထိုးပါ `<user language>` သင်ပြောဆိုမည့် ဘာသာစကား၏ locale အမည်ဖြင့် အစားထိုးပါ။ ဥပမာ `fr-FR` ပြင်သစ်ဘာသာအတွက်၊ သို့မဟုတ် `zn-HK` ကန်တုံဘာသာအတွက် ဖြစ်သည်။

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/my/bing-translate.348aa796d6efe2a9.webp)

1. အစားထိုးပါ `recognizer_config` နှင့် `recognizer` ကြေညာချက်များကို အောက်ပါတို့ဖြင့် အစားထိုးပါ-

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    ဤအရာက အသုံးပြုသူ၏ ဘာသာစကားဖြင့် စကားပြောကို မှတ်သားရန်နှင့် အသုံးပြုသူ၏ ဘာသာစကားနှင့် ဆာဗာ၏ ဘာသာစကားတို့ဖြင့် ဘာသာပြန်ချက်များ ဖန်တီးရန် translation config တစ်ခုကို ဖန်တီးသည်။ ထို့နောက် ဤ config ကို အသုံးပြု၍ translation recognizer တစ်ခုကို ဖန်တီးသည်။ ၎င်းသည် စကားပြောမှတ်သားမှု၏ ရလဒ်ကို ဘာသာစကားအများအပြားသို့ ဘာသာပြန်ပေးနိုင်သည့် speech recognizer တစ်ခုဖြစ်သည်။

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. ကို အပ်ဒိတ်လုပ်ပြီး `recognized` function ၏ အကြောင်းအရာတစ်ခုလုံးကို အောက်ပါတို့ဖြင့် အစားထိုးပါ-

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    ဤကုဒ်သည် မှတ်သားထားသော event သည် စကားပြောကို ဘာသာပြန်ထားခြင်းကြောင့် ဖြစ်ပေါ်လာသည် ဟုတ်မဟုတ် စစ်ဆေးသည် (စကားပြောကို မှတ်သားထားသော်လည်း ဘာသာမပြန်သည့်အချိန်များကဲ့သို့ အခြားအချိန်များတွင်လည်း ဤ event ဖြစ်ပေါ်နိုင်သည်). စကားပြောကို ဘာသာပြန်ထားပါက၊ `args.result.translations` ဆာဗာ၏ ဘာသာစကားနှင့် ကိုက်ညီသည့် dictionary ထဲမှ ဘာသာပြန်ချက်ကို ရှာဖွေသည်။

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. ဘာသာပြန်ချက်များကို စမ်းသပ်ရန် ဤကုဒ်ကို လုပ်ဆောင်ပါ။ သင့် function app အလုပ်လုပ်နေကြောင်း သေချာစေပြီး အသုံးပြုသူ၏ ဘာသာစကားဖြင့် timer တစ်ခုတောင်းဆိုပါ။ ထိုဘာသာစကားကို ကိုယ်တိုင်ပြောနိုင်သလို ဘာသာပြန်အက်ပ်တစ်ခုကိုလည်း အသုံးပြုနိုင်သည်။

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator service ကို အသုံးပြု၍ စာသားကို ဘာသာပြန်ခြင်း

speech service သည် စာသားကို စကားပြောအဖြစ် ပြန်လည်ဘာသာပြန်ခြင်းကို မပံ့ပိုးပါ။ ထို့ကြောင့် စာသားကို ဘာသာပြန်ရန် Translator service ကို အသုံးပြုနိုင်သည်။ ဤ service တွင် စာသားကို ဘာသာပြန်ရန် အသုံးပြုနိုင်သော REST API တစ်ခုရှိသည်။

### လုပ်ဆောင်ရန် - စာသားကို ဘာသာပြန်ရန် Translator resource ကို အသုံးပြုခြင်း

1. အောက်တွင် Translator API key ကို ထည့်ပါ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    အစားထိုးပါ `<key>` သင့် Translator service resource အတွက် API key ဖြင့် အစားထိုးပါ။

1. အပေါ်တွင် `say` function ကို `translate_text` ဆာဗာဘာသာစကားမှ အသုံးပြုသူဘာသာစကားသို့ စာသားကို ဘာသာပြန်ပေးမည့် function တစ်ခုအဖြစ် သတ်မှတ်ပါ-

    ```python
    def translate_text(text):
    ```

1. ဤ function အတွင်းတွင် REST API ခေါ်ဆိုမှုအတွက် URL နှင့် headers များကို သတ်မှတ်ပါ-

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ဤ API အတွက် URL သည် တည်နေရာအလိုက် ကွဲပြားခြင်းမရှိပါ။ ၎င်းအစား တည်နေရာကို header အဖြစ် ပေးပို့သည်။ API key ကို တိုက်ရိုက်အသုံးပြုသောကြောင့် speech service နှင့်မတူဘဲ token issuer API မှ access token ရယူရန် မလိုအပ်ပါ။

1. ဤအောက်တွင် ခေါ်ဆိုမှုအတွက် parameters နှင့် body ကို သတ်မှတ်ပါ-

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    သည် `params` API ခေါ်ဆိုမှုသို့ ပေးပို့မည့် parameters များကို သတ်မှတ်ပြီး၊ ဘာသာစကားမှနှင့် ဘာသာစကားသို့ကို ပေးပို့သည်။ ဤခေါ်ဆိုမှုသည် `from` ဘာသာစကားမှ စာသားကို `to` ဘာသာစကားသို့ ဘာသာပြန်ပေးမည်။

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API ကို ခေါ်ဆိုပြီး တုံ့ပြန်ချက်ကို ရယူပါ-

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ပြန်လာသော တုံ့ပြန်ချက်သည် JSON array ဖြစ်ပြီး ဘာသာပြန်ချက်များပါဝင်သော item တစ်ခု ပါရှိသည်။ ဤ item တွင် body ထဲသို့ ပေးပို့ထားသော item အားလုံး၏ ဘာသာပြန်ချက်များအတွက် array တစ်ခု ပါရှိသည်။

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. ပြန်ပေးပါ `test` array ထဲရှိ ပထမ item ၏ ပထမဘာသာပြန်ချက်မှ property ကို-

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ကို အပ်ဒိတ်လုပ်ပြီး `say` SSML ကို မဖန်တီးမီ ပြောမည့်စာသားကို ဘာသာပြန်ပါ-

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    ဤကုဒ်သည် မူရင်းစာသားနှင့် ဘာသာပြန်ထားသောစာသားကိုလည်း console တွင် ပုံနှိပ်ဖော်ပြသည်။

1. သင့်ကုဒ်ကို လုပ်ဆောင်ပါ။ သင့် function app အလုပ်လုပ်နေကြောင်း သေချာစေပြီး အသုံးပြုသူ၏ ဘာသာစကားဖြင့် timer တစ်ခုတောင်းဆိုပါ။ ထိုဘာသာစကားကို ကိုယ်တိုင်ပြောနိုင်သလို ဘာသာပြန်အက်ပ်တစ်ခုကိုလည်း အသုံးပြုနိုင်သည်။

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 ဘာသာစကားအလိုက် တစ်စုံတစ်ရာကို ပြောဆိုပုံ ကွဲပြားသောကြောင့် LUIS အတွက် သင်ပေးခဲ့သော ဥပမာများနှင့် အနည်းငယ်ကွဲပြားသည့် ဘာသာပြန်ချက်များကို ရရှိနိုင်သည်။ ထိုသို့ဖြစ်ပါက LUIS ထဲသို့ ဥပမာများ ထပ်ထည့်ပြီး၊ မော်ဒယ်ကို ပြန်လည်လေ့ကျင့်ကာ ပြန်လည်ထုတ်ဝေပါ။

> 💁 ဤကုဒ်ကို [ကုဒ်/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 သင်၏ ဘာသာစကားမျိုးစုံသုံး timer ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
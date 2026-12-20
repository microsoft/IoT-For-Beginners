# စကားပြောကို ဘာသာပြန်ခြင်း - Raspberry Pi

ဤသင်ခန်းစာအပိုင်းတွင် translator service ကို အသုံးပြု၍ စာသားကို ဘာသာပြန်ရန် code ရေးသားပါမည်။

## translator service ကို အသုံးပြု၍ စာသားကို စကားပြောသံအဖြစ် ပြောင်းလဲခြင်း

Speech service REST API သည် တိုက်ရိုက်ဘာသာပြန်ခြင်းကို မပံ့ပိုးပါ။ ထိုအစား speech-to-text service မှ ထုတ်ပေးသော စာသားနှင့် ပြောဆိုထားသော တုံ့ပြန်ချက်၏ စာသားကို ဘာသာပြန်ရန် Translator service ကို အသုံးပြုနိုင်သည်။ ဤ service တွင် စာသားဘာသာပြန်ရန် အသုံးပြုနိုင်သော REST API ရှိသည်။

### လုပ်ဆောင်ရန် - စာသားဘာသာပြန်ရန် translator resource ကို အသုံးပြုပါ

1. သင်၏ smart timer တွင် သတ်မှတ်ထားသော ဘာသာစကား ၂ မျိုး ရှိမည် - LUIS ကို လေ့ကျင့်ပေးရန် အသုံးပြုခဲ့သော server ၏ ဘာသာစကား (တူညီသော ဘာသာစကားကို အသုံးပြုသူထံ ပြောမည့် မက်ဆေ့ချ်များ တည်ဆောက်ရာတွင်လည်း အသုံးပြုသည်)၊ နှင့် အသုံးပြုသူ ပြောဆိုသော ဘာသာစကား။ `language` variable ကို အသုံးပြုသူ ပြောမည့် ဘာသာစကားအဖြစ် သတ်မှတ်ပြီး၊ `server_language` LUIS ကို လေ့ကျင့်ပေးရန် အသုံးပြုသော ဘာသာစကားအတွက်

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    အစားထိုးပါ `<user language>` သင်ပြောဆိုမည့် ဘာသာစကား၏ locale အမည်ဖြင့် အစားထိုးပါ၊ ဥပမာ `fr-FR` ပြင်သစ်ဘာသာစကားအတွက် `zn-HK` သို့မဟုတ် Cantonese အတွက်။

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/my/bing-translate.348aa796d6efe2a9.webp)

1. translator API key ကို အောက်တွင် ထည့်ပါ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    အစားထိုးပါ `<key>` သင်၏ translator service resource အတွက် API key ဖြင့် အစားထိုးပါ။

1. အပေါ်တွင် `say` function၊ `translate_text` server ဘာသာစကားမှ အသုံးပြုသူ ဘာသာစကားသို့ စာသားကို ဘာသာပြန်ပေးမည့် function တစ်ခုကို သတ်မှတ်ပါ -

    ```python
    def translate_text(text, from_language, to_language):
    ```

    ဤ function သို့ from နှင့် to ဘာသာစကားများကို ပေးပို့သည်။ သင့် app သည် စကားပြောကို မှတ်မိသည့်အခါ အသုံးပြုသူဘာသာစကားမှ server ဘာသာစကားသို့၊ ပြောဆိုသည့် တုံ့ပြန်ချက်ကို ပေးသည့်အခါ server ဘာသာစကားမှ အသုံးပြုသူဘာသာစကားသို့ ပြောင်းလဲရန် လိုအပ်သည်။

1. ဤ function အတွင်း REST API ခေါ်ဆိုမှုအတွက် URL နှင့် headers များကို သတ်မှတ်ပါ -

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ဤ API အတွက် URL သည် တည်နေရာအလိုက် ကွဲပြားခြင်းမရှိပါ။ ၎င်းအစား တည်နေရာကို header အဖြစ် ပေးပို့သည်။ API key ကို တိုက်ရိုက်အသုံးပြုသောကြောင့် speech service ကဲ့သို့ token issuer API မှ access token ရယူရန် မလိုအပ်ပါ။

1. ဤအောက်တွင် ခေါ်ဆိုမှုအတွက် parameters နှင့် body ကို သတ်မှတ်ပါ -

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ဤ `params` သည် API ခေါ်ဆိုမှုသို့ ပေးပို့ရမည့် parameters များကို သတ်မှတ်ပြီး from နှင့် to ဘာသာစကားများကို ပေးပို့သည်။ ဤခေါ်ဆိုမှုသည် `from` ဘာသာစကားမှ စာသားကို `to` ဘာသာစကားသို့ ဘာသာပြန်ပေးမည်။

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API ကို ခေါ်ဆိုပြီး တုံ့ပြန်ချက်ကို ရယူပါ -

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ပြန်လာသော တုံ့ပြန်ချက်သည် JSON array ဖြစ်ပြီး ဘာသာပြန်ချက်များ ပါဝင်သည့် item တစ်ခု ပါရှိသည်။ ဤ item တွင် body ထဲသို့ ပေးပို့ထားသော အရာအားလုံး၏ ဘာသာပြန်ချက်များအတွက် array တစ်ခု ပါဝင်သည်။

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. ပထမဆုံး array item ရှိ ပထမဆုံး ဘာသာပြန်ချက်မှ `test` property ကို ပြန်ပေးပါ -

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ကို အပ်ဒိတ်လုပ်ပါ `while True` loop ကို ခေါ်ဆိုမှုမှ ရရှိသော စာသားကို ဘာသာပြန်ရန် `convert_speech_to_text` အသုံးပြုသူဘာသာစကားမှ server ဘာသာစကားသို့ -

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    ဤ code သည် စာသား၏ မူရင်းပုံစံနှင့် ဘာသာပြန်ထားသောပုံစံတို့ကို console တွင်လည်း ပြသသည်။

1. ကို အပ်ဒိတ်လုပ်ပါ `say` server ဘာသာစကားမှ အသုံးပြုသူဘာသာစကားသို့ ပြောမည့်စာသားကို ဘာသာပြန်ရန် function ကို -

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    ဤ code သည် စာသား၏ မူရင်းပုံစံနှင့် ဘာသာပြန်ထားသောပုံစံတို့ကို console တွင်လည်း ပြသသည်။

1. သင့် code ကို run ပါ။ သင့် function app အလုပ်လုပ်နေကြောင်း သေချာစေပြီး အသုံးပြုသူ၏ ဘာသာစကားဖြင့် timer တစ်ခု သတ်မှတ်ရန် တောင်းဆိုပါ။ ထိုဘာသာစကားကို ကိုယ်တိုင်ပြောနိုင်သလို ဘာသာပြန် app ကိုလည်း အသုံးပြုနိုင်သည်။

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 ဘာသာစကားအမျိုးမျိုးတွင် တစ်စုံတစ်ရာကို ပြောဆိုပုံ မတူညီခြင်းကြောင့် LUIS သို့ သင်ပေးထားသော ဥပမာများနှင့် အနည်းငယ်ကွဲပြားသည့် ဘာသာပြန်ချက်များ ရရှိနိုင်သည်။ ထိုသို့ဖြစ်ပါက LUIS သို့ ဥပမာများ ထပ်ထည့်ပြီး၊ model ကို ပြန်လည်လေ့ကျင့်ကာ ပြန်လည်ထုတ်ဝေပါ။

> ဤ code ကို [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) ဖိုင်တွဲတွင် ရှာတွေ့နိုင်သည်။

😀 သင်၏ ဘာသာစကားစုံ timer ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
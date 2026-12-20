# Speech to text - Raspberry Pi

ဤသင်ခန်းစာအပိုင်းတွင် အသံဖမ်းယူထားသော အသံထဲရှိ စကားကို စာသားအဖြစ် ပြောင်းရန် speech service ကို အသုံးပြုသည့် ကုဒ်ကို ရေးသားပါမည်။

## အသံကို speech service သို့ ပေးပို့ခြင်း

REST API ကို အသုံးပြုပြီး အသံကို speech service သို့ ပေးပို့နိုင်သည်။ speech service ကို အသုံးပြုရန် ပထမဦးစွာ access token တစ်ခု တောင်းယူပြီးနောက် REST API ကို အသုံးပြုရန် ထို token ကို အသုံးပြုရမည်။ ဤ access token များသည် ၁၀ မိနစ်အကြာတွင် သက်တမ်းကုန်သွားသောကြောင့် ၎င်းတို့ကို အမြဲနောက်ဆုံးအခြေအနေဖြစ်နေစေရန် သင့်ကုဒ်က ပုံမှန်တောင်းယူသင့်သည်။

### လုပ်ဆောင်ရန် - access token ရယူခြင်း

1. ဖွင့်ပါ `smart-timer` သင့် Pi ပေါ်ရှိ ပရောဂျက်ကို။

1. ဖယ်ရှားပါ `play_audio` ဖန်ရှင်ကို။ သင်ပြောခဲ့သည့်အရာကို smart timer က ပြန်ပြောစေလိုခြင်းမရှိသောကြောင့် ၎င်းကို ယခု မလိုအပ်တော့ပါ။

1. အောက်ပါ import ကို `app.py` ဖိုင်၏အစတွင် ထည့်ပါ-

    ```python
    import requests
    ```

1. အောက်ပါကုဒ်ကို `while True` loop မတိုင်မီ ထည့်ပြီး speech service အတွက် ဆက်တင်အချို့ကို ကြေညာပါ-

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    အစားထိုးပါ `<key>` သင့် speech service resource အတွက် API key ဖြင့် အစားထိုးပါ။ `<location>` speech service resource ကို ဖန်တီးစဉ် အသုံးပြုခဲ့သော တည်နေရာဖြင့် အစားထိုးပါ။

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. ၎င်းအောက်တွင် access token ရယူရန် အောက်ပါဖန်ရှင်ကို ထည့်ပါ-

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ဤဖန်ရှင်သည် API key ကို header အဖြစ် ပေးပို့ပြီး token ထုတ်ပေးသည့် endpoint ကို ခေါ်ဆိုသည်။ ဤခေါ်ဆိုမှုက speech service များကို ခေါ်ဆိုရာတွင် အသုံးပြုနိုင်သည့် access token တစ်ခုကို ပြန်ပေးသည်။

1. ၎င်းအောက်တွင် REST API ကို အသုံးပြုပြီး အသံဖမ်းယူထားသော အသံထဲရှိ စကားကို စာသားအဖြစ် ပြောင်းရန် ဖန်ရှင်တစ်ခုကို ကြေညာပါ-

    ```python
    def convert_speech_to_text(buffer):
    ```

1. ဤဖန်ရှင်အတွင်း REST API URL နှင့် headers များကို သတ်မှတ်ပါ-

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    ဤလုပ်ဆောင်ချက်သည် speech service resource ၏ တည်နေရာကို အသုံးပြု၍ URL တစ်ခုကို တည်ဆောက်သည်။ ထို့နောက် `get_access_token` ဖန်ရှင်မှ ရရှိသော access token နှင့် အသံဖမ်းယူရာတွင် အသုံးပြုသည့် sample rate ကို headers များတွင် ဖြည့်သွင်းသည်။ နောက်ဆုံးတွင် အသံထဲရှိ ဘာသာစကားပါဝင်သော URL နှင့်အတူ ပေးပို့မည့် parameter အချို့ကို သတ်မှတ်သည်။

1. ၎င်းအောက်တွင် REST API ကို ခေါ်ဆိုပြီး စာသားကို ပြန်လည်ရယူရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    ဤလုပ်ဆောင်ချက်သည် URL ကို ခေါ်ဆိုပြီး တုံ့ပြန်မှုတွင် ပါလာသော JSON တန်ဖိုးကို decode လုပ်သည်။ တုံ့ပြန်မှုရှိ `RecognitionStatus` တန်ဖိုးက ခေါ်ဆိုမှုသည် စကားကို စာသားအဖြစ် အောင်မြင်စွာ ထုတ်ယူနိုင်ခဲ့ခြင်း ရှိမရှိကို ဖော်ပြသည်။ အကယ်၍ `Success` ဖြစ်ပါက စာသားကို ဖန်ရှင်မှ ပြန်ပေးမည်ဖြစ်ပြီး၊ မဟုတ်ပါက ဗလာစာကြောင်းကို ပြန်ပေးမည်။

1. အပေါ်တွင် `while True:` loop၊ speech to text service မှ ပြန်ပေးသော စာသားကို လုပ်ဆောင်ရန် ဖန်ရှင်တစ်ခုကို သတ်မှတ်ပါ။ ယခုအချိန်တွင် ဤဖန်ရှင်သည် စာသားကို console တွင်သာ ပုံနှိပ်ပြမည်။

    ```python
    def process_text(text):
        print(text)
    ```

1. နောက်ဆုံးတွင် `play_audio` ကို `while True` loop အတွင်းရှိ ခေါ်ဆိုမှုနေရာတွင် `convert_speech_to_text` ဖန်ရှင်ကို ခေါ်ဆိုပြီး စာသားကို `process_text` ဖန်ရှင်သို့ ပေးပို့ရန် အစားထိုးပါ-

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. ကုဒ်ကို run ပါ။ ခလုတ်ကို နှိပ်ပြီး မိုက်ခရိုဖုန်းထဲသို့ ပြောပါ။ ပြောပြီးသွားသောအခါ ခလုတ်ကို လွှတ်လိုက်ပါ။ အသံကို စာသားအဖြစ် ပြောင်းပြီး console တွင် ပုံနှိပ်ပြပါလိမ့်မည်။

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    ဝါကျအမျိုးမျိုးကို စမ်းကြည့်ပါ။ စကားလုံးများ၏ အသံတူသော်လည်း အဓိပ္ပာယ်မတူသော ဝါကျများကိုလည်း စမ်းကြည့်ပါ။ ဥပမာ၊ အင်္ဂလိပ်လို ပြောနေပါက “I want to buy two bananas and an apple too” ဟု ပြောပြီး စကားလုံး၏ အသံကိုသာမက အကြောင်းအရာအလိုက် မှန်ကန်သော to၊ two နှင့် too ကို အသုံးပြုပုံကို သတိပြုပါ။

> ဤကုဒ်ကို [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) ဖိုင်တွဲတွင် ရှာတွေ့နိုင်သည်။

😀 သင်၏ speech to text ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
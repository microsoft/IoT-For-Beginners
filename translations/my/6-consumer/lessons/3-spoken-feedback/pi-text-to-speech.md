# စာသားမှ အသံသို့ - Raspberry Pi

ဤသင်ခန်းစာအပိုင်းတွင် speech service ကို အသုံးပြုပြီး စာသားကို အသံအဖြစ် ပြောင်းလဲရန် ကုဒ်ရေးသားပါမည်။

## speech service ကို အသုံးပြုပြီး စာသားကို အသံအဖြစ် ပြောင်းလဲခြင်း

IoT စက်ပေါ်တွင် ပြန်ဖွင့်နိုင်သော အသံဖိုင်အဖြစ် ရယူရန် REST API ကို အသုံးပြုပြီး စာသားကို speech service သို့ ပေးပို့နိုင်သည်။ အသံကို တောင်းခံသည့်အခါ အသုံးပြုမည့် အသံကို သတ်မှတ်ပေးရမည်၊ အကြောင်းမှာ အသံကို အသံပုံစံအမျိုးမျိုးဖြင့် ဖန်တီးနိုင်သောကြောင့် ဖြစ်သည်။

ဘာသာစကားတစ်ခုစီတွင် အသံပုံစံအမျိုးမျိုး ရှိပြီး၊ ဘာသာစကားတစ်ခုစီအတွက် ပံ့ပိုးပေးထားသော အသံများစာရင်းကို ရယူရန် speech service သို့ REST တောင်းဆိုမှု ပြုလုပ်နိုင်သည်။

### လုပ်ဆောင်ရန် - အသံတစ်ခု ရယူပါ

1. ဖွင့်ပါ `smart-timer` ပရောဂျက်ကို VS Code တွင်။

1. အောက်ပါကုဒ်ကို အထက်တွင် ထည့်ပါ `say` ဘာသာစကားတစ်ခုအတွက် အသံများစာရင်းကို တောင်းခံရန် လုပ်ဆောင်ချက်-

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    ဤကုဒ်သည် အမည်ပေးထားသော လုပ်ဆောင်ချက်တစ်ခုကို သတ်မှတ်ပေးသည် `get_voice` ၎င်းသည် အသံများစာရင်းကို ရယူရန် speech service ကို အသုံးပြုသည်။ ထို့နောက် အသုံးပြုနေသော ဘာသာစကားနှင့် ကိုက်ညီသည့် ပထမဆုံးအသံကို ရှာဖွေသည်။

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### လုပ်ဆောင်ရန် - စာသားကို အသံအဖြစ် ပြောင်းလဲပါ

1. ဤအောက်တွင် speech services မှ ရယူမည့် အသံဖော်မတ်အတွက် ကိန်းသေတစ်ခု သတ်မှတ်ပါ။ အသံတောင်းခံသည့်အခါ ဖော်မတ်အမျိုးမျိုးဖြင့် ရယူနိုင်သည်။

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    အသုံးပြုနိုင်သည့် ဖော်မတ်သည် သင့်ဟာ့ဒ်ဝဲပေါ် မူတည်သည်။ အသံဖွင့်သည့်အခါ `Invalid sample rate` အမှားများ ရရှိပါက ၎င်းကို အခြားတန်ဖိုးတစ်ခုသို့ ပြောင်းပါ။ ပံ့ပိုးပေးထားသော တန်ဖိုးများစာရင်းကို အောက်ပါစာတမ်းတွင် ရှာတွေ့နိုင်သည် [Microsoft Docs ရှိ Text to speech REST API စာတမ်း](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)။ သင်အသုံးပြုရန် လိုအပ်သည်မှာ `riff` အသံဖော်မတ်ဖြစ်ပြီး၊ စမ်းကြည့်ရမည့် တန်ဖိုးများမှာ `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` နှင့် `riff-48khz-16bit-mono-pcm`.

1. ဤအောက်တွင် အမည်ပေးထားသော လုပ်ဆောင်ချက်တစ်ခုကို ကြေညာပါ `get_speech` ၎င်းသည် speech service REST API ကို အသုံးပြုပြီး စာသားကို အသံအဖြစ် ပြောင်းလဲမည်ဖြစ်သည်။

    ```python
    def get_speech(text):
    ```

1. အတွင်း `get_speech` လုပ်ဆောင်ချက်တွင် ခေါ်ဆိုရမည့် URL နှင့် ပေးပို့ရမည့် headers များကို သတ်မှတ်ပါ-

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    ဤအရာက ထုတ်လုပ်ထားသော access token ကို အသုံးပြုရန် headers များကို သတ်မှတ်ပြီး၊ အကြောင်းအရာကို SSML အဖြစ် သတ်မှတ်ကာ လိုအပ်သော အသံဖော်မတ်ကို သတ်မှတ်ပေးသည်။

1. ဤအောက်တွင် REST API သို့ ပေးပို့မည့် SSML ကို သတ်မှတ်ပါ-

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    ဤ SSML သည် ဘာသာစကားနှင့် အသုံးပြုမည့် အသံကို သတ်မှတ်ပြီး၊ ပြောင်းလဲမည့်စာသားကိုလည်း ထည့်သွင်းထားသည်။

1. နောက်ဆုံးတွင် REST တောင်းဆိုမှု ပြုလုပ်ပြီး ဒွိအသံဒေတာကို ပြန်ပေးရန် ဤလုပ်ဆောင်ချက်တွင် ကုဒ်ထည့်ပါ-

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### လုပ်ဆောင်ရန် - အသံကို ဖွင့်ပါ

1. အောက်တွင် `get_speech` လုပ်ဆောင်ချက်၊ REST API ခေါ်ဆိုမှုမှ ပြန်ရလာသော အသံကို ဖွင့်ရန် လုပ်ဆောင်ချက်အသစ်တစ်ခု သတ်မှတ်ပါ-

    ```python
    def play_speech(speech):
    ```

1. ဤ `speech` ဤလုပ်ဆောင်ချက်သို့ ပေးပို့သည့်အရာသည် REST API မှ ပြန်လာသော ဒွိအသံဒေတာ ဖြစ်လိမ့်မည်။ ၎င်းကို wave ဖိုင်အဖြစ် ဖွင့်ပြီး အသံဖွင့်ရန် PyAudio သို့ ပေးပို့ရန် အောက်ပါကုဒ်ကို အသုံးပြုပါ-

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    ဤကုဒ်သည် အသံဖမ်းယူရာတွင် အသုံးပြုသည့်အတိုင်း PyAudio stream ကို အသုံးပြုသည်။ ကွာခြားချက်မှာ ဤနေရာတွင် stream ကို output stream အဖြစ် သတ်မှတ်ထားပြီး၊ အသံဒေတာမှ ဒေတာကို ဖတ်ယူကာ stream သို့ ပို့ပေးခြင်းဖြစ်သည်။

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. အကြောင်းအရာများကို အစားထိုးပါ `say` လုပ်ဆောင်ချက်ကို အောက်ပါအတိုင်း ပြောင်းလဲပါ-

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    ဤကုဒ်သည် စာသားကို ဒွိအသံဒေတာအဖြစ် ပြောင်းလဲပြီး အသံကို ဖွင့်ပေးသည်။

1. အက်ပ်ကို လုပ်ဆောင်ပြီး function app ကိုလည်း လုပ်ဆောင်နေကြောင်း သေချာပါစေ။ timer အချို့ကို သတ်မှတ်ပါ။ သင့် timer ကို သတ်မှတ်ပြီးကြောင်း ပြောသည့်အသံကို ကြားရမည်ဖြစ်ပြီး၊ timer ပြီးဆုံးသည့်အခါ နောက်ထပ်အသံတစ်ခုကို ကြားရပါမည်။

    ရရှိပါက `Invalid sample rate` အမှားများ၊ အထက်တွင် ဖော်ပြထားသည့်အတိုင်း `playback_format` ကို ပြောင်းပါ။

> ဤကုဒ်ကို အောက်ပါနေရာတွင် ရှာတွေ့နိုင်သည် [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) ဖိုင်တွဲ။

😀 သင့် timer ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
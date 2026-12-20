# စာသားမှ စကားသံသို့ - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် စကားဖြင့် တုံ့ပြန်ချက်ပေးနိုင်ရန် စာသားကို စကားသံအဖြစ် ပြောင်းလဲပါမည်။

## စာသားမှ စကားသံသို့

ယခင်သင်ခန်းစာတွင် စကားသံကို စာသားအဖြစ် ပြောင်းလဲရန် အသုံးပြုခဲ့သော speech services SDK ကို စာသားကို စကားသံအဖြစ် ပြန်ပြောင်းရန်လည်း အသုံးပြုနိုင်သည်။

## စကားသံများစာရင်း ရယူခြင်း

စကားသံကို တောင်းဆိုသည့်အခါ အသုံးပြုမည့်စကားသံကို သတ်မှတ်ပေးရန် လိုအပ်သည်။ အကြောင်းမှာ မတူညီသော စကားသံအမျိုးမျိုးဖြင့် စကားသံကို ထုတ်ပေးနိုင်သောကြောင့်ဖြစ်သည်။ ဘာသာစကားတစ်ခုစီတွင် မတူညီသော စကားသံအမျိုးမျိုးကို ပံ့ပိုးပေးထားပြီး speech services SDK မှတစ်ဆင့် ဘာသာစကားတစ်ခုစီအတွက် ပံ့ပိုးပေးထားသော စကားသံစာရင်းကို ရယူနိုင်သည်။ Microcontroller များ၏ ကန့်သတ်ချက်များကြောင့် ဤနေရာတွင် အခက်အခဲရှိလာသည်။ Text to speech ဝန်ဆောင်မှုများက ပံ့ပိုးပေးသော စကားသံစာရင်းကို ရယူရန် ခေါ်ဆိုမှုသည် အရွယ်အစား 77KB ကျော်ရှိသည့် JSON စာရွက်စာတမ်းတစ်ခုဖြစ်ပြီး Wio Terminal က လုပ်ဆောင်ရန် အလွန်ကြီးမားသည်။ ရေးသားနေသည့်အချိန်တွင် စာရင်းအပြည့်အစုံ၌ စကားသံ 215 ခု ပါဝင်ပြီး တစ်ခုစီကို အောက်ပါကဲ့သို့ JSON စာရွက်စာတမ်းဖြင့် သတ်မှတ်ထားသည်။

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

ဤ JSON သည် **Aria** စကားသံအတွက်ဖြစ်ပြီး၊ စကားသံပုံစံအမျိုးမျိုး ပါဝင်သည်။ စာသားကို စကားသံအဖြစ် ပြောင်းလဲရာတွင် လိုအပ်သည်မှာ shortname သာဖြစ်သည်။ `en-US-AriaNeural`.

ဤစာရင်းတစ်ခုလုံးကို သင့် microcontroller တွင် ဒေါင်းလုဒ်လုပ်ပြီး decode လုပ်မည့်အစား၊ သင်အသုံးပြုနေသည့် ဘာသာစကားအတွက် စကားသံစာရင်းကို ရယူမည့် serverless ကုဒ်အချို့ ထပ်မံရေးသားပြီး Wio Terminal မှ ၎င်းကို ခေါ်ယူရန် လိုအပ်သည်။ ထို့နောက် သင့်ကုဒ်သည် စာရင်းထဲမှ သင့်လျော်သော စကားသံတစ်ခုကို ရွေးချယ်နိုင်သည်၊ ဥပမာ ပထမဆုံးတွေ့ရသည့် စကားသံကို ရွေးချယ်နိုင်သည်။

### လုပ်ဆောင်ရန် - စကားသံစာရင်းရယူမည့် serverless function တစ်ခု ဖန်တီးခြင်း

1. သင့် `smart-timer-trigger` ပရောဂျက်ကို VS Code တွင် ဖွင့်ပြီး၊ virtual environment ကို အသက်ဝင်စေထားကြောင်း သေချာစေရင်း terminal ကို ဖွင့်ပါ။ မဖွင့်ထားပါက terminal ကို ပိတ်ပြီး အသစ်ပြန်ဖွင့်ပါ။

1. ဖိုင်ကို `local.settings.json` ဖွင့်ပြီး speech API key နှင့် တည်နေရာအတွက် ဆက်တင်များ ထည့်ပါ။

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    ကို အစားထိုးပါ `<key>` သင့် speech service အရင်းအမြစ်အတွက် API key ဖြင့်။ ကို အစားထိုးပါ `<location>` speech service အရင်းအမြစ်ကို ဖန်တီးစဉ် အသုံးပြုခဲ့သော တည်နေရာဖြင့်။

1. ဤ app ထဲသို့ အမည် `get-voices` ရှိသော HTTP trigger အသစ်တစ်ခု ထည့်ရန် functions app ပရောဂျက်၏ root folder အတွင်းရှိ VS Code terminal မှ အောက်ပါ command ကို အသုံးပြုပါ။

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    ဤလုပ်ဆောင်ချက်သည် အမည် `get-voices`.

1. ရှိသော HTTP trigger တစ်ခုကို ဖန်တီးပေးမည်။ `__init__.py` ရှိဖိုင်၏ အကြောင်းအရာများကို အစားထိုးပါ `get-voices` အောက်ပါအတိုင်းဖြင့် folder အတွင်း။

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    ဤကုဒ်သည် စကားသံများရယူရန် endpoint သို့ HTTP တောင်းဆိုမှုတစ်ခု ပြုလုပ်သည်။ စကားသံစာရင်းသည် ဘာသာစကားအားလုံးအတွက် စကားသံများပါဝင်သော JSON အစုအဝေးကြီးဖြစ်သောကြောင့်၊ တောင်းဆိုချက် body တွင် ပေးထားသော ဘာသာစကားနှင့် ကိုက်ညီသည့် စကားသံများကိုသာ စစ်ထုတ်ပြီး shortname ကို ထုတ်ယူကာ JSON စာရင်းအဖြစ် ပြန်ပေးသည်။ စာသားကို စကားသံအဖြစ် ပြောင်းလဲရန် လိုအပ်သည်မှာ shortname တန်ဖိုးဖြစ်သောကြောင့် ဤတန်ဖိုးကိုသာ ပြန်ပေးသည်။

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. သင့် function app ကို စက်တွင်းတွင် စတင်အသုံးပြုပါ။ ထို့နောက် သင့် `text-to-timer` HTTP trigger ကို စမ်းသပ်ခဲ့သည့်နည်းအတိုင်း curl ကဲ့သို့သော ကိရိယာဖြင့် ၎င်းကို ခေါ်ယူနိုင်သည်။ သင့်ဘာသာစကားကို JSON body အဖြစ် ပေးပို့ရန် သေချာပါစေ။

    ```json
    {
        "language":"<language>"
    }
    ```

    ကို အစားထိုးပါ `<language>` သင့်ဘာသာစကားဖြင့်၊ ဥပမာ `en-GB`, သို့မဟုတ် `zh-CN`.

> ဤကုဒ်ကို [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder တွင် တွေ့နိုင်သည်။

### လုပ်ဆောင်ရန် - Wio Terminal မှ စကားသံကို ရယူခြင်း

1. ကို ဖွင့်ပါ `smart-timer` မဖွင့်ရသေးပါက VS Code တွင် ပရောဂျက်ကို။

1. ဖွင့်ပါ `config.h` header ဖိုင်ကို ဖွင့်ပြီး သင့် function app အတွက် URL ကို ထည့်ပါ။

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    ကို အစားထိုးပါ `<URL>` သင့် function app ရှိ `get-voices` HTTP trigger အတွက် URL ဖြင့်။ ၎င်းသည် `TEXT_TO_TIMER_FUNCTION_URL`အတွက် တန်ဖိုးနှင့် တူညီမည်ဖြစ်ပြီး function အမည်မှာ `get-voices` အစား `text-to-timer`.

1. folder ထဲတွင် ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ `src` ဟု အမည်ပေးပါ `text_to_speech.h`. ၎င်းကို စာသားမှ စကားသံသို့ ပြောင်းလဲပေးမည့် class တစ်ခု သတ်မှတ်ရန် အသုံးပြုမည်။

1. အသစ်၏ ထိပ်ဆုံးတွင် အောက်ပါ include directives များကို ထည့်ပါ `text_to_speech.h` ဖိုင်။

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. အောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပြီး `TextToSpeech` class ကို ကြေညာကာ၊ အပလီကေးရှင်း၏ အခြားနေရာများတွင် အသုံးပြုနိုင်မည့် instance တစ်ခုကိုလည်း ဖန်တီးပါ။

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. သင့် functions app ကို ခေါ်ရန် WiFi client တစ်ခု ကြေညာရန် လိုအပ်သည်။ အောက်ပါတို့ကို ထည့်ပါ `private` class ၏ အပိုင်း။

    ```cpp
    WiFiClient _client;
    ```

1. အပိုင်းတွင် `private` ရွေးချယ်ထားသော စကားသံအတွက် field တစ်ခု ထည့်ပါ။

    ```cpp
    String _voice;
    ```

1. အပိုင်းတွင် `public` တစ်ခု ထည့်ပါ `init` ပထမဆုံးစကားသံကို ရယူမည့် function။

    ```cpp
    void init()
    {
    }
    ```

1. စကားသံများရယူရန် ဘာသာစကားပါဝင်သော JSON စာရွက်စာတမ်းကို function app သို့ ပေးပို့ရန် လိုအပ်သည်။ အောက်ပါကုဒ်ကို `init` ဤ JSON စာရွက်စာတမ်းကို ဖန်တီးရန် function ထဲသို့ ထည့်ပါ။

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. ထို့နောက် `HTTPClient`တစ်ခု ဖန်တီးပြီး၊ JSON စာရွက်စာတမ်းကို POST လုပ်ကာ စကားသံများရယူရန် ၎င်းကို အသုံးပြုပြီး functions app ကို ခေါ်ပါ။

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. အောက်တွင် တုံ့ပြန်မှုကုဒ်ကို စစ်ဆေးရန်နှင့် ၎င်းသည် 200 ဖြစ်ပါက (အောင်မြင်မှု)စကားသံစာရင်းကို ထုတ်ယူကာ စာရင်းထဲမှ ပထမဆုံးစကားသံကို ရယူရန် ကုဒ်ထည့်ပါ။

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. ထို့နောက် HTTP client ချိတ်ဆက်မှုကို ပိတ်ပါ။

    ```cpp
    httpClient.end();
    ```

1. ကို ဖွင့်ပါ `main.cpp` ဖိုင်ကို ဖွင့်ပြီး ဤ header ဖိုင်အသစ်ကို ထည့်သွင်းရန် အောက်ပါ include directive ကို ထိပ်ဆုံးတွင် ထည့်ပါ။

    ```cpp
    #include "text_to_speech.h"
    ```

1. အတွင်းရှိ `setup` function တွင်၊ ခေါ်ဆိုမှုအောက်၌ `speechToText.init();`အောက်ပါကုဒ်ကို ထည့်ကာ `TextToSpeech` class ကို စတင်ပြင်ဆင်ပါ။

    ```cpp
    textToSpeech.init();
    ```

1. ဤကုဒ်ကို build လုပ်ပြီး Wio Terminal သို့ တင်ကာ serial monitor မှတစ်ဆင့် စမ်းသပ်ပါ။ သင့် function app သည် လည်ပတ်နေကြောင်း သေချာပါစေ။

    function app မှ ပြန်ပေးသော ရရှိနိုင်သည့် စကားသံစာရင်းနှင့် ရွေးချယ်ထားသော စကားသံကို တွေ့ရပါမည်။

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## စာသားကို စကားသံအဖြစ် ပြောင်းလဲခြင်း

အသုံးပြုမည့် စကားသံတစ်ခု ရရှိပြီးသည်နှင့် ၎င်းကို စာသားအား စကားသံအဖြစ် ပြောင်းလဲရန် အသုံးပြုနိုင်သည်။ စကားသံများတွင် ရှိသည့် memory ကန့်သတ်ချက်များသည် စကားသံကို စာသားအဖြစ် ပြောင်းလဲရာတွင်လည်း သက်ရောက်နေဆဲဖြစ်သောကြောင့် ReSpeaker မှတစ်ဆင့် ဖွင့်နိုင်ရန် စကားသံကို SD ကတ်ထဲသို့ ရေးသားထားရန် လိုအပ်မည်။

> 💁 ဤပရောဂျက်၏ ယခင်သင်ခန်းစာများတွင် မိုက်ခရိုဖုန်းမှ ဖမ်းယူထားသော စကားသံကို သိမ်းဆည်းရန် flash memory ကို အသုံးပြုခဲ့သည်။ ဤသင်ခန်းစာတွင်တော့ Seeed audio libraries ဖြင့် အသံကို ဖွင့်ရ ပိုလွယ်ကူသောကြောင့် SD ကတ်ကို အသုံးပြုထားသည်။

ထည့်သွင်းစဉ်းစားရမည့် အခြားကန့်သတ်ချက်တစ်ခုလည်း ရှိသည်။ ၎င်းမှာ speech service မှ ရရှိနိုင်သော အသံဒေတာနှင့် Wio Terminal က ပံ့ပိုးပေးသည့် အသံဖိုင် format များဖြစ်သည်။ အပြည့်အစုံသုံး ကွန်ပျူတာများနှင့် မတူဘဲ microcontroller များအတွက် အသံ libraries သည် ပံ့ပိုးပေးသော အသံဖိုင် format အမျိုးအစားများတွင် အလွန်ကန့်သတ်ထားနိုင်သည်။ ဥပမာ၊ ReSpeaker မှတစ်ဆင့် အသံဖွင့်ပေးနိုင်သော Seeed Arduino Audio library သည် 44.1KHz sample rate ရှိသည့်အသံကိုသာ ပံ့ပိုးသည်။ Azure speech services သည် အသံကို format အမျိုးမျိုးဖြင့် ပေးနိုင်သော်လည်း မည်သည့် format ကမျှ ဤ sample rate ကို အသုံးမပြုပါ။ 8KHz၊ 16KHz၊ 24KHz နှင့် 48KHz တို့ကိုသာ ပေးသည်။ ထို့ကြောင့် အသံကို 44.1KHz သို့ ပြန်လည် sample လုပ်ရန် လိုအပ်ပြီး၊ ၎င်းအတွက် Wio Terminal တွင် ရှိသည်ထက် ပိုမိုသော အရင်းအမြစ်များ လိုအပ်မည်ဖြစ်သည်။ အထူးသဖြင့် memory ပိုလိုအပ်မည်။

ဤကဲ့သို့ ဒေတာကို ပြုပြင်ရန် လိုအပ်သည့်အခါ၊ အထူးသဖြင့် ဒေတာကို web call မှ ရယူထားပါက serverless ကုဒ်ကို အသုံးပြုခြင်းက ပိုသင့်တော်လေ့ရှိသည်။ Wio Terminal သည် ပြောင်းလဲလိုသည့် စာသားကို ပေးပို့ကာ serverless function တစ်ခုကို ခေါ်ဆိုနိုင်သည်။ ထို serverless function သည် စာသားကို စကားသံအဖြစ် ပြောင်းလဲရန် speech service ကို ခေါ်ဆိုနိုင်သည့်အပြင် အသံကို လိုအပ်သော sample rate သို့ ပြန်လည် sample လုပ်ပေးနိုင်သည်။ ထို့နောက် Wio Terminal က SD ကတ်ထဲတွင် သိမ်းဆည်းပြီး ReSpeaker မှတစ်ဆင့် ဖွင့်ရန် လိုအပ်သည့်ပုံစံဖြင့် အသံကို ပြန်ပေးနိုင်သည်။

### လုပ်ဆောင်ရန် - စာသားကို စကားသံအဖြစ် ပြောင်းလဲပေးမည့် serverless function တစ်ခု ဖန်တီးခြင်း

1. သင့် `smart-timer-trigger` ပရောဂျက်ကို VS Code တွင် ဖွင့်ပြီး၊ virtual environment ကို အသက်ဝင်စေထားကြောင်း သေချာစေရင်း terminal ကို ဖွင့်ပါ။ မဖွင့်ထားပါက terminal ကို ပိတ်ပြီး အသစ်ပြန်ဖွင့်ပါ။

1. ဤ app ထဲသို့ အမည် `text-to-speech` ရှိသော HTTP trigger အသစ်တစ်ခု ထည့်ရန် functions app ပရောဂျက်၏ root folder အတွင်းရှိ VS Code terminal မှ အောက်ပါ command ကို အသုံးပြုပါ။

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    ဤလုပ်ဆောင်ချက်သည် အမည် `text-to-speech`.

1. ရှိသော HTTP trigger တစ်ခုကို ဖန်တီးပေးမည်။ [librosa](https://librosa.org) Pip package တွင် အသံကို ပြန်လည် sample လုပ်ရန် function များ ပါဝင်သောကြောင့် ၎င်းကို `requirements.txt` ဖိုင်ထဲသို့ ထည့်ပါ။

    ```sh
    librosa
    ```

    ဤအရာကို ထည့်ပြီးသည်နှင့် VS Code terminal မှ အောက်ပါ command ကို အသုံးပြုပြီး Pip package များကို install လုပ်ပါ။

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OS အပါအဝင် Linux ကို အသုံးပြုနေပါက `libsndfile` ကို အောက်ပါ command ဖြင့် install လုပ်ရန် လိုအပ်နိုင်သည်။
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. စာသားကို စကားသံအဖြစ် ပြောင်းလဲရန် speech API key ကို တိုက်ရိုက်အသုံးပြု၍ မရပါ။ ၎င်းအစား access token တောင်းဆိုရန် လိုအပ်ပြီး access token တောင်းဆိုမှုကို အတည်ပြုရန် API key ကို အသုံးပြုရသည်။ `__init__.py` ဖိုင်ကို ဖွင့်ပါ `text-to-speech` folder မှ အောက်ပါအတိုင်း ဖိုင်ထဲရှိ ကုဒ်အားလုံးကို အစားထိုးပါ။

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ဤသည်မှာ ဆက်တင်များမှ ဖတ်ယူမည့် တည်နေရာနှင့် speech key အတွက် constants များကို သတ်မှတ်ပေးသည်။ ထို့နောက် `get_access_token` speech service အတွက် access token ရယူပေးမည့် function ကို သတ်မှတ်ပေးသည်။

1. ဤကုဒ်အောက်တွင် အောက်ပါတို့ကို ထည့်ပါ။

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    ဤသည်မှာ စာသားကို စကားသံအဖြစ် ပြောင်းလဲပေးမည့် HTTP trigger ကို သတ်မှတ်ထားသည်။ ၎င်းသည် request တွင် သတ်မှတ်ထားသော JSON body မှ ပြောင်းလဲမည့်စာသား၊ ဘာသာစကားနှင့် စကားသံကို ထုတ်ယူပြီး စကားသံတောင်းဆိုရန် SSML တစ်ခု တည်ဆောက်ကာ access token ကို အသုံးပြု၍ အတည်ပြုချက်ပေးရင်း သက်ဆိုင်ရာ REST API ကို ခေါ်ဆိုသည်။ ဤ REST API ခေါ်ဆိုမှုသည် 16-bit၊ 48KHz mono WAV ဖိုင်အဖြစ် ကုဒ်သွင်းထားသော အသံကို ပြန်ပေးသည်။ ၎င်းကို `playback_format`REST API ခေါ်ဆိုမှုသို့ ပေးပို့သည့် တန်ဖိုးဖြင့် သတ်မှတ်ထားသည်။

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. သင့် function app ကို စက်တွင်းတွင် စတင်အသုံးပြုပါ သို့မဟုတ် cloud သို့ deploy လုပ်ပါ။ ထို့နောက် သင့် `text-to-timer` HTTP trigger ကို စမ်းသပ်ခဲ့သည့်နည်းအတိုင်း curl ကဲ့သို့သော ကိရိယာဖြင့် ၎င်းကို ခေါ်ယူနိုင်သည်။ ဘာသာစကား၊ စကားသံနှင့် စာသားတို့ကို JSON body အဖြစ် ပေးပို့ရန် သေချာပါစေ။

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    ကို အစားထိုးပါ `<language>` သင့်ဘာသာစကားဖြင့်၊ ဥပမာ `en-GB`, သို့မဟုတ် `zh-CN`. ကို အစားထိုးပါ `<voice>` အသုံးပြုလိုသော စကားသံဖြင့်။ ကို အစားထိုးပါ `<text>` စကားသံအဖြစ် ပြောင်းလိုသော စာသားဖြင့်။ ထွက်လာသောရလဒ်ကို ဖိုင်တစ်ခုအဖြစ် သိမ်းဆည်းပြီး WAV ဖိုင်များကို ဖွင့်နိုင်သည့် မည်သည့် audio player ဖြင့်မဆို ဖွင့်နိုင်သည်။

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    ၎င်းသည် အသံကို သိမ်းဆည်းပေးမည် `hello.wav` လက်ရှိ directory ထဲတွင်။

> ဤကုဒ်ကို [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder တွင် တွေ့နိုင်သည်။

### လုပ်ဆောင်ရန် - Wio Terminal မှ စကားသံကို ရယူခြင်း

1. ကို ဖွင့်ပါ `smart-timer` မဖွင့်ရသေးပါက VS Code တွင် ပရောဂျက်ကို။

1. ဖွင့်ပါ `config.h` header ဖိုင်ကို ဖွင့်ပြီး သင့် function app အတွက် URL ကို ထည့်ပါ။

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    ကို အစားထိုးပါ `<URL>` သင့် function app ရှိ `text-to-speech` HTTP trigger အတွက် URL ဖြင့်။ ၎င်းသည် `TEXT_TO_TIMER_FUNCTION_URL`အတွက် တန်ဖိုးနှင့် တူညီမည်ဖြစ်ပြီး function အမည်မှာ `text-to-speech` အစား `text-to-timer`.

1. ကို ဖွင့်ပါ `text_to_speech.h` header ဖိုင်ကို ဖွင့်ပြီး အောက်ပါ method ကို `public` ၏ အပိုင်းတွင် ထည့်ပါ `TextToSpeech` class။

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. ၏ `convertTextToSpeech` method ထဲတွင် function app သို့ ပေးပို့မည့် JSON ကို ဖန်တီးရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ဤကုဒ်သည် ဘာသာစကား၊ စကားသံနှင့် စာသားတို့ကို JSON စာရွက်စာတမ်းထဲသို့ ရေးသားပြီး၊ ထို့နောက် ၎င်းကို string အဖြစ် serialize လုပ်သည်။

1. ဤကုဒ်အောက်တွင် function app ကို ခေါ်ဆိုရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ဤကုဒ်သည် HTTPClient တစ်ခုကို ဖန်တီးပြီး၊ JSON စာရွက်စာတမ်းကို အသုံးပြုကာ text to speech HTTP trigger သို့ POST request တစ်ခု ပြုလုပ်သည်။

1. ခေါ်ဆိုမှု အောင်မြင်ပါက function app မှ ပြန်လာသော raw binary data ကို SD ကတ်ရှိ ဖိုင်တစ်ခုသို့ stream လုပ်နိုင်သည်။ ၎င်းကို ပြုလုပ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    ဤကုဒ်သည် တုံ့ပြန်မှုကို စစ်ဆေးပြီး ၎င်းသည် 200 ဖြစ်ပါက (အောင်မြင်မှု)SD ကတ်၏ root ထဲရှိ `SPEECH.WAV`.

1. ဟု အမည်ပေးထားသော ဖိုင်တစ်ခုသို့ binary data ကို stream လုပ်ပေးသည်။ ဤ method ၏ အဆုံးတွင် HTTP ချိတ်ဆက်မှုကို ပိတ်ပါ။

    ```cpp
    httpClient.end();
    ```

1. ပြောဆိုမည့်စာသားကို ယခုအခါ အသံအဖြစ် ပြောင်းလဲနိုင်ပါပြီ။ `main.cpp` ဖိုင်တွင် အောက်ပါစာကြောင်းကို `say` ပြောမည့်စာသားကို အသံအဖြစ် ပြောင်းလဲပေးသည့် function ၏ အဆုံးတွင် ထည့်ပါ:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### လုပ်ဆောင်စရာ - သင့် Wio Terminal မှ အသံဖွင့်ခြင်း

**မကြာမီလာမည်**

## သင့် functions app ကို cloud ပေါ်သို့ deploy လုပ်ခြင်း

functions app ကို စက်တွင်းတွင် လုပ်ဆောင်ရသည့် အကြောင်းရင်းမှာ `librosa` သည် Linux ပေါ်ရှိ Pip package ဖြစ်ပြီး၊ ပုံမှန်အားဖြင့် ထည့်သွင်းမထားသော library တစ်ခုအပေါ် မှီခိုနေသည်။ function app မလုပ်ဆောင်မီ ထို library ကို ထည့်သွင်းရန် လိုအပ်သည်။ Function app များသည် serverless ဖြစ်သည် — သင်ကိုယ်တိုင် စီမံခန့်ခွဲနိုင်သော server မရှိသောကြောင့် ဤ library ကို ကြိုတင်ထည့်သွင်းရန် နည်းလမ်းမရှိပါ။

ဤသို့လုပ်ဆောင်ရန် နည်းလမ်းမှာ Docker container ကို အသုံးပြု၍ သင့် functions app ကို deploy လုပ်ခြင်းဖြစ်သည်။ သင့် function app ၏ instance အသစ်တစ်ခုကို စတင်ရန် cloud က လိုအပ်သည့်အခါတိုင်း ဤ container ကို deploy လုပ်ပေးသည် (ဥပမာ၊ လိုအပ်ချက်သည် ရရှိနိုင်သော အရင်းအမြစ်များထက် ကျော်လွန်သည့်အခါ၊ သို့မဟုတ် function app ကို ခဏတာ အသုံးမပြုဘဲ ပိတ်ထားသည့်အခါ).

function app တစ်ခုကို စနစ်ထည့်သွင်းပြီး Docker မှတစ်ဆင့် deploy လုပ်ရန် လမ်းညွှန်ချက်များကို ရှာတွေ့နိုင်သည် [Microsoft Docs ရှိ Linux ပေါ်တွင် custom container အသုံးပြု၍ function တစ်ခုဖန်တီးခြင်းဆိုင်ရာ စာရွက်စာတမ်း](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

ဤအရာကို deploy လုပ်ပြီးသည်နှင့်၊ ဤ function ကို အသုံးပြုနိုင်ရန် သင့် Wio Terminal code ကို ပြောင်းလဲနိုင်သည်:

1. Azure Functions certificate ကို `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. အားလုံးသော `<WiFiClient.h>` သို့ `<WiFiClientSecure.h>`.

1. အားလုံးသော `WiFiClient` field များကို `WiFiClientSecure`.

1. ပါဝင်သော class တိုင်းတွင် `WiFiClientSecure` field ရှိပါက constructor တစ်ခုထည့်ပြီး၊ ထို constructor ထဲတွင် certificate ကို သတ်မှတ်ပါ:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# စကားပြောသံကို ဘာသာပြန်ခြင်း - Wio Terminal

ဤသင်ခန်းစာ၏ ဤအပိုင်းတွင် ဘာသာပြန်ဝန်ဆောင်မှုကို အသုံးပြု၍ စာသားကို ဘာသာပြန်ရန် ကုဒ်ရေးသားပါမည်။

## ဘာသာပြန်ဝန်ဆောင်မှုကို အသုံးပြု၍ စာသားကို စကားပြောသံအဖြစ် ပြောင်းခြင်း

Speech service REST API သည် တိုက်ရိုက်ဘာသာပြန်ခြင်းကို မပံ့ပိုးပါ။ ၎င်းအစား speech to text ဝန်ဆောင်မှုမှ ထုတ်ပေးသောစာသားနှင့် ပြောမည့်တုံ့ပြန်ချက်စာသားကို ဘာသာပြန်ရန် Translator ဝန်ဆောင်မှုကို အသုံးပြုနိုင်သည်။ ဤဝန်ဆောင်မှုတွင် စာသားကို ဘာသာပြန်ရန် အသုံးပြုနိုင်သော REST API ရှိသော်လည်း ပိုမိုလွယ်ကူစွာ အသုံးပြုနိုင်ရန် သင့် functions app တွင် အခြား HTTP trigger တစ်ခုအဖြစ် ထည့်သွင်းပေးမည်။

### လုပ်ငန်း - စာသားဘာသာပြန်ရန် serverless function တစ်ခုဖန်တီးခြင်း

1. သင့် `smart-timer-trigger` ပရောဂျက်ကို VS Code တွင်ဖွင့်ပြီး virtual environment ကို activate လုပ်ထားကြောင်း သေချာစေရန် terminal ကိုဖွင့်ပါ။ မဖွင့်ထားပါက terminal ကိုပိတ်ပြီး အသစ်ပြန်ဖွင့်ပါ။

1. ဖိုင်ကိုဖွင့်ပြီး translator API key နှင့် တည်နေရာအတွက် ဆက်တင်များထည့်ပါ- `local.settings.json` ဖိုင်ကိုဖွင့်ပြီး translator API key နှင့် တည်နေရာအတွက် ဆက်တင်များထည့်ပါ-

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    ကို `<key>` သင့် translator service resource အတွက် API key ဖြင့် အစားထိုးပါ။ `<location>` ကို translator service resource ဖန်တီးစဉ် အသုံးပြုခဲ့သော တည်နေရာဖြင့် အစားထိုးပါ။

1. ဤ app တွင် ခေါ်မည့် HTTP trigger အသစ်တစ်ခု ထည့်ပါ `translate-text` functions app ပရောဂျက်၏ root folder အတွင်းရှိ VS Code terminal မှ အောက်ပါ command ကို အသုံးပြုပါ-

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    ဤသို့လုပ်ခြင်းဖြင့် အမည်ရှိသော HTTP trigger တစ်ခု ဖန်တီးပေးမည် `translate-text`.

1. ၏ အကြောင်းအရာများကို `__init__.py` ဖိုဒါရှိ ဖိုင်ဖြင့် `translate-text` အောက်ပါအတိုင်း အစားထိုးပါ-

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    ဤကုဒ်သည် HTTP request မှ စာသားနှင့် ဘာသာစကားများကို ထုတ်ယူသည်။ ထို့နောက် ဘာသာစကားများကို URL ၏ parameter များအဖြစ်၊ ဘာသာပြန်မည့်စာသားကို body အဖြစ် ထည့်သွင်းပြီး Translator REST API သို့ request ပေးပို့သည်။ နောက်ဆုံးတွင် ဘာသာပြန်ရလဒ်ကို ပြန်ပို့ပေးသည်။

1. သင့် function app ကို စက်တွင်းတွင် run လုပ်ပါ။ ထို့နောက် သင်စမ်းသပ်ခဲ့သည့် `text-to-timer` HTTP trigger ကို စမ်းသပ်ခဲ့သည့်နည်းအတိုင်း curl ကဲ့သို့သော tool ကို အသုံးပြု၍ ခေါ်နိုင်သည်။ ဘာသာပြန်မည့်စာသားနှင့် ဘာသာစကားများကို JSON body အဖြစ် ထည့်ပေးပါ-

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    ဤဥပမာသည် အောက်ပါစာသားကို ဘာသာပြန်သည်- *Définir une minuterie de 30 secondes* ပြင်သစ်ဘာသာမှ အမေရိကန်အင်္ဂလိပ်ဘာသာသို့။ ၎င်းက အောက်ပါရလဒ်ကို ပြန်ပေးမည်- *Set a 30-second timer*.

> ဤကုဒ်ကို အောက်ပါနေရာတွင် ရှာတွေ့နိုင်သည်- [ကုဒ်/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) ဖိုဒါတွင်။

### လုပ်ငန်း - စာသားကို ဘာသာပြန်ရန် translator function ကို အသုံးပြုခြင်း

1. ကို `smart-timer` မဖွင့်ရသေးပါက VS Code တွင် ဖွင့်ပါ။

1. သင့် smart timer တွင် ဘာသာစကား ၂ မျိုး သတ်မှတ်ထားမည်ဖြစ်သည် - LUIS ကို လေ့ကျင့်ပေးရန် အသုံးပြုခဲ့သော server ၏ ဘာသာစကား (အသုံးပြုသူအား ပြောမည့်စာများကိုလည်း ထိုဘာသာစကားဖြင့် တည်ဆောက်မည်)နှင့် အသုံးပြုသူ ပြောဆိုသော ဘာသာစကားတို့ဖြစ်သည်။ `LANGUAGE` ဖိုင်ရှိ `config.h` constant ကို အသုံးပြုသူ ပြောဆိုမည့် ဘာသာစကားအဖြစ် သတ်မှတ်ပြီး LUIS ကို လေ့ကျင့်ပေးရန် အသုံးပြုသော ဘာသာစကားအတွက် အမည်ရှိသော constant အသစ်တစ်ခု ထည့်ပါ- `SERVER_LANGUAGE` constant ကို အသုံးပြုသူ ပြောဆိုမည့် ဘာသာစကားအဖြစ် သတ်မှတ်ပြီး LUIS ကို လေ့ကျင့်ပေးရန် အသုံးပြုသော ဘာသာစကားအတွက် အမည်ရှိသော constant အသစ်တစ်ခု ထည့်ပါ-

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    ကို `<user language>` သင်ပြောဆိုမည့် ဘာသာစကား၏ locale name ဖြင့် အစားထိုးပါ၊ ဥပမာ `fr-FR` ပြင်သစ်ဘာသာအတွက် သို့မဟုတ် `zn-HK` ကန်တုံဘာသာအတွက်။

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/my/bing-translate.348aa796d6efe2a9.webp)

1. translator API key နှင့် တည်နေရာကို အောက်ပါနေရာတွင် ထည့်ပါ- `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    ကို `<KEY>` သင့် translator service resource အတွက် API key ဖြင့် အစားထိုးပါ။ `<LOCATION>` ကို translator service resource ဖန်တီးစဉ် အသုံးပြုခဲ့သော တည်နေရာဖြင့် အစားထိုးပါ။

1. translator trigger URL ကို အောက်ပါနေရာတွင် ထည့်ပါ- `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    ကို `<URL>` သင့် function app ရှိ `translate-text` HTTP trigger ၏ URL ဖြင့် အစားထိုးပါ။ ၎င်းသည် အောက်ပါတန်ဖိုးနှင့် တူညီမည် `TEXT_TO_TIMER_FUNCTION_URL`၊ သို့သော် function အမည်ကို `translate-text` အစား ထည့်သွင်းပါ။ `text-to-timer`.

1. ဖိုဒါတွင် ဖိုင်အသစ်တစ်ခု `src` အမည်ဖြင့် ထည့်ပါ။ `text_translator.h`.

1. ဤအသစ် `text_translator.h` header ဖိုင်တွင် စာသားဘာသာပြန်ရန် class တစ်ခု ပါဝင်မည်။ ဤ class ကို ကြေညာရန် အောက်ပါအတိုင်း ဤဖိုင်တွင် ထည့်ပါ-

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    ဤသို့လုပ်ခြင်းဖြင့် `TextTranslator` class ကို ၎င်း၏ instance တစ်ခုနှင့်အတူ ကြေညာသည်။ ဤ class တွင် WiFi client အတွက် field တစ်ခုသာ ပါရှိသည်။

1. ဤ class ၏ `public` အပိုင်းတွင် စာသားဘာသာပြန်ရန် method တစ်ခု ထည့်ပါ-

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    ဤ method သည် မည်သည့်ဘာသာစကားမှ မည်သည့်ဘာသာစကားသို့ ဘာသာပြန်မည်ကို လက်ခံရယူသည်။ စကားပြောသံကို ကိုင်တွယ်ရာတွင် အသုံးပြုသူ၏ ဘာသာစကားမှ LUIS server ၏ ဘာသာစကားသို့ ဘာသာပြန်မည်ဖြစ်ပြီး တုံ့ပြန်ချက်များပေးရာတွင် LUIS server ၏ ဘာသာစကားမှ အသုံးပြုသူ၏ ဘာသာစကားသို့ ဘာသာပြန်မည်ဖြစ်သည်။

1. ဤ method တွင် ဘာသာပြန်မည့်စာသားနှင့် ဘာသာစကားများပါဝင်သော JSON body တစ်ခု တည်ဆောက်ရန် ကုဒ်ထည့်ပါ-

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. ဤအောက်တွင် serverless function app သို့ body ပို့ရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ထို့နောက် တုံ့ပြန်ချက်ကို ရယူရန် ကုဒ်ထည့်ပါ-

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. နောက်ဆုံးတွင် ချိတ်ဆက်မှုကို ပိတ်ပြီး ဘာသာပြန်ထားသောစာသားကို ပြန်ပေးရန် ကုဒ်ထည့်ပါ-

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### လုပ်ငန်း - အသိအမှတ်ပြုထားသော စကားပြောသံနှင့် တုံ့ပြန်ချက်များကို ဘာသာပြန်ခြင်း

1. ကို `main.cpp` ဖိုင်ကိုဖွင့်ပါ။

1. ဖိုင်၏ ထိပ်တွင် အောက်ပါအတွက် include ညွှန်ကြားချက်တစ်ခု ထည့်ပါ- `TextTranslator` class ၏ header ဖိုင်-

    ```cpp
    #include "text_translator.h"
    ```

1. timer တစ်ခုသတ်မှတ်ချိန် သို့မဟုတ် သက်တမ်းကုန်ချိန်တွင် ပြောမည့်စာသားကို ဘာသာပြန်ရန် လိုအပ်သည်။ ထိုသို့လုပ်ရန် `say` function ၏ ပထမဆုံးစာကြောင်းအဖြစ် အောက်ပါတို့ကို ထည့်ပါ-

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ဤသို့လုပ်ခြင်းဖြင့် စာသားကို အသုံးပြုသူ၏ ဘာသာစကားသို့ ဘာသာပြန်ပေးမည်။

1. function တွင် `processAudio` ဖမ်းယူထားသော အသံမှ စာသားကို `String text = speechToText.convertSpeechToText();` ခေါ်ဆိုမှုဖြင့် ရယူသည်။ ဤခေါ်ဆိုမှုအပြီးတွင် စာသားကို ဘာသာပြန်ပါ-

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ဤသို့လုပ်ခြင်းဖြင့် စာသားကို အသုံးပြုသူ၏ ဘာသာစကားမှ server တွင် အသုံးပြုသော ဘာသာစကားသို့ ဘာသာပြန်ပေးမည်။

1. ဤကုဒ်ကို build လုပ်ပြီး Wio Terminal သို့ upload လုပ်ကာ serial monitor မှတစ်ဆင့် စမ်းသပ်ပါ။ serial monitor တွင် `Ready` ကို မြင်ရသည်နှင့် C ခလုတ်ကို နှိပ်ပါ (ပါဝါခလုတ်နှင့် အနီးဆုံး ဘယ်ဘက်ခြမ်းရှိ ခလုတ်)၊ ထို့နောက် စကားပြောပါ။ သင့် function app run နေကြောင်း သေချာစေပြီး အသုံးပြုသူ၏ ဘာသာစကားဖြင့် timer တစ်ခုတောင်းဆိုပါ။ ထိုဘာသာစကားကို ကိုယ်တိုင်ပြောဆိုခြင်းဖြစ်စေ၊ ဘာသာပြန် app ကို အသုံးပြုခြင်းဖြစ်စေ ပြုလုပ်နိုင်သည်။

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> ဤကုဒ်ကို အောက်ပါနေရာတွင် ရှာတွေ့နိုင်သည်- [ကုဒ်/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) ဖိုဒါတွင်။

😀 သင်၏ ဘာသာစကားမျိုးစုံသုံး timer ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
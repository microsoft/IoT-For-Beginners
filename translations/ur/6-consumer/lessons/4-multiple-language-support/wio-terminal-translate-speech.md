# تقریر کا ترجمہ کریں - Wio Terminal

اس سبق کے اس حصے میں، آپ مترجم سروس کے ذریعے متن کا ترجمہ کرنے کے لیے کوڈ لکھیں گے۔

## مترجم سروس کے ذریعے متن کو تقریر میں تبدیل کریں

تقریر سروس REST API براہِ راست ترجمے کی سہولت نہیں دیتی۔ اس کے بجائے، آپ تقریر سے متن سروس کے تیار کردہ متن اور بولے گئے جواب کے متن کا ترجمہ کرنے کے لیے Translator سروس استعمال کر سکتے ہیں۔ اس سروس میں ایک REST API ہے جسے آپ متن کا ترجمہ کرنے کے لیے استعمال کر سکتے ہیں، لیکن اسے آسان بنانے کے لیے آپ کے functions ایپ میں ایک اور HTTP trigger کے اندر لپیٹا جائے گا۔

### کام - متن کا ترجمہ کرنے کے لیے ایک سرور لیس فنکشن بنائیں

1. اپنا `smart-timer-trigger` پروجیکٹ VS Code میں کھولیں، اور ٹرمینل کھولتے وقت یقینی بنائیں کہ ورچوئل ماحول فعال ہے۔ اگر ایسا نہیں ہے تو ٹرمینل بند کرکے دوبارہ بنائیں۔

1. کھولیں `local.settings.json` فائل اور Translator API کلید اور مقام کی ترتیبات شامل کریں:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    تبدیل کریں `<key>` اپنے Translator سروس ریسورس کی API کلید سے۔ تبدیل کریں `<location>` اس مقام سے جو آپ نے Translator سروس ریسورس بناتے وقت استعمال کیا تھا۔

1. اس ایپ میں ایک نیا HTTP trigger شامل کریں جس کا نام ہو `translate-text` اس کمانڈ کو functions ایپ پروجیکٹ کے روٹ فولڈر میں VS Code ٹرمینل کے اندر سے چلاتے ہوئے:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    اس سے ایک HTTP trigger بنے گا جس کا نام ہوگا `translate-text`.

1. کے مواد کو تبدیل کریں `__init__.py` فائل، جو کہ `translate-text` فولڈر میں ہے، درج ذیل سے:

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

    یہ کوڈ HTTP درخواست سے متن اور زبانیں نکالتا ہے۔ پھر یہ Translator REST API کو درخواست بھیجتا ہے، جس میں زبانیں URL کے پیرامیٹرز کے طور پر اور ترجمہ کیا جانے والا متن باڈی کے طور پر شامل ہوتا ہے۔ آخر میں، ترجمہ واپس کیا جاتا ہے۔

1. اپنی function ایپ مقامی طور پر چلائیں۔ پھر آپ اسے curl جیسے ٹول سے اسی طرح کال کر سکتے ہیں جس طرح آپ نے اپنے `text-to-timer` HTTP trigger کی جانچ کی تھی۔ JSON باڈی میں ترجمہ کرنے کے لیے متن اور زبانیں ضرور بھیجیں:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    یہ مثال ترجمہ کرتی ہے *30 سیکنڈ کا ٹائمر سیٹ کریں* فرانسیسی سے امریکی انگریزی میں۔ یہ واپس کرے گا *30 سیکنڈ کا ٹائمر سیٹ کریں*.

> 💁 یہ کوڈ آپ کو اس میں مل سکتا ہے [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) فولڈر میں۔

### کام - متن کا ترجمہ کرنے کے لیے Translator فنکشن استعمال کریں

1. کھولیں `smart-timer` پروجیکٹ VS Code میں، اگر یہ پہلے سے کھلا نہ ہو۔

1. آپ کے اسمارٹ ٹائمر میں 2 زبانیں سیٹ ہوں گی - وہ زبان جس میں LUIS کو تربیت دینے کے لیے استعمال ہونے والے سرور کو ترتیب دیا گیا تھا (یہی زبان صارف سے بولے جانے والے پیغامات بنانے کے لیے بھی استعمال ہوتی ہے)، اور وہ زبان جو صارف بولتا ہے۔ اپ ڈیٹ کریں `LANGUAGE` مستقل کو `config.h` ہیڈر فائل میں، تاکہ یہ صارف کی بولی جانے والی زبان ہو، اور ایک نیا مستقل بنائیں جس کا نام ہو `SERVER_LANGUAGE` جو LUIS کو تربیت دینے کے لیے استعمال ہونے والی زبان کی نمائندگی کرے:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    تبدیل کریں `<user language>` اس زبان کے لوکیل نام سے جس میں آپ بات کریں گے، مثلاً `fr-FR` فرانسیسی کے لیے، یا `zn-HK` کینٹونیز کے لیے۔

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ur/bing-translate.348aa796d6efe2a9.webp)

1. Translator API کلید اور مقام کو اس کے نیچے شامل کریں `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    تبدیل کریں `<KEY>` اپنے Translator سروس ریسورس کی API کلید سے۔ تبدیل کریں `<LOCATION>` اس مقام سے جو آپ نے Translator سروس ریسورس بناتے وقت استعمال کیا تھا۔

1. Translator trigger کا URL اس کے نیچے شامل کریں `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    تبدیل کریں `<URL>` کے URL سے `translate-text` آپ کی function ایپ کے HTTP trigger کا۔ یہ اسی قدر کے برابر ہوگا جو `TEXT_TO_TIMER_FUNCTION_URL`کے لیے ہے، سوائے اس کے کہ فنکشن کا نام `translate-text` کے بجائے ہوگا `text-to-timer`.

1. میں ایک نئی فائل شامل کریں `src` فولڈر، جس کا نام ہو `text_translator.h`.

1. یہ نئی `text_translator.h` ہیڈر فائل میں متن کا ترجمہ کرنے والی کلاس ہوگی۔ اس کلاس کا اعلان کرنے کے لیے اس فائل میں درج ذیل شامل کریں:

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

    یہ اعلان کرتا ہے `TextTranslator` کلاس اور اس کلاس کی ایک مثال۔ اس کلاس میں WiFi کلائنٹ کے لیے ایک ہی فیلڈ ہے۔

1. اس کلاس کے `public` حصے میں، متن کا ترجمہ کرنے کے لیے ایک طریقہ شامل کریں:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    یہ طریقہ بتاتا ہے کہ کس زبان سے اور کس زبان میں ترجمہ کرنا ہے۔ تقریر کو سنبھالتے وقت، تقریر کا ترجمہ صارف کی زبان سے LUIS سرور کی زبان میں کیا جائے گا، اور جواب دیتے وقت LUIS سرور کی زبان سے صارفین کی زبان میں ترجمہ کیا جائے گا۔

1. اس طریقے میں، ترجمہ کیے جانے والے متن اور زبانوں پر مشتمل JSON باڈی بنانے کے لیے کوڈ شامل کریں:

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

1. اس کے نیچے، باڈی کو سرور لیس function ایپ پر بھیجنے کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. اگلا، جواب حاصل کرنے کے لیے کوڈ شامل کریں:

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

1. آخر میں، کنکشن بند کرنے اور ترجمہ شدہ متن واپس کرنے کے لیے کوڈ شامل کریں:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### کام - شناخت شدہ تقریر اور جوابات کا ترجمہ کریں

1. کھولیں `main.cpp` فائل۔

1. فائل کے آغاز میں اس کے لیے include ہدایت شامل کریں `TextTranslator` کلاس کی ہیڈر فائل:

    ```cpp
    #include "text_translator.h"
    ```

1. ٹائمر سیٹ یا ختم ہونے پر بولا جانے والا متن ترجمہ کیا جانا چاہیے۔ اس کے لیے، درج ذیل کو پہلی سطر کے طور پر شامل کریں `say` فنکشن:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    اس سے متن کا صارف کی زبان میں ترجمہ ہوگا۔

1. میں `processAudio` فنکشن، ریکارڈ کی گئی آڈیو سے متن حاصل کیا جاتا ہے، اس کے ساتھ `String text = speechToText.convertSpeechToText();` کال۔ اس کال کے بعد، متن کا ترجمہ کریں:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    اس سے متن کا صارف کی زبان سے سرور پر استعمال ہونے والی زبان میں ترجمہ ہوگا۔

1. اس کوڈ کو بنائیں، اسے اپنے Wio Terminal پر اپ لوڈ کریں اور سیریل مانیٹر کے ذریعے آزما کر دیکھیں۔ جب آپ کو سیریل مانیٹر میں `Ready` نظر آئے تو C بٹن دبائیں (یہ بائیں جانب والا بٹن ہے، جو پاور سوئچ کے سب سے قریب ہے)، اور بولیں۔ یقینی بنائیں کہ آپ کی function ایپ چل رہی ہے، اور صارف کی زبان میں ٹائمر کی درخواست کریں؛ آپ خود اس زبان میں بول سکتے ہیں یا ترجمے کی ایپ استعمال کر سکتے ہیں۔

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

> 💁 یہ کوڈ آپ کو اس میں مل سکتا ہے [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) فولڈر میں۔

😀 آپ کا کثیر لسانی ٹائمر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
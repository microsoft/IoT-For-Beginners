# تحويل النص إلى كلام - Wio Terminal

في هذا الجزء من الدرس، ستحوّل النص إلى كلام لتقديم ملاحظات منطوقة.

## تحويل النص إلى كلام

يمكن استخدام SDK لخدمات الكلام الذي استخدمته في الدرس السابق لتحويل الكلام إلى نص، لتحويل النص مرة أخرى إلى كلام.

## الحصول على قائمة بالأصوات

عند طلب تحويل النص إلى كلام، عليك تحديد الصوت الذي تريد استخدامه، إذ يمكن إنشاء الكلام باستخدام مجموعة متنوعة من الأصوات. تدعم كل لغة مجموعة من الأصوات المختلفة، ويمكنك الحصول على قائمة بالأصوات المدعومة لكل لغة من SDK لخدمات الكلام. تظهر هنا قيود المتحكمات الدقيقة: فالاستدعاء الذي يجلب قائمة الأصوات المدعومة من خدمات تحويل النص إلى كلام يعيد مستند JSON يزيد حجمه على 77KB، وهو أكبر بكثير من أن يتمكن Wio Terminal من معالجته. وقت كتابة هذا النص، تضم القائمة الكاملة 215 صوتًا، ويُعرَّف كل منها بمستند JSON مثل التالي:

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

هذا JSON خاص بصوت **Aria** ، الذي يتضمن أنماطًا صوتية متعددة. كل ما تحتاج إليه لتحويل النص إلى كلام هو الاسم المختصر، `en-US-AriaNeural`.

بدلًا من تنزيل هذه القائمة كاملةً وفك ترميزها على المتحكم الدقيق، ستحتاج إلى كتابة مزيد من التعليمات البرمجية بلا خادم لاسترداد قائمة الأصوات الخاصة باللغة التي تستخدمها، واستدعاء ذلك من Wio Terminal. ويمكن لشفرتك بعد ذلك اختيار صوت مناسب من القائمة، مثل أول صوت تجده.

### المهمة - إنشاء دالة بلا خادم للحصول على قائمة بالأصوات

1. افتح مشروعك `smart-timer-trigger` في VS Code، وافتح الطرفية مع التأكد من تفعيل البيئة الافتراضية. إن لم تكن مفعّلة، فأغلق الطرفية وأنشئها مجددًا.

1. افتح ملف `local.settings.json` وأضف إعدادات لمفتاح API وموقع خدمة الكلام:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    استبدل `<key>` بمفتاح API لمورد خدمة الكلام. واستبدل `<location>` بالموقع الذي استخدمته عند إنشاء مورد خدمة الكلام.

1. أضف مشغل HTTP جديدًا إلى هذا التطبيق باسم `get-voices` باستخدام الأمر التالي في طرفية VS Code، من المجلد الجذر لمشروع تطبيق الدوال:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    سيؤدي ذلك إلى إنشاء مشغل HTTP باسم `get-voices`.

1. استبدل محتويات ملف `__init__.py` في المجلد `get-voices` بما يلي:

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

    يجري هذا الرمز طلب HTTP إلى نقطة النهاية للحصول على الأصوات. وقائمة الأصوات هذه كتلة كبيرة من بيانات JSON تتضمن أصواتًا بجميع اللغات، لذا تُصفّى منها الأصوات الخاصة باللغة المُمرّرة في نص الطلب، ثم يُستخرج الاسم المختصر ويُعاد في قائمة JSON. الاسم المختصر هو القيمة المطلوبة لتحويل النص إلى كلام، لذا لا تُعاد سوى هذه القيمة.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. شغّل تطبيق الدوال محليًا. وبعد ذلك، يمكنك استدعاءه باستخدام أداة مثل curl، بالطريقة نفسها التي اختبرت بها مشغل HTTP `text-to-timer` تأكد من تمرير لغتك في نص JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    استبدل `<language>` بلغتك، مثل `en-GB`، أو `zh-CN`.

> 💁 يمكنك العثور على هذا الرمز في مجلد [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### المهمة - استرداد الصوت من Wio Terminal

1. افتح مشروع `smart-timer` في VS Code إن لم يكن مفتوحًا بالفعل.

1. افتح ملف `config.h` وأضف عنوان URL لتطبيق الدوال:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    استبدل `<URL>` بعنوان URL لمشغل HTTP `get-voices` في تطبيق الدوال. سيكون هذا هو نفسه قيمة `TEXT_TO_TIMER_FUNCTION_URL`، باستثناء أن اسم الدالة هو `get-voices` بدلًا من `text-to-timer`.

1. أنشئ ملفًا جديدًا في المجلد `src` باسم `text_to_speech.h`. سيُستخدم هذا لتعريف فئة لتحويل النص إلى كلام.

1. أضف توجيهات التضمين التالية إلى أعلى الملف الجديد `text_to_speech.h` :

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

1. أضف الشفرة التالية أدناه لتعريف الفئة `TextToSpeech` ، إلى جانب مثيل يمكن استخدامه في بقية التطبيق:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. لاستدعاء تطبيق الدوال، عليك تعريف عميل WiFi. أضف ما يلي إلى `private` قسم الفئة:

    ```cpp
    WiFiClient _client;
    ```

1. في قسم `private` أضف حقلًا للصوت المحدد:

    ```cpp
    String _voice;
    ```

1. إلى قسم `public` أضف دالة `init` للحصول على الصوت الأول:

    ```cpp
    void init()
    {
    }
    ```

1. للحصول على الأصوات، يجب إرسال مستند JSON يتضمن اللغة إلى تطبيق الدوال. أضف الشفرة التالية إلى الدالة `init` لإنشاء مستند JSON هذا:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. بعد ذلك، أنشئ `HTTPClient`، ثم استخدمه لاستدعاء تطبيق الدوال والحصول على الأصوات، مع إرسال مستند JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. أضف أدناه شفرة للتحقق من رمز الاستجابة، وإذا كان 200 (نجاحًا)، فاستخرج قائمة الأصوات واسترجع أول صوت منها:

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

1. بعد ذلك، أنهِ اتصال عميل HTTP:

    ```cpp
    httpClient.end();
    ```

1. افتح ملف `main.cpp` وأضف توجيه التضمين التالي في أعلاه لتضمين ملف الترويسة الجديد هذا:

    ```cpp
    #include "text_to_speech.h"
    ```

1. في دالة `setup` أضف ما يلي أسفل استدعاء `speechToText.init();`لتهيئة الفئة `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. أنشئ هذه الشفرة، وارفعها إلى Wio Terminal، واختبرها عبر الشاشة التسلسلية. تأكد من أن تطبيق الدوال قيد التشغيل.

    سترى قائمة الأصوات المتاحة التي أعادها تطبيق الدوال، إلى جانب الصوت المحدد.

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

## تحويل النص إلى كلام

بعد اختيار صوت لاستخدامه، يمكنك استخدامه لتحويل النص إلى كلام. وتنطبق قيود الذاكرة نفسها المتعلقة بالأصوات عند تحويل الكلام إلى نص، لذا ستحتاج إلى كتابة الكلام على بطاقة SD ليكون جاهزًا للتشغيل عبر ReSpeaker.

> 💁 استخدمت في دروس سابقة من هذا المشروع ذاكرة الفلاش لتخزين الكلام الذي يلتقطه الميكروفون. يستخدم هذا الدرس بطاقة SD، إذ يسهل تشغيل الصوت منها باستخدام مكتبات الصوت من Seeed.

هناك قيد آخر ينبغي مراعاته، وهو بيانات الصوت المتاحة من خدمة الكلام والتنسيقات التي يدعمها Wio Terminal. فعلى عكس الحواسيب كاملة الإمكانات، قد تكون مكتبات الصوت الخاصة بالمتحكمات الدقيقة محدودة جدًا في تنسيقات الصوت التي تدعمها. فعلى سبيل المثال، لا تدعم مكتبة Seeed Arduino Audio، التي يمكنها تشغيل الصوت عبر ReSpeaker، سوى الصوت بمعدل أخذ عينات قدره 44.1KHz. ويمكن لخدمات Azure للكلام توفير الصوت بتنسيقات عديدة، لكن لا يستخدم أي منها معدل أخذ العينات هذا؛ فهي توفر فقط معدلات 8KHz و16KHz و24KHz و48KHz. وهذا يعني ضرورة إعادة أخذ عينات الصوت ليصبح المعدل 44.1KHz، وهو أمر يتطلب موارد أكثر مما يمتلكه Wio Terminal، ولا سيما الذاكرة.

عند الحاجة إلى معالجة بيانات كهذه، يكون استخدام الشفرة بلا خادم أفضل غالبًا، وخصوصًا إذا كان مصدر البيانات استدعاءً عبر الويب. يستطيع Wio Terminal استدعاء دالة بلا خادم وتمرير النص المراد تحويله إليها، ويمكن للدالة بلا خادم استدعاء خدمة الكلام لتحويل النص إلى كلام، وكذلك إعادة أخذ عينات الصوت للوصول إلى معدل أخذ العينات المطلوب. ثم يمكنها إرجاع الصوت بالتنسيق الذي يحتاج إليه Wio Terminal لتخزينه على بطاقة SD وتشغيله عبر ReSpeaker.

### المهمة - إنشاء دالة بلا خادم لتحويل النص إلى كلام

1. افتح مشروعك `smart-timer-trigger` في VS Code، وافتح الطرفية مع التأكد من تفعيل البيئة الافتراضية. إن لم تكن مفعّلة، فأغلق الطرفية وأنشئها مجددًا.

1. أضف مشغل HTTP جديدًا إلى هذا التطبيق باسم `text-to-speech` باستخدام الأمر التالي في طرفية VS Code، من المجلد الجذر لمشروع تطبيق الدوال:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    سيؤدي ذلك إلى إنشاء مشغل HTTP باسم `text-to-speech`.

1. تحتوي مكتبة [librosa](https://librosa.org) على وظائف في حزمة Pip لإعادة أخذ عينات الصوت، لذا أضف ذلك إلى ملف `requirements.txt` :

    ```sh
    librosa
    ```

    بعد إضافة ذلك، ثبّت حزم Pip باستخدام الأمر التالي من طرفية VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ إذا كنت تستخدم Linux، بما في ذلك Raspberry Pi OS، فقد تحتاج إلى تثبيت `libsndfile` باستخدام الأمر التالي:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. لتحويل النص إلى كلام، لا يمكنك استخدام مفتاح API لخدمة الكلام مباشرةً؛ بل تحتاج إلى طلب رمز وصول، باستخدام مفتاح API للمصادقة على طلب رمز الوصول. افتح ملف `__init__.py` من المجلد `text-to-speech` واستبدل كل الشفرة الموجودة فيه بما يلي:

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

    يعرّف هذا ثوابت الموقع ومفتاح الكلام اللذين ستتم قراءتهما من الإعدادات. ثم يعرّف دالة `get_access_token` التي تسترد رمز وصول لخدمة الكلام.

1. أضف الشفرة التالية أسفل هذا الرمز:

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

    يعرّف هذا مشغل HTTP الذي يحوّل النص إلى كلام. يستخرج النص المراد تحويله واللغة والصوت من نص JSON المرفق بالطلب، وينشئ بعض SSML لطلب الكلام، ثم يستدعي واجهة REST API المناسبة بعد المصادقة باستخدام رمز الوصول. ويعيد استدعاء واجهة REST API هذا الصوت مشفرًا كملف WAV أحادي القناة، بدقة 16-bit ومعدل أخذ عينات 48KHz، كما تحدد القيمة `playback_format`، التي تُرسل مع استدعاء واجهة REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. شغّل تطبيق الدوال محليًا، أو انشره على السحابة. وبعد ذلك، يمكنك استدعاءه باستخدام أداة مثل curl، بالطريقة نفسها التي اختبرت بها مشغل HTTP `text-to-timer` تأكد من تمرير اللغة والصوت والنص في نص JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    استبدل `<language>` بلغتك، مثل `en-GB`، أو `zh-CN`. واستبدل `<voice>` بالصوت الذي تريد استخدامه. واستبدل `<text>` بالنص الذي تريد تحويله إلى كلام. يمكنك حفظ الناتج في ملف وتشغيله باستخدام أي مشغل صوتيات يدعم ملفات WAV.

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

    سيحفظ هذا الصوت في `hello.wav` في المجلد الحالي.

> 💁 يمكنك العثور على هذا الرمز في مجلد [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### المهمة - استرداد الكلام من Wio Terminal

1. افتح مشروع `smart-timer` في VS Code إن لم يكن مفتوحًا بالفعل.

1. افتح ملف `config.h` وأضف عنوان URL لتطبيق الدوال:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    استبدل `<URL>` بعنوان URL لمشغل HTTP `text-to-speech` في تطبيق الدوال. سيكون هذا هو نفسه قيمة `TEXT_TO_TIMER_FUNCTION_URL`، باستثناء أن اسم الدالة هو `text-to-speech` بدلًا من `text-to-timer`.

1. افتح ملف `text_to_speech.h` وأضف الطريقة التالية إلى قسم `public` في الفئة `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. أضف إلى الطريقة `convertTextToSpeech` الشفرة التالية لإنشاء JSON لإرساله إلى تطبيق الدوال:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    تكتب هذه الشفرة اللغة والصوت والنص في مستند JSON، ثم تحوّله إلى سلسلة نصية.

1. أضف أدناه الشفرة التالية لاستدعاء تطبيق الدوال:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ينشئ هذا HTTPClient، ثم يرسل طلب POST باستخدام مستند JSON إلى مشغل HTTP لتحويل النص إلى كلام.

1. إذا نجح الاستدعاء، فيمكن إرسال البيانات الثنائية الأولية التي أعادها استدعاء تطبيق الدوال إلى ملف على بطاقة SD. أضف الشفرة التالية لتنفيذ ذلك:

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

    تتحقق هذه الشفرة من الاستجابة، وإذا كانت 200 (نجاحًا)، تُرسل البيانات الثنائية إلى ملف في جذر بطاقة SD يُسمى `SPEECH.WAV`.

1. في نهاية هذه الطريقة، أغلق اتصال HTTP:

    ```cpp
    httpClient.end();
    ```

1. يمكن الآن تحويل النص المراد نطقه إلى صوت. في `main.cpp` الملف، أضف السطر التالي إلى نهاية `say` الدالة لتحويل النص المراد قوله إلى صوت:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### المهمة - تشغيل الصوت من Wio Terminal

**قريبًا**

## نشر تطبيق الوظائف في السحابة

يعود سبب تشغيل تطبيق الوظائف محليًا إلى أن `librosa` حزمة Pip على Linux تعتمد على مكتبة غير مثبّتة افتراضيًا، ويجب تثبيتها قبل أن يتمكن تطبيق الوظائف من العمل. تطبيقات الوظائف بلا خوادم؛ فلا توجد خوادم يمكنك إدارتها بنفسك، لذا لا توجد طريقة لتثبيت هذه المكتبة مسبقًا.

بدلًا من ذلك، يمكنك نشر تطبيق الوظائف باستخدام حاوية Docker. تنشر السحابة هذه الحاوية كلما احتاجت إلى تشغيل نسخة جديدة من تطبيق الوظائف (مثلًا عند تجاوز الطلب للموارد المتاحة، أو إذا لم يُستخدم تطبيق الوظائف لفترة وأُوقف).

يمكنك العثور على تعليمات إعداد تطبيق وظائف ونشره عبر Docker في [وثائق إنشاء دالة على Linux باستخدام حاوية مخصّصة على Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

بعد نشر هذا التطبيق، يمكنك نقل التعليمات البرمجية الخاصة بـ Wio Terminal للوصول إلى هذه الدالة:

1. أضف شهادة Azure Functions إلى `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. غيّر جميع توجيهات التضمين الخاصة بـ `<WiFiClient.h>` إلى `<WiFiClientSecure.h>`.

1. غيّر جميع `WiFiClient` الحقول إلى `WiFiClientSecure`.

1. في كل فئة تحتوي على `WiFiClientSecure` حقل، أضف مُنشئًا واضبط الشهادة في ذلك المُنشئ:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
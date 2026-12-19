# Wio Terminal کے لیے متن سے تقریر

اس سبق کے اس حصے میں، آپ بول کر تاثرات فراہم کرنے کے لیے متن کو تقریر میں تبدیل کریں گے۔

## متن سے تقریر

پچھلے سبق میں تقریر کو متن میں تبدیل کرنے کے لیے استعمال کیا گیا speech services SDK، متن کو دوبارہ تقریر میں تبدیل کرنے کے لیے بھی استعمال کیا جا سکتا ہے۔

## آوازوں کی فہرست حاصل کریں

تقریر کی درخواست کرتے وقت، آپ کو استعمال کی جانے والی آواز فراہم کرنا ہوتی ہے، کیونکہ تقریر مختلف آوازوں کے ذریعے تیار کی جا سکتی ہے۔ ہر زبان میں متعدد آوازیں دستیاب ہوتی ہیں، اور آپ speech services SDK سے ہر زبان کے لیے معاون آوازوں کی فہرست حاصل کر سکتے ہیں۔ یہاں مائیکروکنٹرولرز کی حدود سامنے آتی ہیں—متن سے تقریر کی خدمات کے ذریعے معاون آوازوں کی فہرست حاصل کرنے کی کال ایک JSON دستاویز ہے جس کا سائز 77KB سے زیادہ ہے، جو Wio Terminal کے لیے پراسیس کرنے کے لیے بہت بڑی ہے۔ تحریر کے وقت، مکمل فہرست میں 215 آوازیں ہیں، اور ہر آواز کی تعریف درج ذیل جیسی JSON دستاویز سے کی گئی ہے:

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

یہ JSON **Aria** آواز کے لیے ہے، جس کے متعدد صوتی انداز ہیں۔ متن کو تقریر میں تبدیل کرتے وقت صرف مختصر نام درکار ہوتا ہے، `en-US-AriaNeural`.

اس پوری فہرست کو اپنے مائیکروکنٹرولر پر ڈاؤن لوڈ اور ڈی کوڈ کرنے کے بجائے، آپ کو استعمال ہونے والی زبان کے لیے آوازوں کی فہرست حاصل کرنے کے لیے مزید serverless code لکھنا ہوگا، اور اسے اپنے Wio Terminal سے کال کرنا ہوگا۔ اس کے بعد آپ کا کوڈ فہرست میں سے مناسب آواز منتخب کر سکتا ہے، مثلاً پہلی ملنے والی آواز۔

### کام—آوازوں کی فہرست حاصل کرنے کے لیے serverless function بنائیں

1. اپنا `smart-timer-trigger` پروجیکٹ VS Code میں کھولیں، اور ٹرمینل کھولتے وقت یقینی بنائیں کہ virtual environment فعال ہے۔ اگر نہیں، تو ٹرمینل بند کرکے دوبارہ بنائیں۔

1. کھولیں `local.settings.json` فائل اور speech API key اور location کی ترتیبات شامل کریں:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    کو بدل کر `<key>` اپنی speech service resource کی API key درج کریں۔ بدل کر `<location>` وہ location درج کریں جو آپ نے speech service resource بناتے وقت استعمال کی تھی۔

1. اس ایپ میں ایک نیا HTTP trigger شامل کریں جس کا نام ہو `get-voices` functions app پروجیکٹ کے root folder میں، VS Code ٹرمینل کے اندر سے درج ذیل command استعمال کریں:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    اس سے ایک HTTP trigger بنے گا جس کا نام `get-voices`.

1. کے مواد کو بدلیں `__init__.py` فولڈر میں موجود `get-voices` فائل کو درج ذیل سے بدلیں:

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

    یہ کوڈ آوازیں حاصل کرنے کے لیے endpoint کو HTTP درخواست بھیجتا ہے۔ آوازوں کی یہ فہرست ایک بڑا JSON بلاک ہے جس میں تمام زبانوں کی آوازیں شامل ہیں، لہٰذا درخواست کے body میں دی گئی زبان کی آوازیں چھانٹ لی جاتی ہیں، پھر مختصر نام نکال کر JSON فہرست کے طور پر واپس کیا جاتا ہے۔ مختصر نام وہ قدر ہے جو متن کو تقریر میں تبدیل کرنے کے لیے درکار ہوتی ہے، اس لیے صرف یہی قدر واپس کی جاتی ہے۔

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. اپنی function app مقامی طور پر چلائیں۔ پھر آپ اسے curl جیسے ٹول کے ذریعے اسی طرح کال کر سکتے ہیں جیسے آپ نے اپنے `text-to-timer` HTTP trigger کی جانچ کی تھی۔ یقینی بنائیں کہ اپنی زبان JSON body کے طور پر بھیجیں:

    ```json
    {
        "language":"<language>"
    }
    ```

    کو بدل کر `<language>` اپنی زبان درج کریں، مثلاً `en-GB`، یا `zh-CN`.

> 💁 آپ کو یہ کوڈ ملے گا [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) فولڈر میں۔

### کام—اپنے Wio Terminal سے آواز حاصل کریں

1. کھولیں `smart-timer` اگر پہلے سے کھلا نہ ہو تو VS Code میں پروجیکٹ۔

1. کھولیں `config.h` header file اور اپنی function app کا URL شامل کریں:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    کو بدل کر `<URL>` کے URL سے `get-voices` اپنی function app میں HTTP trigger۔ یہ اسی قدر کے برابر ہوگا جو `TEXT_TO_TIMER_FUNCTION_URL`، سوائے اس کے کہ function کا نام `get-voices` کے بجائے `text-to-timer`.

1. میں ایک نئی فائل بنائیں `src` فولڈر میں، جس کا نام ہو `text_to_speech.h`۔ یہ متن کو تقریر میں تبدیل کرنے والی class کی تعریف کے لیے استعمال ہوگی۔

1. نئی `text_to_speech.h` فائل کے اوپر درج ذیل include directives شامل کریں:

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

1. اس کے نیچے درج ذیل code شامل کرکے `TextToSpeech` class کا اعلان کریں، ساتھ ہی ایک instance جو application کے باقی حصوں میں استعمال کیا جا سکے:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. اپنی functions app کو کال کرنے کے لیے، آپ کو WiFi client کا اعلان کرنا ہوگا۔ کلاس کے `private` سیکشن میں درج ذیل شامل کریں:

    ```cpp
    WiFiClient _client;
    ```

1. کے `private` سیکشن میں، منتخب آواز کے لیے ایک field شامل کریں:

    ```cpp
    String _voice;
    ```

1. کے `public` سیکشن میں ایک `init` function شامل کریں جو پہلی آواز حاصل کرے:

    ```cpp
    void init()
    {
    }
    ```

1. آوازیں حاصل کرنے کے لیے، زبان کے ساتھ ایک JSON دستاویز function app کو بھیجنی ہوگی۔ یہ JSON دستاویز بنانے کے لیے درج ذیل code `init` function میں شامل کریں:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. اب ایک `HTTPClient`بنائیں، پھر اس کا استعمال کرتے ہوئے JSON دستاویز POST کرکے آوازیں حاصل کرنے کے لیے functions app کو کال کریں:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. اس کے نیچے جواب کا code جانچنے کے لیے code شامل کریں، اور اگر یہ 200 ہو (کامیابی)، تو آوازوں کی فہرست نکالیں اور اس میں سے پہلی آواز حاصل کریں:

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

1. اس کے بعد، HTTP client کنکشن بند کریں:

    ```cpp
    httpClient.end();
    ```

1. کھولیں `main.cpp` فائل، اور اس نئی header file کو شامل کرنے کے لیے اوپر درج ذیل include directive شامل کریں:

    ```cpp
    #include "text_to_speech.h"
    ```

1. میں `setup` function، کال کے نیچے `speechToText.init();`، درج ذیل شامل کریں تاکہ `TextToSpeech` class کو شروع کیا جا سکے:

    ```cpp
    textToSpeech.init();
    ```

1. یہ code بنائیں، اسے اپنے Wio Terminal پر اپ لوڈ کریں اور serial monitor کے ذریعے آزما کر دیکھیں۔ یقینی بنائیں کہ آپ کی function app چل رہی ہے۔

    آپ کو function app سے واپس آنے والی دستیاب آوازوں کی فہرست، اور منتخب کردہ آواز نظر آئے گی۔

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

## متن کو تقریر میں تبدیل کریں

استعمال کے لیے آواز منتخب کرنے کے بعد، اسے متن کو تقریر میں تبدیل کرنے کے لیے استعمال کیا جا سکتا ہے۔ آوازوں کے ساتھ میموری کی وہی حدود، تقریر کو متن میں تبدیل کرتے وقت بھی لاگو ہوتی ہیں، لہٰذا آپ کو تقریر کو SD card پر لکھنا ہوگا تاکہ اسے بعد میں ReSpeaker کے ذریعے چلایا جا سکے۔

> 💁 اس پروجیکٹ کے پہلے اسباق میں آپ نے مائیکروفون سے ریکارڈ کی گئی تقریر محفوظ کرنے کے لیے flash memory استعمال کی تھی۔ اس سبق میں SD card استعمال کیا گیا ہے کیونکہ Seeed کی audio libraries کے ذریعے اس سے آڈیو چلانا آسان ہے۔

ایک اور حد بھی مدنظر رکھنی ہے: speech service سے دستیاب آڈیو ڈیٹا اور Wio Terminal کے معاون فارمیٹس۔ مکمل کمپیوٹرز کے برعکس، مائیکروکنٹرولرز کے لیے audio libraries ان کے معاون آڈیو فارمیٹس میں بہت محدود ہو سکتی ہیں۔ مثال کے طور پر، Seeed Arduino Audio library جو ReSpeaker کے ذریعے آواز چلا سکتی ہے، صرف 44.1KHz sample rate والا آڈیو معاونت کرتی ہے۔ Azure speech services متعدد فارمیٹس میں آڈیو فراہم کر سکتی ہیں، لیکن ان میں سے کوئی بھی یہ sample rate استعمال نہیں کرتا؛ وہ صرف 8KHz، 16KHz، 24KHz اور 48KHz فراہم کرتی ہیں۔ اس کا مطلب ہے کہ آڈیو کو 44.1KHz پر دوبارہ sample کرنا ہوگا، جس کے لیے Wio Terminal کے پاس موجود وسائل سے زیادہ وسائل درکار ہوں گے، خاص طور پر memory۔

جب اس طرح کے ڈیٹا میں تبدیلی کی ضرورت ہو، تو عموماً serverless code استعمال کرنا بہتر ہوتا ہے، خاص طور پر جب ڈیٹا web call کے ذریعے حاصل کیا گیا ہو۔ Wio Terminal ایک serverless function کو کال کر سکتا ہے اور تبدیل کیے جانے والا متن بھیج سکتا ہے؛ serverless function متن کو تقریر میں تبدیل کرنے کے لیے speech service کو کال کرنے کے ساتھ ساتھ آڈیو کو مطلوبہ sample rate پر دوبارہ sample بھی کر سکتا ہے۔ پھر یہ آڈیو اس صورت میں واپس کر سکتا ہے جس میں Wio Terminal کو اسے SD card پر محفوظ کرنے اور ReSpeaker کے ذریعے چلانے کی ضرورت ہے۔

### کام—متن کو تقریر میں تبدیل کرنے کے لیے serverless function بنائیں

1. اپنا `smart-timer-trigger` پروجیکٹ VS Code میں کھولیں، اور ٹرمینل کھولتے وقت یقینی بنائیں کہ virtual environment فعال ہے۔ اگر نہیں، تو ٹرمینل بند کرکے دوبارہ بنائیں۔

1. اس ایپ میں ایک نیا HTTP trigger شامل کریں جس کا نام ہو `text-to-speech` functions app پروجیکٹ کے root folder میں، VS Code ٹرمینل کے اندر سے درج ذیل command استعمال کریں:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    اس سے ایک HTTP trigger بنے گا جس کا نام `text-to-speech`.

1. یہ [librosa](https://librosa.org) Pip package میں آڈیو کو دوبارہ sample کرنے کے functions ہیں، لہٰذا اسے `requirements.txt` فائل میں شامل کریں:

    ```sh
    librosa
    ```

    اسے شامل کرنے کے بعد، VS Code ٹرمینل سے درج ذیل command استعمال کرکے Pip packages انسٹال کریں:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ اگر آپ Linux استعمال کر رہے ہیں، جس میں Raspberry Pi OS بھی شامل ہے، تو ممکن ہے آپ کو انسٹال کرنا پڑے `libsndfile` درج ذیل command کے ذریعے:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. متن کو تقریر میں تبدیل کرنے کے لیے، آپ speech API key براہ راست استعمال نہیں کر سکتے؛ اس کے بجائے آپ کو access token کی درخواست کرنی ہوگی، اور access token کی درخواست کی توثیق کے لیے API key استعمال کرنی ہوگی۔ کھولیں `__init__.py` فولڈر سے `text-to-speech` فائل اور اس میں موجود تمام code کو درج ذیل سے بدل دیں:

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

    یہ location اور speech key کے لیے constants متعین کرتا ہے، جنہیں settings سے پڑھا جائے گا۔ پھر یہ `get_access_token` function متعین کرتا ہے جو speech service کے لیے access token حاصل کرے گا۔

1. اس code کے نیچے درج ذیل شامل کریں:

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

    یہ HTTP trigger متعین کرتا ہے جو متن کو تقریر میں تبدیل کرتا ہے۔ یہ درخواست کے ساتھ بھیجے گئے JSON body سے تبدیل کرنے کے لیے متن، زبان اور آواز نکالتا ہے، تقریر کی درخواست کے لیے SSML بناتا ہے، پھر access token کے ذریعے توثیق کرتے ہوئے متعلقہ REST API کو کال کرتا ہے۔ یہ REST API کال آڈیو کو 16-bit، 48KHz mono WAV file کے طور پر encoded واپس کرتی ہے، جس کی وضاحت قدر `playback_format`سے ہوتی ہے، جو REST API کال کو بھیجی جاتی ہے۔

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. اپنی function app مقامی طور پر چلائیں، یا اسے cloud پر deploy کریں۔ پھر آپ اسے curl جیسے ٹول کے ذریعے اسی طرح کال کر سکتے ہیں جیسے آپ نے اپنے `text-to-timer` HTTP trigger کی جانچ کی تھی۔ یقینی بنائیں کہ زبان، آواز اور متن JSON body کے طور پر بھیجیں:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    کو بدل کر `<language>` اپنی زبان درج کریں، مثلاً `en-GB`، یا `zh-CN`۔ بدل کر `<voice>` وہ آواز درج کریں جسے آپ استعمال کرنا چاہتے ہیں۔ بدل کر `<text>` وہ متن درج کریں جسے آپ تقریر میں تبدیل کرنا چاہتے ہیں۔ آپ آؤٹ پٹ کو فائل میں محفوظ کر سکتے ہیں اور اسے WAV files چلانے والے کسی بھی audio player سے چلا سکتے ہیں۔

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

    اس سے آڈیو محفوظ ہوگا `hello.wav` موجودہ directory میں۔

> 💁 آپ کو یہ code ملے گا [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) فولڈر میں۔

### کام—اپنے Wio Terminal سے تقریر حاصل کریں

1. کھولیں `smart-timer` اگر پہلے سے کھلا نہ ہو تو VS Code میں پروجیکٹ۔

1. کھولیں `config.h` header file اور اپنی function app کا URL شامل کریں:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    کو بدل کر `<URL>` کے URL سے `text-to-speech` اپنی function app میں HTTP trigger۔ یہ اسی قدر کے برابر ہوگا جو `TEXT_TO_TIMER_FUNCTION_URL`، سوائے اس کے کہ function کا نام `text-to-speech` کے بجائے `text-to-timer`.

1. کھولیں `text_to_speech.h` header file، اور درج ذیل method کو `public` سیکشن میں شامل کریں `TextToSpeech` class کے:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. کے `convertTextToSpeech` method میں، function app کو بھیجنے کے لیے JSON بنانے کا درج ذیل code شامل کریں:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    یہ زبان، آواز اور متن کو JSON دستاویز میں لکھتا ہے، پھر اسے string میں serialize کرتا ہے۔

1. اس کے نیچے function app کو کال کرنے کے لیے درج ذیل code شامل کریں:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    یہ HTTPClient بناتا ہے، پھر JSON دستاویز استعمال کرتے ہوئے متن سے تقریر والے HTTP trigger کو POST درخواست بھیجتا ہے۔

1. اگر کال کامیاب ہو، تو function app کی کال سے واپس آنے والا خام binary data SD card پر موجود فائل میں منتقل کیا جا سکتا ہے۔ ایسا کرنے کے لیے درج ذیل code شامل کریں:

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

    یہ code جواب کو جانچتا ہے، اور اگر یہ 200 ہو (کامیابی)، تو binary data SD Card کے root میں موجود فائل میں منتقل کیا جاتا ہے جس کا نام `SPEECH.WAV`.

1. اس method کے آخر میں، HTTP connection بند کریں:

    ```cpp
    httpClient.end();
    ```

1. بولے جانے والے متن کو اب آڈیو میں تبدیل کیا جا سکتا ہے۔ `main.cpp` فائل میں، درج ذیل سطر کو اس `say` فنکشن کے آخر میں شامل کریں، جو کہنے کے لیے متن کو آڈیو میں تبدیل کرتا ہے:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### کام — اپنے Wio Terminal سے آڈیو چلائیں

**جلد آرہا ہے**

## اپنی functions app کو کلاؤڈ پر تعینات کرنا

functions app کو مقامی طور پر چلانے کی وجہ یہ ہے کہ `librosa` Linux پر Pip پیکیج کا انحصار ایک ایسی لائبریری پر ہے جو پہلے سے انسٹال نہیں ہوتی، اور فنکشن ایپ کو چلانے سے پہلے اسے انسٹال کرنا ضروری ہے۔ فنکشن ایپس سرور لیس ہوتی ہیں—ایسے کوئی سرورز نہیں ہوتے جن کا انتظام آپ خود کر سکیں، اس لیے اس لائبریری کو پہلے سے انسٹال کرنے کا کوئی طریقہ نہیں ہے۔

اس کے بجائے اپنی functions app کو Docker کنٹینر کے ذریعے تعینات کریں۔ جب بھی فنکشن ایپ کی نئی مثال شروع کرنے کی ضرورت ہوتی ہے تو کلاؤڈ اس کنٹینر کو تعینات کرتا ہے (مثلاً جب طلب دستیاب وسائل سے بڑھ جائے، یا جب فنکشن ایپ کچھ عرصے تک استعمال نہ ہونے کے بعد بند ہو جائے).

آپ کو Docker کے ذریعے فنکشن ایپ ترتیب دینے اور تعینات کرنے کی ہدایات [Microsoft Docs پر لینکس میں کسٹم کنٹینر استعمال کرکے فنکشن بنانے کی دستاویزات میں مل سکتی ہیں](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

اسے تعینات کرنے کے بعد، آپ اس فنکشن تک رسائی کے لیے اپنے Wio Terminal کے کوڈ کو منتقل کر سکتے ہیں:

1. Azure Functions کا سرٹیفکیٹ شامل کریں `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. تمام includes کو تبدیل کریں `<WiFiClient.h>` سے `<WiFiClientSecure.h>`.

1. تمام `WiFiClient` فیلڈز کو تبدیل کریں `WiFiClientSecure`.

1. ہر اس کلاس میں جس میں `WiFiClientSecure` فیلڈ ہو، ایک کنسٹرکٹر شامل کریں اور اس کنسٹرکٹر میں سرٹیفکیٹ سیٹ کریں:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# টেক্সট থেকে বক্তৃতা - Wio Terminal

এই পাঠের অংশে, কথ্য প্রতিক্রিয়া দেওয়ার জন্য আপনি টেক্সটকে বক্তৃতায় রূপান্তর করবেন।

## টেক্সট থেকে বক্তৃতা

শেষ পাঠে বক্তৃতাকে টেক্সটে রূপান্তর করতে ব্যবহৃত speech services SDK-টি টেক্সটকে আবার বক্তৃতায় রূপান্তর করতেও ব্যবহার করা যায়।

## কণ্ঠস্বরের তালিকা সংগ্রহ করুন

বক্তৃতার অনুরোধ করার সময়, কোন কণ্ঠস্বর ব্যবহার করতে হবে তা জানাতে হয়, কারণ বিভিন্ন কণ্ঠস্বর ব্যবহার করে বক্তৃতা তৈরি করা যায়। প্রতিটি ভাষায় বিভিন্ন কণ্ঠস্বর সমর্থিত, এবং speech services SDK থেকে প্রতিটি ভাষার জন্য সমর্থিত কণ্ঠস্বরের তালিকা পাওয়া যায়। এখানে মাইক্রোকন্ট্রোলারের সীমাবদ্ধতা দেখা দেয়—টেক্সট-টু-স্পিচ পরিষেবা সমর্থিত কণ্ঠস্বরের তালিকা পেতে যে কল করে, সেটির JSON ডকুমেন্টের আকার 77KB-এরও বেশি, যা Wio Terminal-এ প্রক্রিয়া করার জন্য অনেক বড়। লেখার সময়, সম্পূর্ণ তালিকায় 215টি কণ্ঠস্বর রয়েছে, এবং প্রতিটি নিচের মতো একটি JSON ডকুমেন্টে সংজ্ঞায়িত:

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

এই JSONটি **Aria** কণ্ঠস্বরের জন্য, যাতে একাধিক ভয়েস স্টাইল রয়েছে। টেক্সটকে বক্তৃতায় রূপান্তর করতে শুধু shortname-টিই প্রয়োজন, `en-US-AriaNeural`.

আপনার মাইক্রোকন্ট্রোলারে এই সম্পূর্ণ তালিকাটি ডাউনলোড ও ডিকোড করার পরিবর্তে, আপনি যে ভাষা ব্যবহার করছেন তার কণ্ঠস্বরের তালিকা পেতে আরও কিছু সার্ভারলেস কোড লিখতে হবে এবং Wio Terminal থেকে সেটিকে কল করতে হবে। এরপর আপনার কোড তালিকা থেকে উপযুক্ত একটি কণ্ঠস্বর বেছে নিতে পারে, যেমন তালিকায় পাওয়া প্রথমটি।

### কাজ - কণ্ঠস্বরের তালিকা পেতে সার্ভারলেস ফাংশন তৈরি করুন

1. আপনার `smart-timer-trigger` VS Code-এ প্রজেক্টটি খুলুন এবং ভার্চুয়াল এনভায়রনমেন্ট সক্রিয় আছে কি না নিশ্চিত করে টার্মিনাল খুলুন। সক্রিয় না থাকলে, টার্মিনালটি বন্ধ করে আবার তৈরি করুন।

1. খুলুন `local.settings.json` ফাইলটি এবং speech API key ও location-এর সেটিংস যোগ করুন:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    প্রতিস্থাপন করুন `<key>` আপনার speech service resource-এর API key দিয়ে। প্রতিস্থাপন করুন `<location>` আপনি speech service resource তৈরি করার সময় যে location ব্যবহার করেছিলেন সেটি দিয়ে।

1. এই অ্যাপে একটি নতুন HTTP trigger যোগ করুন, যার নাম `get-voices` ফাংশন অ্যাপ প্রজেক্টের root folder-এ থাকা অবস্থায় VS Code টার্মিনাল থেকে নিচের কমান্ডটি ব্যবহার করে:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    এতে একটি HTTP trigger তৈরি হবে, যার নাম `get-voices`.

1. এর বিষয়বস্তু প্রতিস্থাপন করুন `__init__.py` ফাইলটি `get-voices` ফোল্ডারে নিচেরটি দিয়ে:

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

    এই কোডটি কণ্ঠস্বর পেতে endpoint-এ একটি HTTP অনুরোধ পাঠায়। সব ভাষার কণ্ঠস্বরসহ এই তালিকাটি JSON-এর একটি বড় ব্লক, তাই অনুরোধের body-তে দেওয়া ভাষার কণ্ঠস্বরগুলো বেছে নেওয়া হয়। এরপর shortname বের করে JSON তালিকা হিসেবে ফেরত দেওয়া হয়। টেক্সটকে বক্তৃতায় রূপান্তর করতে shortname-ই প্রয়োজনীয় মান, তাই শুধু এই মানটিই ফেরত দেওয়া হয়।

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. আপনার ফাংশন অ্যাপটি স্থানীয়ভাবে চালান। এরপর আপনার পরীক্ষা করা `text-to-timer` HTTP trigger-এর মতোই curl-এর মতো কোনো টুল ব্যবহার করে এটিকে কল করতে পারবেন। JSON body হিসেবে আপনার ভাষাটি দিতে ভুলবেন না:

    ```json
    {
        "language":"<language>"
    }
    ```

    প্রতিস্থাপন করুন `<language>` আপনার ভাষা দিয়ে, যেমন `en-GB`অথবা `zh-CN`.

> 💁 এই কোডটি পাওয়া যাবে [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ফোল্ডারে।

### কাজ - আপনার Wio Terminal থেকে কণ্ঠস্বর সংগ্রহ করুন

1. খুলুন `smart-timer` প্রজেক্টটি আগে থেকে খোলা না থাকলে VS Code-এ খুলুন।

1. খুলুন `config.h` header ফাইলটি এবং আপনার ফাংশন অ্যাপের URL যোগ করুন:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    প্রতিস্থাপন করুন `<URL>` আপনার `get-voices` ফাংশন অ্যাপের HTTP trigger-এর URL দিয়ে। এটি একই হবে `TEXT_TO_TIMER_FUNCTION_URL`এর মানের মতো, তবে ফাংশনের নাম হবে `get-voices` এর পরিবর্তে `text-to-timer`.

1. একটি নতুন ফাইল তৈরি করুন `src` ফোল্ডারে, যার নাম `text_to_speech.h`টেক্সটকে বক্তৃতায় রূপান্তর করার জন্য একটি class সংজ্ঞায়িত করতে এটি ব্যবহার করা হবে।

1. নতুন `text_to_speech.h` ফাইলের শুরুতে নিচের include directive-গুলো যোগ করুন:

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

1. এর নিচে নিচের কোডটি যোগ করে `TextToSpeech` class-টি ঘোষণা করুন, সঙ্গে এমন একটি instance-ও ঘোষণা করুন যা অ্যাপ্লিকেশনের বাকি অংশে ব্যবহার করা যাবে:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. আপনার ফাংশন অ্যাপ কল করতে একটি WiFi client ঘোষণা করতে হবে। নিচেরটি যোগ করুন `private` class-এর অংশে:

    ```cpp
    WiFiClient _client;
    ```

1. এর `private` অংশে, নির্বাচিত কণ্ঠস্বরের জন্য একটি field যোগ করুন:

    ```cpp
    String _voice;
    ```

1. এর `public` অংশে, একটি `init` ফাংশন যোগ করুন, যা প্রথম কণ্ঠস্বরটি সংগ্রহ করবে:

    ```cpp
    void init()
    {
    }
    ```

1. কণ্ঠস্বরগুলো পেতে ভাষাসহ একটি JSON ডকুমেন্ট ফাংশন অ্যাপে পাঠাতে হবে। এই JSON ডকুমেন্ট তৈরি করতে নিচের কোডটি যোগ করুন `init` ফাংশনে:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. এরপর একটি তৈরি করুন `HTTPClient`এবং সেটি ব্যবহার করে JSON ডকুমেন্টটি POST করে কণ্ঠস্বর পাওয়ার জন্য ফাংশন অ্যাপ কল করুন:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. এর নিচে, প্রতিক্রিয়া কোড পরীক্ষা করার কোড যোগ করুন, এবং সেটি 200 হলে (সফল)তালিকা থেকে কণ্ঠস্বরের তালিকাটি বের করে প্রথমটি সংগ্রহ করুন:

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

1. এরপর HTTP client সংযোগটি বন্ধ করুন:

    ```cpp
    httpClient.end();
    ```

1. খুলুন `main.cpp` ফাইলটি, এবং এই নতুন header file অন্তর্ভুক্ত করার জন্য এর শুরুতে নিচের include directive যোগ করুন:

    ```cpp
    #include "text_to_speech.h"
    ```

1. এর `setup` ফাংশনে, কলটির নিচে `speechToText.init();`, নিচেরটি যোগ করে `TextToSpeech` class-টি initialize করুন:

    ```cpp
    textToSpeech.init();
    ```

1. এই কোডটি build করে আপনার Wio Terminal-এ upload করুন এবং serial monitor দিয়ে পরীক্ষা করুন। আপনার ফাংশন অ্যাপটি চলছে কি না নিশ্চিত করুন।

    ফাংশন অ্যাপ থেকে ফেরত আসা উপলভ্য কণ্ঠস্বরের তালিকা এবং নির্বাচিত কণ্ঠস্বরটি দেখতে পাবেন।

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

## টেক্সটকে বক্তৃতায় রূপান্তর করুন

ব্যবহারের জন্য একটি কণ্ঠস্বর পাওয়ার পর, সেটি টেক্সটকে বক্তৃতায় রূপান্তর করতে ব্যবহার করা যায়। বক্তৃতাকে টেক্সটে রূপান্তর করার সময়ও কণ্ঠস্বরের মতো একই মেমরি-সংক্রান্ত সীমাবদ্ধতা প্রযোজ্য। তাই ReSpeaker-এর মাধ্যমে চালানোর জন্য বক্তৃতাটি SD কার্ডে লিখতে হবে।

> 💁 এই প্রজেক্টের আগের পাঠগুলোতে মাইক্রোফোন থেকে ধারণ করা বক্তৃতা সংরক্ষণ করতে আপনি flash memory ব্যবহার করেছেন। এই পাঠে SD কার্ড ব্যবহার করা হয়েছে, কারণ Seeed audio libraries দিয়ে সেখান থেকে অডিও চালানো সহজ।

আরেকটি সীমাবদ্ধতাও বিবেচনা করতে হবে: speech service থেকে পাওয়া অডিও ডেটা এবং Wio Terminal যে ফরম্যাটগুলো সমর্থন করে। পূর্ণাঙ্গ কম্পিউটারের মতো নয়, মাইক্রোকন্ট্রোলারের অডিও লাইব্রেরিগুলো যে অডিও ফরম্যাট সমর্থন করে তা খুবই সীমিত হতে পারে। উদাহরণস্বরূপ, ReSpeaker-এর মাধ্যমে শব্দ চালাতে পারে এমন Seeed Arduino Audio library শুধু 44.1KHz sample rate-এর অডিও সমর্থন করে। Azure speech services একাধিক ফরম্যাটে অডিও দিতে পারে, কিন্তু কোনো ফরম্যাটই এই sample rate ব্যবহার করে না; এগুলো শুধু 8KHz, 16KHz, 24KHz এবং 48KHz দেয়। অর্থাৎ, অডিওকে 44.1KHz-এ পুনরায় sample করতে হবে, যার জন্য Wio Terminal-এর চেয়ে বেশি রিসোর্স, বিশেষ করে মেমরি, প্রয়োজন হবে।

এ ধরনের ডেটা পরিবর্তন করতে হলে সাধারণত সার্ভারলেস কোড ব্যবহার করাই ভালো, বিশেষ করে ডেটা ওয়েব কলের মাধ্যমে পাওয়া গেলে। Wio Terminal রূপান্তরের জন্য টেক্সট পাঠিয়ে একটি সার্ভারলেস ফাংশন কল করতে পারে। সার্ভারলেস ফাংশনটি টেক্সটকে বক্তৃতায় রূপান্তর করতে speech service কল করার পাশাপাশি অডিওকে প্রয়োজনীয় sample rate-এ পুনরায় sample করতে পারে। এরপর এটি অডিওকে এমন ফরম্যাটে ফেরত দিতে পারে, যাতে Wio Terminal সেটিকে SD কার্ডে সংরক্ষণ করে ReSpeaker-এর মাধ্যমে চালাতে পারে।

### কাজ - টেক্সটকে বক্তৃতায় রূপান্তর করার জন্য সার্ভারলেস ফাংশন তৈরি করুন

1. আপনার `smart-timer-trigger` VS Code-এ প্রজেক্টটি খুলুন এবং ভার্চুয়াল এনভায়রনমেন্ট সক্রিয় আছে কি না নিশ্চিত করে টার্মিনাল খুলুন। সক্রিয় না থাকলে, টার্মিনালটি বন্ধ করে আবার তৈরি করুন।

1. এই অ্যাপে একটি নতুন HTTP trigger যোগ করুন, যার নাম `text-to-speech` ফাংশন অ্যাপ প্রজেক্টের root folder-এ থাকা অবস্থায় VS Code টার্মিনাল থেকে নিচের কমান্ডটি ব্যবহার করে:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    এতে একটি HTTP trigger তৈরি হবে, যার নাম `text-to-speech`.

1. এর [librosa](https://librosa.org) Pip package-এ অডিও পুনরায় sample করার ফাংশন রয়েছে, তাই এটি যোগ করুন `requirements.txt` ফাইলে:

    ```sh
    librosa
    ```

    এটি যোগ করার পর, VS Code টার্মিনাল থেকে নিচের কমান্ডটি ব্যবহার করে Pip package-গুলো ইনস্টল করুন:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ আপনি যদি Linux ব্যবহার করেন, Raspberry Pi OS-সহ, তাহলে ইনস্টল করতে হতে পারে `libsndfile` নিচের কমান্ডটি ব্যবহার করে:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. টেক্সটকে বক্তৃতায় রূপান্তর করতে, speech API key সরাসরি ব্যবহার করা যায় না। পরিবর্তে, access token-এর অনুরোধ করার জন্য আপনাকে API key ব্যবহার করে access token request-টি authenticate করতে হবে। খুলুন `__init__.py` ফাইলটি `text-to-speech` ফোল্ডার থেকে এবং এর সব কোড নিচেরটি দিয়ে প্রতিস্থাপন করুন:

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

    এতে location এবং speech key-এর constant সংজ্ঞায়িত করা হয়েছে, যেগুলো settings থেকে পড়া হবে। এরপর এটি সংজ্ঞায়িত করে `get_access_token` ফাংশনটি, যা speech service-এর জন্য একটি access token সংগ্রহ করবে।

1. এই কোডের নিচে, নিচেরটি যোগ করুন:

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

    এতে টেক্সটকে বক্তৃতায় রূপান্তরকারী HTTP trigger সংজ্ঞায়িত করা হয়েছে। এটি request-এ সেট করা JSON body থেকে রূপান্তর করার টেক্সট, ভাষা এবং কণ্ঠস্বর বের করে, বক্তৃতার অনুরোধ করার জন্য SSML তৈরি করে, এরপর access token ব্যবহার করে authenticate করে সংশ্লিষ্ট REST API-কে কল করে। এই REST API কলটি অডিওকে 16-bit, 48KHz mono WAV file হিসেবে encode করে ফেরত দেয়। এই ফাইলের ফরম্যাট নির্ধারণ করা হয়েছে `playback_format`দিয়ে, যা REST API কলে পাঠানো হয়।

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. আপনার ফাংশন অ্যাপটি স্থানীয়ভাবে চালান অথবা cloud-এ deploy করুন। এরপর আপনার পরীক্ষা করা `text-to-timer` HTTP trigger-এর মতোই curl-এর মতো কোনো টুল ব্যবহার করে এটিকে কল করতে পারবেন। JSON body হিসেবে ভাষা, কণ্ঠস্বর এবং টেক্সট দিতে ভুলবেন না:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    প্রতিস্থাপন করুন `<language>` আপনার ভাষা দিয়ে, যেমন `en-GB`অথবা `zh-CN`প্রতিস্থাপন করুন `<voice>` আপনি যে কণ্ঠস্বরটি ব্যবহার করতে চান সেটি দিয়ে। প্রতিস্থাপন করুন `<text>` যে টেক্সটকে বক্তৃতায় রূপান্তর করতে চান সেটি দিয়ে। আউটপুটটি একটি ফাইলে সংরক্ষণ করে WAV file চালাতে পারে এমন যেকোনো audio player-এ চালাতে পারবেন।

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

    এতে অডিওটি সংরক্ষিত হবে `hello.wav` বর্তমান ডিরেক্টরিতে।

> 💁 এই কোডটি পাওয়া যাবে [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ফোল্ডারে।

### কাজ - আপনার Wio Terminal থেকে বক্তৃতা সংগ্রহ করুন

1. খুলুন `smart-timer` প্রজেক্টটি আগে থেকে খোলা না থাকলে VS Code-এ খুলুন।

1. খুলুন `config.h` header ফাইলটি এবং আপনার ফাংশন অ্যাপের URL যোগ করুন:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    প্রতিস্থাপন করুন `<URL>` আপনার `text-to-speech` ফাংশন অ্যাপের HTTP trigger-এর URL দিয়ে। এটি একই হবে `TEXT_TO_TIMER_FUNCTION_URL`এর মানের মতো, তবে ফাংশনের নাম হবে `text-to-speech` এর পরিবর্তে `text-to-timer`.

1. খুলুন `text_to_speech.h` header ফাইলটি এবং নিচের method-টি যোগ করুন `public` অংশে `TextToSpeech` class-এর:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. এর `convertTextToSpeech` method-এ, ফাংশন অ্যাপে পাঠানোর JSON তৈরি করতে নিচের কোডটি যোগ করুন:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    এতে ভাষা, কণ্ঠস্বর এবং টেক্সট JSON ডকুমেন্টে লেখা হয়, এরপর সেটিকে string-এ serialize করা হয়।

1. এর নিচে, ফাংশন অ্যাপ কল করার জন্য নিচের কোডটি যোগ করুন:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    এতে একটি HTTPClient তৈরি হয়, তারপর JSON ডকুমেন্ট ব্যবহার করে টেক্সট-টু-স্পিচ HTTP trigger-এ POST request পাঠানো হয়।

1. কলটি সফল হলে, ফাংশন অ্যাপের কল থেকে ফেরত আসা raw binary data SD কার্ডের একটি ফাইলে stream করা যায়। এটি করার জন্য নিচের কোডটি যোগ করুন:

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

    এই কোডটি প্রতিক্রিয়া পরীক্ষা করে, এবং সেটি 200 হলে (সফল)বাইনারি ডেটা SD Card-এর root-এ অবস্থিত নামের ফাইলে stream করা হয় `SPEECH.WAV`.

1. এই method-এর শেষে, HTTP সংযোগটি বন্ধ করুন:

    ```cpp
    httpClient.end();
    ```

1. যে পাঠ্যটি বলা হবে, সেটিকে এখন অডিওতে রূপান্তর করা যায়। `main.cpp` ফাইলে, নিচের লাইনটি শেষে যোগ করুন `say` যে ফাংশনটি বলার পাঠ্যকে অডিওতে রূপান্তর করবে:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### কাজ - আপনার Wio Terminal থেকে অডিও চালান

**শীঘ্রই আসছে**

## আপনার ফাংশনস অ্যাপ ক্লাউডে স্থাপন করা

ফাংশনস অ্যাপটি স্থানীয়ভাবে চালানোর কারণ হলো `librosa` Linux-এ Pip প্যাকেজটির এমন একটি লাইব্রেরির ওপর নির্ভরতা রয়েছে, যা ডিফল্টভাবে ইনস্টল করা থাকে না এবং ফাংশনস অ্যাপ চালানোর আগে ইনস্টল করতে হবে। ফাংশনস অ্যাপগুলো সার্ভারবিহীন—এমন কোনো সার্ভার নেই যা আপনি নিজে পরিচালনা করতে পারেন, তাই আগে থেকে এই লাইব্রেরিটি ইনস্টল করারও কোনো উপায় নেই।

এর পরিবর্তে Docker কনটেইনার ব্যবহার করে আপনার ফাংশনস অ্যাপ স্থাপন করাই এর সমাধান। আপনার ফাংশনস অ্যাপের একটি নতুন ইনস্ট্যান্স চালু করার প্রয়োজন হলে ক্লাউড এই কনটেইনারটি স্থাপন করে (যেমন, চাহিদা উপলভ্য সংস্থান ছাড়িয়ে গেলে, অথবা ফাংশনস অ্যাপটি কিছু সময় ব্যবহার না হওয়ায় বন্ধ হয়ে গেলে).

ফাংশনস অ্যাপ সেট আপ করা এবং Docker-এর মাধ্যমে স্থাপনের নির্দেশাবলি আপনি পেতে পারেন [Microsoft Docs-এ কাস্টম কনটেইনার ব্যবহার করে Linux-এ একটি ফাংশন তৈরি করার ডকুমেন্টেশন](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

এটি স্থাপন করা হয়ে গেলে, এই ফাংশনটি অ্যাক্সেস করার জন্য আপনি আপনার Wio Terminal-এর কোড পোর্ট করতে পারেন:

1. Azure Functions সার্টিফিকেটটি যোগ করুন `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. এর সব include পরিবর্তন করুন `<WiFiClient.h>` এতে `<WiFiClientSecure.h>`.

1. সব `WiFiClient` ফিল্ডে পরিবর্তন করুন `WiFiClientSecure`.

1. যে প্রতিটি ক্লাসে একটি `WiFiClientSecure` ফিল্ড আছে, সেখানে একটি কনস্ট্রাক্টর যোগ করুন এবং সেই কনস্ট্রাক্টরে সার্টিফিকেটটি সেট করুন:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
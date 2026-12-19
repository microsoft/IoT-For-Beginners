# អត្ថបទទៅជាសំឡេង - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងបម្លែងអត្ថបទទៅជាសំឡេង ដើម្បីផ្តល់ការឆ្លើយតបជាសំឡេង។

## អត្ថបទទៅជាសំឡេង

Speech services SDK ដែលអ្នកបានប្រើក្នុងមេរៀនមុន ដើម្បីបម្លែងសំឡេងទៅជាអត្ថបទ ក៏អាចប្រើដើម្បីបម្លែងអត្ថបទត្រឡប់ទៅជាសំឡេងវិញបានដែរ។

## ទទួលបញ្ជីសំឡេង

នៅពេលស្នើសុំសំឡេង អ្នកត្រូវផ្តល់សំឡេងដែលត្រូវប្រើ ព្រោះអាចបង្កើតសំឡេងដោយប្រើសំឡេងជាច្រើនប្រភេទផ្សេងៗគ្នា។ ភាសានីមួយៗគាំទ្រសំឡេងផ្សេងៗគ្នាជាច្រើន ហើយអ្នកអាចទទួលបញ្ជីសំឡេងដែលគាំទ្រសម្រាប់ភាសានីមួយៗពី speech services SDK។ ដែនកំណត់របស់មីក្រូកុងត្រូល័រមានឥទ្ធិពលនៅទីនេះ - ការហៅដើម្បីទទួលបញ្ជីសំឡេងដែលសេវាកម្មអត្ថបទទៅជាសំឡេងគាំទ្រ គឺជាឯកសារ JSON ដែលមានទំហំលើសពី 77KB ធំពេកក្នុងការដំណើរការដោយ Wio Terminal។ នៅពេលសរសេរអត្ថបទនេះ បញ្ជីពេញលេញមានសំឡេងចំនួន 215 ដែលនីមួយៗកំណត់ដោយឯកសារ JSON ដូចខាងក្រោម៖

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

JSON នេះគឺសម្រាប់សំឡេង **Aria** ដែលមានរចនាប័ទ្មសំឡេងច្រើនប្រភេទ។ អ្វីដែលត្រូវការនៅពេលបម្លែងអត្ថបទទៅជាសំឡេង គឺ shortname ប៉ុណ្ណោះ, `en-US-AriaNeural`.

ជំនួសឱ្យការទាញយក និងឌិកូដបញ្ជីទាំងមូលនេះនៅលើមីក្រូកុងត្រូល័ររបស់អ្នក អ្នកត្រូវសរសេរកូដ serverless បន្ថែម ដើម្បីទាញយកបញ្ជីសំឡេងសម្រាប់ភាសាដែលអ្នកកំពុងប្រើ ហើយហៅវាពី Wio Terminal របស់អ្នក។ បន្ទាប់មក កូដរបស់អ្នកអាចជ្រើសសំឡេងដែលសមស្របពីបញ្ជី ដូចជាសំឡេងដំបូងដែលវារកឃើញ។

### កិច្ចការ - បង្កើតមុខងារ serverless ដើម្បីទទួលបញ្ជីសំឡេង

1. បើក `smart-timer-trigger` project របស់អ្នកនៅក្នុង VS Code ហើយបើក terminal ដោយធានាថាបរិស្ថាននិម្មិតបានដំណើរការហើយ។ បើមិនទាន់ទេ សូមបិទហើយបង្កើត terminal ឡើងវិញ។

1. បើកឯកសារ `local.settings.json` ហើយបន្ថែមការកំណត់សម្រាប់ API key និងទីតាំងរបស់ speech៖

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    ជំនួស `<key>` ដោយ API key សម្រាប់ធនធាន speech service របស់អ្នក។ ជំនួស `<location>` ដោយទីតាំងដែលអ្នកបានប្រើនៅពេលបង្កើតធនធាន speech service។

1. បន្ថែម HTTP trigger ថ្មីមួយទៅក្នុងកម្មវិធីនេះ ដែលមានឈ្មោះ `get-voices` ដោយប្រើពាក្យបញ្ជាខាងក្រោមពីក្នុង terminal របស់ VS Code នៅថត root នៃគម្រោងកម្មវិធី functions៖

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    វានឹងបង្កើត HTTP trigger មួយដែលមានឈ្មោះ `get-voices`.

1. ជំនួសខ្លឹមសារនៃឯកសារ `__init__.py` នៅក្នុងថត `get-voices` ដោយអត្ថបទខាងក្រោម៖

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

    កូដនេះផ្ញើសំណើ HTTP ទៅកាន់ endpoint ដើម្បីទទួលសំឡេង។ បញ្ជីសំឡេងនេះជាទិន្នន័យ JSON ដ៏ធំមួយដែលមានសំឡេងសម្រាប់គ្រប់ភាសា ដូច្នេះសំឡេងសម្រាប់ភាសាដែលបានផ្ញើក្នុង request body ត្រូវបានត្រងចេញ បន្ទាប់មក shortname ត្រូវបានដកស្រង់ និងត្រឡប់ជាបញ្ជី JSON។ shortname គឺជាតម្លៃដែលត្រូវការដើម្បីបម្លែងអត្ថបទទៅជាសំឡេង ដូច្នេះមានតែតម្លៃនេះប៉ុណ្ណោះដែលត្រូវបានត្រឡប់។

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. ដំណើរការកម្មវិធី function របស់អ្នកនៅក្នុងមូលដ្ឋាន។ បន្ទាប់មក អ្នកអាចហៅវាដោយប្រើឧបករណ៍ដូចជា curl តាមរបៀបដូចគ្នានឹងការសាកល្បង `text-to-timer` HTTP trigger របស់អ្នក។ ត្រូវប្រាកដថាបានផ្ញើភាសារបស់អ្នកជាខ្លឹមសារ JSON៖

    ```json
    {
        "language":"<language>"
    }
    ```

    ជំនួស `<language>` ដោយភាសារបស់អ្នក ដូចជា `en-GB`, ឬ `zh-CN`.

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ។

### កិច្ចការ - ទាញយកសំឡេងពី Wio Terminal របស់អ្នក

1. បើក `smart-timer` project នៅក្នុង VS Code ប្រសិនបើវាមិនទាន់បើក។

1. បើកឯកសារ `config.h` header ហើយបន្ថែម URL សម្រាប់កម្មវិធី function របស់អ្នក៖

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    ជំនួស `<URL>` ដោយ URL សម្រាប់ `get-voices` HTTP trigger នៅក្នុងកម្មវិធី function របស់អ្នក។ វានឹងដូចគ្នានឹងតម្លៃសម្រាប់ `TEXT_TO_TIMER_FUNCTION_URL`ដែរ លើកលែងតែឈ្មោះ function ជា `get-voices` ជំនួសឱ្យ `text-to-timer`.

1. បង្កើតឯកសារថ្មីមួយនៅក្នុងថត `src` ដែលមានឈ្មោះ `text_to_speech.h`។ វានឹងត្រូវប្រើដើម្បីកំណត់ class សម្រាប់បម្លែងអត្ថបទទៅជាសំឡេង។

1. បន្ថែមសេចក្តីណែនាំ include ខាងក្រោមទៅផ្នែកខាងលើនៃឯកសារ `text_to_speech.h` ថ្មី៖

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

1. បន្ថែមកូដខាងក្រោមនេះ ដើម្បីប្រកាស `TextToSpeech` class រួមជាមួយ instance មួយដែលអាចប្រើក្នុងផ្នែកផ្សេងទៀតនៃកម្មវិធី៖

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. ដើម្បីហៅកម្មវិធី functions របស់អ្នក អ្នកត្រូវប្រកាស WiFi client។ បន្ថែមអត្ថបទខាងក្រោមទៅក្នុងផ្នែក `private` របស់ class៖

    ```cpp
    WiFiClient _client;
    ```

1. នៅក្នុងផ្នែក `private` បន្ថែម field សម្រាប់សំឡេងដែលបានជ្រើសរើស៖

    ```cpp
    String _voice;
    ```

1. ទៅក្នុងផ្នែក `public` បន្ថែម function `init` ដែលនឹងទទួលសំឡេងដំបូង៖

    ```cpp
    void init()
    {
    }
    ```

1. ដើម្បីទទួលសំឡេង ត្រូវផ្ញើឯកសារ JSON ដែលមានភាសាទៅកម្មវិធី function។ បន្ថែមកូដខាងក្រោមទៅក្នុង function `init` ដើម្បីបង្កើតឯកសារ JSON នេះ៖

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. បន្ទាប់មក បង្កើត `HTTPClient`, រួចប្រើវាដើម្បីហៅកម្មវិធី functions និងទទួលសំឡេង ដោយផ្ញើឯកសារ JSON៖

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ខាងក្រោមនេះ បន្ថែមកូដដើម្បីពិនិត្យ response code ហើយប្រសិនបើវាជា 200 (ជោគជ័យ), សូមដកស្រង់បញ្ជីសំឡេង ហើយយកសំឡេងដំបូងពីបញ្ជី៖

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

1. បន្ទាប់ពីនេះ សូមបិទការតភ្ជាប់ HTTP client៖

    ```cpp
    httpClient.end();
    ```

1. បើកឯកសារ `main.cpp` ហើយបន្ថែមសេចក្តីណែនាំ include ខាងក្រោមនៅផ្នែកខាងលើ ដើម្បី include header file ថ្មីនេះ៖

    ```cpp
    #include "text_to_speech.h"
    ```

1. នៅក្នុង function `setup` ខាងក្រោមការហៅទៅ `speechToText.init();`, បន្ថែមអត្ថបទខាងក្រោមដើម្បីចាប់ផ្តើម `TextToSpeech` class៖

    ```cpp
    textToSpeech.init();
    ```

1. បង្កើតកូដនេះ បញ្ចូលវាទៅក្នុង Wio Terminal របស់អ្នក ហើយសាកល្បងវាតាម serial monitor។ ត្រូវប្រាកដថាកម្មវិធី function របស់អ្នកកំពុងដំណើរការ។

    អ្នកនឹងឃើញបញ្ជីសំឡេងដែលអាចប្រើបានត្រឡប់ពីកម្មវិធី function រួមជាមួយសំឡេងដែលបានជ្រើសរើស។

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

## បម្លែងអត្ថបទទៅជាសំឡេង

នៅពេលអ្នកមានសំឡេងសម្រាប់ប្រើរួចហើយ អ្នកអាចប្រើវាដើម្បីបម្លែងអត្ថបទទៅជាសំឡេង។ ដែនកំណត់អង្គចងចាំដូចគ្នានឹងការប្រើសំឡេង ក៏អនុវត្តចំពោះការបម្លែងសំឡេងទៅជាអត្ថបទដែរ ដូច្នេះអ្នកត្រូវសរសេរសំឡេងទៅក្នុង SD card ដើម្បីត្រៀមចាក់តាមរយៈ ReSpeaker។

> 💁 ក្នុងមេរៀនមុនៗនៃគម្រោងនេះ អ្នកបានប្រើ flash memory ដើម្បីរក្សាទុកសំឡេងដែលថតពីមីក្រូហ្វូន។ មេរៀននេះប្រើ SD card ព្រោះការចាក់សំឡេងពីវាដោយប្រើបណ្ណាល័យសំឡេង Seeed គឺងាយស្រួលជាង។

ក៏មានដែនកំណត់មួយទៀតដែលត្រូវពិចារណា គឺទិន្នន័យសំឡេងដែលមានពី speech service និងទម្រង់ដែល Wio Terminal គាំទ្រ។ ខុសពីកុំព្យូទ័រពេញលេញ បណ្ណាល័យសំឡេងសម្រាប់មីក្រូកុងត្រូល័រអាចមានកម្រិតខ្លាំងលើទម្រង់សំឡេងដែលវាគាំទ្រ។ ឧទាហរណ៍ បណ្ណាល័យ Seeed Arduino Audio ដែលអាចចាក់សំឡេងតាមរយៈ ReSpeaker គាំទ្រតែសំឡេងដែលមាន sample rate 44.1KHz ប៉ុណ្ណោះ។ Azure speech services អាចផ្តល់សំឡេងជាទម្រង់ជាច្រើន ប៉ុន្តែមិនមានទម្រង់ណាមួយប្រើ sample rate នេះទេ ពួកវាផ្តល់តែ 8KHz, 16KHz, 24KHz និង 48KHz ប៉ុណ្ណោះ។ នេះមានន័យថាសំឡេងត្រូវបម្លែង sample rate ទៅជា 44.1KHz ដែលត្រូវការធនធានលើសពីអ្វីដែល Wio Terminal មាន ជាពិសេសអង្គចងចាំ។

នៅពេលត្រូវកែច្នៃទិន្នន័យបែបនេះ ជាញឹកញាប់វាល្អជាងក្នុងការប្រើកូដ serverless ជាពិសេសប្រសិនបើទិន្នន័យបានមកពីការហៅតាមគេហទំព័រ។ Wio Terminal អាចហៅមុខងារ serverless ដោយផ្ញើអត្ថបទដែលត្រូវបម្លែង ហើយមុខងារ serverless អាចហៅ speech service ដើម្បីបម្លែងអត្ថបទទៅជាសំឡេង ព្រមទាំងបម្លែង sample rate របស់សំឡេងទៅតាមតម្លៃដែលត្រូវការ។ បន្ទាប់មក វាអាចត្រឡប់សំឡេងជាទម្រង់ដែល Wio Terminal ត្រូវការសម្រាប់រក្សាទុកក្នុង SD card និងចាក់តាមរយៈ ReSpeaker។

### កិច្ចការ - បង្កើតមុខងារ serverless ដើម្បីបម្លែងអត្ថបទទៅជាសំឡេង

1. បើក `smart-timer-trigger` project របស់អ្នកនៅក្នុង VS Code ហើយបើក terminal ដោយធានាថាបរិស្ថាននិម្មិតបានដំណើរការហើយ។ បើមិនទាន់ទេ សូមបិទហើយបង្កើត terminal ឡើងវិញ។

1. បន្ថែម HTTP trigger ថ្មីមួយទៅក្នុងកម្មវិធីនេះ ដែលមានឈ្មោះ `text-to-speech` ដោយប្រើពាក្យបញ្ជាខាងក្រោមពីក្នុង terminal របស់ VS Code នៅថត root នៃគម្រោងកម្មវិធី functions៖

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    វានឹងបង្កើត HTTP trigger មួយដែលមានឈ្មោះ `text-to-speech`.

1. កញ្ចប់ [librosa](https://librosa.org) របស់ Pip មាន function សម្រាប់បម្លែង sample rate របស់សំឡេង ដូច្នេះសូមបន្ថែមវាទៅក្នុងឯកសារ `requirements.txt` ៖

    ```sh
    librosa
    ```

    បន្ទាប់ពីបន្ថែមវារួច សូមដំឡើងកញ្ចប់ Pip ដោយប្រើពាក្យបញ្ជាខាងក្រោមពី terminal របស់ VS Code៖

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ ប្រសិនបើអ្នកកំពុងប្រើ Linux រួមទាំង Raspberry Pi OS អ្នកប្រហែលជាត្រូវដំឡើង `libsndfile` ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. ដើម្បីបម្លែងអត្ថបទទៅជាសំឡេង អ្នកមិនអាចប្រើ API key របស់ speech ដោយផ្ទាល់បានទេ ផ្ទុយទៅវិញ អ្នកត្រូវស្នើសុំ access token ដោយប្រើ API key ដើម្បីផ្ទៀងផ្ទាត់សំណើ access token។ បើកឯកសារ `__init__.py` ពីថត `text-to-speech` ហើយជំនួសកូដទាំងអស់នៅក្នុងវាដោយអត្ថបទខាងក្រោម៖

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

    វាកំណត់ constants សម្រាប់ទីតាំង និង speech key ដែលនឹងត្រូវអានពីការកំណត់។ បន្ទាប់មក វាកំណត់ function `get_access_token` ដែលនឹងទទួល access token សម្រាប់ speech service។

1. ខាងក្រោមកូដនេះ បន្ថែមអត្ថបទខាងក្រោម៖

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

    វាកំណត់ HTTP trigger ដែលបម្លែងអត្ថបទទៅជាសំឡេង។ វាដកស្រង់អត្ថបទដែលត្រូវបម្លែង ភាសា និងសំឡេងពី JSON body ដែលបានកំណត់ក្នុង request បង្កើត SSML ដើម្បីស្នើសុំសំឡេង បន្ទាប់មកហៅ REST API ដែលពាក់ព័ន្ធ ដោយផ្ទៀងផ្ទាត់ដោយប្រើ access token។ ការហៅ REST API នេះត្រឡប់សំឡេងដែលបានអ៊ិនកូដជាឯកសារ WAV mono ទំហំ 16-bit, 48KHz ដែលកំណត់ដោយតម្លៃ `playback_format`, ដែលត្រូវបានផ្ញើទៅការហៅ REST API។

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. ដំណើរការកម្មវិធី function របស់អ្នកនៅក្នុងមូលដ្ឋាន ឬដាក់ពង្រាយវាទៅ cloud។ បន្ទាប់មក អ្នកអាចហៅវាដោយប្រើឧបករណ៍ដូចជា curl តាមរបៀបដូចគ្នានឹងការសាកល្បង `text-to-timer` HTTP trigger របស់អ្នក។ ត្រូវប្រាកដថាបានផ្ញើភាសា សំឡេង និងអត្ថបទជាខ្លឹមសារ JSON៖

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    ជំនួស `<language>` ដោយភាសារបស់អ្នក ដូចជា `en-GB`, ឬ `zh-CN`។ ជំនួស `<voice>` ដោយសំឡេងដែលអ្នកចង់ប្រើ។ ជំនួស `<text>` ដោយអត្ថបទដែលអ្នកចង់បម្លែងទៅជាសំឡេង។ អ្នកអាចរក្សាទុកលទ្ធផលទៅក្នុងឯកសារ ហើយចាក់វាដោយប្រើកម្មវិធីចាក់សំឡេងណាមួយដែលអាចចាក់ឯកសារ WAV បាន។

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

    វានឹងរក្សាទុកសំឡេងទៅក្នុង `hello.wav` នៅក្នុងថតបច្ចុប្បន្ន។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ។

### កិច្ចការ - ទាញយកសំឡេងពី Wio Terminal របស់អ្នក

1. បើក `smart-timer` project នៅក្នុង VS Code ប្រសិនបើវាមិនទាន់បើក។

1. បើកឯកសារ `config.h` header ហើយបន្ថែម URL សម្រាប់កម្មវិធី function របស់អ្នក៖

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    ជំនួស `<URL>` ដោយ URL សម្រាប់ `text-to-speech` HTTP trigger នៅក្នុងកម្មវិធី function របស់អ្នក។ វានឹងដូចគ្នានឹងតម្លៃសម្រាប់ `TEXT_TO_TIMER_FUNCTION_URL`ដែរ លើកលែងតែឈ្មោះ function ជា `text-to-speech` ជំនួសឱ្យ `text-to-timer`.

1. បើកឯកសារ `text_to_speech.h` header ហើយបន្ថែម method ខាងក្រោមទៅក្នុងផ្នែក `public` របស់ `TextToSpeech` class៖

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. ទៅក្នុង method `convertTextToSpeech` បន្ថែមកូដខាងក្រោមដើម្បីបង្កើត JSON ដែលត្រូវផ្ញើទៅកម្មវិធី function៖

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    វាសរសេរភាសា សំឡេង និងអត្ថបទទៅក្នុងឯកសារ JSON បន្ទាប់មក serialize វាទៅជាខ្សែអក្សរ។

1. ខាងក្រោមនេះ បន្ថែមកូដខាងក្រោមដើម្បីហៅកម្មវិធី function៖

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    វាបង្កើត HTTPClient បន្ទាប់មកផ្ញើសំណើ POST ដោយប្រើឯកសារ JSON ទៅកាន់ HTTP trigger សម្រាប់អត្ថបទទៅជាសំឡេង។

1. ប្រសិនបើការហៅដំណើរការ ទិន្នន័យ binary ដើមដែលត្រឡប់ពីការហៅកម្មវិធី function អាចបញ្ជូនជាស្ទ្រីមទៅឯកសារមួយនៅលើ SD card។ បន្ថែមកូដខាងក្រោមដើម្បីធ្វើដូចនេះ៖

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

    កូដនេះពិនិត្យ response ហើយប្រសិនបើវាជា 200 (ជោគជ័យ), ទិន្នន័យ binary នឹងត្រូវបញ្ជូនជាស្ទ្រីមទៅឯកសារមួយនៅ root នៃ SD Card ដែលមានឈ្មោះ `SPEECH.WAV`.

1. នៅចុងបញ្ចប់នៃ method នេះ សូមបិទការតភ្ជាប់ HTTP៖

    ```cpp
    httpClient.end();
    ```

1. អត្ថបទដែលត្រូវអានឥឡូវនេះអាចត្រូវបានបម្លែងទៅជាសំឡេង។ នៅក្នុង `main.cpp` ឯកសារ បន្ថែមបន្ទាត់ខាងក្រោមនៅចុងបញ្ចប់នៃ `say` អនុគមន៍ ដើម្បីបម្លែងអត្ថបទដែលត្រូវនិយាយទៅជាសំឡេង៖

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### កិច្ចការ - ចាក់សំឡេងពី Wio Terminal

**នឹងមកដល់ឆាប់ៗនេះ**

## ដាក់ពង្រាយកម្មវិធី functions របស់អ្នកទៅកាន់ cloud

មូលហេតុដែលត្រូវដំណើរការកម្មវិធី functions នៅមូលដ្ឋាន គឺដោយសារ `librosa` កញ្ចប់ Pip នៅលើ Linux មានភាពអាស្រ័យលើបណ្ណាល័យមួយដែលមិនត្រូវបានដំឡើងតាមលំនាំដើម ហើយចាំបាច់ត្រូវដំឡើងមុនពេលកម្មវិធី functions អាចដំណើរការបាន។ កម្មវិធី functions គឺ serverless មានន័យថា គ្មានម៉ាស៊ីនមេដែលអ្នកអាចគ្រប់គ្រងដោយខ្លួនឯងបានទេ ដូច្នេះគ្មានវិធីដំឡើងបណ្ណាល័យនេះទុកជាមុនឡើយ។

វិធីធ្វើដូចនេះ គឺដាក់ពង្រាយកម្មវិធី functions របស់អ្នកដោយប្រើ Docker container ជំនួសវិញ។ cloud នឹងដាក់ពង្រាយ container នេះ នៅពេលណាដែលវាត្រូវការចាប់ផ្តើម instance ថ្មីនៃកម្មវិធី functions របស់អ្នក (ដូចជាពេលដែលតម្រូវការលើសពីធនធានដែលមាន ឬនៅពេលដែលកម្មវិធី functions មិនត្រូវបានប្រើមួយរយៈ ហើយត្រូវបានបិទ).

អ្នកអាចស្វែងរកសេចក្ដីណែនាំសម្រាប់រៀបចំកម្មវិធី functions និងដាក់ពង្រាយតាមរយៈ Docker នៅក្នុង [ឯកសារ បង្កើត function នៅលើ Linux ដោយប្រើ custom container នៅលើ Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

នៅពេលដាក់ពង្រាយរួចហើយ អ្នកអាចកែសម្រួលកូដរបស់ Wio Terminal ដើម្បីចូលប្រើ function នេះ៖

1. បន្ថែមវិញ្ញាបនបត្រ Azure Functions ទៅក្នុង `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. ប្តូរ include ទាំងអស់នៃ `<WiFiClient.h>` ទៅជា `<WiFiClientSecure.h>`.

1. ប្តូរទាំងអស់ `WiFiClient` វាលទៅជា `WiFiClientSecure`.

1. នៅក្នុងគ្រប់ class ដែលមាន `WiFiClientSecure` វាល បន្ថែម constructor មួយ ហើយកំណត់វិញ្ញាបនបត្រនៅក្នុង constructor នោះ៖

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
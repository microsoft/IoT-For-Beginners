# ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਬੋਲੀ ਰਾਹੀਂ ਜਵਾਬ ਦੇਣ ਲਈ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੋਗੇ।

## ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਜਿਸ ਸਪੀਚ ਸਰਵਿਸਿਜ਼ SDK ਦੀ ਵਰਤੋਂ ਬੋਲੀ ਨੂੰ ਟੈਕਸਟ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੀਤੀ ਸੀ, ਉਸਦੀ ਵਰਤੋਂ ਟੈਕਸਟ ਨੂੰ ਮੁੜ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਵੀ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।

## ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰੋ

ਬੋਲੀ ਦੀ ਬੇਨਤੀ ਕਰਦੇ ਸਮੇਂ, ਤੁਹਾਨੂੰ ਵਰਤਣ ਲਈ ਆਵਾਜ਼ ਦੇਣੀ ਪੈਂਦੀ ਹੈ, ਕਿਉਂਕਿ ਬੋਲੀ ਕਈ ਵੱਖ-ਵੱਖ ਆਵਾਜ਼ਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਤਿਆਰ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਹਰ ਭਾਸ਼ਾ ਵਿੱਚ ਕਈ ਵੱਖ-ਵੱਖ ਆਵਾਜ਼ਾਂ ਹੁੰਦੀਆਂ ਹਨ, ਅਤੇ ਤੁਸੀਂ ਸਪੀਚ ਸਰਵਿਸਿਜ਼ SDK ਤੋਂ ਹਰ ਭਾਸ਼ਾ ਲਈ ਸਮਰਥਿਤ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦੇ ਹੋ। ਇੱਥੇ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਦੀਆਂ ਸੀਮਾਵਾਂ ਸਾਹਮਣੇ ਆਉਂਦੀਆਂ ਹਨ - ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ ਸੇਵਾਵਾਂ ਵੱਲੋਂ ਸਮਰਥਿਤ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਲੀ ਕਾਲ ਇੱਕ JSON ਦਸਤਾਵੇਜ਼ ਹੈ, ਜਿਸਦਾ ਆਕਾਰ 77KB ਤੋਂ ਵੱਧ ਹੈ; ਇਹ Wio Terminal ਵੱਲੋਂ ਪ੍ਰਕਿਰਿਆ ਕਰਨ ਲਈ ਬਹੁਤ ਵੱਡਾ ਹੈ। ਲਿਖਣ ਸਮੇਂ, ਪੂਰੀ ਸੂਚੀ ਵਿੱਚ 215 ਆਵਾਜ਼ਾਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ JSON ਦਸਤਾਵੇਜ਼ ਵਰਗੇ ਦਸਤਾਵੇਜ਼ ਰਾਹੀਂ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਗਿਆ ਹੈ:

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

ਇਹ JSON **Aria** ਆਵਾਜ਼ ਲਈ ਹੈ, ਜਿਸ ਵਿੱਚ ਕਈ ਆਵਾਜ਼-ਸ਼ੈਲੀਆਂ ਹਨ। ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਦੇ ਸਮੇਂ ਸਿਰਫ਼ ਛੋਟਾ ਨਾਮ ਲੋੜੀਂਦਾ ਹੈ, `en-US-AriaNeural`.

ਇਸ ਪੂਰੀ ਸੂਚੀ ਨੂੰ ਆਪਣੇ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਉੱਤੇ ਡਾਊਨਲੋਡ ਅਤੇ ਡੀਕੋਡ ਕਰਨ ਦੀ ਬਜਾਏ, ਤੁਹਾਨੂੰ ਵਰਤੀ ਜਾ ਰਹੀ ਭਾਸ਼ਾ ਲਈ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਸਤੇ ਕੁਝ ਹੋਰ ਸਰਵਰਲੈੱਸ ਕੋਡ ਲਿਖਣਾ ਪਵੇਗਾ, ਅਤੇ ਇਸਨੂੰ ਆਪਣੇ Wio Terminal ਤੋਂ ਕਾਲ ਕਰਨਾ ਪਵੇਗਾ। ਫਿਰ ਤੁਹਾਡਾ ਕੋਡ ਸੂਚੀ ਵਿੱਚੋਂ ਕੋਈ ਢੁੱਕਵੀਂ ਆਵਾਜ਼ ਚੁਣ ਸਕਦਾ ਹੈ, ਜਿਵੇਂ ਕਿ ਉਸਨੂੰ ਮਿਲਣ ਵਾਲੀ ਪਹਿਲੀ ਆਵਾਜ਼।

### ਕੰਮ - ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਬਣਾਓ

1. ਆਪਣਾ `smart-timer-trigger` ਪ੍ਰੋਜੈਕਟ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ, ਅਤੇ ਇਹ ਯਕੀਨੀ ਬਣਾਉਂਦੇ ਹੋਏ ਟਰਮੀਨਲ ਖੋਲ੍ਹੋ ਕਿ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਸਰਗਰਮ ਹੈ। ਜੇ ਨਹੀਂ, ਤਾਂ ਟਰਮੀਨਲ ਬੰਦ ਕਰਕੇ ਮੁੜ ਬਣਾਓ।

1. ਖੋਲ੍ਹੋ `local.settings.json` ਫਾਈਲ ਅਤੇ ਸਪੀਚ API ਕੁੰਜੀ ਅਤੇ ਟਿਕਾਣੇ ਲਈ ਸੈਟਿੰਗਾਂ ਸ਼ਾਮਲ ਕਰੋ:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    ਬਦਲੋ `<key>` ਨੂੰ ਆਪਣੇ ਸਪੀਚ ਸਰਵਿਸ ਸਰੋਤ ਦੀ API ਕੁੰਜੀ ਨਾਲ। ਬਦਲੋ `<location>` ਨੂੰ ਉਸ ਟਿਕਾਣੇ ਨਾਲ ਜੋ ਤੁਸੀਂ ਸਪੀਚ ਸਰਵਿਸ ਸਰੋਤ ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

1. ਇਸ ਐਪ ਵਿੱਚ ਇੱਕ ਨਵਾਂ HTTP ਟ੍ਰਿਗਰ ਸ਼ਾਮਲ ਕਰੋ, ਜਿਸਦਾ ਨਾਮ ਹੈ `get-voices` ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ, VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਫੰਕਸ਼ਨ ਐਪ ਪ੍ਰੋਜੈਕਟ ਦੇ ਰੂਟ ਫੋਲਡਰ ਤੋਂ:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    ਇਸ ਨਾਲ ਇੱਕ HTTP ਟ੍ਰਿਗਰ ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ ਹੈ `get-voices`.

1. ਦੀ ਸਮੱਗਰੀ ਬਦਲੋ `__init__.py` ਫਾਈਲ ਵਿੱਚ `get-voices` ਫੋਲਡਰ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਸਮੱਗਰੀ ਨਾਲ:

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

    ਇਹ ਕੋਡ ਆਵਾਜ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਐਂਡਪੌਇੰਟ ਨੂੰ HTTP ਬੇਨਤੀ ਭੇਜਦਾ ਹੈ। ਆਵਾਜ਼ਾਂ ਦੀ ਇਹ ਸੂਚੀ ਸਾਰੀਆਂ ਭਾਸ਼ਾਵਾਂ ਦੀਆਂ ਆਵਾਜ਼ਾਂ ਵਾਲਾ JSON ਦਾ ਇੱਕ ਵੱਡਾ ਬਲਾਕ ਹੈ, ਇਸ ਲਈ ਬੇਨਤੀ ਦੇ ਬਾਡੀ ਵਿੱਚ ਦਿੱਤੀ ਗਈ ਭਾਸ਼ਾ ਦੀਆਂ ਆਵਾਜ਼ਾਂ ਨੂੰ ਛਾਂਟਿਆ ਜਾਂਦਾ ਹੈ, ਫਿਰ ਛੋਟਾ ਨਾਮ ਕੱਢ ਕੇ JSON ਸੂਚੀ ਵਜੋਂ ਵਾਪਸ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ। ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਛੋਟੇ ਨਾਮ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਇਹੀ ਮੁੱਲ ਵਾਪਸ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਓ। ਫਿਰ ਤੁਸੀਂ ਇਸਨੂੰ ਉਸੇ ਤਰ੍ਹਾਂ curl ਵਰਗੇ ਟੂਲ ਨਾਲ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ, ਜਿਸ ਤਰ੍ਹਾਂ ਤੁਸੀਂ ਆਪਣਾ `text-to-timer` HTTP ਟ੍ਰਿਗਰ ਜਾਂਚਿਆ ਸੀ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਭਾਸ਼ਾ JSON ਬਾਡੀ ਵਜੋਂ ਭੇਜੀ ਜਾਵੇ:

    ```json
    {
        "language":"<language>"
    }
    ```

    ਬਦਲੋ `<language>` ਨੂੰ ਆਪਣੀ ਭਾਸ਼ਾ ਨਾਲ, ਜਿਵੇਂ ਕਿ `en-GB`, ਜਾਂ `zh-CN`.

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਆਪਣੇ Wio Terminal ਤੋਂ ਆਵਾਜ਼ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ, ਜੇਕਰ ਇਹ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਖੋਲ੍ਹੋ `config.h` ਹੈਡਰ ਫਾਈਲ ਅਤੇ ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਦਾ URL ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    ਬਦਲੋ `<URL>` ਨੂੰ ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਦੇ `get-voices` HTTP ਟ੍ਰਿਗਰ ਦੇ URL ਨਾਲ। ਇਹ ਉਹੀ ਹੋਵੇਗਾ ਜੋ ਮੁੱਲ `TEXT_TO_TIMER_FUNCTION_URL`ਦਾ ਹੈ, ਪਰ ਫੰਕਸ਼ਨ ਦਾ ਨਾਮ `get-voices` ਦੀ ਬਜਾਏ `text-to-timer`.

1. ਇੱਕ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ ਵਿੱਚ, ਜਿਸਦਾ ਨਾਮ ਹੈ `text_to_speech.h`। ਇਸਦੀ ਵਰਤੋਂ ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਵਾਲੀ ਕਲਾਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾਵੇਗੀ।

1. ਨਵੀਂ ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ ਹੇਠਾਂ ਦਿੱਤੀਆਂ include ਡਾਇਰੈਕਟਿਵਾਂ ਸ਼ਾਮਲ ਕਰੋ `text_to_speech.h` ਫਾਈਲ:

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

1. ਇਸ ਤੋਂ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ, ਤਾਂ ਜੋ `TextToSpeech` ਕਲਾਸ ਘੋਸ਼ਿਤ ਕੀਤੀ ਜਾ ਸਕੇ, ਨਾਲ ਹੀ ਇੱਕ ਇੰਸਟੈਂਸ ਵੀ, ਜਿਸਦੀ ਵਰਤੋਂ ਐਪਲੀਕੇਸ਼ਨ ਦੇ ਬਾਕੀ ਹਿੱਸੇ ਵਿੱਚ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ WiFi ਕਲਾਇੰਟ ਘੋਸ਼ਿਤ ਕਰਨ ਦੀ ਲੋੜ ਹੈ। ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਕਲਾਸ ਦੇ `private` ਭਾਗ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    WiFiClient _client;
    ```

1. ਵਿੱਚ `private` ਭਾਗ ਵਿੱਚ ਚੁਣੀ ਹੋਈ ਆਵਾਜ਼ ਲਈ ਇੱਕ ਫੀਲਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    String _voice;
    ```

1. ਦੇ `public` ਭਾਗ ਵਿੱਚ ਇੱਕ `init` ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਕਰੋ, ਜੋ ਪਹਿਲੀ ਆਵਾਜ਼ ਪ੍ਰਾਪਤ ਕਰੇਗਾ:

    ```cpp
    void init()
    {
    }
    ```

1. ਆਵਾਜ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ, ਭਾਸ਼ਾ ਵਾਲਾ JSON ਦਸਤਾਵੇਜ਼ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਭੇਜਣਾ ਲਾਜ਼ਮੀ ਹੈ। ਇਸਨੂੰ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `init` ਫੰਕਸ਼ਨ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. ਅੱਗੇ ਇੱਕ ਬਣਾਓ `HTTPClient`, ਫਿਰ ਇਸਦੀ ਵਰਤੋਂ JSON ਦਸਤਾਵੇਜ਼ ਪੋਸਟ ਕਰਕੇ ਆਵਾਜ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਕਾਲ ਕਰਨ ਵਾਸਤੇ ਕਰੋ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ਇਸਦੇ ਹੇਠਾਂ ਜਵਾਬ ਕੋਡ ਦੀ ਜਾਂਚ ਕਰਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ, ਅਤੇ ਜੇਕਰ ਇਹ 200 (ਸਫਲਤਾ)ਹੋਵੇ, ਤਾਂ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਕੱਢੋ ਅਤੇ ਉਸ ਵਿੱਚੋਂ ਪਹਿਲੀ ਆਵਾਜ਼ ਪ੍ਰਾਪਤ ਕਰੋ:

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

1. ਇਸ ਤੋਂ ਬਾਅਦ, HTTP ਕਲਾਇੰਟ ਕਨੈਕਸ਼ਨ ਬੰਦ ਕਰੋ:

    ```cpp
    httpClient.end();
    ```

1. ਖੋਲ੍ਹੋ `main.cpp` ਫਾਈਲ, ਅਤੇ ਇਸ ਨਵੀਂ ਹੈਡਰ ਫਾਈਲ ਨੂੰ ਸ਼ਾਮਲ ਕਰਨ ਲਈ ਸਿਖਰ 'ਤੇ ਹੇਠਾਂ ਦਿੱਤਾ include ਡਾਇਰੈਕਟਿਵ ਜੋੜੋ:

    ```cpp
    #include "text_to_speech.h"
    ```

1. ਵਿੱਚ `setup` ਫੰਕਸ਼ਨ, ਕਾਲ ਦੇ ਹੇਠਾਂ `speechToText.init();`, ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `TextToSpeech` ਕਲਾਸ:

    ```cpp
    textToSpeech.init();
    ```

1. ਇਹ ਕੋਡ ਬਿਲਡ ਕਰੋ, ਇਸਨੂੰ ਆਪਣੇ Wio Terminal 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਰਾਹੀਂ ਜਾਂਚੋ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੀ ਫੰਕਸ਼ਨ ਐਪ ਚੱਲ ਰਹੀ ਹੈ।

    ਤੁਹਾਨੂੰ ਫੰਕਸ਼ਨ ਐਪ ਵੱਲੋਂ ਵਾਪਸ ਭੇਜੀਆਂ ਗਈਆਂ ਉਪਲਬਧ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਚੁਣੀ ਹੋਈ ਆਵਾਜ਼ ਦਿਖਾਈ ਦੇਵੇਗੀ।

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

## ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੋ

ਜਦੋਂ ਤੁਹਾਡੇ ਕੋਲ ਵਰਤਣ ਲਈ ਕੋਈ ਆਵਾਜ਼ ਹੋਵੇ, ਤਾਂ ਇਸਦੀ ਵਰਤੋਂ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਬੋਲੀ ਨੂੰ ਟੈਕਸਟ ਵਿੱਚ ਬਦਲਦੇ ਸਮੇਂ ਵੀ ਆਵਾਜ਼ਾਂ ਵਾਲੀਆਂ ਉਹੀ ਮੈਮੋਰੀ ਸੀਮਾਵਾਂ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਬੋਲੀ ਨੂੰ SD ਕਾਰਡ 'ਤੇ ਲਿਖਣਾ ਪਵੇਗਾ, ਤਾਂ ਜੋ ਇਸਨੂੰ ReSpeaker ਰਾਹੀਂ ਚਲਾਇਆ ਜਾ ਸਕੇ।

> 💁 ਇਸ ਪ੍ਰੋਜੈਕਟ ਦੇ ਪਿਛਲੇ ਪਾਠਾਂ ਵਿੱਚ ਤੁਸੀਂ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਰਿਕਾਰਡ ਕੀਤੀ ਬੋਲੀ ਸੰਭਾਲਣ ਲਈ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਰਤੀ ਸੀ। ਇਸ ਪਾਠ ਵਿੱਚ SD ਕਾਰਡ ਵਰਤਿਆ ਗਿਆ ਹੈ, ਕਿਉਂਕਿ Seeed ਆਡੀਓ ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਸ ਤੋਂ ਆਡੀਓ ਚਲਾਉਣਾ ਸੌਖਾ ਹੈ।

ਇੱਕ ਹੋਰ ਸੀਮਾ ਵੀ ਧਿਆਨ ਵਿੱਚ ਰੱਖਣੀ ਹੈ: ਸਪੀਚ ਸਰਵਿਸ ਤੋਂ ਮਿਲਣ ਵਾਲਾ ਆਡੀਓ ਡੇਟਾ ਅਤੇ Wio Terminal ਵੱਲੋਂ ਸਮਰਥਿਤ ਫਾਰਮੈਟ। ਪੂਰੇ ਕੰਪਿਊਟਰਾਂ ਦੇ ਉਲਟ, ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰਾਂ ਲਈ ਆਡੀਓ ਲਾਇਬ੍ਰੇਰੀਆਂ ਵੱਲੋਂ ਸਮਰਥਿਤ ਆਡੀਓ ਫਾਰਮੈਟ ਬਹੁਤ ਸੀਮਿਤ ਹੋ ਸਕਦੇ ਹਨ। ਉਦਾਹਰਨ ਲਈ, Seeed Arduino Audio ਲਾਇਬ੍ਰੇਰੀ, ਜੋ ReSpeaker ਰਾਹੀਂ ਆਵਾਜ਼ ਚਲਾ ਸਕਦੀ ਹੈ, ਸਿਰਫ਼ 44.1KHz ਸੈਂਪਲ ਰੇਟ ਵਾਲੇ ਆਡੀਓ ਦਾ ਸਮਰਥਨ ਕਰਦੀ ਹੈ। Azure ਸਪੀਚ ਸਰਵਿਸਿਜ਼ ਕਈ ਫਾਰਮੈਟਾਂ ਵਿੱਚ ਆਡੀਓ ਦੇ ਸਕਦੀਆਂ ਹਨ, ਪਰ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇਹ ਸੈਂਪਲ ਰੇਟ ਨਹੀਂ ਵਰਤਦਾ; ਇਹ ਸਿਰਫ਼ 8KHz, 16KHz, 24KHz ਅਤੇ 48KHz ਦਿੰਦੀਆਂ ਹਨ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਆਡੀਓ ਨੂੰ 44.1KHz 'ਤੇ ਮੁੜ ਸੈਂਪਲ ਕਰਨਾ ਪਵੇਗਾ, ਜਿਸ ਲਈ Wio Terminal ਕੋਲ ਮੌਜੂਦ ਸਰੋਤਾਂ ਨਾਲੋਂ ਵੱਧ ਸਰੋਤਾਂ ਦੀ ਲੋੜ ਹੋਵੇਗੀ, ਖ਼ਾਸ ਕਰਕੇ ਮੈਮੋਰੀ ਦੀ।

ਜਦੋਂ ਇਸ ਤਰ੍ਹਾਂ ਡੇਟਾ ਵਿੱਚ ਬਦਲਾਅ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇ, ਤਾਂ ਅਕਸਰ ਸਰਵਰਲੈੱਸ ਕੋਡ ਵਰਤਣਾ ਬਿਹਤਰ ਹੁੰਦਾ ਹੈ, ਖ਼ਾਸ ਕਰਕੇ ਜੇਕਰ ਡੇਟਾ ਵੈੱਬ ਕਾਲ ਰਾਹੀਂ ਮਿਲਦਾ ਹੋਵੇ। Wio Terminal ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਨੂੰ ਕਾਲ ਕਰਕੇ ਬਦਲਣ ਲਈ ਟੈਕਸਟ ਭੇਜ ਸਕਦਾ ਹੈ, ਅਤੇ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਸਪੀਚ ਸਰਵਿਸ ਨੂੰ ਕਾਲ ਕਰਨ ਦੇ ਨਾਲ-ਨਾਲ ਆਡੀਓ ਨੂੰ ਲੋੜੀਂਦੇ ਸੈਂਪਲ ਰੇਟ 'ਤੇ ਮੁੜ ਸੈਂਪਲ ਵੀ ਕਰ ਸਕਦਾ ਹੈ। ਫਿਰ ਇਹ ਆਡੀਓ ਨੂੰ ਉਸ ਰੂਪ ਵਿੱਚ ਵਾਪਸ ਭੇਜ ਸਕਦਾ ਹੈ, ਜਿਸਨੂੰ Wio Terminal SD ਕਾਰਡ 'ਤੇ ਸੰਭਾਲ ਕੇ ReSpeaker ਰਾਹੀਂ ਚਲਾ ਸਕੇ।

### ਕੰਮ - ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਬਣਾਓ

1. ਆਪਣਾ `smart-timer-trigger` ਪ੍ਰੋਜੈਕਟ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ, ਅਤੇ ਇਹ ਯਕੀਨੀ ਬਣਾਉਂਦੇ ਹੋਏ ਟਰਮੀਨਲ ਖੋਲ੍ਹੋ ਕਿ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਸਰਗਰਮ ਹੈ। ਜੇ ਨਹੀਂ, ਤਾਂ ਟਰਮੀਨਲ ਬੰਦ ਕਰਕੇ ਮੁੜ ਬਣਾਓ।

1. ਇਸ ਐਪ ਵਿੱਚ ਇੱਕ ਨਵਾਂ HTTP ਟ੍ਰਿਗਰ ਸ਼ਾਮਲ ਕਰੋ, ਜਿਸਦਾ ਨਾਮ ਹੈ `text-to-speech` ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ, VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਫੰਕਸ਼ਨ ਐਪ ਪ੍ਰੋਜੈਕਟ ਦੇ ਰੂਟ ਫੋਲਡਰ ਤੋਂ:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    ਇਸ ਨਾਲ ਇੱਕ HTTP ਟ੍ਰਿਗਰ ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ ਹੈ `text-to-speech`.

1. ਇਹ [librosa](https://librosa.org) Pip ਪੈਕੇਜ ਵਿੱਚ ਆਡੀਓ ਨੂੰ ਮੁੜ ਸੈਂਪਲ ਕਰਨ ਵਾਲੇ ਫੰਕਸ਼ਨ ਹਨ, ਇਸ ਲਈ ਇਸਨੂੰ `requirements.txt` ਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```sh
    librosa
    ```

    ਇਸਨੂੰ ਸ਼ਾਮਲ ਕਰਨ ਤੋਂ ਬਾਅਦ, VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ ਜੇਕਰ ਤੁਸੀਂ Linux ਵਰਤ ਰਹੇ ਹੋ, ਜਿਸ ਵਿੱਚ Raspberry Pi OS ਵੀ ਸ਼ਾਮਲ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ `libsndfile` ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ, ਤੁਸੀਂ ਸਿੱਧੀ ਸਪੀਚ API ਕੁੰਜੀ ਨਹੀਂ ਵਰਤ ਸਕਦੇ; ਇਸਦੀ ਬਜਾਏ ਤੁਹਾਨੂੰ ਐਕਸੈੱਸ ਟੋਕਨ ਦੀ ਬੇਨਤੀ ਕਰਨੀ ਪਵੇਗੀ, ਅਤੇ ਐਕਸੈੱਸ ਟੋਕਨ ਦੀ ਬੇਨਤੀ ਦੀ ਪ੍ਰਮਾਣਿਕਤਾ ਲਈ API ਕੁੰਜੀ ਵਰਤਣੀ ਪਵੇਗੀ। `__init__.py` ਫਾਈਲ ਖੋਲ੍ਹੋ `text-to-speech` ਫੋਲਡਰ ਵਿੱਚੋਂ ਅਤੇ ਇਸਦੀ ਸਾਰੀ ਸਮੱਗਰੀ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ ਬਦਲੋ:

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

    ਇਹ ਟਿਕਾਣੇ ਅਤੇ ਸਪੀਚ ਕੁੰਜੀ ਲਈ ਸਥਿਰਾਂਕ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ ਸੈਟਿੰਗਾਂ ਵਿੱਚੋਂ ਪੜ੍ਹੇ ਜਾਣਗੇ। ਫਿਰ ਇਹ `get_access_token` ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ ਸਪੀਚ ਸਰਵਿਸ ਲਈ ਐਕਸੈੱਸ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰੇਗਾ।

1. ਇਸ ਕੋਡ ਦੇ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ HTTP ਟ੍ਰਿਗਰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਦਾ ਹੈ। ਇਹ ਬੇਨਤੀ ਨਾਲ ਜੁੜੀ JSON ਬਾਡੀ ਵਿੱਚੋਂ ਬਦਲਣ ਲਈ ਟੈਕਸਟ, ਭਾਸ਼ਾ ਅਤੇ ਆਵਾਜ਼ ਕੱਢਦਾ ਹੈ, ਬੋਲੀ ਦੀ ਬੇਨਤੀ ਕਰਨ ਲਈ SSML ਬਣਾਉਂਦਾ ਹੈ, ਫਿਰ ਐਕਸੈੱਸ ਟੋਕਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪ੍ਰਮਾਣਿਕਤਾ ਕਰਦਿਆਂ ਸੰਬੰਧਿਤ REST API ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ। ਇਹ REST API ਕਾਲ ਆਡੀਓ ਨੂੰ 16-bit, 48KHz ਮੋਨੋ WAV ਫਾਈਲ ਵਜੋਂ ਏਨਕੋਡ ਕਰਕੇ ਵਾਪਸ ਕਰਦੀ ਹੈ, ਜਿਸਨੂੰ ਮੁੱਲ ਰਾਹੀਂ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ `playback_format`, ਜੋ REST API ਕਾਲ ਨੂੰ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਓ, ਜਾਂ ਇਸਨੂੰ ਕਲਾਉਡ 'ਤੇ ਡਿਪਲੌਇ ਕਰੋ। ਫਿਰ ਤੁਸੀਂ ਇਸਨੂੰ ਉਸੇ ਤਰ੍ਹਾਂ curl ਵਰਗੇ ਟੂਲ ਨਾਲ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ, ਜਿਸ ਤਰ੍ਹਾਂ ਤੁਸੀਂ ਆਪਣਾ `text-to-timer` HTTP ਟ੍ਰਿਗਰ ਜਾਂਚਿਆ ਸੀ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਭਾਸ਼ਾ, ਆਵਾਜ਼ ਅਤੇ ਟੈਕਸਟ JSON ਬਾਡੀ ਵਜੋਂ ਭੇਜੇ ਜਾਣ:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    ਬਦਲੋ `<language>` ਨੂੰ ਆਪਣੀ ਭਾਸ਼ਾ ਨਾਲ, ਜਿਵੇਂ ਕਿ `en-GB`, ਜਾਂ `zh-CN`। ਬਦਲੋ `<voice>` ਨੂੰ ਉਸ ਆਵਾਜ਼ ਨਾਲ ਜੋ ਤੁਸੀਂ ਵਰਤਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਬਦਲੋ `<text>` ਨੂੰ ਉਸ ਟੈਕਸਟ ਨਾਲ ਜਿਸਨੂੰ ਤੁਸੀਂ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਤੁਸੀਂ ਆਉਟਪੁੱਟ ਨੂੰ ਫਾਈਲ ਵਿੱਚ ਸੰਭਾਲ ਸਕਦੇ ਹੋ ਅਤੇ WAV ਫਾਈਲਾਂ ਚਲਾ ਸਕਣ ਵਾਲੇ ਕਿਸੇ ਵੀ ਆਡੀਓ ਪਲੇਅਰ ਨਾਲ ਚਲਾ ਸਕਦੇ ਹੋ।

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

    ਇਸ ਨਾਲ ਆਡੀਓ ਸੰਭਾਲਿਆ ਜਾਵੇਗਾ `hello.wav` ਮੌਜੂਦਾ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਆਪਣੇ Wio Terminal ਤੋਂ ਬੋਲੀ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ, ਜੇਕਰ ਇਹ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਖੋਲ੍ਹੋ `config.h` ਹੈਡਰ ਫਾਈਲ ਅਤੇ ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਦਾ URL ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    ਬਦਲੋ `<URL>` ਨੂੰ ਆਪਣੀ ਫੰਕਸ਼ਨ ਐਪ ਦੇ `text-to-speech` HTTP ਟ੍ਰਿਗਰ ਦੇ URL ਨਾਲ। ਇਹ ਉਹੀ ਹੋਵੇਗਾ ਜੋ ਮੁੱਲ `TEXT_TO_TIMER_FUNCTION_URL`ਦਾ ਹੈ, ਪਰ ਫੰਕਸ਼ਨ ਦਾ ਨਾਮ `text-to-speech` ਦੀ ਬਜਾਏ `text-to-timer`.

1. ਖੋਲ੍ਹੋ `text_to_speech.h` ਹੈਡਰ ਫਾਈਲ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਮੈਥਡ `public` ਦੇ `TextToSpeech` ਭਾਗ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. ਦੇ `convertTextToSpeech` ਮੈਥਡ ਵਿੱਚ, ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਭੇਜਣ ਲਈ JSON ਬਣਾਉਣ ਵਾਲਾ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ਇਹ ਭਾਸ਼ਾ, ਆਵਾਜ਼ ਅਤੇ ਟੈਕਸਟ ਨੂੰ JSON ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਲਿਖਦਾ ਹੈ, ਫਿਰ ਇਸਨੂੰ ਸਤਰ ਵਿੱਚ ਸੀਰੀਅਲਾਈਜ਼ ਕਰਦਾ ਹੈ।

1. ਇਸਦੇ ਹੇਠਾਂ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ਇਹ ਇੱਕ HTTPClient ਬਣਾਉਂਦਾ ਹੈ, ਫਿਰ JSON ਦਸਤਾਵੇਜ਼ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ ਵਾਲੇ HTTP ਟ੍ਰਿਗਰ ਨੂੰ POST ਬੇਨਤੀ ਭੇਜਦਾ ਹੈ।

1. ਜੇਕਰ ਕਾਲ ਸਫਲ ਰਹਿੰਦੀ ਹੈ, ਤਾਂ ਫੰਕਸ਼ਨ ਐਪ ਕਾਲ ਵੱਲੋਂ ਵਾਪਸ ਕੀਤਾ ਕੱਚਾ ਬਾਈਨਰੀ ਡੇਟਾ SD ਕਾਰਡ ਦੀ ਫਾਈਲ ਵਿੱਚ ਸਟ੍ਰੀਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਇਹ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ ਜਵਾਬ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ, ਅਤੇ ਜੇਕਰ ਇਹ 200 (ਸਫਲਤਾ)ਹੋਵੇ, ਤਾਂ ਬਾਈਨਰੀ ਡੇਟਾ SD ਕਾਰਡ ਦੇ ਰੂਟ ਵਿੱਚ ਇੱਕ ਫਾਈਲ ਵਿੱਚ ਸਟ੍ਰੀਮ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਜਿਸਦਾ ਨਾਮ ਹੈ `SPEECH.WAV`.

1. ਇਸ ਮੈਥਡ ਦੇ ਅੰਤ ਵਿੱਚ, HTTP ਕਨੈਕਸ਼ਨ ਬੰਦ ਕਰੋ:

    ```cpp
    httpClient.end();
    ```

1. ਬੋਲਿਆ ਜਾਣ ਵਾਲਾ ਟੈਕਸਟ ਹੁਣ ਆਡੀਓ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ। `main.cpp` ਫ਼ਾਈਲ ਵਿੱਚ, ਟੈਕਸਟ ਨੂੰ ਆਡੀਓ ਵਿੱਚ ਬਦਲਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਈਨ `say` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਜੋੜੋ:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### ਕੰਮ - ਆਪਣੇ Wio Terminal ਤੋਂ ਆਡੀਓ ਚਲਾਓ

**ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ**

## ਆਪਣੀ functions ਐਪ ਨੂੰ ਕਲਾਊਡ ਵਿੱਚ ਤੈਨਾਤ ਕਰਨਾ

functions ਐਪ ਨੂੰ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਉਣ ਦਾ ਕਾਰਨ ਇਹ ਹੈ ਕਿ `librosa` Linux 'ਤੇ Pip ਪੈਕੇਜ ਦੀ ਇੱਕ ਲਾਇਬ੍ਰੇਰੀ 'ਤੇ ਨਿਰਭਰਤਾ ਹੈ, ਜੋ ਮੂਲ ਰੂਪ ਵਿੱਚ ਇੰਸਟਾਲ ਨਹੀਂ ਹੁੰਦੀ ਅਤੇ ਫੰਕਸ਼ਨ ਐਪ ਦੇ ਚੱਲਣ ਤੋਂ ਪਹਿਲਾਂ ਇਸਨੂੰ ਇੰਸਟਾਲ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ। ਫੰਕਸ਼ਨ ਐਪਾਂ ਸਰਵਰ-ਰਹਿਤ ਹੁੰਦੀਆਂ ਹਨ—ਇੱਥੇ ਕੋਈ ਅਜਿਹਾ ਸਰਵਰ ਨਹੀਂ ਹੁੰਦਾ ਜਿਸਦਾ ਤੁਸੀਂ ਖੁਦ ਪ੍ਰਬੰਧਨ ਕਰ ਸਕੋ, ਇਸ ਲਈ ਇਹ ਲਾਇਬ੍ਰੇਰੀ ਪਹਿਲਾਂ ਤੋਂ ਇੰਸਟਾਲ ਕਰਨ ਦਾ ਕੋਈ ਤਰੀਕਾ ਨਹੀਂ ਹੈ।

ਇਸ ਦੀ ਬਜਾਏ Docker ਕੰਟੇਨਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣੀ functions ਐਪ ਨੂੰ ਤੈਨਾਤ ਕਰੋ। ਜਦੋਂ ਵੀ ਤੁਹਾਡੀ ਫੰਕਸ਼ਨ ਐਪ ਦਾ ਨਵਾਂ ਇੰਸਟੈਂਸ ਚਾਲੂ ਕਰਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ, ਤਾਂ ਕਲਾਊਡ ਇਸ ਕੰਟੇਨਰ ਨੂੰ ਤੈਨਾਤ ਕਰਦਾ ਹੈ (ਜਿਵੇਂ ਕਿ ਜਦੋਂ ਮੰਗ ਉਪਲਬਧ ਸਰੋਤਾਂ ਤੋਂ ਵੱਧ ਜਾਂਦੀ ਹੈ, ਜਾਂ ਜੇ ਫੰਕਸ਼ਨ ਐਪ ਕੁਝ ਸਮੇਂ ਤੋਂ ਵਰਤੀ ਨਹੀਂ ਗਈ ਅਤੇ ਬੰਦ ਕਰ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ).

ਤੁਸੀਂ ਫੰਕਸ਼ਨ ਐਪ ਸੈੱਟ ਅੱਪ ਕਰਨ ਅਤੇ Docker ਰਾਹੀਂ ਤੈਨਾਤ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [Microsoft Docs ਉੱਤੇ ਕਸਟਮ ਕੰਟੇਨਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Linux 'ਤੇ ਫੰਕਸ਼ਨ ਬਣਾਉਣ ਸੰਬੰਧੀ ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

ਇਸ ਨੂੰ ਤੈਨਾਤ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਇਸ ਫੰਕਸ਼ਨ ਤੱਕ ਪਹੁੰਚ ਕਰਨ ਲਈ ਆਪਣਾ Wio Terminal ਕੋਡ ਬਦਲ ਸਕਦੇ ਹੋ:

1. Azure Functions ਸਰਟੀਫਿਕੇਟ ਨੂੰ ਜੋੜੋ `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. ਦੇ ਸਾਰੇ ਇਨਕਲੂਡ ਬਦਲੋ `<WiFiClient.h>` ਵਿੱਚ `<WiFiClientSecure.h>`.

1. ਸਾਰੇ `WiFiClient` ਫੀਲਡਾਂ ਨੂੰ ਬਦਲੋ `WiFiClientSecure`.

1. ਹਰ ਉਸ ਕਲਾਸ ਵਿੱਚ ਜਿਸ ਵਿੱਚ `WiFiClientSecure` ਫੀਲਡ ਹੋਵੇ, ਇੱਕ ਕੰਸਟਰਕਟਰ ਜੋੜੋ ਅਤੇ ਉਸ ਕੰਸਟਰਕਟਰ ਵਿੱਚ ਸਰਟੀਫਿਕੇਟ ਸੈੱਟ ਕਰੋ:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
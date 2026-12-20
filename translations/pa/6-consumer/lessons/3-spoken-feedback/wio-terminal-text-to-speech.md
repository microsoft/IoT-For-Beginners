# ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਬੋਲੀ ਰਾਹੀਂ ਫੀਡਬੈਕ ਦੇਣ ਲਈ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੋਗੇ।

## ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਬੋਲੀ ਨੂੰ ਟੈਕਸਟ ਵਿੱਚ ਬਦਲਣ ਲਈ ਵਰਤਿਆ ਗਿਆ speech services SDK, ਟੈਕਸਟ ਨੂੰ ਮੁੜ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਵੀ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ।

## ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰੋ

ਬੋਲੀ ਦੀ ਬੇਨਤੀ ਕਰਦੇ ਸਮੇਂ, ਤੁਹਾਨੂੰ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਆਵਾਜ਼ ਦੇਣੀ ਪੈਂਦੀ ਹੈ, ਕਿਉਂਕਿ ਬੋਲੀ ਕਈ ਵੱਖ-ਵੱਖ ਆਵਾਜ਼ਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਤਿਆਰ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਹਰ ਭਾਸ਼ਾ ਕਈ ਵੱਖ-ਵੱਖ ਆਵਾਜ਼ਾਂ ਦਾ ਸਮਰਥਨ ਕਰਦੀ ਹੈ, ਅਤੇ ਤੁਸੀਂ speech services SDK ਤੋਂ ਹਰ ਭਾਸ਼ਾ ਲਈ ਸਮਰਥਿਤ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦੇ ਹੋ। ਇੱਥੇ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰਾਂ ਦੀਆਂ ਸੀਮਾਵਾਂ ਸਾਹਮਣੇ ਆਉਂਦੀਆਂ ਹਨ - text to speech ਸੇਵਾਵਾਂ ਵੱਲੋਂ ਸਮਰਥਿਤ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰਨ ਦੀ ਬੇਨਤੀ 77KB ਤੋਂ ਵੱਧ ਆਕਾਰ ਵਾਲਾ JSON ਦਸਤਾਵੇਜ਼ ਹੁੰਦੀ ਹੈ, ਜੋ Wio Terminal ਵੱਲੋਂ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਬਹੁਤ ਵੱਡਾ ਹੈ। ਲਿਖਣ ਵੇਲੇ, ਪੂਰੀ ਸੂਚੀ ਵਿੱਚ 215 ਆਵਾਜ਼ਾਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ JSON ਦਸਤਾਵੇਜ਼ ਵਰਗੇ ਰੂਪ ਵਿੱਚ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਗਿਆ ਹੈ:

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

ਇਹ JSON **Aria** ਆਵਾਜ਼ ਲਈ ਹੈ, ਜਿਸ ਦੀਆਂ ਕਈ ਆਵਾਜ਼ ਸ਼ੈਲੀਆਂ ਹਨ। ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਵੇਲੇ ਸਿਰਫ਼ shortname ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ, `en-US-AriaNeural`.

ਇਸ ਪੂਰੀ ਸੂਚੀ ਨੂੰ ਆਪਣੇ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਉੱਤੇ ਡਾਊਨਲੋਡ ਅਤੇ ਡੀਕੋਡ ਕਰਨ ਦੀ ਬਜਾਏ, ਤੁਹਾਨੂੰ ਵਰਤੀ ਜਾ ਰਹੀ ਭਾਸ਼ਾ ਲਈ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਸਤੇ ਕੁਝ ਹੋਰ serverless ਕੋਡ ਲਿਖਣਾ ਪਵੇਗਾ ਅਤੇ ਇਸਨੂੰ ਆਪਣੇ Wio Terminal ਤੋਂ ਕਾਲ ਕਰਨਾ ਪਵੇਗਾ। ਫਿਰ ਤੁਹਾਡਾ ਕੋਡ ਸੂਚੀ ਵਿੱਚੋਂ ਢੁਕਵੀਂ ਆਵਾਜ਼ ਚੁਣ ਸਕਦਾ ਹੈ, ਜਿਵੇਂ ਕਿ ਪਹਿਲੀ ਮਿਲਣ ਵਾਲੀ ਆਵਾਜ਼।

### ਕੰਮ - ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ serverless ਫੰਕਸ਼ਨ ਬਣਾਓ

1. ਆਪਣਾ `smart-timer-trigger` ਪ੍ਰੋਜੈਕਟ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ, ਅਤੇ ਟਰਮੀਨਲ ਖੋਲ੍ਹਦੇ ਸਮੇਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ virtual environment ਸਰਗਰਮ ਹੈ। ਜੇ ਨਹੀਂ, ਤਾਂ ਟਰਮੀਨਲ ਬੰਦ ਕਰਕੇ ਮੁੜ ਬਣਾਓ।

1. ਖੋਲ੍ਹੋ `local.settings.json` ਫਾਈਲ ਅਤੇ speech API key ਅਤੇ location ਲਈ ਸੈਟਿੰਗਾਂ ਸ਼ਾਮਲ ਕਰੋ:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    ਬਦਲੋ `<key>` ਨੂੰ ਆਪਣੀ speech service resource ਦੀ API key ਨਾਲ। ਬਦਲੋ `<location>` ਨੂੰ ਉਸ location ਨਾਲ ਜੋ ਤੁਸੀਂ speech service resource ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤੀ ਸੀ।

1. ਇਸ ਐਪ ਵਿੱਚ ਇੱਕ ਨਵਾਂ HTTP trigger ਸ਼ਾਮਲ ਕਰੋ, ਜਿਸਦਾ ਨਾਮ ਹੋਵੇ `get-voices` ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤ ਕੇ, functions app ਪ੍ਰੋਜੈਕਟ ਦੇ root folder ਵਿੱਚ VS Code ਟਰਮੀਨਲ ਤੋਂ:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    ਇਸ ਨਾਲ ਇੱਕ HTTP trigger ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ ਹੋਵੇਗਾ `get-voices`.

1. ਦੀ ਸਮੱਗਰੀ ਬਦਲੋ `__init__.py` ਫਾਈਲ ਨੂੰ `get-voices` ਫੋਲਡਰ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ:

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

    ਇਹ ਕੋਡ ਆਵਾਜ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ endpoint ਨੂੰ HTTP ਬੇਨਤੀ ਕਰਦਾ ਹੈ। ਆਵਾਜ਼ਾਂ ਦੀ ਇਹ ਸੂਚੀ ਸਾਰੀਆਂ ਭਾਸ਼ਾਵਾਂ ਦੀਆਂ ਆਵਾਜ਼ਾਂ ਵਾਲਾ JSON ਦਾ ਇੱਕ ਵੱਡਾ ਬਲਾਕ ਹੈ, ਇਸ ਲਈ ਬੇਨਤੀ ਦੇ body ਵਿੱਚ ਦਿੱਤੀ ਭਾਸ਼ਾ ਦੀਆਂ ਆਵਾਜ਼ਾਂ ਛਾਂਟ ਕੇ ਕੱਢੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਫਿਰ shortname ਕੱਢ ਕੇ JSON ਸੂਚੀ ਵਜੋਂ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ shortname ਮੁੱਲ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਇਹੀ ਮੁੱਲ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. ਆਪਣਾ function app ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਓ। ਫਿਰ ਤੁਸੀਂ ਇਸਨੂੰ curl ਵਰਗੇ ਟੂਲ ਨਾਲ ਉਸੇ ਤਰ੍ਹਾਂ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ ਜਿਵੇਂ ਤੁਸੀਂ ਆਪਣੇ `text-to-timer` HTTP trigger ਦੀ ਜਾਂਚ ਕੀਤੀ ਸੀ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਭਾਸ਼ਾ JSON body ਵਜੋਂ ਭੇਜੀ ਗਈ ਹੈ:

    ```json
    {
        "language":"<language>"
    }
    ```

    ਬਦਲੋ `<language>` ਨੂੰ ਆਪਣੀ ਭਾਸ਼ਾ ਨਾਲ, ਜਿਵੇਂ ਕਿ `en-GB`, ਜਾਂ `zh-CN`.

> 💁 ਇਹ ਕੋਡ ਤੁਸੀਂ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਆਪਣੇ Wio Terminal ਤੋਂ ਆਵਾਜ਼ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਖੋਲ੍ਹੋ `config.h` header ਫਾਈਲ ਅਤੇ ਆਪਣੇ function app ਦਾ URL ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    ਬਦਲੋ `<URL>` ਨੂੰ ਆਪਣੇ function app ਦੇ `get-voices` HTTP trigger ਦੇ URL ਨਾਲ। ਇਹ ਉਸੇ ਮੁੱਲ ਵਰਗਾ ਹੋਵੇਗਾ ਜੋ `TEXT_TO_TIMER_FUNCTION_URL`ਲਈ ਹੈ, ਪਰ function ਦਾ ਨਾਮ `get-voices` ਦੀ ਥਾਂ ਹੋਵੇਗਾ `text-to-timer`.

1. ਇੱਕ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ ਵਿੱਚ, ਜਿਸਦਾ ਨਾਮ ਹੋਵੇ `text_to_speech.h`। ਇਸਦੀ ਵਰਤੋਂ ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਵਾਲੀ class ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾਵੇਗੀ।

1. ਨਵੀਂ `text_to_speech.h` ਫਾਈਲ ਦੇ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤੀਆਂ include ਹਦਾਇਤਾਂ ਸ਼ਾਮਲ ਕਰੋ:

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

1. ਇਸ ਦੇ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ ਤਾਂ ਜੋ `TextToSpeech` class ਅਤੇ ਇੱਕ ਅਜਿਹਾ instance ਘੋਸ਼ਿਤ ਕੀਤਾ ਜਾ ਸਕੇ ਜਿਸਦੀ ਵਰਤੋਂ ਬਾਕੀ ਐਪਲੀਕੇਸ਼ਨ ਵਿੱਚ ਕੀਤੀ ਜਾ ਸਕੇ:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. ਆਪਣੇ functions app ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ WiFi client ਘੋਸ਼ਿਤ ਕਰਨਾ ਪਵੇਗਾ। ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `private` class ਦੇ ਭਾਗ ਵਿੱਚ:

    ```cpp
    WiFiClient _client;
    ```

1. ਵਿੱਚ `private` ਭਾਗ, ਚੁਣੀ ਹੋਈ ਆਵਾਜ਼ ਲਈ ਇੱਕ field ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    String _voice;
    ```

1. ਵਿੱਚ `public` ਭਾਗ, ਇੱਕ `init` ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਕਰੋ ਜੋ ਪਹਿਲੀ ਆਵਾਜ਼ ਪ੍ਰਾਪਤ ਕਰੇਗਾ:

    ```cpp
    void init()
    {
    }
    ```

1. ਆਵਾਜ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ, ਭਾਸ਼ਾ ਸਮੇਤ ਇੱਕ JSON ਦਸਤਾਵੇਜ਼ function app ਨੂੰ ਭੇਜਣਾ ਪਵੇਗਾ। ਇਸ JSON ਦਸਤਾਵੇਜ਼ ਨੂੰ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `init` ਫੰਕਸ਼ਨ ਵਿੱਚ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. ਅੱਗੇ ਇੱਕ `HTTPClient`ਬਣਾਓ, ਫਿਰ ਇਸਦੀ ਵਰਤੋਂ JSON ਦਸਤਾਵੇਜ਼ POST ਕਰਕੇ ਆਵਾਜ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ functions app ਨੂੰ ਕਾਲ ਕਰਨ ਵਾਸਤੇ ਕਰੋ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ਇਸ ਦੇ ਹੇਠਾਂ response code ਜਾਂਚਣ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ, ਅਤੇ ਜੇ ਇਹ 200 ਹੋਵੇ (ਸਫਲਤਾ), ਤਾਂ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਕੱਢੋ ਅਤੇ ਉਸ ਵਿੱਚੋਂ ਪਹਿਲੀ ਆਵਾਜ਼ ਪ੍ਰਾਪਤ ਕਰੋ:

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

1. ਇਸ ਤੋਂ ਬਾਅਦ, HTTP client ਕਨੈਕਸ਼ਨ ਬੰਦ ਕਰੋ:

    ```cpp
    httpClient.end();
    ```

1. ਖੋਲ੍ਹੋ `main.cpp` ਫਾਈਲ, ਅਤੇ ਇਸ ਨਵੀਂ header ਫਾਈਲ ਨੂੰ ਸ਼ਾਮਲ ਕਰਨ ਲਈ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤੀ include ਹਦਾਇਤ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include "text_to_speech.h"
    ```

1. ਵਿੱਚ `setup` ਫੰਕਸ਼ਨ, ਕਾਲ ਤੋਂ ਹੇਠਾਂ `speechToText.init();`, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰਕੇ `TextToSpeech` class ਨੂੰ ਸ਼ੁਰੂ ਕਰੋ:

    ```cpp
    textToSpeech.init();
    ```

1. ਇਹ ਕੋਡ ਬਣਾਓ, ਇਸਨੂੰ ਆਪਣੇ Wio Terminal ਉੱਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ serial monitor ਰਾਹੀਂ ਜਾਂਚੋ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ function app ਚੱਲ ਰਿਹਾ ਹੈ।

    ਤੁਹਾਨੂੰ function app ਤੋਂ ਵਾਪਸ ਆਈਆਂ ਉਪਲਬਧ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਚੁਣੀ ਹੋਈ ਆਵਾਜ਼ ਦਿਖਾਈ ਦੇਵੇਗੀ।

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

ਜਦੋਂ ਤੁਹਾਡੇ ਕੋਲ ਵਰਤਣ ਲਈ ਆਵਾਜ਼ ਹੋਵੇ, ਤਾਂ ਇਸਦੀ ਵਰਤੋਂ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਬੋਲੀ ਨੂੰ ਟੈਕਸਟ ਵਿੱਚ ਬਦਲਣ ਵੇਲੇ ਵੀ ਆਵਾਜ਼ਾਂ ਵਾਂਗ ਹੀ ਮੈਮੋਰੀ ਦੀਆਂ ਸੀਮਾਵਾਂ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਬੋਲੀ ਨੂੰ SD ਕਾਰਡ ਉੱਤੇ ਲਿਖਣਾ ਪਵੇਗਾ ਤਾਂ ਜੋ ਇਸਨੂੰ ReSpeaker ਰਾਹੀਂ ਚਲਾਇਆ ਜਾ ਸਕੇ।

> 💁 ਇਸ ਪ੍ਰੋਜੈਕਟ ਦੇ ਪਿਛਲੇ ਪਾਠਾਂ ਵਿੱਚ ਤੁਸੀਂ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਕੈਪਚਰ ਕੀਤੀ ਬੋਲੀ ਸੰਭਾਲਣ ਲਈ flash memory ਵਰਤੀ ਸੀ। ਇਸ ਪਾਠ ਵਿੱਚ SD ਕਾਰਡ ਵਰਤਿਆ ਗਿਆ ਹੈ, ਕਿਉਂਕਿ Seeed audio libraries ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਸ ਤੋਂ ਆਡੀਓ ਚਲਾਉਣਾ ਆਸਾਨ ਹੈ।

ਇੱਕ ਹੋਰ ਸੀਮਾ ਵੀ ਧਿਆਨ ਵਿੱਚ ਰੱਖਣੀ ਹੈ: speech service ਤੋਂ ਉਪਲਬਧ ਆਡੀਓ ਡੇਟਾ ਅਤੇ Wio Terminal ਵੱਲੋਂ ਸਮਰਥਿਤ ਫਾਰਮੈਟ। ਪੂਰੇ ਕੰਪਿਊਟਰਾਂ ਤੋਂ ਵੱਖਰੇ, ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰਾਂ ਲਈ audio libraries ਵੱਲੋਂ ਸਮਰਥਿਤ ਆਡੀਓ ਫਾਰਮੈਟ ਬਹੁਤ ਸੀਮਿਤ ਹੋ ਸਕਦੇ ਹਨ। ਉਦਾਹਰਨ ਲਈ, ReSpeaker ਰਾਹੀਂ ਆਵਾਜ਼ ਚਲਾ ਸਕਣ ਵਾਲੀ Seeed Arduino Audio library ਸਿਰਫ਼ 44.1KHz sample rate ਵਾਲੇ ਆਡੀਓ ਦਾ ਸਮਰਥਨ ਕਰਦੀ ਹੈ। Azure speech services ਕਈ ਫਾਰਮੈਟਾਂ ਵਿੱਚ ਆਡੀਓ ਦੇ ਸਕਦੀਆਂ ਹਨ, ਪਰ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇਹ sample rate ਨਹੀਂ ਵਰਤਦਾ; ਉਹ ਸਿਰਫ਼ 8KHz, 16KHz, 24KHz ਅਤੇ 48KHz ਦਿੰਦੀਆਂ ਹਨ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਆਡੀਓ ਨੂੰ 44.1KHz ਵਿੱਚ ਮੁੜ sample ਕਰਨਾ ਪਵੇਗਾ, ਜਿਸ ਲਈ Wio Terminal ਕੋਲ ਮੌਜੂਦ ਸਰੋਤਾਂ ਨਾਲੋਂ ਵੱਧ ਸਰੋਤਾਂ ਦੀ ਲੋੜ ਪਵੇਗੀ, ਖ਼ਾਸ ਕਰਕੇ ਮੈਮੋਰੀ ਦੀ।

ਜਦੋਂ ਇਸ ਤਰ੍ਹਾਂ ਦੇ ਡੇਟਾ ਵਿੱਚ ਤਬਦੀਲੀ ਕਰਨੀ ਹੋਵੇ, ਤਾਂ ਅਕਸਰ serverless ਕੋਡ ਵਰਤਣਾ ਬਿਹਤਰ ਹੁੰਦਾ ਹੈ, ਖ਼ਾਸ ਤੌਰ 'ਤੇ ਜੇ ਡੇਟਾ ਵੈੱਬ ਕਾਲ ਰਾਹੀਂ ਮਿਲਦਾ ਹੋਵੇ। Wio Terminal ਟੈਕਸਟ ਨੂੰ ਬਦਲਣ ਲਈ serverless function ਨੂੰ ਭੇਜ ਸਕਦਾ ਹੈ, ਅਤੇ serverless function ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ speech service ਨੂੰ ਕਾਲ ਕਰਨ ਦੇ ਨਾਲ-ਨਾਲ ਆਡੀਓ ਨੂੰ ਲੋੜੀਂਦੇ sample rate ਵਿੱਚ ਮੁੜ sample ਵੀ ਕਰ ਸਕਦਾ ਹੈ। ਫਿਰ ਇਹ ਆਡੀਓ ਨੂੰ ਉਸ ਰੂਪ ਵਿੱਚ ਵਾਪਸ ਕਰ ਸਕਦਾ ਹੈ ਜਿਸਨੂੰ Wio Terminal SD ਕਾਰਡ ਉੱਤੇ ਸੰਭਾਲ ਕੇ ReSpeaker ਰਾਹੀਂ ਚਲਾ ਸਕੇ।

### ਕੰਮ - ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ serverless function ਬਣਾਓ

1. ਆਪਣਾ `smart-timer-trigger` ਪ੍ਰੋਜੈਕਟ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ, ਅਤੇ ਟਰਮੀਨਲ ਖੋਲ੍ਹਦੇ ਸਮੇਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ virtual environment ਸਰਗਰਮ ਹੈ। ਜੇ ਨਹੀਂ, ਤਾਂ ਟਰਮੀਨਲ ਬੰਦ ਕਰਕੇ ਮੁੜ ਬਣਾਓ।

1. ਇਸ ਐਪ ਵਿੱਚ ਇੱਕ ਨਵਾਂ HTTP trigger ਸ਼ਾਮਲ ਕਰੋ, ਜਿਸਦਾ ਨਾਮ ਹੋਵੇ `text-to-speech` ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤ ਕੇ, functions app ਪ੍ਰੋਜੈਕਟ ਦੇ root folder ਵਿੱਚ VS Code ਟਰਮੀਨਲ ਤੋਂ:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    ਇਸ ਨਾਲ ਇੱਕ HTTP trigger ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ ਹੋਵੇਗਾ `text-to-speech`.

1. ਇਹ [librosa](https://librosa.org) Pip ਪੈਕੇਜ ਵਿੱਚ ਆਡੀਓ ਨੂੰ ਮੁੜ sample ਕਰਨ ਵਾਲੇ ਫੰਕਸ਼ਨ ਹਨ, ਇਸ ਲਈ ਇਸਨੂੰ `requirements.txt` ਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```sh
    librosa
    ```

    ਇਹ ਸ਼ਾਮਲ ਕਰਨ ਤੋਂ ਬਾਅਦ, VS Code ਟਰਮੀਨਲ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤ ਕੇ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ ਜੇ ਤੁਸੀਂ Linux ਵਰਤ ਰਹੇ ਹੋ, ਜਿਸ ਵਿੱਚ Raspberry Pi OS ਵੀ ਸ਼ਾਮਲ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ ਇੰਸਟਾਲ ਕਰਨਾ ਪੈ ਸਕਦਾ ਹੈ `libsndfile` ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ, ਤੁਸੀਂ speech API key ਸਿੱਧੀ ਨਹੀਂ ਵਰਤ ਸਕਦੇ; ਇਸ ਦੀ ਬਜਾਏ ਤੁਹਾਨੂੰ access token ਦੀ ਬੇਨਤੀ ਕਰਨੀ ਪਵੇਗੀ ਅਤੇ access token ਦੀ ਬੇਨਤੀ ਦੀ ਪ੍ਰਮਾਣਿਕਤਾ ਲਈ API key ਵਰਤਣੀ ਪਵੇਗੀ। ਖੋਲ੍ਹੋ `__init__.py` ਫਾਈਲ ਨੂੰ `text-to-speech` ਫੋਲਡਰ ਵਿੱਚੋਂ ਅਤੇ ਇਸਦੇ ਸਾਰੇ ਕੋਡ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ ਬਦਲੋ:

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

    ਇਹ location ਅਤੇ speech key ਲਈ constants ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ settings ਵਿੱਚੋਂ ਪੜ੍ਹੇ ਜਾਣਗੇ। ਫਿਰ ਇਹ `get_access_token` ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ speech service ਲਈ access token ਪ੍ਰਾਪਤ ਕਰੇਗਾ।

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

    ਇਹ HTTP trigger ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਜੋ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਦਾ ਹੈ। ਇਹ ਬੇਨਤੀ ਨਾਲ ਜੁੜੇ JSON body ਵਿੱਚੋਂ ਬਦਲਣ ਲਈ ਟੈਕਸਟ, ਭਾਸ਼ਾ ਅਤੇ ਆਵਾਜ਼ ਕੱਢਦਾ ਹੈ, ਬੋਲੀ ਦੀ ਬੇਨਤੀ ਕਰਨ ਲਈ SSML ਬਣਾਉਂਦਾ ਹੈ, ਫਿਰ access token ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪ੍ਰਮਾਣਿਤ ਕਰਦਿਆਂ ਸੰਬੰਧਿਤ REST API ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ। ਇਹ REST API ਕਾਲ ਆਡੀਓ ਨੂੰ 16-bit, 48KHz mono WAV ਫਾਈਲ ਵਜੋਂ encode ਕਰਕੇ ਵਾਪਸ ਕਰਦੀ ਹੈ, ਜਿਸਦੀ ਪਰਿਭਾਸ਼ਾ `playback_format`ਦੇ ਮੁੱਲ ਨਾਲ ਹੁੰਦੀ ਹੈ ਅਤੇ ਜਿਸਨੂੰ REST API ਕਾਲ ਨੂੰ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. ਆਪਣਾ function app ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਓ ਜਾਂ ਇਸਨੂੰ cloud ਉੱਤੇ deploy ਕਰੋ। ਫਿਰ ਤੁਸੀਂ ਇਸਨੂੰ curl ਵਰਗੇ ਟੂਲ ਨਾਲ ਉਸੇ ਤਰ੍ਹਾਂ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ ਜਿਵੇਂ ਤੁਸੀਂ ਆਪਣੇ `text-to-timer` HTTP trigger ਦੀ ਜਾਂਚ ਕੀਤੀ ਸੀ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਭਾਸ਼ਾ, ਆਵਾਜ਼ ਅਤੇ ਟੈਕਸਟ JSON body ਵਜੋਂ ਭੇਜੇ ਗਏ ਹਨ:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    ਬਦਲੋ `<language>` ਨੂੰ ਆਪਣੀ ਭਾਸ਼ਾ ਨਾਲ, ਜਿਵੇਂ ਕਿ `en-GB`, ਜਾਂ `zh-CN`। ਬਦਲੋ `<voice>` ਨੂੰ ਉਸ ਆਵਾਜ਼ ਨਾਲ ਜੋ ਤੁਸੀਂ ਵਰਤਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਬਦਲੋ `<text>` ਨੂੰ ਉਸ ਟੈਕਸਟ ਨਾਲ ਜਿਸਨੂੰ ਤੁਸੀਂ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਤੁਸੀਂ ਨਤੀਜੇ ਨੂੰ ਇੱਕ ਫਾਈਲ ਵਿੱਚ ਸੰਭਾਲ ਸਕਦੇ ਹੋ ਅਤੇ ਇਸਨੂੰ ਕਿਸੇ ਵੀ ਅਜਿਹੇ audio player ਨਾਲ ਚਲਾ ਸਕਦੇ ਹੋ ਜੋ WAV ਫਾਈਲਾਂ ਚਲਾ ਸਕਦਾ ਹੋਵੇ।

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

    ਇਹ ਆਡੀਓ ਨੂੰ ਇੱਥੇ ਸੰਭਾਲੇਗਾ `hello.wav` ਮੌਜੂਦਾ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ।

> 💁 ਇਹ ਕੋਡ ਤੁਸੀਂ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਆਪਣੇ Wio Terminal ਤੋਂ ਬੋਲੀ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਖੋਲ੍ਹੋ `config.h` header ਫਾਈਲ ਅਤੇ ਆਪਣੇ function app ਦਾ URL ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    ਬਦਲੋ `<URL>` ਨੂੰ ਆਪਣੇ function app ਦੇ `text-to-speech` HTTP trigger ਦੇ URL ਨਾਲ। ਇਹ ਉਸੇ ਮੁੱਲ ਵਰਗਾ ਹੋਵੇਗਾ ਜੋ `TEXT_TO_TIMER_FUNCTION_URL`ਲਈ ਹੈ, ਪਰ function ਦਾ ਨਾਮ `text-to-speech` ਦੀ ਥਾਂ ਹੋਵੇਗਾ `text-to-timer`.

1. ਖੋਲ੍ਹੋ `text_to_speech.h` header ਫਾਈਲ, ਅਤੇ ਹੇਠਾਂ ਦਿੱਤਾ method `public` ਦੇ ਭਾਗ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ `TextToSpeech` class:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. ਦੇ `convertTextToSpeech` method ਵਿੱਚ function app ਨੂੰ ਭੇਜਣ ਲਈ JSON ਬਣਾਉਣ ਵਾਸਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ਇਹ ਭਾਸ਼ਾ, ਆਵਾਜ਼ ਅਤੇ ਟੈਕਸਟ ਨੂੰ JSON ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਲਿਖਦਾ ਹੈ, ਫਿਰ ਇਸਨੂੰ string ਵਿੱਚ serialize ਕਰਦਾ ਹੈ।

1. ਇਸ ਦੇ ਹੇਠਾਂ, function app ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ਇਹ HTTPClient ਬਣਾਉਂਦਾ ਹੈ, ਫਿਰ JSON ਦਸਤਾਵੇਜ਼ ਦੀ ਵਰਤੋਂ ਕਰਕੇ text to speech HTTP trigger ਨੂੰ POST ਬੇਨਤੀ ਕਰਦਾ ਹੈ।

1. ਜੇ ਕਾਲ ਸਫਲ ਹੁੰਦੀ ਹੈ, ਤਾਂ function app ਕਾਲ ਤੋਂ ਵਾਪਸ ਆਇਆ ਕੱਚਾ binary ਡੇਟਾ SD ਕਾਰਡ ਦੀ ਫਾਈਲ ਵਿੱਚ stream ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਇਹ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ response ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ, ਅਤੇ ਜੇ ਇਹ 200 ਹੋਵੇ (ਸਫਲਤਾ), ਤਾਂ binary ਡੇਟਾ SD Card ਦੇ root ਵਿੱਚ ਸਥਿਤ ਇੱਕ ਫਾਈਲ ਵਿੱਚ stream ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਜਿਸਦਾ ਨਾਮ ਹੈ `SPEECH.WAV`.

1. ਇਸ method ਦੇ ਅੰਤ ਵਿੱਚ, HTTP ਕਨੈਕਸ਼ਨ ਬੰਦ ਕਰੋ:

    ```cpp
    httpClient.end();
    ```

1. ਬੋਲੇ ਜਾਣ ਵਾਲੇ ਟੈਕਸਟ ਨੂੰ ਹੁਣ ਆਡੀਓ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਵਿੱਚ `main.cpp` ਫਾਈਲ, ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਈਨ ਦੇ ਅੰਤ ਵਿੱਚ ਜੋੜੋ `say` ਟੈਕਸਟ ਨੂੰ ਬੋਲਣਯੋਗ ਆਡੀਓ ਵਿੱਚ ਬਦਲਣ ਵਾਲਾ ਫੰਕਸ਼ਨ:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### ਕੰਮ - ਆਪਣੇ Wio Terminal ਤੋਂ ਆਡੀਓ ਚਲਾਓ

**ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ**

## ਆਪਣੀ functions ਐਪ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰਨਾ

functions ਐਪ ਨੂੰ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਉਣ ਦਾ ਕਾਰਨ ਇਹ ਹੈ ਕਿ `librosa` Linux ਉੱਤੇ Pip ਪੈਕੇਜ ਇੱਕ ਅਜਿਹੀ ਲਾਇਬ੍ਰੇਰੀ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ ਜੋ ਮੂਲ ਰੂਪ ਵਿੱਚ ਇੰਸਟਾਲ ਨਹੀਂ ਹੁੰਦੀ, ਅਤੇ functions ਐਪ ਚਲਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਇਸਨੂੰ ਇੰਸਟਾਲ ਕਰਨਾ ਪਵੇਗਾ। Functions ਐਪਾਂ ਸਰਵਰਲੈੱਸ ਹੁੰਦੀਆਂ ਹਨ—ਇੱਥੇ ਅਜਿਹੇ ਸਰਵਰ ਨਹੀਂ ਹੁੰਦੇ ਜਿਨ੍ਹਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਤੁਸੀਂ ਖੁਦ ਕਰ ਸਕੋ, ਇਸ ਲਈ ਇਸ ਲਾਇਬ੍ਰੇਰੀ ਨੂੰ ਪਹਿਲਾਂ ਤੋਂ ਇੰਸਟਾਲ ਕਰਨ ਦਾ ਕੋਈ ਤਰੀਕਾ ਨਹੀਂ ਹੈ।

ਇਸ ਦੀ ਬਜਾਏ, ਆਪਣੀ functions ਐਪ ਨੂੰ Docker ਕੰਟੇਨਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਡਿਪਲੌਇ ਕਰਨਾ ਇਸਦਾ ਤਰੀਕਾ ਹੈ। ਜਦੋਂ ਵੀ ਤੁਹਾਡੀ functions ਐਪ ਦੀ ਨਵੀਂ ਇੰਸਟੈਂਸ ਸ਼ੁਰੂ ਕਰਨ ਦੀ ਲੋੜ ਪੈਂਦੀ ਹੈ, ਕਲਾਉਡ ਇਸ ਕੰਟੇਨਰ ਨੂੰ ਡਿਪਲੌਇ ਕਰਦਾ ਹੈ (ਜਿਵੇਂ ਕਿ ਮੰਗ ਉਪਲਬਧ ਸਰੋਤਾਂ ਤੋਂ ਵੱਧ ਹੋਣ 'ਤੇ, ਜਾਂ ਜੇ functions ਐਪ ਕੁਝ ਸਮੇਂ ਤੋਂ ਵਰਤੀ ਨਾ ਗਈ ਹੋਵੇ ਅਤੇ ਬੰਦ ਕਰ ਦਿੱਤੀ ਗਈ ਹੋਵੇ).

ਤੁਸੀਂ functions ਐਪ ਸੈੱਟ ਅੱਪ ਕਰਨ ਅਤੇ Docker ਰਾਹੀਂ ਡਿਪਲੌਇ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [Microsoft Docs ਉੱਤੇ ਕਸਟਮ ਕੰਟੇਨਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Linux ਉੱਤੇ ਫੰਕਸ਼ਨ ਬਣਾਉਣ ਬਾਰੇ ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

ਇਸਨੂੰ ਡਿਪਲੌਇ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਇਸ ਫੰਕਸ਼ਨ ਤੱਕ ਪਹੁੰਚ ਕਰਨ ਲਈ ਆਪਣੇ Wio Terminal ਕੋਡ ਨੂੰ ਬਦਲ ਸਕਦੇ ਹੋ:

1. Azure Functions ਸਰਟੀਫਿਕੇਟ ਜੋੜੋ `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. ਸਾਰੇ ਸ਼ਾਮਲਾਂ ਨੂੰ ਬਦਲੋ `<WiFiClient.h>` ਵਿੱਚ `<WiFiClientSecure.h>`.

1. ਸਾਰੇ `WiFiClient` ਖੇਤਰਾਂ ਨੂੰ ਬਦਲੋ `WiFiClientSecure`.

1. ਹਰ ਉਸ ਕਲਾਸ ਵਿੱਚ ਜਿਸ ਵਿੱਚ `WiFiClientSecure` ਖੇਤਰ ਹੋਵੇ, ਇੱਕ ਕੰਸਟਰਕਟਰ ਜੋੜੋ ਅਤੇ ਉਸ ਕੰਸਟਰਕਟਰ ਵਿੱਚ ਸਰਟੀਫਿਕੇਟ ਸੈੱਟ ਕਰੋ:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
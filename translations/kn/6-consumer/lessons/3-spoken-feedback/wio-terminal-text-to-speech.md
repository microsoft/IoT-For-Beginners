# ಪಠ್ಯದಿಂದ ಧ್ವನಿಗೆ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಧ್ವನಿಯ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಲು ನೀವು ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸುತ್ತೀರಿ.

## ಪಠ್ಯದಿಂದ ಧ್ವನಿಗೆ

ಧ್ವನಿಯನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸಲು ಹಿಂದಿನ ಪಾಠದಲ್ಲಿ ಬಳಸಿದ speech services SDK ಅನ್ನು ಪಠ್ಯವನ್ನು ಮತ್ತೆ ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಲು ಬಳಸಬಹುದು.

## ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಿರಿ

ಧ್ವನಿಯನ್ನು ವಿನಂತಿಸುವಾಗ, ಬಳಸಬೇಕಾದ ಧ್ವನಿಯನ್ನು ಒದಗಿಸಬೇಕು; ಏಕೆಂದರೆ ವಿವಿಧ ಧ್ವನಿಗಳನ್ನು ಬಳಸಿ ಮಾತನ್ನು ರಚಿಸಬಹುದು. ಪ್ರತಿಯೊಂದು ಭಾಷೆಯು ಹಲವು ಧ್ವನಿಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ. speech services SDK ಬಳಸಿ ಪ್ರತಿಯೊಂದು ಭಾಷೆಗೆ ಬೆಂಬಲಿತ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಬಹುದು. ಇಲ್ಲಿ ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳ ಮಿತಿಗಳು ಎದುರಾಗುತ್ತವೆ - ಪಠ್ಯದಿಂದ ಧ್ವನಿ ಸೇವೆಗಳು ಬೆಂಬಲಿಸುವ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯುವ ಕರೆ 77KB ಗಿಂತ ದೊಡ್ಡ JSON ಡಾಕ್ಯುಮೆಂಟ್ ಆಗಿದ್ದು, Wio Terminal ಅದನ್ನು ಸಂಸ್ಕರಿಸಲು ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ. ಈ ಬರಹವನ್ನು ಬರೆಯುವ ಸಮಯದಲ್ಲಿ, ಪೂರ್ಣ ಪಟ್ಟಿಯಲ್ಲಿ 215 ಧ್ವನಿಗಳಿವೆ; ಪ್ರತಿಯೊಂದನ್ನೂ ಈ ಕೆಳಗಿನಂತಹ JSON ಡಾಕ್ಯುಮೆಂಟ್‌ನಲ್ಲಿ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿದೆ:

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

ಈ JSON **Aria** ಧ್ವನಿಗೆ ಸಂಬಂಧಿಸಿದೆ. ಇದು ಹಲವು ಧ್ವನಿ ಶೈಲಿಗಳನ್ನು ಹೊಂದಿದೆ. ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸುವಾಗ ಅಗತ್ಯವಿರುವುದು shortname ಮಾತ್ರ, `en-US-AriaNeural`.

ನಿಮ್ಮ ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ನಲ್ಲಿ ಈ ಸಂಪೂರ್ಣ ಪಟ್ಟಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಡಿಕೋಡ್ ಮಾಡುವ ಬದಲು, ನೀವು ಬಳಸುತ್ತಿರುವ ಭಾಷೆಯ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಲು ಇನ್ನಷ್ಟು serverless ಕೋಡ್ ಬರೆಯಬೇಕು ಮತ್ತು ಅದನ್ನು ನಿಮ್ಮ Wio Terminal ನಿಂದ ಕರೆಯಬೇಕು. ನಂತರ ನಿಮ್ಮ ಕೋಡ್ ಪಟ್ಟಿಯಿಂದ ಸೂಕ್ತವಾದ ಧ್ವನಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಬಹುದು; ಉದಾಹರಣೆಗೆ, ಅದು ಕಂಡುಕೊಳ್ಳುವ ಮೊದಲ ಧ್ವನಿಯನ್ನು.

### ಕಾರ್ಯ - ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಲು serverless function ರಚಿಸಿ

1. ನಿಮ್ಮ `smart-timer-trigger` ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು VS Code ನಲ್ಲಿ ತೆರೆಯಿರಿ ಮತ್ತು virtual environment ಸಕ್ರಿಯವಾಗಿದೆಯೆಂದು ಖಚಿತಪಡಿಸಿಕೊಂಡು terminal ತೆರೆಯಿರಿ. ಇಲ್ಲದಿದ್ದರೆ, terminal ಅನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ರಚಿಸಿ.

1. ತೆರೆಯಿರಿ `local.settings.json` ಫೈಲ್ ಮತ್ತು speech API ಕೀ ಹಾಗೂ ಸ್ಥಳಕ್ಕೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಸೇರಿಸಿ:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<key>` ನಿಮ್ಮ speech service ಸಂಪನ್ಮೂಲದ API ಕೀಯಿಂದ. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<location>` ನೀವು speech service ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸುವಾಗ ಬಳಸಿದ ಸ್ಥಳದಿಂದ.

1. ಈ ಆ್ಯಪ್‌ಗೆ ಹೊಸ HTTP trigger ಸೇರಿಸಿ; ಅದಕ್ಕೆ ಈ ಹೆಸರಿಡಿ `get-voices` functions app ಪ್ರಾಜೆಕ್ಟ್‌ನ ಮೂಲ ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ VS Code terminal ನಿಂದ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    ಇದು ಈ ಹೆಸರಿನ HTTP trigger ರಚಿಸುತ್ತದೆ `get-voices`.

1. ಇದರ ವಿಷಯಗಳನ್ನು ಬದಲಾಯಿಸಿ `__init__.py` ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ ಫೈಲ್ `get-voices` ಕೆಳಗಿನವುಗಳಿಂದ:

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

    ಈ ಕೋಡ್ ಧ್ವನಿಗಳನ್ನು ಪಡೆಯಲು endpoint ಗೆ HTTP ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸುತ್ತದೆ. ಧ್ವನಿಗಳ ಈ ಪಟ್ಟಿಯು ಎಲ್ಲ ಭಾಷೆಗಳ ಧ್ವನಿಗಳನ್ನು ಒಳಗೊಂಡಿರುವ ದೊಡ್ಡ JSON ಬ್ಲಾಕ್ ಆಗಿದೆ. ಆದ್ದರಿಂದ, ವಿನಂತಿಯ body ಯಲ್ಲಿ ಕಳುಹಿಸಿದ ಭಾಷೆಯ ಧ್ವನಿಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ, ನಂತರ shortname ಅನ್ನು ಹೊರತೆಗೆದು JSON ಪಟ್ಟಿಯಾಗಿ ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ. ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಲು shortname ಮೌಲ್ಯವೇ ಅಗತ್ಯವಿರುವುದರಿಂದ, ಈ ಮೌಲ್ಯವನ್ನು ಮಾತ್ರ ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. ನಿಮ್ಮ function app ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸಿ. ನಂತರ ನಿಮ್ಮ `text-to-timer` HTTP trigger ಅನ್ನು ಪರೀಕ್ಷಿಸಿದ ರೀತಿಯಲ್ಲೇ, curl ನಂತಹ ಸಾಧನ ಬಳಸಿ ಇದನ್ನು ಕರೆಯಬಹುದು. ನಿಮ್ಮ ಭಾಷೆಯನ್ನು JSON body ಆಗಿ ಕಳುಹಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ:

    ```json
    {
        "language":"<language>"
    }
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<language>` ನಿಮ್ಮ ಭಾಷೆಯಿಂದ, ಉದಾಹರಣೆಗೆ `en-GB`, ಅಥವಾ `zh-CN`.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

### ಕಾರ್ಯ - ನಿಮ್ಮ Wio Terminal ನಿಂದ ಧ್ವನಿಯನ್ನು ಪಡೆಯಿರಿ

1. ತೆರೆಯಿರಿ `smart-timer` ಅದು ಈಗಾಗಲೇ ತೆರೆದಿಲ್ಲದಿದ್ದರೆ VS Code ನಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್.

1. ತೆರೆಯಿರಿ `config.h` header ಫೈಲ್ ಮತ್ತು ನಿಮ್ಮ function app ಗಾಗಿ URL ಸೇರಿಸಿ:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<URL>` ಇದರ URL ನಿಂದ `get-voices` ನಿಮ್ಮ function app ನಲ್ಲಿರುವ HTTP trigger. ಇದು ಈ ಮೌಲ್ಯಕ್ಕೆ ಸಮಾನವಾಗಿರುತ್ತದೆ `TEXT_TO_TIMER_FUNCTION_URL`, ಆದರೆ function ಹೆಸರಿನ ಬದಲು `get-voices` ಇರುತ್ತದೆ `text-to-timer`.

1. ಹೊಸ ಫೈಲ್ ರಚಿಸಿ `src` ಫೋಲ್ಡರ್‌ಗೆ, ಅದಕ್ಕೆ ಈ ಹೆಸರಿಡಿ `text_to_speech.h`. ಪಠ್ಯದಿಂದ ಧ್ವನಿಗೆ ಪರಿವರ್ತಿಸುವ class ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.

1. ಹೊಸ `text_to_speech.h` ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗಕ್ಕೆ ಈ include ನಿರ್ದೇಶನಗಳನ್ನು ಸೇರಿಸಿ:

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

1. ಇದರ ಕೆಳಗೆ ಈ ಕೋಡ್ ಸೇರಿಸಿ; ಇದು `TextToSpeech` class ಅನ್ನು ಘೋಷಿಸುವುದರ ಜೊತೆಗೆ, ಅಪ್ಲಿಕೇಶನ್‌ನ ಉಳಿದ ಭಾಗದಲ್ಲಿ ಬಳಸಬಹುದಾದ ಒಂದು instance ಅನ್ನು ರಚಿಸುತ್ತದೆ:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. ನಿಮ್ಮ functions app ಅನ್ನು ಕರೆಯಲು, WiFi client ಅನ್ನು ಘೋಷಿಸಬೇಕು. ಇದನ್ನು ಸೇರಿಸಿ `private` class ನ ವಿಭಾಗ:

    ```cpp
    WiFiClient _client;
    ```

1. ಇದರಲ್ಲಿ `private` ವಿಭಾಗ, ಆಯ್ಕೆಮಾಡಿದ ಧ್ವನಿಗಾಗಿ ಒಂದು field ಸೇರಿಸಿ:

    ```cpp
    String _voice;
    ```

1. ಇದಕ್ಕೆ `public` ವಿಭಾಗ, ಒಂದು `init` ಮೊದಲ ಧ್ವನಿಯನ್ನು ಪಡೆಯುವ function ಸೇರಿಸಿ:

    ```cpp
    void init()
    {
    }
    ```

1. ಧ್ವನಿಗಳನ್ನು ಪಡೆಯಲು, ಭಾಷೆಯೊಂದಿಗಿನ JSON ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು function app ಗೆ ಕಳುಹಿಸಬೇಕು. ಇದಕ್ಕೆ ಈ ಕೋಡ್ ಸೇರಿಸಿ `init` ಈ JSON ಡಾಕ್ಯುಮೆಂಟ್ ರಚಿಸಲು function:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. ಮುಂದೆ ಒಂದು `HTTPClient`ರಚಿಸಿ, ನಂತರ ಅದನ್ನು ಬಳಸಿ JSON ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು POST ಮಾಡುವ ಮೂಲಕ ಧ್ವನಿಗಳನ್ನು ಪಡೆಯಲು functions app ಅನ್ನು ಕರೆಮಾಡಿ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ಇದರ ಕೆಳಗೆ, ಪ್ರತಿಕ್ರಿಯೆ ಕೋಡ್ ಪರಿಶೀಲಿಸುವ ಕೋಡ್ ಸೇರಿಸಿ; ಅದು 200 ಆಗಿದ್ದರೆ (ಯಶಸ್ಸು), ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಹೊರತೆಗೆದು, ಪಟ್ಟಿಯಿಂದ ಮೊದಲನೆಯದನ್ನು ಪಡೆಯಿರಿ:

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

1. ಇದರ ನಂತರ, HTTP client ಸಂಪರ್ಕವನ್ನು ಮುಚ್ಚಿ:

    ```cpp
    httpClient.end();
    ```

1. ತೆರೆಯಿರಿ `main.cpp` ಫೈಲ್ ಮತ್ತು ಈ ಹೊಸ header ಫೈಲ್ ಸೇರಿಸಲು ಅದರ ಮೇಲ್ಭಾಗಕ್ಕೆ ಈ include ನಿರ್ದೇಶನ ಸೇರಿಸಿ:

    ```cpp
    #include "text_to_speech.h"
    ```

1. ಇದರಲ್ಲಿ `setup` function, ಇದಕ್ಕೆ ಕರೆಯ ನಂತರ `speechToText.init();`, ಪ್ರಾರಂಭಿಸಲು ಈ ಕೆಳಗಿನವುಗಳನ್ನು ಸೇರಿಸಿ `TextToSpeech` class:

    ```cpp
    textToSpeech.init();
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು build ಮಾಡಿ, ನಿಮ್ಮ Wio Terminal ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು serial monitor ಮೂಲಕ ಪರೀಕ್ಷಿಸಿ. ನಿಮ್ಮ function app ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

    function app ನಿಂದ ಹಿಂತಿರುಗಿಸಲಾದ ಲಭ್ಯವಿರುವ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯ ಜೊತೆಗೆ ಆಯ್ಕೆಮಾಡಿದ ಧ್ವನಿಯನ್ನೂ ನೀವು ನೋಡುತ್ತೀರಿ.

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

## ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಿ

ಬಳಸಲು ಧ್ವನಿ ಸಿಕ್ಕಿದ ನಂತರ, ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಲು ಅದನ್ನು ಬಳಸಬಹುದು. ಧ್ವನಿಗಳನ್ನು ಬಳಸುವಾಗ ಇರುವ ಅದೇ ಮೆಮೊರಿ ಮಿತಿಗಳು ಮಾತನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸುವಾಗಲೂ ಅನ್ವಯಿಸುತ್ತವೆ. ಆದ್ದರಿಂದ, ReSpeaker ಮೂಲಕ ಪ್ಲೇ ಮಾಡಲು ಸಿದ್ಧವಾಗಿರುವ ಧ್ವನಿಯನ್ನು SD ಕಾರ್ಡ್‌ಗೆ ಬರೆಯಬೇಕು.

> 💁 ಈ ಪ್ರಾಜೆಕ್ಟ್‌ನ ಹಿಂದಿನ ಪಾಠಗಳಲ್ಲಿ, ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಸೆರೆಹಿಡಿದ ಮಾತನ್ನು ಸಂಗ್ರಹಿಸಲು ನೀವು flash memory ಬಳಸಿದ್ದೀರಿ. ಈ ಪಾಠದಲ್ಲಿ SD ಕಾರ್ಡ್ ಬಳಸಲಾಗಿದೆ; Seeed ಆಡಿಯೊ ಲೈಬ್ರರಿಗಳನ್ನು ಬಳಸಿ ಅದರಿಂದ ಆಡಿಯೊ ಪ್ಲೇ ಮಾಡುವುದು ಸುಲಭ.

ಪರಿಗಣಿಸಬೇಕಾದ ಇನ್ನೊಂದು ಮಿತಿಯೂ ಇದೆ: speech service ನಿಂದ ಲಭ್ಯವಾಗುವ ಆಡಿಯೊ ಡೇಟಾ ಮತ್ತು Wio Terminal ಬೆಂಬಲಿಸುವ ಸ್ವರೂಪಗಳು. ಸಾಮಾನ್ಯ ಕಂಪ್ಯೂಟರ್‌ಗಳಿಗಿಂತ ಭಿನ್ನವಾಗಿ, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳ ಆಡಿಯೊ ಲೈಬ್ರರಿಗಳು ಬೆಂಬಲಿಸುವ ಆಡಿಯೊ ಸ್ವರೂಪಗಳು ಬಹಳ ಸೀಮಿತವಾಗಿರಬಹುದು. ಉದಾಹರಣೆಗೆ, ReSpeaker ಮೂಲಕ ಧ್ವನಿ ಪ್ಲೇ ಮಾಡಬಲ್ಲ Seeed Arduino Audio library, 44.1KHz ಮಾದರಿ ದರದ ಆಡಿಯೊವನ್ನು ಮಾತ್ರ ಬೆಂಬಲಿಸುತ್ತದೆ. Azure speech services ಹಲವು ಸ್ವರೂಪಗಳಲ್ಲಿ ಆಡಿಯೊ ಒದಗಿಸಬಲ್ಲದು, ಆದರೆ ಅವುಗಳಲ್ಲಿ ಯಾವುದೂ ಈ ಮಾದರಿ ದರವನ್ನು ಬಳಸುವುದಿಲ್ಲ; ಅವು 8KHz, 16KHz, 24KHz ಮತ್ತು 48KHz ಅನ್ನು ಮಾತ್ರ ಒದಗಿಸುತ್ತವೆ. ಇದರರ್ಥ ಆಡಿಯೊವನ್ನು 44.1KHz ಗೆ ಮರು-ಮಾದರಿಗೊಳಿಸಬೇಕು. ಇದಕ್ಕೆ Wio Terminal ಹೊಂದಿರುವುದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಸಂಪನ್ಮೂಲಗಳು, ವಿಶೇಷವಾಗಿ ಮೆಮೊರಿ, ಬೇಕಾಗುತ್ತದೆ.

ಈ ರೀತಿಯಾಗಿ ಡೇಟಾವನ್ನು ನಿರ್ವಹಿಸಬೇಕಾದಾಗ, ವಿಶೇಷವಾಗಿ ವೆಬ್ ಕರೆಯ ಮೂಲಕ ಡೇಟಾವನ್ನು ಪಡೆದಿದ್ದರೆ, ಸಾಮಾನ್ಯವಾಗಿ serverless ಕೋಡ್ ಬಳಸುವುದು ಉತ್ತಮ. Wio Terminal, ಪರಿವರ್ತಿಸಬೇಕಾದ ಪಠ್ಯವನ್ನು ಕಳುಹಿಸಿ serverless function ಅನ್ನು ಕರೆಯಬಹುದು. ಆ serverless function ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಲು speech service ಅನ್ನು ಕರೆಯುವುದರ ಜೊತೆಗೆ, ಆಡಿಯೊವನ್ನು ಅಗತ್ಯವಿರುವ ಮಾದರಿ ದರಕ್ಕೆ ಮರು-ಮಾದರಿಗೊಳಿಸಬಹುದು. ನಂತರ Wio Terminal ಗೆ ಅಗತ್ಯವಿರುವ ರೂಪದಲ್ಲಿ ಆಡಿಯೊವನ್ನು ಹಿಂತಿರುಗಿಸಬಹುದು; ಅದನ್ನು SD ಕಾರ್ಡ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ ReSpeaker ಮೂಲಕ ಪ್ಲೇ ಮಾಡಬಹುದು.

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಲು serverless function ರಚಿಸಿ

1. ನಿಮ್ಮ `smart-timer-trigger` ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು VS Code ನಲ್ಲಿ ತೆರೆಯಿರಿ ಮತ್ತು virtual environment ಸಕ್ರಿಯವಾಗಿದೆಯೆಂದು ಖಚಿತಪಡಿಸಿಕೊಂಡು terminal ತೆರೆಯಿರಿ. ಇಲ್ಲದಿದ್ದರೆ, terminal ಅನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ರಚಿಸಿ.

1. ಈ ಆ್ಯಪ್‌ಗೆ ಹೊಸ HTTP trigger ಸೇರಿಸಿ; ಅದಕ್ಕೆ ಈ ಹೆಸರಿಡಿ `text-to-speech` functions app ಪ್ರಾಜೆಕ್ಟ್‌ನ ಮೂಲ ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ VS Code terminal ನಿಂದ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    ಇದು ಈ ಹೆಸರಿನ HTTP trigger ರಚಿಸುತ್ತದೆ `text-to-speech`.

1. ಇದು [librosa](https://librosa.org) Pip ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ ಆಡಿಯೊವನ್ನು ಮರು-ಮಾದರಿಗೊಳಿಸುವ functions ಇವೆ; ಆದ್ದರಿಂದ ಇದನ್ನು `requirements.txt` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ:

    ```sh
    librosa
    ```

    ಇದನ್ನು ಸೇರಿಸಿದ ನಂತರ, VS Code terminal ನಿಂದ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ Pip ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಿ:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ ನೀವು Raspberry Pi OS ಸೇರಿದಂತೆ Linux ಬಳಸುತ್ತಿದ್ದರೆ, ಸ್ಥಾಪಿಸಬೇಕಾಗಬಹುದು `libsndfile` ಕೆಳಗಿನ ಆಜ್ಞೆಯೊಂದಿಗೆ:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಲು, speech API ಕೀಯನ್ನು ನೇರವಾಗಿ ಬಳಸಲಾಗುವುದಿಲ್ಲ. ಬದಲಾಗಿ, ಪ್ರವೇಶ ಟೋಕನ್ ವಿನಂತಿಯನ್ನು ದೃಢೀಕರಿಸಲು API ಕೀಯನ್ನು ಬಳಸಿ ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯಬೇಕು. ಇದನ್ನು ತೆರೆಯಿರಿ `__init__.py` ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ ಫೈಲ್ `text-to-speech` ಮತ್ತು ಅದರಲ್ಲಿರುವ ಎಲ್ಲಾ ಕೋಡ್ ಅನ್ನು ಕೆಳಗಿನವುಗಳಿಂದ ಬದಲಾಯಿಸಿ:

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

    ಇದು ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಂದ ಓದಲಾಗುವ ಸ್ಥಳ ಮತ್ತು speech ಕೀಗಾಗಿ constants ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ನಂತರ ಅದು `get_access_token` speech service ಗಾಗಿ ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯುವ function ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.

1. ಈ ಕೋಡ್‌ನ ಕೆಳಗೆ, ಕೆಳಗಿನವುಗಳನ್ನು ಸೇರಿಸಿ:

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

    ಇದು ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸುವ HTTP trigger ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ವಿನಂತಿಗೆ ಹೊಂದಿಸಿರುವ JSON body ಯಿಂದ ಪರಿವರ್ತಿಸಬೇಕಾದ ಪಠ್ಯ, ಭಾಷೆ ಮತ್ತು ಧ್ವನಿಯನ್ನು ಹೊರತೆಗೆಯುತ್ತದೆ. ಮಾತನ್ನು ವಿನಂತಿಸಲು ಕೆಲವು SSML ರಚಿಸಿ, ನಂತರ ಪ್ರವೇಶ ಟೋಕನ್ ಬಳಸಿ ದೃಢೀಕರಿಸುತ್ತಾ ಸಂಬಂಧಿತ REST API ಅನ್ನು ಕರೆಯುತ್ತದೆ. ಈ REST API ಕರೆಯು ಆಡಿಯೊವನ್ನು 16-bit, 48KHz mono WAV ಫೈಲ್ ಆಗಿ ಎನ್‌ಕೋಡ್ ಮಾಡಿ ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ಇದನ್ನು ಇದರ ಮೌಲ್ಯದಿಂದ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ `playback_format`, ಇದನ್ನು REST API ಕರೆಯೊಂದಿಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. ನಿಮ್ಮ function app ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸಿ ಅಥವಾ cloud ಗೆ ನಿಯೋಜಿಸಿ. ನಂತರ ನಿಮ್ಮ `text-to-timer` HTTP trigger ಅನ್ನು ಪರೀಕ್ಷಿಸಿದ ರೀತಿಯಲ್ಲೇ, curl ನಂತಹ ಸಾಧನ ಬಳಸಿ ಇದನ್ನು ಕರೆಯಬಹುದು. ಭಾಷೆ, ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯವನ್ನು JSON body ಆಗಿ ಕಳುಹಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<language>` ನಿಮ್ಮ ಭಾಷೆಯಿಂದ, ಉದಾಹರಣೆಗೆ `en-GB`, ಅಥವಾ `zh-CN`. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<voice>` ನೀವು ಬಳಸಲು ಬಯಸುವ ಧ್ವನಿಯಿಂದ. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<text>` ನೀವು ಧ್ವನಿಯಾಗಿ ಪರಿವರ್ತಿಸಲು ಬಯಸುವ ಪಠ್ಯದಿಂದ. ಔಟ್‌ಪುಟ್ ಅನ್ನು ಫೈಲ್‌ಗೆ ಉಳಿಸಿ, WAV ಫೈಲ್‌ಗಳನ್ನು ಪ್ಲೇ ಮಾಡಬಲ್ಲ ಯಾವುದೇ ಆಡಿಯೊ ಪ್ಲೇಯರ್‌ನಲ್ಲಿ ಪ್ಲೇ ಮಾಡಬಹುದು.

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

    ಇದು ಆಡಿಯೊವನ್ನು ಇಲ್ಲಿ ಉಳಿಸುತ್ತದೆ `hello.wav` ಪ್ರಸ್ತುತ ಡೈರೆಕ್ಟರಿಯಲ್ಲಿ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

### ಕಾರ್ಯ - ನಿಮ್ಮ Wio Terminal ನಿಂದ ಮಾತನ್ನು ಪಡೆಯಿರಿ

1. ತೆರೆಯಿರಿ `smart-timer` ಅದು ಈಗಾಗಲೇ ತೆರೆದಿಲ್ಲದಿದ್ದರೆ VS Code ನಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್.

1. ತೆರೆಯಿರಿ `config.h` header ಫೈಲ್ ಮತ್ತು ನಿಮ್ಮ function app ಗಾಗಿ URL ಸೇರಿಸಿ:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<URL>` ಇದರ URL ನಿಂದ `text-to-speech` ನಿಮ್ಮ function app ನಲ್ಲಿರುವ HTTP trigger. ಇದು ಈ ಮೌಲ್ಯಕ್ಕೆ ಸಮಾನವಾಗಿರುತ್ತದೆ `TEXT_TO_TIMER_FUNCTION_URL`, ಆದರೆ function ಹೆಸರಿನ ಬದಲು `text-to-speech` ಇರುತ್ತದೆ `text-to-timer`.

1. ತೆರೆಯಿರಿ `text_to_speech.h` header ಫೈಲ್ ಮತ್ತು ಈ ಕೆಳಗಿನ method ಅನ್ನು ಸೇರಿಸಿ `public` ವಿಭಾಗ `TextToSpeech` class ನ:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. ಇದಕ್ಕೆ `convertTextToSpeech` method, function app ಗೆ ಕಳುಹಿಸಬೇಕಾದ JSON ರಚಿಸಲು ಈ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ಇದು ಭಾಷೆ, ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯವನ್ನು JSON ಡಾಕ್ಯುಮೆಂಟ್‌ಗೆ ಬರೆಯುತ್ತದೆ, ನಂತರ ಅದನ್ನು string ಆಗಿ serialize ಮಾಡುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, function app ಅನ್ನು ಕರೆಯಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ಇದು HTTPClient ಅನ್ನು ರಚಿಸುತ್ತದೆ, ನಂತರ JSON ಡಾಕ್ಯುಮೆಂಟ್ ಬಳಸಿ ಪಠ್ಯದಿಂದ ಧ್ವನಿಗೆ ಪರಿವರ್ತಿಸುವ HTTP trigger ಗೆ POST ವಿನಂತಿ ಮಾಡುತ್ತದೆ.

1. ಕರೆ ಯಶಸ್ವಿಯಾದರೆ, function app ಕರೆಯಿಂದ ಹಿಂತಿರುಗಿಸಲಾದ ಮೂಲ ಬೈನರಿ ಡೇಟಾವನ್ನು SD ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಫೈಲ್‌ಗೆ stream ಮಾಡಬಹುದು. ಇದನ್ನು ಮಾಡಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ; ಅದು 200 ಆಗಿದ್ದರೆ (ಯಶಸ್ಸು), ಬೈನರಿ ಡೇಟಾವನ್ನು SD ಕಾರ್ಡ್‌ನ ಮೂಲದಲ್ಲಿರುವ ಈ ಹೆಸರಿನ ಫೈಲ್‌ಗೆ stream ಮಾಡಲಾಗುತ್ತದೆ `SPEECH.WAV`.

1. ಈ method ನ ಕೊನೆಯಲ್ಲಿ, HTTP ಸಂಪರ್ಕವನ್ನು ಮುಚ್ಚಿ:

    ```cpp
    httpClient.end();
    ```

1. ಮಾತನಾಡಬೇಕಾದ ಪಠ್ಯವನ್ನು ಈಗ ಆಡಿಯೊಗೆ ಪರಿವರ್ತಿಸಬಹುದು. `main.cpp` ಫೈಲ್‌ನಲ್ಲಿ, ಪಠ್ಯವನ್ನು ಆಡಿಯೊಗೆ ಪರಿವರ್ತಿಸುವ `say` ಕಾರ್ಯದ ಕೊನೆಯಲ್ಲಿ ಈ ಕೆಳಗಿನ ಸಾಲನ್ನು ಸೇರಿಸಿ:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### ಕಾರ್ಯ — ನಿಮ್ಮ Wio Terminal‌ನಿಂದ ಆಡಿಯೊ ಪ್ಲೇ ಮಾಡುವುದು

**ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ**

## ನಿಮ್ಮ functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸುವುದು

functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸುವುದಕ್ಕೆ ಕಾರಣವೆಂದರೆ `librosa` Linux‌ನಲ್ಲಿನ Pip ಪ್ಯಾಕೇಜ್ ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಸ್ಥಾಪಿಸದಿರುವ ಲೈಬ್ರರಿಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ. functions ಅಪ್ಲಿಕೇಶನ್ ಚಲಾಯಿಸುವ ಮೊದಲು ಆ ಲೈಬ್ರರಿಯನ್ನು ಸ್ಥಾಪಿಸಬೇಕಾಗುತ್ತದೆ. Functions ಅಪ್ಲಿಕೇಶನ್‌ಗಳು ಸರ್ವರ್‌ರಹಿತವಾಗಿವೆ — ನೀವು ಸ್ವತಃ ನಿರ್ವಹಿಸಬಹುದಾದ ಸರ್ವರ್‌ಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಲೈಬ್ರರಿಯನ್ನು ಮೊದಲೇ ಸ್ಥಾಪಿಸಲು ಯಾವುದೇ ಮಾರ್ಗವಿಲ್ಲ.

ಬದಲಿಗೆ Docker container ಬಳಸಿ ನಿಮ್ಮ functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ನಿಯೋಜಿಸುವ ಮೂಲಕ ಇದನ್ನು ಮಾಡಬಹುದು. ನಿಮ್ಮ functions ಅಪ್ಲಿಕೇಶನ್‌ನ ಹೊಸ ನಿದರ್ಶನವನ್ನು ಪ್ರಾರಂಭಿಸಬೇಕಾದಾಗಲೆಲ್ಲಾ ಕ್ಲೌಡ್ ಈ container ಅನ್ನು ನಿಯೋಜಿಸುತ್ತದೆ (ಉದಾಹರಣೆಗೆ, ಬೇಡಿಕೆಯು ಲಭ್ಯವಿರುವ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಮೀರಿದಾಗ ಅಥವಾ functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಸ್ವಲ್ಪ ಸಮಯ ಬಳಸದೆ ಇದ್ದು ಮುಚ್ಚಿದಾಗ).

functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಹೊಂದಿಸಿ Docker ಮೂಲಕ ನಿಯೋಜಿಸುವ ಸೂಚನೆಗಳನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು: [Microsoft Docs‌ನ Linux‌ನಲ್ಲಿ custom container ಬಳಸಿ function ರಚಿಸುವ ದಸ್ತಾವೇಜು](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

ಇದನ್ನು ನಿಯೋಜಿಸಿದ ನಂತರ, ಈ function ಅನ್ನು ಪ್ರವೇಶಿಸಲು ನಿಮ್ಮ Wio Terminal ಕೋಡ್ ಅನ್ನು ಬದಲಾಯಿಸಬಹುದು:

1. Azure Functions ಪ್ರಮಾಣಪತ್ರವನ್ನು ಸೇರಿಸಿ `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. ಇವುಗಳ ಎಲ್ಲಾ include ನಿರ್ದೇಶನಗಳನ್ನು ಬದಲಾಯಿಸಿ `<WiFiClient.h>` ಇದಕ್ಕೆ `<WiFiClientSecure.h>`.

1. ಎಲ್ಲಾ `WiFiClient` ಕ್ಷೇತ್ರಗಳನ್ನು `WiFiClientSecure`.

1. ಒಂದು `WiFiClientSecure` ಕ್ಷೇತ್ರವಿರುವ ಪ್ರತಿಯೊಂದು ವರ್ಗದಲ್ಲೂ, constructor ಸೇರಿಸಿ ಮತ್ತು ಆ constructor‌ನಲ್ಲಿ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಹೊಂದಿಸಿ:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റൽ - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, സംസാരിച്ചുള്ള പ്രതികരണം നൽകുന്നതിനായി നിങ്ങൾ ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റും.

## ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റൽ

സംസാരത്തെ ടെക്സ്റ്റാക്കി മാറ്റാൻ കഴിഞ്ഞ പാഠത്തിൽ ഉപയോഗിച്ച speech services SDK, ടെക്സ്റ്റിനെ വീണ്ടും ശബ്ദമാക്കി മാറ്റാനും ഉപയോഗിക്കാം.

## ശബ്ദങ്ങളുടെ പട്ടിക നേടുക

സംസാരശബ്ദം അഭ്യർത്ഥിക്കുമ്പോൾ, ഉപയോഗിക്കേണ്ട ശബ്ദം നൽകേണ്ടതുണ്ട്; കാരണം പലവിധ ശബ്ദങ്ങൾ ഉപയോഗിച്ച് സംസാരശബ്ദം സൃഷ്ടിക്കാനാകും. ഓരോ ഭാഷയും വ്യത്യസ്ത ശബ്ദങ്ങളുടെ ഒരു നിര പിന്തുണയ്ക്കുന്നു. ഓരോ ഭാഷയ്ക്കും പിന്തുണയ്ക്കുന്ന ശബ്ദങ്ങളുടെ പട്ടിക speech services SDK-യിൽ നിന്ന് ലഭിക്കും. മൈക്രോകൺട്രോളറുകളുടെ പരിമിതികൾ ഇവിടെ പ്രശ്നമാകുന്നു — text to speech സേവനങ്ങൾ പിന്തുണയ്ക്കുന്ന ശബ്ദങ്ങളുടെ പട്ടിക നേടാനുള്ള അഭ്യർത്ഥനയ്ക്ക് 77KB-യിൽ കൂടുതലുള്ള JSON പ്രമാണം ലഭിക്കും; Wio Terminal-ന് ഇത് പ്രോസസ്സ് ചെയ്യാൻ കഴിയാത്തത്ര വലുതാണ്. എഴുതുന്ന സമയത്ത്, പൂർണ്ണ പട്ടികയിൽ 215 ശബ്ദങ്ങളുണ്ട്; ഓരോന്നും താഴെ കാണുന്നതുപോലുള്ള JSON പ്രമാണത്തിലാണ് നിർവചിച്ചിരിക്കുന്നത്:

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

ഈ JSON **Aria** ശബ്ദത്തിനുള്ളതാണ്; ഇതിന് ഒന്നിലധികം ശബ്ദശൈലികളുണ്ട്. ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റുമ്പോൾ ആവശ്യമായത് shortname മാത്രമാണ്, `en-US-AriaNeural`.

ഈ മുഴുവൻ പട്ടികയും മൈക്രോകൺട്രോളറിൽ ഡൗൺലോഡ് ചെയ്ത് ഡീകോഡ് ചെയ്യുന്നതിനുപകരം, നിങ്ങൾ ഉപയോഗിക്കുന്ന ഭാഷയ്ക്കുള്ള ശബ്ദങ്ങളുടെ പട്ടിക വീണ്ടെടുക്കാൻ കൂടുതൽ serverless കോഡ് എഴുതുകയും Wio Terminal-ൽ നിന്ന് അത് വിളിക്കുകയും വേണം. തുടർന്ന് നിങ്ങളുടെ കോഡിന് പട്ടികയിൽ നിന്ന് അനുയോജ്യമായ ശബ്ദം തിരഞ്ഞെടുക്കാം; ഉദാഹരണത്തിന്, ആദ്യം ലഭിക്കുന്ന ശബ്ദം.

### ടാസ്‌ക് - ശബ്ദങ്ങളുടെ പട്ടിക ലഭ്യമാക്കാൻ serverless ഫംഗ്ഷൻ സൃഷ്ടിക്കുക

1. നിങ്ങളുടെ `smart-timer-trigger` പ്രോജക്റ്റ് VS Code-ൽ തുറക്കുക; virtual environment സജീവമാണെന്ന് ഉറപ്പാക്കി ടെർമിനൽ തുറക്കുക. സജീവമല്ലെങ്കിൽ, ടെർമിനൽ അടച്ച് വീണ്ടും സൃഷ്ടിക്കുക.

1. തുറന്ന് `local.settings.json` ഫയലിൽ speech API കീയ്ക്കും ലൊക്കേഷനും വേണ്ട ക്രമീകരണങ്ങൾ ചേർക്കുക:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    മാറ്റിസ്ഥാപിക്കുക `<key>` നിങ്ങളുടെ speech service റിസോഴ്‌സിനുള്ള API കീ ഉപയോഗിച്ച്. മാറ്റിസ്ഥാപിക്കുക `<location>` speech service റിസോഴ്‌സ് സൃഷ്ടിക്കുമ്പോൾ നിങ്ങൾ ഉപയോഗിച്ച ലൊക്കേഷൻ ഉപയോഗിച്ച്.

1. ഈ ആപ്പിലേക്ക് എന്ന പേരിൽ ഒരു പുതിയ HTTP trigger ചേർക്കുക `get-voices` functions ആപ്പ് പ്രോജക്റ്റിന്റെ റൂട്ട് ഫോൾഡറിലുള്ള VS Code ടെർമിനലിൽ നിന്ന് താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിച്ച്:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    ഇത് എന്ന പേരിലുള്ള ഒരു HTTP trigger സൃഷ്ടിക്കും `get-voices`.

1. ഇതിലെ ഉള്ളടക്കം മാറ്റിസ്ഥാപിക്കുക `__init__.py` ഫയൽ `get-voices` ഫോൾഡറിലുള്ളതിൽ താഴെക്കൊടുത്തിരിക്കുന്നത് ചേർക്കുക:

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

    ഈ കോഡ് ശബ്ദങ്ങൾ ലഭിക്കാൻ endpoint-ലേക്ക് HTTP അഭ്യർത്ഥന അയയ്ക്കുന്നു. എല്ലാ ഭാഷകളിലെയും ശബ്ദങ്ങൾ ഉൾപ്പെടുന്നതിനാൽ, ഈ ശബ്ദപ്പട്ടിക വലിയൊരു JSON ബ്ലോക്കാണ്. അതിനാൽ അഭ്യർത്ഥനയുടെ body-യിൽ നൽകിയ ഭാഷയ്ക്കുള്ള ശബ്ദങ്ങൾ മാത്രം തിരഞ്ഞെടുത്ത്, തുടർന്ന് shortname എടുത്ത് JSON പട്ടികയായി തിരിച്ചുനൽകുന്നു. ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റാൻ ആവശ്യമായ മൂല്യം shortname ആയതിനാൽ, ഈ മൂല്യം മാത്രമാണ് തിരികെ നൽകുന്നത്.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പ് പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കുക. തുടർന്ന് നിങ്ങളുടെ `text-to-timer` HTTP trigger പരിശോധിച്ച അതേ രീതിയിൽ curl പോലുള്ള ഉപകരണം ഉപയോഗിച്ച് ഇതിനെ വിളിക്കാം. ഭാഷ JSON body ആയി നൽകുന്നുവെന്ന് ഉറപ്പാക്കുക:

    ```json
    {
        "language":"<language>"
    }
    ```

    മാറ്റിസ്ഥാപിക്കുക `<language>` നിങ്ങളുടെ ഭാഷ ഉപയോഗിച്ച്; ഉദാഹരണത്തിന് `en-GB`, അല്ലെങ്കിൽ `zh-CN`.

> 💁 ഈ കോഡ് ഇവിടെ കണ്ടെത്താം: [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ഫോൾഡറിൽ.

### ടാസ്‌ക് - നിങ്ങളുടെ Wio Terminal-ൽ നിന്ന് ശബ്ദം വീണ്ടെടുക്കുക

1. തുറക്കുക `smart-timer` പ്രോജക്റ്റ് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ VS Code-ൽ തുറക്കുക.

1. തുറക്കുക `config.h` header ഫയൽ തുറന്ന് നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിന്റെ URL ചേർക്കുക:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    മാറ്റിസ്ഥാപിക്കുക `<URL>` നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിലെ `get-voices` HTTP trigger-ന്റെ URL ഉപയോഗിച്ച്. ഇത് `TEXT_TO_TIMER_FUNCTION_URL`എന്നതിന്റെ മൂല്യത്തിന് തുല്യമായിരിക്കും; എന്നാൽ ഫംഗ്ഷന്റെ പേര് `get-voices` എന്നതിനുപകരം ആയിരിക്കും `text-to-timer`.

1. ഇതിൽ ഒരു പുതിയ ഫയൽ സൃഷ്ടിക്കുക `src` എന്ന പേരിലുള്ള `text_to_speech.h`. ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റുന്നതിനുള്ള ഒരു ക്ലാസ് നിർവചിക്കാൻ ഇത് ഉപയോഗിക്കും.

1. പുതിയ `text_to_speech.h` ഫയലിന്റെ മുകളിൽ താഴെക്കൊടുത്തിരിക്കുന്ന include നിർദ്ദേശങ്ങൾ ചേർക്കുക:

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

1. ഇതിന് താഴെ താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർത്ത് `TextToSpeech` ക്ലാസും, ആപ്ലിക്കേഷന്റെ ബാക്കി ഭാഗങ്ങളിൽ ഉപയോഗിക്കാവുന്ന ഒരു ഇൻസ്റ്റൻസും പ്രഖ്യാപിക്കുക:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. നിങ്ങളുടെ functions ആപ്പിനെ വിളിക്കാൻ WiFi client പ്രഖ്യാപിക്കേണ്ടതുണ്ട്. താഴെക്കൊടുത്തിരിക്കുന്നത് `private` ക്ലാസിന്റെ വിഭാഗത്തിലേക്ക് ചേർക്കുക:

    ```cpp
    WiFiClient _client;
    ```

1. വിഭാഗത്തിൽ `private` തിരഞ്ഞെടുത്ത ശബ്ദത്തിനായി ഒരു ഫീൽഡ് ചേർക്കുക:

    ```cpp
    String _voice;
    ```

1. വിഭാഗത്തിലേക്ക് `public` ഒരു `init` ആദ്യത്തെ ശബ്ദം ലഭ്യമാക്കുന്ന ഫംഗ്ഷൻ ചേർക്കുക:

    ```cpp
    void init()
    {
    }
    ```

1. ശബ്ദങ്ങൾ ലഭിക്കാൻ, ഭാഷ ഉൾപ്പെടുന്ന JSON പ്രമാണം functions ആപ്പിലേക്ക് അയയ്ക്കണം. ഈ JSON പ്രമാണം സൃഷ്ടിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് `init` ഫംഗ്ഷനിലേക്ക് ചേർക്കുക:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. അടുത്തതായി ഒരു `HTTPClient`സൃഷ്ടിക്കുക; തുടർന്ന് JSON പ്രമാണം POST ചെയ്ത് ശബ്ദങ്ങൾ ലഭിക്കാൻ ഇത് ഉപയോഗിച്ച് functions ആപ്പിനെ വിളിക്കുക:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ഇതിന് താഴെ പ്രതികരണ കോഡ് പരിശോധിക്കാനുള്ള കോഡ് ചേർക്കുക; അത് 200 ആണെങ്കിൽ (വിജയം), ശബ്ദപ്പട്ടികയിൽ നിന്ന് ആദ്യത്തേത് വീണ്ടെടുക്കുക:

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

1. ഇതിന് ശേഷം, HTTP client കണക്ഷൻ അവസാനിപ്പിക്കുക:

    ```cpp
    httpClient.end();
    ```

1. തുറക്കുക `main.cpp` ഫയൽ തുറന്ന് ഈ പുതിയ header ഫയൽ ഉൾപ്പെടുത്തുന്നതിനായി മുകളിൽ താഴെക്കൊടുത്തിരിക്കുന്ന include നിർദ്ദേശം ചേർക്കുക:

    ```cpp
    #include "text_to_speech.h"
    ```

1. ൽ `setup` ഫംഗ്ഷനിൽ, വിളിച്ചതിന് താഴെ `speechToText.init();`, താഴെക്കൊടുത്തിരിക്കുന്നത് ചേർത്ത് `TextToSpeech` ക്ലാസ് ആരംഭിക്കുക:

    ```cpp
    textToSpeech.init();
    ```

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് നിങ്ങളുടെ Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്യുക; തുടർന്ന് serial monitor വഴി പരീക്ഷിക്കുക. നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പ് പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.

    ഫംഗ്ഷൻ ആപ്പിൽ നിന്ന് ലഭിച്ച ശബ്ദങ്ങളുടെ പട്ടികയും തിരഞ്ഞെടുത്ത ശബ്ദവും കാണാനാകും.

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

## ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റുക

ഉപയോഗിക്കാനുള്ള ശബ്ദം ലഭിച്ചുകഴിഞ്ഞാൽ, ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റാൻ അത് ഉപയോഗിക്കാം. സംസാരത്തെ ടെക്സ്റ്റാക്കി മാറ്റുമ്പോഴുള്ള മെമ്മറി പരിമിതികൾ ഇവിടെയും ബാധകമാണ്. അതിനാൽ, ReSpeaker വഴി പ്ലേ ചെയ്യാൻ തയ്യാറാക്കുന്നതിനായി ശബ്ദം SD കാർഡിൽ എഴുതേണ്ടതുണ്ട്.

> 💁 ഈ പ്രോജക്റ്റിലെ മുൻ പാഠങ്ങളിൽ, മൈക്രോഫോണിൽ നിന്ന് പകർത്തിയ സംസാരം സൂക്ഷിക്കാൻ നിങ്ങൾ flash memory ഉപയോഗിച്ചിരുന്നു. ഈ പാഠത്തിൽ SD കാർഡ് ഉപയോഗിക്കുന്നു; Seeed audio ലൈബ്രറികൾ ഉപയോഗിച്ച് അതിൽ നിന്ന് ഓഡിയോ പ്ലേ ചെയ്യുന്നത് എളുപ്പമായതിനാലാണ് ഇത്.

പരിഗണിക്കേണ്ട മറ്റൊരു പരിമിതിയുമുണ്ട്: speech service-ൽ നിന്ന് ലഭ്യമാകുന്ന ഓഡിയോ ഡാറ്റയും Wio Terminal പിന്തുണയ്ക്കുന്ന ഫോർമാറ്റുകളും. പൂർണ്ണ വലുപ്പമുള്ള കമ്പ്യൂട്ടറുകളിൽ നിന്ന് വ്യത്യസ്തമായി, മൈക്രോകൺട്രോളറുകൾക്കുള്ള ഓഡിയോ ലൈബ്രറികൾ പിന്തുണയ്ക്കുന്ന ഓഡിയോ ഫോർമാറ്റുകൾ വളരെ പരിമിതമായിരിക്കാം. ഉദാഹരണത്തിന്, ReSpeaker വഴി ശബ്ദം പ്ലേ ചെയ്യാൻ കഴിയുന്ന Seeed Arduino Audio ലൈബ്രറി 44.1KHz സാമ്പിൾ നിരക്കിലുള്ള ഓഡിയോ മാത്രമേ പിന്തുണയ്ക്കുന്നുള്ളൂ. Azure speech services-ന് പല ഫോർമാറ്റുകളിലും ഓഡിയോ നൽകാനാകുമെങ്കിലും, അവയിലൊന്നും ഈ സാമ്പിൾ നിരക്ക് ഉപയോഗിക്കുന്നില്ല; അവ 8KHz, 16KHz, 24KHz, 48KHz എന്നിവ മാത്രമാണ് നൽകുന്നത്. അതിനാൽ ഓഡിയോ 44.1KHz-ലേക്ക് വീണ്ടും സാമ്പിൾ ചെയ്യണം. ഇതിന് Wio Terminal-നുള്ളതിലധികം വിഭവങ്ങൾ ആവശ്യമാണ്; പ്രത്യേകിച്ച് മെമ്മറി.

ഇത്തരത്തിൽ ഡാറ്റ കൈകാര്യം ചെയ്യേണ്ടിവരുമ്പോൾ, പ്രത്യേകിച്ച് വെബ് അഭ്യർത്ഥനയിലൂടെ ഡാറ്റ ലഭിക്കുന്നുണ്ടെങ്കിൽ, serverless കോഡ് ഉപയോഗിക്കുന്നതാണ് പലപ്പോഴും നല്ലത്. Wio Terminal-ന് മാറ്റേണ്ട ടെക്സ്റ്റ് നൽകി ഒരു serverless ഫംഗ്ഷനെ വിളിക്കാം. ആ ഫംഗ്ഷന് ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റാൻ speech service-നെ വിളിക്കുന്നതോടൊപ്പം, ഓഡിയോ ആവശ്യമായ സാമ്പിൾ നിരക്കിലേക്ക് വീണ്ടും സാമ്പിൾ ചെയ്യാനും കഴിയും. തുടർന്ന്, SD കാർഡിൽ സൂക്ഷിക്കാനും ReSpeaker വഴി പ്ലേ ചെയ്യാനും Wio Terminal-ന് ആവശ്യമായ രൂപത്തിൽ ഓഡിയോ തിരികെ നൽകാം.

### ടാസ്‌ക് - ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റാൻ serverless ഫംഗ്ഷൻ സൃഷ്ടിക്കുക

1. തുറക്കുക `smart-timer-trigger` പ്രോജക്റ്റ് VS Code-ൽ തുറക്കുക; virtual environment സജീവമാണെന്ന് ഉറപ്പാക്കി ടെർമിനൽ തുറക്കുക. സജീവമല്ലെങ്കിൽ, ടെർമിനൽ അടച്ച് വീണ്ടും സൃഷ്ടിക്കുക.

1. ഈ ആപ്പിലേക്ക് എന്ന പേരിൽ ഒരു പുതിയ HTTP trigger ചേർക്കുക `text-to-speech` functions ആപ്പ് പ്രോജക്റ്റിന്റെ റൂട്ട് ഫോൾഡറിലുള്ള VS Code ടെർമിനലിൽ നിന്ന് താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിച്ച്:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    ഇത് എന്ന പേരിലുള്ള ഒരു HTTP trigger സൃഷ്ടിക്കും `text-to-speech`.

1. Pip പാക്കേജായ [librosa](https://librosa.org) ഓഡിയോ വീണ്ടും സാമ്പിൾ ചെയ്യാനുള്ള ഫംഗ്ഷനുകളുണ്ട്; അതിനാൽ ഇത് `requirements.txt` ഫയലിൽ ചേർക്കുക:

    ```sh
    librosa
    ```

    ഇത് ചേർത്തുകഴിഞ്ഞാൽ, VS Code ടെർമിനലിൽ നിന്ന് താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിച്ച് Pip പാക്കേജുകൾ ഇൻസ്റ്റാൾ ചെയ്യുക:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OS ഉൾപ്പെടെയുള്ള Linux ആണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, നിങ്ങൾക്ക് ഇത് ഇൻസ്റ്റാൾ ചെയ്യേണ്ടിവരും `libsndfile` താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിച്ച്:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റാൻ, speech API കീ നേരിട്ട് ഉപയോഗിക്കാനാവില്ല. പകരം, access token അഭ്യർത്ഥനയ്ക്ക് API കീ ഉപയോഗിച്ച് പ്രാമാണീകരിച്ച് ഒരു access token അഭ്യർത്ഥിക്കണം. ഇതിൽ നിന്ന് `__init__.py` ഫയൽ തുറക്കുക `text-to-speech` ഫോൾഡറിൽ നിന്ന്; അതിലെ മുഴുവൻ കോഡും താഴെക്കൊടുത്തിരിക്കുന്നതുപയോഗിച്ച് മാറ്റിസ്ഥാപിക്കുക:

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

    ഇത് ക്രമീകരണങ്ങളിൽ നിന്ന് വായിക്കുന്ന ലൊക്കേഷനും speech key-യും സൂചിപ്പിക്കുന്ന constants നിർവചിക്കുന്നു. തുടർന്ന് speech service-നുള്ള access token വീണ്ടെടുക്കുന്ന `get_access_token` ഫംഗ്ഷൻ നിർവചിക്കുന്നു.

1. ഈ കോഡിന് താഴെ താഴെക്കൊടുത്തിരിക്കുന്നത് ചേർക്കുക:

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

    ഇത് ടെക്സ്റ്റ് ശബ്ദമാക്കി മാറ്റുന്ന HTTP trigger നിർവചിക്കുന്നു. അഭ്യർത്ഥനയ്ക്കായി സജ്ജമാക്കിയ JSON body-യിൽ നിന്ന് മാറ്റേണ്ട ടെക്സ്റ്റും ഭാഷയും ശബ്ദവും എടുക്കുന്നു; സംഭാഷണം അഭ്യർത്ഥിക്കാൻ SSML നിർമ്മിക്കുന്നു; തുടർന്ന് access token ഉപയോഗിച്ച് പ്രാമാണീകരിച്ച് ബന്ധപ്പെട്ട REST API-യെ വിളിക്കുന്നു. ഈ REST API കോൾ ഓഡിയോയെ 16-bit, 48KHz mono WAV ഫയലായി എൻകോഡ് ചെയ്ത് തിരികെ നൽകുന്നു; ഇത് `playback_format`ന്റെ മൂല്യം ഉപയോഗിച്ചാണ് നിർവചിച്ചിരിക്കുന്നത്; ഈ മൂല്യമാണ് REST API കോളിലേക്ക് അയയ്ക്കുന്നത്.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പ് പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കുകയോ ക്ലൗഡിലേക്ക് വിന്യസിക്കുകയോ ചെയ്യുക. തുടർന്ന് നിങ്ങളുടെ `text-to-timer` HTTP trigger പരിശോധിച്ച അതേ രീതിയിൽ curl പോലുള്ള ഉപകരണം ഉപയോഗിച്ച് ഇതിനെ വിളിക്കാം. ഭാഷയും ശബ്ദവും ടെക്സ്റ്റും JSON body ആയി നൽകുന്നുവെന്ന് ഉറപ്പാക്കുക:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    മാറ്റിസ്ഥാപിക്കുക `<language>` നിങ്ങളുടെ ഭാഷ ഉപയോഗിച്ച്; ഉദാഹരണത്തിന് `en-GB`, അല്ലെങ്കിൽ `zh-CN`. മാറ്റിസ്ഥാപിക്കുക `<voice>` നിങ്ങൾ ഉപയോഗിക്കാൻ ആഗ്രഹിക്കുന്ന ശബ്ദം ഉപയോഗിച്ച്. മാറ്റിസ്ഥാപിക്കുക `<text>` ശബ്ദമാക്കി മാറ്റാൻ ആഗ്രഹിക്കുന്ന ടെക്സ്റ്റ് ഉപയോഗിച്ച്. ഔട്ട്പുട്ട് ഒരു ഫയലിൽ സേവ് ചെയ്ത് WAV ഫയലുകൾ പ്ലേ ചെയ്യാൻ കഴിയുന്ന ഏത് ഓഡിയോ പ്ലെയറിലും പ്ലേ ചെയ്യാം.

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

    ഇത് ഓഡിയോ ഇവിടെ സേവ് ചെയ്യും: `hello.wav` നിലവിലെ ഡയറക്ടറിയിൽ.

> 💁 ഈ കോഡ് ഇവിടെ കണ്ടെത്താം: [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ഫോൾഡറിൽ.

### ടാസ്‌ക് - നിങ്ങളുടെ Wio Terminal-ൽ നിന്ന് സംസാരശബ്ദം വീണ്ടെടുക്കുക

1. തുറക്കുക `smart-timer` പ്രോജക്റ്റ് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ VS Code-ൽ തുറക്കുക.

1. തുറക്കുക `config.h` header ഫയൽ തുറന്ന് നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിന്റെ URL ചേർക്കുക:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    മാറ്റിസ്ഥാപിക്കുക `<URL>` നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിലെ `text-to-speech` HTTP trigger-ന്റെ URL ഉപയോഗിച്ച്. ഇത് `TEXT_TO_TIMER_FUNCTION_URL`എന്നതിന്റെ മൂല്യത്തിന് തുല്യമായിരിക്കും; എന്നാൽ ഫംഗ്ഷന്റെ പേര് `text-to-speech` എന്നതിനുപകരം ആയിരിക്കും `text-to-timer`.

1. തുറക്കുക `text_to_speech.h` header ഫയൽ; തുടർന്ന് `public` വിഭാഗത്തിലേക്ക് താഴെക്കൊടുത്തിരിക്കുന്ന മെത്തേഡ് ചേർക്കുക `TextToSpeech` ക്ലാസിന്റെ:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. ൽ `convertTextToSpeech` മെത്തേഡ്, functions ആപ്പിലേക്ക് അയയ്ക്കാനുള്ള JSON സൃഷ്ടിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ഇത് ഭാഷയും ശബ്ദവും ടെക്സ്റ്റും JSON പ്രമാണത്തിലേക്ക് എഴുതുകയും, തുടർന്ന് അതിനെ string ആയി serialize ചെയ്യുകയും ചെയ്യുന്നു.

1. ഇതിന് താഴെ, functions ആപ്പിനെ വിളിക്കാനുള്ള കോഡ് ചേർക്കുക:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ഇത് ഒരു HTTPClient സൃഷ്ടിച്ച്, JSON പ്രമാണം ഉപയോഗിച്ച് text to speech HTTP trigger-ലേക്ക് POST അഭ്യർത്ഥന അയയ്ക്കുന്നു.

1. കോൾ വിജയിച്ചാൽ, functions ആപ്പിന്റെ കോളിൽ നിന്ന് ലഭിച്ച raw binary ഡാറ്റ SD കാർഡിലെ ഒരു ഫയലിലേക്ക് സ്ട്രീം ചെയ്യാം. ഇത് ചെയ്യാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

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

    ഈ കോഡ് പ്രതികരണം പരിശോധിക്കുന്നു; അത് 200 ആണെങ്കിൽ (വിജയം), binary ഡാറ്റ SD കാർഡിന്റെ റൂട്ടിലുള്ള എന്ന ഫയലിലേക്ക് സ്ട്രീം ചെയ്യുന്നു: `SPEECH.WAV`.

1. ഈ മെത്തേഡിന്റെ അവസാനം, HTTP കണക്ഷൻ അടയ്ക്കുക:

    ```cpp
    httpClient.end();
    ```

1. സംസാരിക്കേണ്ട വാചകം ഇപ്പോൾ ഓഡിയോയാക്കി മാറ്റാം. ഇതിൽ `main.cpp` ഫയലിൽ, താഴെ പറയുന്ന വരി ഇതിന്റെ അവസാനം ചേർക്കുക `say` പറയേണ്ട വാചകം ഓഡിയോയാക്കി മാറ്റുന്നതിനുള്ള ഫംഗ്ഷൻ:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### പ്രവർത്തനം - നിങ്ങളുടെ Wio Terminal-ൽ ഓഡിയോ പ്ലേ ചെയ്യുക

**ഉടൻ വരുന്നു**

## നിങ്ങളുടെ ഫംഗ്ഷൻസ് ആപ്പ് ക്ലൗഡിലേക്ക് വിന്യസിക്കുന്നു

ഫംഗ്ഷൻസ് ആപ്പ് പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കുന്നതിന്റെ കാരണം `librosa` Linux-ലെ Pip പാക്കേജിന് സ്ഥിരമായി ഇൻസ്റ്റാൾ ചെയ്തിട്ടില്ലാത്ത ഒരു ലൈബ്രറി ആവശ്യമാണ്. അതിനാൽ ഫംഗ്ഷൻസ് ആപ്പ് പ്രവർത്തിക്കുന്നതിന് മുമ്പ് ആ ലൈബ്രറി ഇൻസ്റ്റാൾ ചെയ്യേണ്ടതുണ്ട്. ഫംഗ്ഷൻസ് ആപ്പുകൾ സെർവർലെസാണ് — നിങ്ങൾക്ക് സ്വയം നിയന്ത്രിക്കാവുന്ന സെർവറുകളില്ല; അതിനാൽ ഈ ലൈബ്രറി മുൻകൂട്ടി ഇൻസ്റ്റാൾ ചെയ്യാനാവില്ല.

പകരം, Docker കണ്ടെയ്‌നർ ഉപയോഗിച്ച് നിങ്ങളുടെ ഫംഗ്ഷൻസ് ആപ്പ് വിന്യസിക്കുക എന്നതാണ് ഇതിനുള്ള മാർഗം. നിങ്ങളുടെ ഫംഗ്ഷൻസ് ആപ്പിന്റെ പുതിയൊരു ഇൻസ്റ്റൻസ് ആരംഭിക്കേണ്ടിവരുമ്പോഴെല്ലാം ക്ലൗഡ് ഈ കണ്ടെയ്‌നർ വിന്യസിക്കും (ലഭ്യമായ വിഭവങ്ങളെക്കാൾ ആവശ്യം കൂടുമ്പോഴോ, ഫംഗ്ഷൻസ് ആപ്പ് കുറച്ചുകാലം ഉപയോഗിക്കാതെ അടച്ചിടുമ്പോഴോ എന്നിങ്ങനെ).

ഫംഗ്ഷൻസ് ആപ്പ് സജ്ജമാക്കാനും Docker വഴി വിന്യസിക്കാനുമുള്ള നിർദ്ദേശങ്ങൾ ഇവിടെ കാണാം: [Microsoft Docs-ലെ ഇഷ്ടാനുസൃത കണ്ടെയ്‌നർ ഉപയോഗിച്ച് Linux-ൽ ഒരു ഫംഗ്ഷൻ സൃഷ്ടിക്കുക എന്ന ഡോക്യുമെന്റേഷൻ](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

ഇത് വിന്യസിച്ചുകഴിഞ്ഞാൽ, ഈ ഫംഗ്ഷൻ ആക്‌സസ് ചെയ്യാൻ നിങ്ങളുടെ Wio Terminal കോഡ് മാറ്റാം:

1. Azure Functions സർട്ടിഫിക്കറ്റ് ചേർക്കുക: `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. ഇതിന്റെ എല്ലാ include-കളും മാറ്റുക `<WiFiClient.h>` ആക്കി `<WiFiClientSecure.h>`.

1. എല്ലാ `WiFiClient` ഫീൽഡുകളും ആക്കി മാറ്റുക `WiFiClientSecure`.

1. ഒരു `WiFiClientSecure` ഫീൽഡ് ഉള്ള എല്ലാ ക്ലാസുകളിലും, ഒരു കൺസ്ട്രക്ടർ ചേർത്ത് ആ കൺസ്ട്രക്ടറിൽ സർട്ടിഫിക്കറ്റ് സജ്ജമാക്കുക:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
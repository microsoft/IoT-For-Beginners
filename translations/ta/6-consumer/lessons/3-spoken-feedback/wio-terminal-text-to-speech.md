# உரையிலிருந்து பேச்சு - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், பேச்சு வடிவிலான பின்னூட்டத்தை வழங்க உரையைப் பேச்சாக மாற்றுவீர்கள்.

## உரையிலிருந்து பேச்சு

பேச்சை உரையாக மாற்ற கடந்த பாடத்தில் நீங்கள் பயன்படுத்திய பேச்சுச் சேவைகள் SDK-ஐ, உரையை மீண்டும் பேச்சாக மாற்றவும் பயன்படுத்தலாம்.

## குரல்களின் பட்டியலைப் பெறுதல்

பேச்சைக் கோரும்போது, பயன்படுத்த வேண்டிய குரலை வழங்க வேண்டும்; ஏனெனில் பல்வேறு குரல்களைப் பயன்படுத்திப் பேச்சை உருவாக்கலாம். ஒவ்வொரு மொழிக்கும் பல்வேறு குரல்கள் உள்ளன. ஒவ்வொரு மொழிக்கும் ஆதரிக்கப்படும் குரல்களின் பட்டியலைப் பேச்சுச் சேவைகள் SDK-யிலிருந்து பெறலாம். இங்கே நுண்கட்டுப்படுத்திகளின் வரம்புகள் ஒரு சிக்கலாகின்றன - உரையிலிருந்து பேச்சுச் சேவைகள் ஆதரிக்கும் குரல்களின் பட்டியலைப் பெறுவதற்கான அழைப்பு, 77KB-க்கும் அதிகமான அளவுள்ள JSON ஆவணத்தைத் தருகிறது; இது Wio Terminal-ஆல் செயலாக்க முடியாத அளவுக்குப் பெரியது. எழுதும் நேரத்தில், முழுப் பட்டியலில் 215 குரல்கள் உள்ளன; ஒவ்வொன்றும் பின்வருவதைப் போன்ற JSON ஆவணத்தால் வரையறுக்கப்படுகிறது:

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

இந்த JSON, **Aria** குரலுக்குரியது; இதில் பல குரல் பாணிகள் உள்ளன. உரையைப் பேச்சாக மாற்றும்போது தேவைப்படுவது சுருக்கப்பெயர் மட்டுமே, `en-US-AriaNeural`.

இந்த முழுப் பட்டியலையும் உங்கள் நுண்கட்டுப்படுத்தியில் பதிவிறக்கி டிகோடு செய்வதற்குப் பதிலாக, நீங்கள் பயன்படுத்தும் மொழிக்கான குரல்களின் பட்டியலைப் பெறவும், இதை உங்கள் Wio Terminal-இலிருந்து அழைக்கவும் கூடுதல் சர்வர்லெஸ் குறியீட்டை எழுத வேண்டும். பின்னர் பட்டியலிலிருந்து பொருத்தமான குரலை உங்கள் குறியீடு தேர்ந்தெடுக்கலாம்; எடுத்துக்காட்டாக, அது முதலில் கண்டறியும் குரலைத் தேர்ந்தெடுக்கலாம்.

### பணி - குரல்களின் பட்டியலைப் பெற சர்வர்லெஸ் செயல்பாட்டை உருவாக்குதல்

1. உங்கள் `smart-timer-trigger` திட்டத்தை VS Code-இல் திறந்து, மெய்நிகர் சூழல் செயல்பாட்டில் இருப்பதை உறுதிசெய்து முனையத்தைத் திறக்கவும். இல்லையெனில், முனையத்தை மூடிவிட்டு மீண்டும் உருவாக்கவும்.

1. திறந்து `local.settings.json` கோப்பில், பேச்சு API விசை மற்றும் இருப்பிடத்திற்கான அமைப்புகளைச் சேர்க்கவும்:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    இதற்குப் பதிலாக `<key>` உங்கள் பேச்சுச் சேவை வளத்திற்கான API விசையை இடவும். இதற்குப் பதிலாக `<location>` பேச்சுச் சேவை வளத்தை உருவாக்கும்போது பயன்படுத்திய இருப்பிடத்தை இடவும்.

1. இந்தப் பயன்பாட்டில் புதிய HTTP தூண்டியைச் சேர்த்து அதற்கு `get-voices` எனப் பெயரிட்டு, செயல்பாடுகள் பயன்பாட்டுத் திட்டத்தின் மூலக் கோப்புறையில் உள்ள VS Code முனையத்திலிருந்து பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    இது `get-voices`.

1. கோப்பின் உள்ளடக்கங்களை `__init__.py` கோப்புறையில் உள்ள `get-voices` பின்வருவனவற்றால் மாற்றவும்:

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

    இந்தக் குறியீடு குரல்களைப் பெற முனைப்புள்ளிக்கு HTTP கோரிக்கையை அனுப்புகிறது. இந்தக் குரல் பட்டியல், எல்லா மொழிகளுக்குமான குரல்களைக் கொண்ட பெரிய JSON தொகுதியாகும். எனவே, கோரிக்கை உடலில் அனுப்பப்பட்ட மொழிக்கான குரல்கள் மட்டும் வடிகட்டப்பட்டு, பின்னர் அவற்றின் சுருக்கப்பெயர்கள் எடுக்கப்பட்டு JSON பட்டியலாகத் திருப்பி அனுப்பப்படுகின்றன. உரையைப் பேச்சாக மாற்ற சுருக்கப்பெயரின் மதிப்பே தேவைப்படுவதால், இந்த மதிப்பு மட்டுமே திருப்பி அனுப்பப்படுகிறது.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. உங்கள் செயல்பாடுகள் பயன்பாட்டை உள்ளூரில் இயக்கவும். பின்னர், உங்கள் `text-to-timer` HTTP தூண்டியைச் சோதித்த அதே முறையில் curl போன்ற கருவியைப் பயன்படுத்தி இதை அழைக்கலாம். உங்கள் மொழியை JSON உடலாக அனுப்புவதை உறுதிசெய்யவும்:

    ```json
    {
        "language":"<language>"
    }
    ```

    இதற்குப் பதிலாக `<language>` உங்கள் மொழியை இடவும்; எடுத்துக்காட்டாக `en-GB`, அல்லது `zh-CN`.

> 💁 இந்தக் குறியீட்டை [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) கோப்புறையில் காணலாம்.

### பணி - உங்கள் Wio Terminal-இலிருந்து குரலைப் பெறுதல்

1. திறக்கவும் `smart-timer` திட்டம் ஏற்கெனவே திறக்கப்படவில்லை என்றால், அதை VS Code-இல் திறக்கவும்.

1. திறக்கவும் `config.h` தலைப்புக் கோப்பில் உங்கள் செயல்பாடுகள் பயன்பாட்டிற்கான URL-ஐச் சேர்க்கவும்:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    இதற்குப் பதிலாக `<URL>` இதற்கான URL-ஐ இடவும் `get-voices` உங்கள் செயல்பாடுகள் பயன்பாட்டில் உள்ள HTTP தூண்டி. இது `TEXT_TO_TIMER_FUNCTION_URL`மதிப்பைப் போன்றதே; ஆனால் செயல்பாட்டின் பெயர் `get-voices` என்பதற்குப் பதிலாக `text-to-timer`.

1. புதிய கோப்பை உருவாக்கவும் `src` கோப்புறையில், அதற்கு `text_to_speech.h`என்று பெயரிடவும். உரையிலிருந்து பேச்சாக மாற்றும் வகுப்பை வரையறுக்க இது பயன்படும்.

1. புதிய `text_to_speech.h` கோப்பின் மேலே பின்வரும் include வழிமுறைகளைச் சேர்க்கவும்:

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

1. இதற்குக் கீழே பின்வரும் குறியீட்டைச் சேர்த்து `TextToSpeech` வகுப்பையும், பயன்பாட்டின் பிற பகுதிகளில் பயன்படுத்தக்கூடிய ஒரு நிகழ்வையும் அறிவிக்கவும்:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. உங்கள் செயல்பாடுகள் பயன்பாட்டை அழைக்க, WiFi கிளையண்டை அறிவிக்க வேண்டும். பின்வருவதைச் சேர்க்கவும் `private` வகுப்பின் பகுதி:

    ```cpp
    WiFiClient _client;
    ```

1. பகுதியில் `private` தேர்ந்தெடுக்கப்பட்ட குரலுக்கான புலத்தைச் சேர்க்கவும்:

    ```cpp
    String _voice;
    ```

1. பகுதியில் `public` ஒரு `init` முதல் குரலைப் பெறும் செயல்பாட்டைச் சேர்க்கவும்:

    ```cpp
    void init()
    {
    }
    ```

1. குரல்களைப் பெற, மொழியைக் கொண்ட JSON ஆவணத்தை செயல்பாடுகள் பயன்பாட்டிற்கு அனுப்ப வேண்டும். இந்த JSON ஆவணத்தை உருவாக்க, பின்வரும் குறியீட்டைச் சேர்க்கவும் `init` இந்த JSON ஆவணத்தை உருவாக்கும் செயல்பாடு:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. அடுத்து ஒரு `HTTPClient`உருவாக்கி, JSON ஆவணத்தை POST செய்து குரல்களைப் பெற அதைப் பயன்படுத்தி செயல்பாடுகள் பயன்பாட்டை அழைக்கவும்:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. இதற்குக் கீழே, பதில் குறியீட்டைச் சரிபார்க்கும் குறியீட்டைச் சேர்க்கவும்; அது 200 ஆக இருந்தால் (வெற்றி), குரல்களின் பட்டியலை எடுத்து, அதிலிருந்து முதல் குரலைப் பெறவும்:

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

1. இதற்குப் பிறகு, HTTP கிளையண்ட் இணைப்பை முடிக்கவும்:

    ```cpp
    httpClient.end();
    ```

1. திறக்கவும் `main.cpp` கோப்பைத் திறந்து, இந்தப் புதிய தலைப்புக் கோப்பைச் சேர்க்க மேலே பின்வரும் include வழிமுறையைச் சேர்க்கவும்:

    ```cpp
    #include "text_to_speech.h"
    ```

1. செயல்பாட்டில் `setup` அழைப்புக்குக் கீழே `speechToText.init();`, பின்வருவதைச் சேர்த்து `TextToSpeech` வகுப்பைத் தொடக்கவும்:

    ```cpp
    textToSpeech.init();
    ```

1. இந்தக் குறியீட்டை உருவாக்கி, உங்கள் Wio Terminal-இல் பதிவேற்றி, சீரியல் மானிட்டர் வழியாகச் சோதிக்கவும். உங்கள் செயல்பாடுகள் பயன்பாடு இயங்கிக்கொண்டிருப்பதை உறுதிசெய்யவும்.

    செயல்பாடுகள் பயன்பாட்டிலிருந்து கிடைக்கக்கூடிய குரல்களின் பட்டியலும், தேர்ந்தெடுக்கப்பட்ட குரலும் திரும்ப வருவதைக் காண்பீர்கள்.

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

## உரையைப் பேச்சாக மாற்றுதல்

பயன்படுத்த வேண்டிய குரல் கிடைத்ததும், உரையைப் பேச்சாக மாற்ற அதைப் பயன்படுத்தலாம். பேச்சை உரையாக மாற்றும்போதும் குரல்களைப் பயன்படுத்தும்போது உள்ள அதே நினைவக வரம்புகள் பொருந்தும். எனவே, ReSpeaker வழியாக இயக்குவதற்குத் தயாராகப் பேச்சை SD அட்டையில் எழுத வேண்டும்.

> 💁 இந்தத் திட்டத்தின் முந்தைய பாடங்களில், ஒலிவாங்கியிலிருந்து பதிவுசெய்த பேச்சைச் சேமிக்க ஃபிளாஷ் நினைவகத்தைப் பயன்படுத்தினீர்கள். Seeed ஆடியோ நூலகங்களைப் பயன்படுத்தி SD அட்டையிலிருந்து ஆடியோவை இயக்குவது எளிது என்பதால், இந்தப் பாடம் SD அட்டையைப் பயன்படுத்துகிறது.

கருத்தில் கொள்ள வேண்டிய மற்றொரு வரம்பும் உள்ளது: பேச்சுச் சேவையிலிருந்து கிடைக்கும் ஆடியோ தரவும், Wio Terminal ஆதரிக்கும் வடிவங்களும். முழுமையான கணினிகளைப் போலல்லாமல், நுண்கட்டுப்படுத்திகளுக்கான ஆடியோ நூலகங்கள் ஆதரிக்கும் ஆடியோ வடிவங்கள் மிகவும் குறைவாக இருக்கலாம். எடுத்துக்காட்டாக, ReSpeaker வழியாக ஒலியை இயக்கக்கூடிய Seeed Arduino Audio நூலகம், 44.1KHz மாதிரி வீதத்திலான ஆடியோவை மட்டுமே ஆதரிக்கிறது. Azure பேச்சுச் சேவைகள் பல வடிவங்களில் ஆடியோவை வழங்கலாம்; ஆனால் அவற்றில் எதுவும் இந்த மாதிரி வீதத்தைப் பயன்படுத்துவதில்லை. அவை 8KHz, 16KHz, 24KHz மற்றும் 48KHz ஆகியவற்றை மட்டுமே வழங்குகின்றன. இதனால் ஆடியோவை 44.1KHz-க்கு மறுமாதிரியாக்க வேண்டும்; இதற்கு Wio Terminal-இல் இருப்பதைவிட அதிக வளங்கள், குறிப்பாக நினைவகம், தேவைப்படும்.

இவ்வாறு தரவைக் கையாள வேண்டியிருக்கும் போது, குறிப்பாக வலை அழைப்பின் மூலம் தரவு பெறப்பட்டால், சர்வர்லெஸ் குறியீட்டைப் பயன்படுத்துவது பெரும்பாலும் சிறந்தது. மாற்ற வேண்டிய உரையை Wio Terminal ஒரு சர்வர்லெஸ் செயல்பாட்டிற்கு அனுப்பலாம்; அந்தச் செயல்பாடு உரையைப் பேச்சாக மாற்றப் பேச்சுச் சேவையை அழைப்பதோடு, ஆடியோவைத் தேவையான மாதிரி வீதத்திற்கு மறுமாதிரியாக்கவும் முடியும். பின்னர், SD அட்டையில் சேமித்து ReSpeaker வழியாக இயக்குவதற்குத் தேவையான வடிவில் ஆடியோவை அது திருப்பி அனுப்பலாம்.

### பணி - உரையைப் பேச்சாக மாற்ற சர்வர்லெஸ் செயல்பாட்டை உருவாக்குதல்

1. உங்கள் `smart-timer-trigger` திட்டத்தை VS Code-இல் திறந்து, மெய்நிகர் சூழல் செயல்பாட்டில் இருப்பதை உறுதிசெய்து முனையத்தைத் திறக்கவும். இல்லையெனில், முனையத்தை மூடிவிட்டு மீண்டும் உருவாக்கவும்.

1. இந்தப் பயன்பாட்டில் புதிய HTTP தூண்டியைச் சேர்த்து அதற்கு `text-to-speech` எனப் பெயரிட்டு, செயல்பாடுகள் பயன்பாட்டுத் திட்டத்தின் மூலக் கோப்புறையில் உள்ள VS Code முனையத்திலிருந்து பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    இது `text-to-speech`.

1. உங்கள் [librosa](https://librosa.org) Pip தொகுப்பில் ஆடியோவை மறுமாதிரியாக்கும் செயல்பாடுகள் உள்ளன. எனவே, இதை `requirements.txt` கோப்பில் சேர்க்கவும்:

    ```sh
    librosa
    ```

    இதைச் சேர்த்த பிறகு, VS Code முனையத்திலிருந்து பின்வரும் கட்டளையைப் பயன்படுத்தி Pip தொகுப்புகளை நிறுவவும்:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OS உட்பட Linux-ஐப் பயன்படுத்தினால், நீங்கள் நிறுவ வேண்டியிருக்கலாம் `libsndfile` பின்வரும் கட்டளையைப் பயன்படுத்தி:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. உரையைப் பேச்சாக மாற்ற, பேச்சு API விசையை நேரடியாகப் பயன்படுத்த முடியாது. அதற்குப் பதிலாக, அணுகல் டோக்கன் கோரிக்கையை அங்கீகரிக்க API விசையைப் பயன்படுத்தி, முதலில் அணுகல் டோக்கனைக் கோர வேண்டும். கோப்புறையிலுள்ள `__init__.py` கோப்பைத் திறந்து `text-to-speech` அதிலுள்ள எல்லா குறியீட்டையும் பின்வருவனவற்றால் மாற்றவும்:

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

    இது அமைப்புகளிலிருந்து படிக்கப்படும் இருப்பிடம் மற்றும் பேச்சு விசைக்கான மாறிலிகளை வரையறுக்கிறது. பின்னர், பேச்சுச் சேவைக்கான அணுகல் டோக்கனைப் பெறும் `get_access_token` செயல்பாட்டை வரையறுக்கிறது.

1. இந்தக் குறியீட்டிற்குக் கீழே, பின்வருவதைச் சேர்க்கவும்:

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

    இது உரையைப் பேச்சாக மாற்றும் HTTP தூண்டியை வரையறுக்கிறது. கோரிக்கையில் அமைக்கப்பட்ட JSON உடலிலிருந்து மாற்ற வேண்டிய உரை, மொழி மற்றும் குரலைப் பிரித்தெடுத்து, பேச்சைக் கோருவதற்கான SSML-ஐ உருவாக்குகிறது; பின்னர் அணுகல் டோக்கனைப் பயன்படுத்தி அங்கீகரித்தபடி தொடர்புடைய REST API-ஐ அழைக்கிறது. இந்த REST API அழைப்பு, 16-bit, 48KHz மோனோ WAV கோப்பாகக் குறியிடப்பட்ட ஆடியோவைத் திருப்பி அனுப்புகிறது; இது `playback_format`என்ற மதிப்பால் வரையறுக்கப்படுகிறது; அந்த மதிப்பு REST API அழைப்பிற்கு அனுப்பப்படுகிறது.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. உங்கள் செயல்பாடுகள் பயன்பாட்டை உள்ளூரில் இயக்கவும் அல்லது மேகக்கணியில் நிறுவவும். பின்னர், உங்கள் `text-to-timer` HTTP தூண்டியைச் சோதித்த அதே முறையில் curl போன்ற கருவியைப் பயன்படுத்தி இதை அழைக்கலாம். மொழி, குரல் மற்றும் உரையை JSON உடலாக அனுப்புவதை உறுதிசெய்யவும்:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    இதற்குப் பதிலாக `<language>` உங்கள் மொழியை இடவும்; எடுத்துக்காட்டாக `en-GB`, அல்லது `zh-CN`. இதற்குப் பதிலாக `<voice>` நீங்கள் பயன்படுத்த விரும்பும் குரலை இடவும். இதற்குப் பதிலாக `<text>` பேச்சாக மாற்ற விரும்பும் உரையை இடவும். வெளியீட்டை ஒரு கோப்பில் சேமித்து, WAV கோப்புகளை இயக்கக்கூடிய எந்த ஆடியோ பிளேயரிலும் இயக்கலாம்.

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

    இது ஆடியோவைச் சேமிக்கும் `hello.wav` தற்போதைய கோப்புறையில்.

> 💁 இந்தக் குறியீட்டை [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) கோப்புறையில் காணலாம்.

### பணி - உங்கள் Wio Terminal-இலிருந்து பேச்சைப் பெறுதல்

1. திறக்கவும் `smart-timer` திட்டம் ஏற்கெனவே திறக்கப்படவில்லை என்றால், அதை VS Code-இல் திறக்கவும்.

1. திறக்கவும் `config.h` தலைப்புக் கோப்பில் உங்கள் செயல்பாடுகள் பயன்பாட்டிற்கான URL-ஐச் சேர்க்கவும்:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    இதற்குப் பதிலாக `<URL>` இதற்கான URL-ஐ இடவும் `text-to-speech` உங்கள் செயல்பாடுகள் பயன்பாட்டில் உள்ள HTTP தூண்டி. இது `TEXT_TO_TIMER_FUNCTION_URL`மதிப்பைப் போன்றதே; ஆனால் செயல்பாட்டின் பெயர் `text-to-speech` என்பதற்குப் பதிலாக `text-to-timer`.

1. திறக்கவும் `text_to_speech.h` தலைப்புக் கோப்பைத் திறந்து, பின்வரும் முறையைச் சேர்க்கவும் `public` பிரிவில் `TextToSpeech` வகுப்பின்:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. முறையில் `convertTextToSpeech` செயல்பாடுகள் பயன்பாட்டிற்கு அனுப்ப வேண்டிய JSON-ஐ உருவாக்கப் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    இது மொழி, குரல் மற்றும் உரையை JSON ஆவணத்தில் எழுதி, பின்னர் அதை ஒரு சரமாகத் தொடர் வடிவமாக்குகிறது.

1. இதற்குக் கீழே, செயல்பாடுகள் பயன்பாட்டை அழைக்கப் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    இது HTTPClient-ஐ உருவாக்கி, பின்னர் JSON ஆவணத்தைப் பயன்படுத்தி உரையிலிருந்து பேச்சுக்கான HTTP தூண்டிக்கு POST கோரிக்கையை அனுப்புகிறது.

1. அழைப்பு வெற்றியடைந்தால், செயல்பாடுகள் பயன்பாட்டு அழைப்பிலிருந்து திரும்பிய மூல இருமத் தரவை SD அட்டையிலுள்ள கோப்பில் நேரடியாக எழுதலாம். இதைச் செய்யப் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு பதிலைச் சரிபார்க்கிறது; அது 200 ஆக இருந்து (வெற்றி)என்றால், இருமத் தரவு SD அட்டையின் மூலக் கோப்புறையில் உள்ள `SPEECH.WAV`.

1. எனப் பெயரிடப்பட்ட கோப்பில் நேரடியாக எழுதப்படும்.

    ```cpp
    httpClient.end();
    ```

1. பேசப்பட வேண்டிய உரையை இப்போது ஒலியாக மாற்றலாம். இதில் `main.cpp` கோப்பில், உரையை ஒலியாக மாற்றும் `say` செயல்பாட்டின் முடிவில் பின்வரும் வரியைச் சேர்க்கவும்:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### பணி - உங்கள் Wio Terminal-இலிருந்து ஒலியை இயக்குதல்

**விரைவில் வருகிறது**

## உங்கள் செயல்பாட்டு செயலியை மேகத்தில் வரிசைப்படுத்துதல்

செயல்பாட்டு செயலியை உள்ளூரில் இயக்குவதற்கான காரணம் `librosa` லினக்ஸில் உள்ள Pip தொகுப்பு, இயல்பாக நிறுவப்படாத ஒரு நூலகத்தைச் சார்ந்துள்ளது. செயல்பாட்டு செயலியை இயக்குவதற்கு முன் அந்த நூலகத்தை நிறுவ வேண்டும். செயல்பாட்டு செயலிகள் சர்வர்லெஸ்; நீங்கள் நிர்வகிக்கக்கூடிய சர்வர்கள் எதுவும் இல்லை, எனவே இந்த நூலகத்தை முன்கூட்டியே நிறுவ வழியும் இல்லை.

இதற்குப் பதிலாக Docker கண்டெய்னரைப் பயன்படுத்தி உங்கள் செயல்பாட்டு செயலியை வரிசைப்படுத்தலாம். உங்கள் செயல்பாட்டு செயலியின் புதிய நிகழ்வைத் தொடங்க வேண்டியபோது, மேகம் இந்தக் கண்டெய்னரை வரிசைப்படுத்தும் (எடுத்துக்காட்டாக, கிடைக்கும் வளங்களை விட தேவை அதிகரிக்கும்போது அல்லது செயல்பாட்டு செயலி சிறிது காலமாகப் பயன்படுத்தப்படாமல் மூடப்படும்போது).

செயல்பாட்டு செயலியை அமைத்து Docker வழியாக வரிசைப்படுத்துவதற்கான வழிமுறைகளைப் பின்வரும் ஆவணத்தில் காணலாம் [Microsoft Docs-இல் உள்ள தனிப்பயன் கண்டெய்னரைப் பயன்படுத்தி லினக்ஸில் ஒரு செயல்பாட்டை உருவாக்குதல் ஆவணம்](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

இது வரிசைப்படுத்தப்பட்டதும், இந்தச் செயல்பாட்டை அணுக உங்கள் Wio Terminal குறியீட்டை மாற்றலாம்:

1. Azure Functions சான்றிதழைச் சேர்க்கவும் `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. இதற்கான அனைத்து include-களையும் மாற்றவும் `<WiFiClient.h>` என `<WiFiClientSecure.h>`.

1. அனைத்து `WiFiClient` புலங்களையும் இதற்கு மாற்றவும் `WiFiClientSecure`.

1. பின்வரும் புலத்தைக் கொண்டுள்ள ஒவ்வொரு வகுப்பிலும் `WiFiClientSecure` புலம், ஒரு கட்டமைப்பியைச் சேர்த்து, அந்தக் கட்டமைப்பியில் சான்றிதழை அமைக்கவும்:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
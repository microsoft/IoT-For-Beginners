# టెక్స్ట్‌ను మాటగా మార్చడం - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, మాట్లాడే రూపంలో స్పందన అందించడానికి మీరు టెక్స్ట్‌ను మాటగా మారుస్తారు.

## టెక్స్ట్‌ను మాటగా మార్చడం

మాటను టెక్స్ట్‌గా మార్చడానికి గత పాఠంలో మీరు ఉపయోగించిన speech services SDK, టెక్స్ట్‌ను తిరిగి మాటగా మార్చడానికి కూడా ఉపయోగించవచ్చు.

## వాయిస్‌ల జాబితాను పొందండి

మాటను అభ్యర్థించేటప్పుడు, ఉపయోగించాల్సిన వాయిస్‌ను అందించాలి; ఎందుకంటే వివిధ వాయిస్‌లను ఉపయోగించి మాటను రూపొందించవచ్చు. ప్రతి భాషకు పలు వాయిస్‌లు అందుబాటులో ఉంటాయి. ప్రతి భాషకు మద్దతు ఉన్న వాయిస్‌ల జాబితాను speech services SDK నుంచి పొందవచ్చు. ఇక్కడే మైక్రోకంట్రోలర్‌ల పరిమితులు సమస్యగా మారతాయి—టెక్స్ట్‌ను మాటగా మార్చే సేవలకు మద్దతు ఉన్న వాయిస్‌ల జాబితాను పొందే అభ్యర్థన, 77KB కంటే ఎక్కువ పరిమాణం గల JSON డాక్యుమెంట్‌ను అందిస్తుంది. Wio Terminal దాన్ని ప్రాసెస్ చేయడానికి ఇది చాలా పెద్దది. ఈ పాఠం రాస్తున్న సమయానికి, పూర్తి జాబితాలో 215 వాయిస్‌లు ఉన్నాయి. ప్రతి వాయిస్ కింది విధమైన JSON డాక్యుమెంట్‌తో నిర్వచించబడుతుంది:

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

ఈ JSON **Aria** వాయిస్‌కు సంబంధించినది. ఇందులో అనేక వాయిస్ శైలులు ఉన్నాయి. టెక్స్ట్‌ను మాటగా మార్చేటప్పుడు అవసరమయ్యేది shortname మాత్రమే, `en-US-AriaNeural`.

మీ మైక్రోకంట్రోలర్‌లో ఈ మొత్తం జాబితాను డౌన్‌లోడ్ చేసి డీకోడ్ చేయడానికి బదులుగా, మీరు ఉపయోగిస్తున్న భాషకు సంబంధించిన వాయిస్‌ల జాబితాను పొందడానికి మరికొంత serverless కోడ్ రాసి, దాన్ని మీ Wio Terminal నుంచి పిలవాలి. ఆ తర్వాత మీ కోడ్ జాబితా నుంచి తగిన వాయిస్‌ను ఎంచుకోవచ్చు; ఉదాహరణకు, మొదట దొరికినదాన్ని.

### వాయిస్‌ల జాబితాను పొందడానికి serverless ఫంక్షన్‌ను సృష్టించే పని

1. మీ `smart-timer-trigger` ప్రాజెక్ట్‌ను VS Codeలో తెరిచి, virtual environment సక్రియంగా ఉందని నిర్ధారించుకుంటూ టెర్మినల్‌ను తెరవండి. సక్రియంగా లేకపోతే, టెర్మినల్‌ను మూసి మళ్లీ సృష్టించండి.

1. ఫైల్‌ను తెరిచి, speech API key మరియు location కోసం సెట్టింగ్‌లను జోడించండి: `local.settings.json` ఫైల్‌ను తెరిచి, speech API key మరియు location కోసం సెట్టింగ్‌లను జోడించండి:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    దీన్ని భర్తీ చేయండి `<key>` మీ speech service వనరు కోసం ఉన్న API keyతో దీన్ని భర్తీ చేయండి. దీన్ని భర్తీ చేయండి `<location>` మీరు speech service వనరును సృష్టించినప్పుడు ఉపయోగించిన locationతో.

1. ఈ యాప్‌కు `get-voices` అనే కొత్త HTTP triggerను, functions app ప్రాజెక్ట్ యొక్క root ఫోల్డర్‌లోని VS Code టెర్మినల్ నుంచి కింది కమాండ్‌ను ఉపయోగించి జోడించండి:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    ఇది `get-voices`.

1. ఫోల్డర్‌లోని `__init__.py` ఫైల్‌లోని కంటెంట్‌ను కింది దానితో భర్తీ చేయండి: `get-voices` ఫోల్డర్‌లోని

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

    ఈ కోడ్ వాయిస్‌లను పొందడానికి endpointకు HTTP అభ్యర్థన చేస్తుంది. ఈ వాయిస్‌ల జాబితా అన్ని భాషల వాయిస్‌లతో కూడిన పెద్ద JSON బ్లాక్. అందువల్ల, అభ్యర్థన బాడీలో పంపిన భాషకు సంబంధించిన వాయిస్‌లను వడపోసి, ఆపై shortnameను తీసి JSON జాబితాగా తిరిగి అందిస్తుంది. టెక్స్ట్‌ను మాటగా మార్చడానికి అవసరమైనది shortname విలువే కాబట్టి, ఈ విలువ మాత్రమే తిరిగి అందించబడుతుంది.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. మీ function appను స్థానికంగా అమలు చేయండి. ఆపై మీ `text-to-timer` HTTP triggerను పరీక్షించిన విధంగానే, curl వంటి సాధనాన్ని ఉపయోగించి దీన్ని పిలవవచ్చు. మీ భాషను JSON బాడీగా పంపాలని నిర్ధారించుకోండి:

    ```json
    {
        "language":"<language>"
    }
    ```

    దీన్ని భర్తీ చేయండి `<language>` మీ భాషతో, ఉదాహరణకు `en-GB`లేదా `zh-CN`.

> ఈ కోడ్‌ను మీరు [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ఫోల్డర్‌లో కనుగొనవచ్చు.

### మీ Wio Terminal నుంచి వాయిస్‌ను పొందే పని

1. మీ `smart-timer` ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే, దాన్ని VS Codeలో తెరవండి.

1. ఫైల్‌ను తెరిచి, మీ function app కోసం URLను జోడించండి: `config.h` ఫైల్‌ను తెరిచి, మీ function app కోసం URLను జోడించండి:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    దీన్ని భర్తీ చేయండి `<URL>` మీ function appలోని `get-voices` HTTP trigger కోసం ఉన్న URLతో దీన్ని భర్తీ చేయండి. ఇది `TEXT_TO_TIMER_FUNCTION_URL`విలువతో సమానంగా ఉంటుంది, అయితే ఫంక్షన్ పేరు `get-voices` బదులుగా `text-to-timer`.

1. ఫోల్డర్‌లో `src` అనే కొత్త ఫైల్‌ను సృష్టించండి `text_to_speech.h`టెక్స్ట్‌ను మాటగా మార్చే classను నిర్వచించడానికి ఇది ఉపయోగించబడుతుంది.

1. కొత్త `text_to_speech.h` ఫైల్‌ పైభాగానికి కింది include directivesను జోడించండి:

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

1. దీని కింద కింది కోడ్‌ను జోడించి `TextToSpeech` classను, అలాగే అప్లికేషన్‌లోని మిగతా భాగాల్లో ఉపయోగించగల ఒక instanceను ప్రకటించండి:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. మీ functions appను పిలవడానికి, మీరు WiFi clientను ప్రకటించాలి. కింది వాటిని `private` classలోని విభాగానికి జోడించండి:

    ```cpp
    WiFiClient _client;
    ```

1. లోని `private` విభాగంలో, ఎంచుకున్న వాయిస్ కోసం ఒక fieldను జోడించండి:

    ```cpp
    String _voice;
    ```

1. విభాగానికి `public` ఒక `init` ఫంక్షన్‌ను జోడించి, మొదటి వాయిస్‌ను పొందండి:

    ```cpp
    void init()
    {
    }
    ```

1. వాయిస్‌లను పొందడానికి, భాషతో కూడిన JSON డాక్యుమెంట్‌ను function appకు పంపాలి. ఈ JSON డాక్యుమెంట్‌ను సృష్టించడానికి కింది కోడ్‌ను `init` ఫంక్షన్‌కు జోడించండి:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. తర్వాత ఒక `HTTPClient`ను సృష్టించి, JSON డాక్యుమెంట్‌ను POST చేస్తూ వాయిస్‌లను పొందడానికి దాన్ని ఉపయోగించి functions appను పిలవండి:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. దీని కింద, ప్రతిస్పందన కోడ్‌ను తనిఖీ చేసే కోడ్‌ను జోడించండి. అది 200 అయితే (విజయం)అయితే, వాయిస్‌ల జాబితాను తీసి, అందులోని మొదటి వాయిస్‌ను పొందండి:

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

1. దీని తర్వాత, HTTP client కనెక్షన్‌ను ముగించండి:

    ```cpp
    httpClient.end();
    ```

1. ఫైల్‌ను తెరిచి `main.cpp` ఈ కొత్త header fileను చేర్చడానికి, ఫైల్ పైభాగంలో కింది include directiveను జోడించండి:

    ```cpp
    #include "text_to_speech.h"
    ```

1. లోని `setup` ఫంక్షన్‌లో, `speechToText.init();`కు చేసే కాల్ కింద, `TextToSpeech` classను ప్రారంభించడానికి కింది వాటిని జోడించండి:

    ```cpp
    textToSpeech.init();
    ```

1. ఈ కోడ్‌ను build చేసి, మీ Wio Terminalకు upload చేసి, serial monitor ద్వారా పరీక్షించండి. మీ function app నడుస్తోందని నిర్ధారించుకోండి.

    function app నుంచి తిరిగి వచ్చిన అందుబాటులో ఉన్న వాయిస్‌ల జాబితాతో పాటు, ఎంచుకున్న వాయిస్‌ను కూడా మీరు చూస్తారు.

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

## టెక్స్ట్‌ను మాటగా మార్చండి

ఉపయోగించడానికి ఒక వాయిస్‌ను ఎంచుకున్న తర్వాత, టెక్స్ట్‌ను మాటగా మార్చడానికి దాన్ని ఉపయోగించవచ్చు. మాటను టెక్స్ట్‌గా మార్చేటప్పుడు ఉన్న మెమరీ పరిమితులే ఇక్కడా వర్తిస్తాయి. కాబట్టి, ReSpeaker ద్వారా ప్లే చేయడానికి సిద్ధంగా ఉండేలా మాటను SD కార్డ్‌లో రాయాలి.

> 💁 ఈ ప్రాజెక్ట్‌లోని మునుపటి పాఠాల్లో, మైక్రోఫోన్ నుంచి రికార్డ్ చేసిన మాటను నిల్వ చేయడానికి flash memoryని ఉపయోగించారు. Seeed audio librariesను ఉపయోగించి SD కార్డ్ నుంచి ఆడియోను ప్లే చేయడం సులభం కాబట్టి, ఈ పాఠంలో SD కార్డ్‌ను ఉపయోగిస్తారు.

పరిగణనలోకి తీసుకోవాల్సిన మరో పరిమితి కూడా ఉంది: speech service నుంచి లభించే ఆడియో డేటా, అలాగే Wio Terminal మద్దతు ఇచ్చే ఫార్మాట్‌లు. పూర్తి కంప్యూటర్లతో పోలిస్తే, మైక్రోకంట్రోలర్‌ల ఆడియో లైబ్రరీలు మద్దతు ఇచ్చే ఆడియో ఫార్మాట్‌లు చాలా పరిమితంగా ఉండవచ్చు. ఉదాహరణకు, ReSpeaker ద్వారా ధ్వనిని ప్లే చేయగల Seeed Arduino Audio library, 44.1KHz sample rate ఉన్న ఆడియోకు మాత్రమే మద్దతు ఇస్తుంది. Azure speech services అనేక ఫార్మాట్‌లలో ఆడియోను అందించగలవు, కానీ వాటిలో ఏదీ ఈ sample rateను ఉపయోగించదు. అవి 8KHz, 16KHz, 24KHz మరియు 48KHzలను మాత్రమే అందిస్తాయి. అంటే ఆడియోను 44.1KHzకు మళ్లీ sample చేయాలి. దీనికి Wio Terminal వద్ద ఉన్న వనరుల కంటే, ముఖ్యంగా మెమరీ కంటే, ఎక్కువ వనరులు అవసరమవుతాయి.

ఇలాంటి డేటాను మార్చాల్సి వచ్చినప్పుడు, ముఖ్యంగా ఆ డేటా వెబ్ అభ్యర్థన ద్వారా వచ్చినట్లయితే, serverless కోడ్‌ను ఉపయోగించడం చాలా సందర్భాల్లో మెరుగైన మార్గం. Wio Terminal, మార్చాల్సిన టెక్స్ట్‌ను పంపుతూ serverless ఫంక్షన్‌ను పిలవగలదు. ఆ serverless ఫంక్షన్ టెక్స్ట్‌ను మాటగా మార్చడానికి speech serviceను పిలవడంతో పాటు, అవసరమైన sample rateకు ఆడియోను మళ్లీ sample చేయగలదు. ఆపై SD కార్డ్‌లో నిల్వ చేసి ReSpeaker ద్వారా ప్లే చేయడానికి Wio Terminalకు అవసరమైన రూపంలో ఆడియోను తిరిగి పంపగలదు.

### టెక్స్ట్‌ను మాటగా మార్చే serverless ఫంక్షన్‌ను సృష్టించే పని

1. మీ `smart-timer-trigger` ప్రాజెక్ట్‌ను VS Codeలో తెరిచి, virtual environment సక్రియంగా ఉందని నిర్ధారించుకుంటూ టెర్మినల్‌ను తెరవండి. సక్రియంగా లేకపోతే, టెర్మినల్‌ను మూసి మళ్లీ సృష్టించండి.

1. ఈ యాప్‌కు `text-to-speech` అనే కొత్త HTTP triggerను, functions app ప్రాజెక్ట్ యొక్క root ఫోల్డర్‌లోని VS Code టెర్మినల్ నుంచి కింది కమాండ్‌ను ఉపయోగించి జోడించండి:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    ఇది `text-to-speech`.

1. ఆ [librosa](https://librosa.org) Pip packageలో ఆడియోను మళ్లీ sample చేసే ఫంక్షన్‌లు ఉన్నాయి. కాబట్టి, దీన్ని `requirements.txt` ఫైల్‌కు జోడించండి:

    ```sh
    librosa
    ```

    దీన్ని జోడించిన తర్వాత, VS Code టెర్మినల్ నుంచి కింది కమాండ్‌ను ఉపయోగించి Pip packageలను ఇన్‌స్టాల్ చేయండి:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OSతో సహా Linuxను ఉపయోగిస్తున్నట్లయితే, మీరు `libsndfile` ను కింది కమాండ్‌తో ఇన్‌స్టాల్ చేయాల్సి రావచ్చు:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. టెక్స్ట్‌ను మాటగా మార్చడానికి, speech API keyను నేరుగా ఉపయోగించలేరు. బదులుగా, access token అభ్యర్థనను authenticate చేయడానికి API keyను ఉపయోగించి access tokenను అభ్యర్థించాలి. `__init__.py` ఫోల్డర్‌లోని `text-to-speech` ఫైల్‌ను తెరిచి, అందులోని మొత్తం కోడ్‌ను కింది దానితో భర్తీ చేయండి:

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

    ఇది settings నుంచి చదివే location మరియు speech key కోసం constantsను నిర్వచిస్తుంది. ఆపై speech service కోసం access tokenను పొందే `get_access_token` ఫంక్షన్‌ను నిర్వచిస్తుంది.

1. ఈ కోడ్ కింద, కింది వాటిని జోడించండి:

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

    ఇది టెక్స్ట్‌ను మాటగా మార్చే HTTP triggerను నిర్వచిస్తుంది. ఇది అభ్యర్థనకు సెట్ చేసిన JSON బాడీ నుంచి మార్చాల్సిన టెక్స్ట్, భాష మరియు వాయిస్‌ను తీసుకుని, మాటను అభ్యర్థించడానికి SSMLను రూపొందించి, access tokenను ఉపయోగించి authenticate చేస్తూ సంబంధిత REST APIను పిలుస్తుంది. ఈ REST API కాల్, ఆడియోను 16-bit, 48KHz mono WAV ఫైల్‌గా encode చేసి తిరిగి అందిస్తుంది. దీనిని `playback_format`విలువ నిర్వచిస్తుంది; ఇది REST API కాల్‌కు పంపబడుతుంది.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. మీ function appను స్థానికంగా అమలు చేయండి లేదా cloudకు deploy చేయండి. ఆపై మీ `text-to-timer` HTTP triggerను పరీక్షించిన విధంగానే, curl వంటి సాధనంతో దీన్ని పిలవవచ్చు. భాష, వాయిస్ మరియు టెక్స్ట్‌ను JSON బాడీగా పంపాలని నిర్ధారించుకోండి:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    దీన్ని భర్తీ చేయండి `<language>` మీ భాషతో, ఉదాహరణకు `en-GB`లేదా `zh-CN`తో దీన్ని భర్తీ చేయండి. దీన్ని భర్తీ చేయండి `<voice>` మీరు ఉపయోగించాలనుకునే వాయిస్‌తో. దీన్ని భర్తీ చేయండి `<text>` మాటగా మార్చాలనుకునే టెక్స్ట్‌తో. ఫలితాన్ని ఫైల్‌లో సేవ్ చేసి, WAV ఫైల్‌లను ప్లే చేయగల ఏ ఆడియో ప్లేయర్‌తోనైనా వినవచ్చు.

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

    ఇది ఆడియోను `hello.wav` ప్రస్తుత డైరెక్టరీలో సేవ్ చేస్తుంది.

> ఈ కోడ్‌ను మీరు [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) ఫోల్డర్‌లో కనుగొనవచ్చు.

### మీ Wio Terminal నుంచి మాటను పొందే పని

1. మీ `smart-timer` ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే, దాన్ని VS Codeలో తెరవండి.

1. ఫైల్‌ను తెరిచి, మీ function app కోసం URLను జోడించండి: `config.h` ఫైల్‌ను తెరిచి, మీ function app కోసం URLను జోడించండి:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    దీన్ని భర్తీ చేయండి `<URL>` మీ function appలోని `text-to-speech` HTTP trigger కోసం ఉన్న URLతో దీన్ని భర్తీ చేయండి. ఇది `TEXT_TO_TIMER_FUNCTION_URL`విలువతో సమానంగా ఉంటుంది, అయితే ఫంక్షన్ పేరు `text-to-speech` బదులుగా `text-to-timer`.

1. ఫైల్‌ను తెరిచి `text_to_speech.h` ఫైల్‌ను తెరిచి, `public` లోని `TextToSpeech` classలోని విభాగానికి కింది methodను జోడించండి:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. లోని `convertTextToSpeech` methodకు, function appకు పంపాల్సిన JSONను సృష్టించే కింది కోడ్‌ను జోడించండి:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ఇది భాష, వాయిస్ మరియు టెక్స్ట్‌ను JSON డాక్యుమెంట్‌లో రాసి, ఆపై దాన్ని stringగా serialize చేస్తుంది.

1. దీని కింద, function appను పిలవడానికి కింది కోడ్‌ను జోడించండి:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ఇది HTTPClientను సృష్టించి, ఆపై JSON డాక్యుమెంట్‌ను ఉపయోగించి టెక్స్ట్‌ను మాటగా మార్చే HTTP triggerకు POST అభ్యర్థన చేస్తుంది.

1. కాల్ విజయవంతమైతే, function app కాల్ నుంచి తిరిగి వచ్చిన ముడి బైనరీ డేటాను SD కార్డ్‌లోని ఫైల్‌కు stream చేయవచ్చు. దీన్ని చేయడానికి కింది కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ ప్రతిస్పందనను తనిఖీ చేస్తుంది. అది 200 అయితే (విజయం)అయితే, బైనరీ డేటా SD కార్డ్ rootలోని `SPEECH.WAV`.

1. అనే ఫైల్‌కు stream చేయబడుతుంది. ఈ method చివరలో, HTTP కనెక్షన్‌ను మూసివేయండి:

    ```cpp
    httpClient.end();
    ```

1. మాట్లాడాల్సిన వచనాన్ని ఇప్పుడు ఆడియోగా మార్చవచ్చు. లోని `main.cpp` ఫైల్‌లో, కింది పంక్తిని `say` ఫంక్షన్ చివర జోడించి, చెప్పాల్సిన వచనాన్ని ఆడియోగా మార్చండి:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### పని - మీ Wio Terminal నుండి ఆడియోను ప్లే చేయండి

**త్వరలో వస్తుంది**

## మీ functions app‌ను క్లౌడ్‌కు డిప్లాయ్ చేయడం

functions app‌ను స్థానికంగా రన్ చేయడానికి కారణం `librosa` Linuxలోని Pip ప్యాకేజీకి డిఫాల్ట్‌గా ఇన్‌స్టాల్ కాని లైబ్రరీపై ఆధారపడటం. ఫంక్షన్ app రన్ కావడానికి ముందు ఆ లైబ్రరీని ఇన్‌స్టాల్ చేయాలి. ఫంక్షన్ app‌లు సర్వర్‌లెస్—మీరు స్వయంగా నిర్వహించగల సర్వర్‌లు ఉండవు, కాబట్టి ఈ లైబ్రరీని ముందుగానే ఇన్‌స్టాల్ చేసే మార్గం లేదు.

దీనికి బదులుగా, Docker కంటైనర్‌ను ఉపయోగించి మీ functions app‌ను డిప్లాయ్ చేయాలి. మీ functions app‌కు కొత్త ఇన్‌స్టెన్స్‌ను ప్రారంభించాల్సిన ప్రతిసారీ క్లౌడ్ ఈ కంటైనర్‌ను డిప్లాయ్ చేస్తుంది (ఉదాహరణకు, డిమాండ్ అందుబాటులో ఉన్న వనరులను మించినప్పుడు, లేదా కొంతకాలం functions app‌ను ఉపయోగించకపోవడంతో అది మూసివేయబడినప్పుడు).

Docker ద్వారా function app‌ను సెటప్ చేసి డిప్లాయ్ చేయడానికి సంబంధించిన సూచనలు ఇక్కడ ఉన్నాయి: [Microsoft Docs‌లో Linuxపై కస్టమ్ కంటైనర్‌ను ఉపయోగించి ఫంక్షన్‌ను సృష్టించే డాక్యుమెంటేషన్](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

దీన్ని డిప్లాయ్ చేసిన తర్వాత, ఈ ఫంక్షన్‌ను యాక్సెస్ చేయడానికి మీరు మీ Wio Terminal కోడ్‌ను మార్చవచ్చు:

1. Azure Functions సర్టిఫికెట్‌ను దీనికి జోడించండి `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. వీటికి సంబంధించిన అన్ని include‌లను మార్చండి `<WiFiClient.h>` గా `<WiFiClientSecure.h>`.

1. అన్ని `WiFiClient` ఫీల్డ్‌లను దీనికి మార్చండి `WiFiClientSecure`.

1. ఒక `WiFiClientSecure` ఫీల్డ్ ఉన్న ప్రతి క్లాస్‌లో, ఒక constructor‌ను జోడించి, ఆ constructor‌లో సర్టిఫికెట్‌ను సెట్ చేయండి:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
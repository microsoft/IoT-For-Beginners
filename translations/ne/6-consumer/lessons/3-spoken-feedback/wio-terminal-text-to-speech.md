# पाठलाई वाणीमा रूपान्तरण - Wio Terminal

यस पाठको भागमा, बोलिने प्रतिक्रिया दिन तपाईंले पाठलाई वाणीमा रूपान्तरण गर्नुहुनेछ।

## पाठलाई वाणीमा रूपान्तरण

अघिल्लो पाठमा तपाईंले वाणीलाई पाठमा रूपान्तरण गर्न प्रयोग गरेको Speech Services SDK, पाठलाई फेरि वाणीमा रूपान्तरण गर्न पनि प्रयोग गर्न सकिन्छ।

## आवाजहरूको सूची प्राप्त गर्नुहोस्

वाणी अनुरोध गर्दा, प्रयोग गरिने आवाज दिनुपर्छ, किनकि विभिन्न आवाजहरू प्रयोग गरेर वाणी उत्पन्न गर्न सकिन्छ। प्रत्येक भाषाले विभिन्न आवाजहरूको दायरा समर्थन गर्छ, र Speech Services SDK बाट प्रत्येक भाषाका लागि समर्थित आवाजहरूको सूची प्राप्त गर्न सकिन्छ। यहाँ माइक्रोकन्ट्रोलरका सीमितताहरू लागू हुन्छन्—पाठलाई वाणीमा रूपान्तरण गर्ने सेवाले समर्थन गर्ने आवाजहरूको सूची प्राप्त गर्ने अनुरोधले 77KB भन्दा ठूलो JSON कागजात फर्काउँछ, जुन Wio Terminal ले प्रशोधन गर्न सक्नेभन्दा धेरै ठूलो छ। यो लेख्दाको समयमा, पूर्ण सूचीमा 215 वटा आवाज छन्, र प्रत्येकलाई निम्नजस्तो JSON कागजातद्वारा परिभाषित गरिएको छ:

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

यो JSON **Aria** आवाजका लागि हो, जसमा धेरै आवाज शैलीहरू छन्। पाठलाई वाणीमा रूपान्तरण गर्दा आवश्यक पर्ने एउटै कुरा छोटो नाम हो, `en-US-AriaNeural`.

तपाईंले आफ्नो माइक्रोकन्ट्रोलरमा यो सम्पूर्ण सूची डाउनलोड र डिकोड गर्नुको सट्टा, प्रयोग गरिरहनुभएको भाषाका आवाजहरूको सूची प्राप्त गर्न थप केही serverless कोड लेख्नुपर्नेछ र त्यसलाई आफ्नो Wio Terminal बाट कल गर्नुपर्नेछ। त्यसपछि तपाईंको कोडले सूचीबाट उपयुक्त आवाज छनोट गर्न सक्छ, जस्तै उसले भेटेको पहिलो आवाज।

### कार्य - आवाजहरूको सूची प्राप्त गर्ने serverless function बनाउनुहोस्

1. आफ्नो `smart-timer-trigger` प्रोजेक्ट VS Code मा खोल्नुहोस् र virtual environment सक्रिय भएको सुनिश्चित गर्दै टर्मिनल खोल्नुहोस्। यदि सक्रिय छैन भने, टर्मिनल बन्द गरेर फेरि खोल्नुहोस्।

1. खोल्नुहोस् `local.settings.json` फाइलमा Speech API key र location का सेटिङहरू थप्नुहोस्:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    प्रतिस्थापन गर्नुहोस् `<key>` आफ्नो Speech Service स्रोतको API key ले। प्रतिस्थापन गर्नुहोस् `<location>` Speech Service स्रोत सिर्जना गर्दा प्रयोग गर्नुभएको location ले।

1. यस एपमा नाम दिइएको नयाँ HTTP trigger थप्नुहोस् `get-voices` functions app project को root folder भित्र रहेको VS Code टर्मिनलबाट निम्न आदेश प्रयोग गरेर:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    यसले नाम दिइएको HTTP trigger सिर्जना गर्नेछ `get-voices`.

1. को सामग्री बदल्नुहोस् `__init__.py` भित्र रहेको फाइल `get-voices` फोल्डरलाई निम्नले प्रतिस्थापन गर्नुहोस्:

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

    यो कोडले आवाजहरू प्राप्त गर्न endpoint मा HTTP अनुरोध गर्छ। आवाजहरूको यो सूची सबै भाषाका आवाजहरू भएको JSON को ठूलो समूह हो, त्यसैले अनुरोधको body मा दिइएको भाषाका आवाजहरू मात्र छानिन्छन्, त्यसपछि shortname निकालेर JSON सूचीका रूपमा फर्काइन्छ। पाठलाई वाणीमा रूपान्तरण गर्न आवश्यक मान shortname नै हो, त्यसैले यही मान मात्र फर्काइन्छ।

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. आफ्नो function app स्थानीय रूपमा चलाउनुहोस्। त्यसपछि आफ्नो `text-to-timer` HTTP trigger परीक्षण गरेको जस्तै curl जस्ता उपकरण प्रयोग गरेर यसलाई कल गर्न सक्नुहुन्छ। JSON body का रूपमा आफ्नो भाषा पठाउन नबिर्सनुहोस्:

    ```json
    {
        "language":"<language>"
    }
    ```

    प्रतिस्थापन गर्नुहोस् `<language>` आफ्नो भाषाले, जस्तै `en-GB`, वा `zh-CN`.

> 💁 तपाईंले यो कोड यहाँ फेला पार्न सक्नुहुन्छ: [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) फोल्डर।

### कार्य - आफ्नो Wio Terminal बाट आवाज प्राप्त गर्नुहोस्

1. खोल्नुहोस् `smart-timer` प्रोजेक्ट पहिले नै खुला छैन भने VS Code मा खोल्नुहोस्।

1. खोल्नुहोस् `config.h` हेडर फाइल र आफ्नो function app को URL थप्नुहोस्:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    प्रतिस्थापन गर्नुहोस् `<URL>` को URL ले `get-voices` आफ्नो function app को HTTP trigger। यो मान `TEXT_TO_TIMER_FUNCTION_URL`को जस्तै हुनेछ, तर function को नाम `get-voices` को सट्टा `text-to-timer`.

1. भित्र नयाँ फाइल सिर्जना गर्नुहोस् `src` नामको `text_to_speech.h`। पाठलाई वाणीमा रूपान्तरण गर्ने class परिभाषित गर्न यो प्रयोग हुनेछ।

1. नयाँ फाइलको सुरुमा निम्न include निर्देशनहरू थप्नुहोस् `text_to_speech.h` फाइल:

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

1. यसको तल निम्न कोड थपेर `TextToSpeech` class घोषणा गर्नुहोस्, साथै एप्लिकेसनका बाँकी भागमा प्रयोग गर्न सकिने एउटा instance पनि बनाउनुहोस्:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. आफ्नो functions app कल गर्न WiFi client घोषणा गर्नुपर्छ। निम्न कुरा थप्नुहोस् `private` class को खण्डमा:

    ```cpp
    WiFiClient _client;
    ```

1. भित्र `private` खण्डमा, चयन गरिएको आवाजका लागि एउटा field थप्नुहोस्:

    ```cpp
    String _voice;
    ```

1. मा `public` खण्डमा एउटा `init` पहिलो आवाज प्राप्त गर्ने function थप्नुहोस्:

    ```cpp
    void init()
    {
    }
    ```

1. आवाजहरू प्राप्त गर्न भाषा भएको JSON कागजात functions app मा पठाउनुपर्छ। यो JSON कागजात बनाउन निम्न कोड थप्नुहोस् `init` यो JSON कागजात बनाउन function मा:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. त्यसपछि एउटा सिर्जना गर्नुहोस् `HTTPClient`, अनि JSON कागजात पोस्ट गर्दै आवाजहरू प्राप्त गर्न त्यसलाई functions app कल गर्न प्रयोग गर्नुहोस्:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. यसको तल response code जाँच गर्ने कोड थप्नुहोस्, र यदि यो 200 भएमा (सफलता), आवाजहरूको सूची निकाल्नुहोस् र सूचीबाट पहिलो आवाज प्राप्त गर्नुहोस्:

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

1. त्यसपछि HTTP client जडान बन्द गर्नुहोस्:

    ```cpp
    httpClient.end();
    ```

1. खोल्नुहोस् `main.cpp` फाइल, र यो नयाँ header file समावेश गर्न सुरुमा निम्न include निर्देशन थप्नुहोस्:

    ```cpp
    #include "text_to_speech.h"
    ```

1. मा `setup` function मा, कलपछि `speechToText.init();`, निम्न कुरा थपेर `TextToSpeech` class सुरु गर्नुहोस्:

    ```cpp
    textToSpeech.init();
    ```

1. यो कोड build गर्नुहोस्, आफ्नो Wio Terminal मा upload गर्नुहोस् र serial monitor मार्फत परीक्षण गर्नुहोस्। आफ्नो function app चलिरहेको छ भन्ने सुनिश्चित गर्नुहोस्।

    तपाईंले function app बाट फर्किएका उपलब्ध आवाजहरूको सूची र चयन गरिएको आवाज देख्नुहुनेछ।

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

## पाठलाई वाणीमा रूपान्तरण गर्नुहोस्

प्रयोग गर्ने आवाज प्राप्त गरेपछि, त्यसलाई पाठलाई वाणीमा रूपान्तरण गर्न प्रयोग गर्न सकिन्छ। वाणीलाई पाठमा रूपान्तरण गर्दा पनि आवाजहरूको जस्तै मेमोरी सीमा लागू हुन्छ, त्यसैले ReSpeaker मार्फत बजाउनका लागि वाणीलाई SD card मा लेख्नुपर्नेछ।

> 💁 यस प्रोजेक्टका अघिल्ला पाठहरूमा तपाईंले माइक्रोफोनबाट कैद गरिएको वाणी भण्डारण गर्न flash memory प्रयोग गर्नुभएको थियो। यस पाठमा SD card प्रयोग गरिएको छ, किनकि Seeed audio libraries प्रयोग गरेर त्यसबाट audio बजाउन सजिलो हुन्छ।

विचार गर्नुपर्ने अर्को सीमा पनि छ: Speech Service बाट उपलब्ध audio data र Wio Terminal ले समर्थन गर्ने ढाँचाहरू। पूर्ण कम्प्युटरभन्दा फरक, माइक्रोकन्ट्रोलरका audio libraries ले समर्थन गर्ने audio ढाँचाहरू निकै सीमित हुन सक्छन्। उदाहरणका लागि, ReSpeaker मार्फत आवाज बजाउन सक्ने Seeed Arduino Audio library ले 44.1KHz sample rate भएको audio मात्र समर्थन गर्छ। Azure Speech Services ले विभिन्न ढाँचामा audio उपलब्ध गराउन सक्छ, तर तीमध्ये कुनैले पनि यो sample rate प्रयोग गर्दैनन्; तिनले 8KHz, 16KHz, 24KHz र 48KHz मात्र उपलब्ध गराउँछन्। यसको अर्थ audio लाई 44.1KHz मा पुनः sample गर्नुपर्छ, जसका लागि Wio Terminal सँग उपलब्ध स्रोतभन्दा बढी स्रोत चाहिन्छ, विशेष गरी मेमोरी।

यसरी data परिमार्जन गर्नुपर्ने अवस्थामा, विशेष गरी data वेब अनुरोधमार्फत प्राप्त भएको हो भने, serverless कोड प्रयोग गर्नु प्रायः राम्रो हुन्छ। Wio Terminal ले रूपान्तरण गर्नुपर्ने पाठ पठाएर serverless function कल गर्न सक्छ, र serverless function ले पाठलाई वाणीमा रूपान्तरण गर्न Speech Service कल गर्नुका साथै audio लाई आवश्यक sample rate मा पुनः sample गर्न सक्छ। त्यसपछि यसले Wio Terminal ले SD card मा भण्डारण गर्न र ReSpeaker मार्फत बजाउन आवश्यक पर्ने ढाँचामा audio फर्काउन सक्छ।

### कार्य - पाठलाई वाणीमा रूपान्तरण गर्ने serverless function बनाउनुहोस्

1. आफ्नो `smart-timer-trigger` प्रोजेक्ट VS Code मा खोल्नुहोस् र virtual environment सक्रिय भएको सुनिश्चित गर्दै टर्मिनल खोल्नुहोस्। यदि सक्रिय छैन भने, टर्मिनल बन्द गरेर फेरि खोल्नुहोस्।

1. यस एपमा नाम दिइएको नयाँ HTTP trigger थप्नुहोस् `text-to-speech` functions app project को root folder भित्र रहेको VS Code टर्मिनलबाट निम्न आदेश प्रयोग गरेर:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    यसले नाम दिइएको HTTP trigger सिर्जना गर्नेछ `text-to-speech`.

1. को [librosa](https://librosa.org) Pip प्याकेजमा audio पुनः sample गर्ने function हरू छन्, त्यसैले यो थप्नुहोस् `requirements.txt` फाइलमा:

    ```sh
    librosa
    ```

    यो थपेपछि, VS Code टर्मिनलबाट निम्न आदेश प्रयोग गरेर Pip प्याकेजहरू स्थापना गर्नुहोस्:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OS सहित Linux प्रयोग गर्दै हुनुहुन्छ भने, तपाईंले स्थापना गर्नुपर्ने हुन सक्छ `libsndfile` निम्न आदेश प्रयोग गरेर:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. पाठलाई वाणीमा रूपान्तरण गर्न, Speech API key सिधै प्रयोग गर्न मिल्दैन। यसको सट्टा, access token अनुरोधलाई प्रमाणित गर्न API key प्रयोग गरी access token अनुरोध गर्नुपर्छ। खोल्नुहोस् `__init__.py` को फाइल `text-to-speech` फोल्डर र त्यसमा रहेको सबै कोड निम्नले प्रतिस्थापन गर्नुहोस्:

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

    यसले settings बाट पढिने location र speech key का स्थिर मानहरू परिभाषित गर्छ। त्यसपछि यसले Speech Service का लागि access token प्राप्त गर्ने `get_access_token` function परिभाषित गर्छ।

1. यो कोडको तल निम्न कुरा थप्नुहोस्:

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

    यसले पाठलाई वाणीमा रूपान्तरण गर्ने HTTP trigger परिभाषित गर्छ। यसले अनुरोधमा सेट गरिएको JSON body बाट रूपान्तरण गर्नुपर्ने पाठ, भाषा र आवाज निकाल्छ, वाणी अनुरोध गर्न SSML बनाउँछ, त्यसपछि access token प्रयोग गरी प्रमाणित गर्दै सम्बन्धित REST API कल गर्छ। यो REST API कलले audio लाई 16-bit, 48KHz mono WAV फाइलका रूपमा encode गरेर फर्काउँछ, जसलाई `playback_format`को मानले परिभाषित गर्छ र REST API कलमा पठाइन्छ।

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. आफ्नो function app स्थानीय रूपमा चलाउनुहोस् वा cloud मा deploy गर्नुहोस्। त्यसपछि आफ्नो `text-to-timer` HTTP trigger परीक्षण गरेको जस्तै curl जस्ता उपकरण प्रयोग गरेर यसलाई कल गर्न सक्नुहुन्छ। JSON body का रूपमा भाषा, आवाज र पाठ पठाउन नबिर्सनुहोस्:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    प्रतिस्थापन गर्नुहोस् `<language>` आफ्नो भाषाले, जस्तै `en-GB`, वा `zh-CN`। प्रतिस्थापन गर्नुहोस् `<voice>` प्रयोग गर्न चाहनुभएको आवाजले। प्रतिस्थापन गर्नुहोस् `<text>` वाणीमा रूपान्तरण गर्न चाहनुभएको पाठले। तपाईंले नतिजा फाइलमा सुरक्षित गर्न र WAV फाइल बजाउन सक्ने कुनै पनि audio player बाट बजाउन सक्नुहुन्छ।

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

    यसले audio यहाँ सुरक्षित गर्नेछ `hello.wav` हालको directory मा।

> 💁 तपाईंले यो कोड यहाँ फेला पार्न सक्नुहुन्छ: [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) फोल्डर।

### कार्य - आफ्नो Wio Terminal बाट वाणी प्राप्त गर्नुहोस्

1. खोल्नुहोस् `smart-timer` प्रोजेक्ट पहिले नै खुला छैन भने VS Code मा खोल्नुहोस्।

1. खोल्नुहोस् `config.h` हेडर फाइल र आफ्नो function app को URL थप्नुहोस्:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    प्रतिस्थापन गर्नुहोस् `<URL>` को URL ले `text-to-speech` आफ्नो function app को HTTP trigger। यो मान `TEXT_TO_TIMER_FUNCTION_URL`को जस्तै हुनेछ, तर function को नाम `text-to-speech` को सट्टा `text-to-timer`.

1. खोल्नुहोस् `text_to_speech.h` हेडर फाइल र निम्न method थप्नुहोस् `public` को खण्डमा `TextToSpeech` class:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. मा `convertTextToSpeech` method मा, functions app मा पठाउन JSON बनाउन निम्न कोड थप्नुहोस्:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    यसले भाषा, आवाज र पाठलाई JSON कागजातमा लेख्छ, अनि त्यसलाई string मा serialize गर्छ।

1. यसको तल, functions app कल गर्न निम्न कोड थप्नुहोस्:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    यसले HTTPClient सिर्जना गर्छ, त्यसपछि JSON कागजात प्रयोग गरी पाठलाई वाणीमा रूपान्तरण गर्ने HTTP trigger मा POST अनुरोध गर्छ।

1. कल सफल भएमा, functions app को कलबाट फर्किएको raw binary data लाई SD card को फाइलमा stream गर्न सकिन्छ। यसो गर्न निम्न कोड थप्नुहोस्:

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

    यो कोडले response जाँच्छ, र यदि यो 200 भएमा (सफलता), binary data SD Card को root मा नाम दिइएको फाइलमा stream गरिन्छ `SPEECH.WAV`.

1. यो method को अन्त्यमा HTTP जडान बन्द गर्नुहोस्:

    ```cpp
    httpClient.end();
    ```

1. अब बोलिने पाठलाई अडियोमा रूपान्तरण गर्न सकिन्छ। `main.cpp` फाइलमा, निम्न लाइनलाई `say` फङ्सनको अन्त्यमा थप्नुहोस्, ताकि बोलिने पाठलाई अडियोमा रूपान्तरण गर्न सकियोस्:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### कार्य — तपाईंको Wio Terminal बाट अडियो प्ले गर्नुहोस्

**चाँडै आउँदैछ**

## तपाईंको फङ्सन्स एपलाई क्लाउडमा डिप्लोय गर्ने

फङ्सन्स एप स्थानीय रूपमा चलाउनुको कारण यो हो कि `librosa` Linux मा Pip प्याकेजलाई पूर्वनिर्धारित रूपमा इन्स्टल नभएको एउटा लाइब्रेरीमा निर्भरता छ, र फङ्सन्स एप चल्नुअघि त्यो लाइब्रेरी इन्स्टल गर्नुपर्ने हुन्छ। फङ्सन्स एपहरू सर्भरलेस हुन्छन्—तपाईंले आफैँ व्यवस्थापन गर्न सक्ने कुनै सर्भर हुँदैन, त्यसैले यो लाइब्रेरी पहिल्यै इन्स्टल गर्ने कुनै उपाय हुँदैन।

यसको सट्टा Docker कन्टेनर प्रयोग गरेर फङ्सन्स एप डिप्लोय गर्नुहोस्। तपाईंको फङ्सन एपको नयाँ इन्स्ट्यान्स सुरु गर्नुपर्ने बेलामा क्लाउडले यो कन्टेनर डिप्लोय गर्छ (जस्तै, माग उपलब्ध स्रोतभन्दा बढी हुँदा, वा फङ्सन्स एप केही समय प्रयोग नभएर बन्द गरिएको हुँदा).

फङ्सन्स एप सेटअप गर्ने र Docker मार्फत डिप्लोय गर्ने निर्देशनहरू तपाईंले यहाँ पाउन सक्नुहुन्छ: [Microsoft Docs मा Linux मा कस्टम कन्टेनर प्रयोग गरेर फङ्सन सिर्जना गर्ने दस्तावेज](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

यो डिप्लोय भएपछि, यो फङ्सन पहुँच गर्न तपाईंको Wio Terminal को कोडमा आवश्यक परिवर्तन गर्न सक्नुहुन्छ:

1. Azure Functions प्रमाणपत्र थप्नुहोस् `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIFWjCCBEKgAwIBAgIQDxSWXyAgaZlP1ceseIlB4jANBgkqhkiG9w0BAQsFADBa\r\n"
        "MQswCQYDVQQGEwJJRTESMBAGA1UEChMJQmFsdGltb3JlMRMwEQYDVQQLEwpDeWJl\r\n"
        "clRydXN0MSIwIAYDVQQDExlCYWx0aW1vcmUgQ3liZXJUcnVzdCBSb290MB4XDTIw\r\n"
        "MDcyMTIzMDAwMFoXDTI0MTAwODA3MDAwMFowTzELMAkGA1UEBhMCVVMxHjAcBgNV\r\n"
        "BAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEgMB4GA1UEAxMXTWljcm9zb2Z0IFJT\r\n"
        "QSBUTFMgQ0EgMDEwggIiMA0GCSqGSIb3DQEBAQUAA4ICDwAwggIKAoICAQCqYnfP\r\n"
        "mmOyBoTzkDb0mfMUUavqlQo7Rgb9EUEf/lsGWMk4bgj8T0RIzTqk970eouKVuL5R\r\n"
        "IMW/snBjXXgMQ8ApzWRJCZbar879BV8rKpHoAW4uGJssnNABf2n17j9TiFy6BWy+\r\n"
        "IhVnFILyLNK+W2M3zK9gheiWa2uACKhuvgCca5Vw/OQYErEdG7LBEzFnMzTmJcli\r\n"
        "W1iCdXby/vI/OxbfqkKD4zJtm45DJvC9Dh+hpzqvLMiK5uo/+aXSJY+SqhoIEpz+\r\n"
        "rErHw+uAlKuHFtEjSeeku8eR3+Z5ND9BSqc6JtLqb0bjOHPm5dSRrgt4nnil75bj\r\n"
        "c9j3lWXpBb9PXP9Sp/nPCK+nTQmZwHGjUnqlO9ebAVQD47ZisFonnDAmjrZNVqEX\r\n"
        "F3p7laEHrFMxttYuD81BdOzxAbL9Rb/8MeFGQjE2Qx65qgVfhH+RsYuuD9dUw/3w\r\n"
        "ZAhq05yO6nk07AM9c+AbNtRoEcdZcLCHfMDcbkXKNs5DJncCqXAN6LhXVERCw/us\r\n"
        "G2MmCMLSIx9/kwt8bwhUmitOXc6fpT7SmFvRAtvxg84wUkg4Y/Gx++0j0z6StSeN\r\n"
        "0EJz150jaHG6WV4HUqaWTb98Tm90IgXAU4AW2GBOlzFPiU5IY9jt+eXC2Q6yC/Zp\r\n"
        "TL1LAcnL3Qa/OgLrHN0wiw1KFGD51WRPQ0Sh7QIDAQABo4IBJTCCASEwHQYDVR0O\r\n"
        "BBYEFLV2DDARzseSQk1Mx1wsyKkM6AtkMB8GA1UdIwQYMBaAFOWdWTCCR1jMrPoI\r\n"
        "VDaGezq1BE3wMA4GA1UdDwEB/wQEAwIBhjAdBgNVHSUEFjAUBggrBgEFBQcDAQYI\r\n"
        "KwYBBQUHAwIwEgYDVR0TAQH/BAgwBgEB/wIBADA0BggrBgEFBQcBAQQoMCYwJAYI\r\n"
        "KwYBBQUHMAGGGGh0dHA6Ly9vY3NwLmRpZ2ljZXJ0LmNvbTA6BgNVHR8EMzAxMC+g\r\n"
        "LaArhilodHRwOi8vY3JsMy5kaWdpY2VydC5jb20vT21uaXJvb3QyMDI1LmNybDAq\r\n"
        "BgNVHSAEIzAhMAgGBmeBDAECATAIBgZngQwBAgIwCwYJKwYBBAGCNyoBMA0GCSqG\r\n"
        "SIb3DQEBCwUAA4IBAQCfK76SZ1vae4qt6P+dTQUO7bYNFUHR5hXcA2D59CJWnEj5\r\n"
        "na7aKzyowKvQupW4yMH9fGNxtsh6iJswRqOOfZYC4/giBO/gNsBvwr8uDW7t1nYo\r\n"
        "DYGHPpvnpxCM2mYfQFHq576/TmeYu1RZY29C4w8xYBlkAA8mDJfRhMCmehk7cN5F\r\n"
        "JtyWRj2cZj/hOoI45TYDBChXpOlLZKIYiG1giY16vhCRi6zmPzEwv+tk156N6cGS\r\n"
        "Vm44jTQ/rs1sa0JSYjzUaYngoFdZC4OfxnIkQvUIA4TOFmPzNPEFdjcZsgbeEz4T\r\n"
        "cGHTBPK4R28F44qIMCtHRV55VMX53ev6P3hRddJb\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. का सबै include हरू परिवर्तन गरेर `<WiFiClient.h>` मा `<WiFiClientSecure.h>`.

1. सबै `WiFiClient` फिल्डहरू परिवर्तन गरेर `WiFiClientSecure`.

1. जुनसुकै क्लासमा `WiFiClientSecure` फिल्ड छ, त्यहाँ constructor थप्नुहोस् र त्यस constructor मा प्रमाणपत्र सेट गर्नुहोस्:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
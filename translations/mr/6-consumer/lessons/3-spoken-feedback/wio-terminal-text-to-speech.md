# टेक्स्टचे भाषणात रूपांतर - Wio Terminal

या धड्याच्या भागात, बोलून अभिप्राय देण्यासाठी तुम्ही टेक्स्टचे भाषणात रूपांतर कराल.

## टेक्स्टचे भाषणात रूपांतर

मागील धड्यात तुम्ही भाषणाचे टेक्स्टमध्ये रूपांतर करण्यासाठी वापरलेले speech services SDK, टेक्स्टचे पुन्हा भाषणात रूपांतर करण्यासाठीही वापरता येते.

## व्हॉइसची यादी मिळवा

भाषणाची विनंती करताना, वापरायचा व्हॉइस द्यावा लागतो, कारण विविध व्हॉइस वापरून भाषण तयार करता येते. प्रत्येक भाषा अनेक वेगवेगळ्या व्हॉइसना समर्थन देते आणि प्रत्येक भाषेसाठी समर्थित व्हॉइसची यादी speech services SDK मधून मिळवता येते. येथे मायक्रोकंट्रोलरच्या मर्यादा लागू होतात - text to speech सेवांकडून समर्थित व्हॉइसची यादी मिळवण्याच्या विनंतीला 77KB पेक्षा मोठा JSON दस्तऐवज मिळतो, जो Wio Terminal द्वारे प्रक्रिया करण्यासाठी खूपच मोठा आहे. हे लिहितानाच्या वेळी, संपूर्ण यादीत 215 व्हॉइस आहेत आणि प्रत्येकाची व्याख्या पुढीलप्रमाणे JSON दस्तऐवजाद्वारे केली आहे:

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

हा JSON **Aria** व्हॉइससाठी आहे. या व्हॉइसमध्ये अनेक शैली आहेत. टेक्स्टचे भाषणात रूपांतर करताना फक्त लघुनाव `en-US-AriaNeural`.

तुमच्या मायक्रोकंट्रोलरवर ही संपूर्ण यादी डाउनलोड करून डीकोड करण्याऐवजी, तुम्ही वापरत असलेल्या भाषेच्या व्हॉइसची यादी मिळवण्यासाठी आणखी काही serverless कोड लिहावा लागेल आणि तो तुमच्या Wio Terminal मधून कॉल करावा लागेल. त्यानंतर तुमचा कोड यादीतून योग्य व्हॉइस निवडू शकतो, उदाहरणार्थ, त्याला सापडलेला पहिला व्हॉइस.

### कार्य - व्हॉइसची यादी मिळवण्यासाठी serverless फंक्शन तयार करा

1. तुमचा `smart-timer-trigger` प्रकल्प VS Code मध्ये उघडा आणि virtual environment सक्रिय असल्याची खात्री करून टर्मिनल उघडा. ते सक्रिय नसल्यास, टर्मिनल बंद करून पुन्हा तयार करा.

1. उघडा `local.settings.json` फाइल आणि speech API key व स्थानासाठी सेटिंग्ज जोडा:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    बदला `<key>` तुमच्या speech service resource च्या API key ने. बदला `<location>` speech service resource तयार करताना तुम्ही वापरलेल्या स्थानाने.

1. या अॅपमध्ये नावाचा एक नवीन HTTP trigger जोडा `get-voices` functions app प्रकल्पाच्या root folder मधील VS Code टर्मिनलमध्ये पुढील कमांड वापरून:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    यामुळे नावाचा HTTP trigger तयार होईल `get-voices`.

1. मधील `__init__.py` फाइलमधील मजकूर बदला `get-voices` folder मध्ये पुढील मजकूराने:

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

    हा कोड व्हॉइस मिळवण्यासाठी endpoint ला HTTP विनंती करतो. सर्व भाषांचे व्हॉइस असलेली ही यादी JSON चा मोठा संच आहे; त्यामुळे विनंतीच्या body मध्ये दिलेल्या भाषेचे व्हॉइस वेगळे निवडले जातात, त्यानंतर लघुनाव काढून JSON यादीच्या स्वरूपात परत केले जाते. टेक्स्टचे भाषणात रूपांतर करण्यासाठी लघुनाव आवश्यक असतो, म्हणून फक्त हेच मूल्य परत केले जाते.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. तुमचे function app स्थानिकरित्या चालवा. त्यानंतर तुम्ही तुमची `text-to-timer` HTTP trigger तपासण्यासाठी वापरलेल्या पद्धतीप्रमाणेच curl सारख्या साधनाने याला कॉल करू शकता. तुमची भाषा JSON body म्हणून पाठवण्याची खात्री करा:

    ```json
    {
        "language":"<language>"
    }
    ```

    बदला `<language>` तुमच्या भाषेने, उदाहरणार्थ `en-GB`, किंवा `zh-CN`.

> 💁 हा कोड तुम्हाला येथे मिळेल [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder मध्ये.

### कार्य - तुमच्या Wio Terminal वरून व्हॉइस मिळवा

1. उघडा `smart-timer` प्रकल्प आधीच उघडा नसल्यास तो VS Code मध्ये उघडा.

1. उघडा `config.h` header फाइल आणि तुमच्या function app ची URL जोडा:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    बदला `<URL>` तुमच्या function app मधील `get-voices` HTTP trigger च्या URL ने. हे मूल्य `TEXT_TO_TIMER_FUNCTION_URL`साठी असलेल्या मूल्याप्रमाणेच असेल, फक्त function चे नाव `get-voices` ऐवजी `text-to-timer`.

1. मध्ये एक नवीन फाइल तयार करा `src` नावाची `text_to_speech.h`. ही फाइल टेक्स्टचे भाषणात रूपांतर करणारा वर्ग परिभाषित करण्यासाठी वापरली जाईल.

1. नवीन `text_to_speech.h` फाइलच्या सुरुवातीला पुढील include directives जोडा:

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

1. पुढे खालील कोड जोडून `TextToSpeech` वर्ग घोषित करा आणि अनुप्रयोगाच्या उर्वरित भागात वापरता येईल असा एक instance तयार करा:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. तुमच्या functions app ला कॉल करण्यासाठी, तुम्हाला WiFi client घोषित करावा लागेल. वर्गाच्या `private` विभागात पुढील मजकूर जोडा:

    ```cpp
    WiFiClient _client;
    ```

1. च्या `private` विभागात, निवडलेल्या व्हॉइससाठी एक field जोडा:

    ```cpp
    String _voice;
    ```

1. च्या `public` विभागात, पहिला व्हॉइस मिळवणारे `init` फंक्शन जोडा:

    ```cpp
    void init()
    {
    }
    ```

1. व्हॉइस मिळवण्यासाठी, भाषेसह JSON दस्तऐवज functions app कडे पाठवावा लागेल. हे JSON दस्तऐवज तयार करण्यासाठी पुढील कोड `init` फंक्शनमध्ये जोडा:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. पुढे एक `HTTPClient`तयार करा, नंतर व्हॉइस मिळवण्यासाठी त्याचा वापर करून JSON दस्तऐवज POST करत functions app ला कॉल करा:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. याखाली प्रतिसाद कोड तपासण्यासाठी कोड जोडा आणि तो 200 असल्यास (यशस्वी), व्हॉइसची यादी काढा आणि त्यातून पहिला व्हॉइस मिळवा:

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

1. यानंतर, HTTP client कनेक्शन बंद करा:

    ```cpp
    httpClient.end();
    ```

1. उघडा `main.cpp` फाइल आणि ही नवीन header फाइल समाविष्ट करण्यासाठी सुरुवातीला पुढील include directive जोडा:

    ```cpp
    #include "text_to_speech.h"
    ```

1. मध्ये `setup` फंक्शनमध्ये, ला केलेल्या कॉलच्या खाली `speechToText.init();`, प्रारंभ करण्यासाठी पुढील मजकूर जोडा `TextToSpeech` वर्ग:

    ```cpp
    textToSpeech.init();
    ```

1. हा कोड बिल्ड करा, तो तुमच्या Wio Terminal वर अपलोड करा आणि serial monitor द्वारे तपासून पाहा. तुमचे function app चालू असल्याची खात्री करा.

    function app कडून परत आलेली उपलब्ध व्हॉइसची यादी आणि निवडलेला व्हॉइस तुम्हाला दिसेल.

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

## टेक्स्टचे भाषणात रूपांतर करा

वापरण्यासाठी व्हॉइस मिळाल्यानंतर, त्याचा वापर टेक्स्टचे भाषणात रूपांतर करण्यासाठी करता येतो. भाषणाचे टेक्स्टमध्ये रूपांतर करताना व्हॉइसप्रमाणेच मेमरीच्या मर्यादा लागू होतात; त्यामुळे ReSpeaker द्वारे प्ले करण्यासाठी भाषण SD कार्डवर लिहावे लागेल.

> 💁 या प्रकल्पातील आधीच्या धड्यांमध्ये तुम्ही मायक्रोफोनमधून रेकॉर्ड केलेले भाषण साठवण्यासाठी flash memory वापरली होती. या धड्यात SD कार्ड वापरले आहे, कारण Seeed audio libraries वापरून त्यावरून ऑडिओ प्ले करणे सोपे आहे.

आणखी एक मर्यादा विचारात घ्यावी लागेल: speech service कडून मिळणारा ऑडिओ डेटा आणि Wio Terminal समर्थित करत असलेले फॉरमॅट. पूर्ण संगणकांच्या तुलनेत, मायक्रोकंट्रोलरसाठीच्या ऑडिओ लायब्ररी समर्थित ऑडिओ फॉरमॅटच्या बाबतीत खूप मर्यादित असू शकतात. उदाहरणार्थ, ReSpeaker द्वारे ध्वनी प्ले करू शकणारी Seeed Arduino Audio लायब्ररी फक्त 44.1KHz sample rate वरील ऑडिओला समर्थन देते. Azure speech services अनेक फॉरमॅटमध्ये ऑडिओ देऊ शकतात, परंतु त्यांपैकी कोणताही हा sample rate वापरत नाही; ते फक्त 8KHz, 16KHz, 24KHz आणि 48KHz देतात. याचा अर्थ ऑडिओचा sample rate 44.1KHz करावा लागेल, आणि यासाठी Wio Terminal कडे असलेल्या संसाधनांपेक्षा अधिक संसाधने लागतील, विशेषतः मेमरी.

अशा प्रकारे डेटा हाताळण्याची गरज असताना, विशेषतः तो डेटा वेब कॉलद्वारे मिळत असल्यास, serverless कोड वापरणे अनेकदा अधिक चांगले ठरते. Wio Terminal रूपांतर करायचा मजकूर पाठवून serverless function ला कॉल करू शकतो. हा serverless function मजकूराचे भाषणात रूपांतर करण्यासाठी speech service ला कॉल करू शकतो आणि ऑडिओचा आवश्यक sample rate मध्ये पुन्हा नमुना घेऊ शकतो. त्यानंतर तो ऑडिओ Wio Terminal ला SD कार्डवर साठवून ReSpeaker द्वारे प्ले करण्यासाठी आवश्यक असलेल्या स्वरूपात परत करू शकतो.

### कार्य - टेक्स्टचे भाषणात रूपांतर करण्यासाठी serverless function तयार करा

1. तुमचा `smart-timer-trigger` प्रकल्प VS Code मध्ये उघडा आणि virtual environment सक्रिय असल्याची खात्री करून टर्मिनल उघडा. ते सक्रिय नसल्यास, टर्मिनल बंद करून पुन्हा तयार करा.

1. या अॅपमध्ये नावाचा एक नवीन HTTP trigger जोडा `text-to-speech` functions app प्रकल्पाच्या root folder मधील VS Code टर्मिनलमध्ये पुढील कमांड वापरून:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    यामुळे नावाचा HTTP trigger तयार होईल `text-to-speech`.

1. पॅकेज [librosa](https://librosa.org) मध्ये ऑडिओचा पुन्हा sample rate घेण्यासाठी फंक्शन्स आहेत; म्हणून हे `requirements.txt` फाइलमध्ये जोडा:

    ```sh
    librosa
    ```

    हे जोडल्यानंतर, VS Code टर्मिनलमधून पुढील कमांड वापरून Pip packages इन्स्टॉल करा:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ तुम्ही Linux, Raspberry Pi OS सह, वापरत असल्यास तुम्हाला इन्स्टॉल करावे लागू शकते `libsndfile` पुढील कमांड वापरून:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. टेक्स्टचे भाषणात रूपांतर करण्यासाठी speech API key थेट वापरता येत नाही. त्याऐवजी, access token विनंतीचे प्रमाणीकरण करण्यासाठी API key वापरून access token मागवावा लागतो. उघडा `__init__.py` मधील फाइल `text-to-speech` folder आणि त्यातील सर्व कोड पुढील मजकूराने बदला:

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

    हा कोड सेटिंग्जमधून वाचल्या जाणाऱ्या स्थानासाठी आणि speech key साठी constants परिभाषित करतो. त्यानंतर तो speech service साठी access token मिळवणारे `get_access_token` फंक्शन परिभाषित करतो.

1. या कोडच्या खाली पुढील मजकूर जोडा:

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

    हा कोड टेक्स्टचे भाषणात रूपांतर करणारा HTTP trigger परिभाषित करतो. तो विनंतीसाठी सेट केलेल्या JSON body मधून रूपांतर करायचा मजकूर, भाषा आणि व्हॉइस काढतो, भाषणाची विनंती करण्यासाठी SSML तयार करतो, आणि मग access token वापरून प्रमाणीकरण करत संबंधित REST API ला कॉल करतो. या REST API कॉलमधून ऑडिओ 16-bit, 48KHz mono WAV फाइल म्हणून एन्कोड केलेला परत येतो. त्याची व्याख्या `playback_format`च्या मूल्याने केली आहे आणि ते REST API कॉलला पाठवले जाते.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. तुमचे function app स्थानिकरित्या चालवा किंवा cloud वर deploy करा. त्यानंतर तुमचा `text-to-timer` HTTP trigger तपासण्यासाठी वापरलेल्या पद्धतीप्रमाणेच curl सारख्या साधनाने याला कॉल करू शकता. भाषा, व्हॉइस आणि मजकूर JSON body म्हणून पाठवण्याची खात्री करा:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    बदला `<language>` तुमच्या भाषेने, उदाहरणार्थ `en-GB`, किंवा `zh-CN`. बदला `<voice>` तुम्हाला वापरायच्या व्हॉइसने. बदला `<text>` तुम्हाला भाषणात रूपांतर करायच्या मजकूराने. आउटपुट फाइलमध्ये साठवून WAV फाइल प्ले करू शकणाऱ्या कोणत्याही audio player मध्ये प्ले करू शकता.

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

    यामुळे ऑडिओ येथे साठवला जाईल `hello.wav` सध्याच्या directory मध्ये.

> 💁 हा कोड तुम्हाला येथे मिळेल [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder मध्ये.

### कार्य - तुमच्या Wio Terminal वरून भाषण मिळवा

1. उघडा `smart-timer` प्रकल्प आधीच उघडा नसल्यास तो VS Code मध्ये उघडा.

1. उघडा `config.h` header फाइल आणि तुमच्या function app ची URL जोडा:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    बदला `<URL>` तुमच्या function app मधील `text-to-speech` HTTP trigger च्या URL ने. हे मूल्य `TEXT_TO_TIMER_FUNCTION_URL`साठी असलेल्या मूल्याप्रमाणेच असेल, फक्त function चे नाव `text-to-speech` ऐवजी `text-to-timer`.

1. उघडा `text_to_speech.h` header फाइल आणि पुढील method `public` विभागात जोडा `TextToSpeech` वर्ग:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. च्या `convertTextToSpeech` method मध्ये functions app कडे पाठवण्यासाठी JSON तयार करणारा पुढील कोड जोडा:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    यामुळे भाषा, व्हॉइस आणि मजकूर JSON दस्तऐवजात लिहिला जातो आणि त्यानंतर तो string मध्ये serialize केला जातो.

1. याखाली functions app ला कॉल करण्यासाठी पुढील कोड जोडा:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    यामुळे HTTPClient तयार होतो, त्यानंतर JSON दस्तऐवज वापरून text to speech HTTP trigger ला POST विनंती केली जाते.

1. कॉल यशस्वी झाल्यास, function app कॉलमधून परत आलेला raw binary data SD कार्डवरील फाइलमध्ये stream करता येतो. हे करण्यासाठी पुढील कोड जोडा:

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

    हा कोड प्रतिसाद तपासतो आणि तो 200 असल्यास (यशस्वी), binary data SD Card च्या root मधील नावाच्या फाइलमध्ये stream केला जातो `SPEECH.WAV`.

1. या method च्या शेवटी, HTTP कनेक्शन बंद करा:

    ```cpp
    httpClient.end();
    ```

1. आता बोलायचा मजकूर ऑडिओमध्ये रूपांतरित करता येतो. `main.cpp` फाइलमध्ये, खालील ओळ `say` फंक्शनच्या शेवटी जोडा, जेणेकरून बोलायचा मजकूर ऑडिओमध्ये रूपांतरित होईल:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### कार्य — तुमच्या Wio Terminal वरून ऑडिओ प्ले करा

**लवकरच उपलब्ध**

## तुमचे फंक्शन्स अॅप क्लाउडवर उपयोजित करणे

फंक्शन्स अॅप स्थानिक पातळीवर चालवण्याचे कारण म्हणजे `librosa` पॅकेजला लिनक्सवर अशा लायब्ररीची आवश्यकता असते जी डीफॉल्टनुसार इन्स्टॉल केलेली नसते; फंक्शन्स अॅप चालण्यापूर्वी ती इन्स्टॉल करावी लागते. फंक्शन्स अॅप सर्व्हरलेस असतात—तुम्ही स्वतः व्यवस्थापित करू शकता असे सर्व्हर नसतात, त्यामुळे ही लायब्ररी आधीपासून इन्स्टॉल करण्याचा कोणताही मार्ग नसतो.

त्याऐवजी Docker कंटेनर वापरून तुमचे फंक्शन्स अॅप उपयोजित करणे हा यावरचा उपाय आहे. तुमच्या फंक्शन्स अॅपची नवीन प्रत सुरू करण्याची गरज भासेल तेव्हा क्लाउड हा कंटेनर उपयोजित करतो (उदाहरणार्थ, मागणी उपलब्ध संसाधनांपेक्षा जास्त झाल्यास, किंवा फंक्शन्स अॅप काही काळ वापरले गेले नाही आणि बंद केले गेले असल्यास).

फंक्शन्स अॅप सेट अप करण्याच्या आणि Docker द्वारे उपयोजित करण्याच्या सूचना तुम्हाला [Microsoft Docs वरील कस्टम कंटेनर वापरून Linux वर फंक्शन तयार करण्याच्या दस्तऐवजीकरणात मिळतील](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

हे उपयोजित झाल्यानंतर, या फंक्शनमध्ये प्रवेश मिळवण्यासाठी तुम्ही तुमचा Wio Terminal कोड बदलू शकता:

1. Azure Functions चे प्रमाणपत्र `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. सर्व `<WiFiClient.h>` चे include बदलून `<WiFiClientSecure.h>`.

1. सर्व `WiFiClient` फील्ड्सचे रूपांतर करून `WiFiClientSecure`.

1. ज्या प्रत्येक वर्गात `WiFiClientSecure` फील्ड आहे, त्या वर्गात कन्स्ट्रक्टर जोडा आणि त्या कन्स्ट्रक्टरमध्ये प्रमाणपत्र सेट करा:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
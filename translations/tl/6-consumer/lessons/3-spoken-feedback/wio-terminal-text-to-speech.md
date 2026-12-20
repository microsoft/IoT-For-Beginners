# Text to speech - Wio Terminal

Sa bahaging ito ng aralin, iko-convert mo ang text sa speech upang makapagbigay ng pasalitang feedback.

## Text to speech

Maaaring gamitin ang speech services SDK na ginamit mo sa nakaraang aralin upang i-convert ang speech sa text para ibalik ito sa speech.

## Kumuha ng listahan ng mga boses

Kapag humihiling ng speech, kailangan mong tukuyin ang boses na gagamitin dahil maaaring gumawa ng speech gamit ang iba't ibang boses. Sinusuportahan ng bawat wika ang iba't ibang boses, at makukuha mo ang listahan ng mga sinusuportahang boses para sa bawat wika mula sa speech services SDK. Dito nagiging mahalaga ang mga limitasyon ng microcontroller — JSON document na mahigit 77KB ang laki ng tawag upang makuha ang listahan ng mga boses na sinusuportahan ng text to speech services, na napakalaki para maproseso ng Wio Terminal. Sa oras ng pagsulat nito, naglalaman ang buong listahan ng 215 na boses, na bawat isa ay tinutukoy ng JSON document na gaya nito:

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

Ang JSON na ito ay para sa **Aria** na boses, na may maraming istilo ng boses. Ang shortname lang ang kailangan kapag kino-convert ang text sa speech, `en-US-AriaNeural`.

Sa halip na i-download at i-decode ang buong listahang ito sa iyong microcontroller, kakailanganin mong magsulat ng dagdag na serverless code upang kunin ang listahan ng mga boses para sa wikang ginagamit mo, at tawagin ito mula sa Wio Terminal mo. Pagkatapos, maaaring pumili ang code mo ng angkop na boses mula sa listahan, gaya ng unang makita nito.

### Gawain - gumawa ng serverless function para kumuha ng listahan ng mga boses

1. Buksan ang iyong `smart-timer-trigger` project sa VS Code, at buksan ang terminal habang tinitiyak na naka-activate ang virtual environment. Kung hindi, isara at muling likhain ang terminal.

1. Buksan ang `local.settings.json` file at idagdag ang mga setting para sa speech API key at lokasyon:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Palitan ang `<key>` ng API key para sa iyong speech service resource. Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang speech service resource.

1. Magdagdag ng bagong HTTP trigger sa app na ito na tatawaging `get-voices` gamit ang sumusunod na command sa terminal ng VS Code, mula sa root folder ng proyekto ng functions app:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Gagawa ito ng HTTP trigger na tatawaging `get-voices`.

1. Palitan ang laman ng `__init__.py` file sa `get-voices` folder gamit ang sumusunod:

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

    Nagpapadala ang code na ito ng HTTP request sa endpoint upang kunin ang mga boses. Malaking bloke ng JSON ang listahan ng mga boses na ito, na naglalaman ng mga boses para sa lahat ng wika, kaya sinasala ang mga boses para sa wikang ipinasa sa request body, kinukuha ang shortname, at ibinabalik ito bilang JSON list. Ang shortname ang halagang kailangan para i-convert ang text sa speech, kaya ito lang ang ibinabalik.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Patakbuhin ang function app mo nang lokal. Pagkatapos, maaari mo itong tawagin gamit ang tool gaya ng curl, sa paraang katulad ng pagsubok mo sa iyong `text-to-timer` HTTP trigger. Tiyaking ipasa ang wika bilang JSON body:

    ```json
    {
        "language":"<language>"
    }
    ```

    Palitan ang `<language>` ng iyong wika, gaya ng `en-GB`, o `zh-CN`.

> 💁 Makikita mo ang code na ito sa [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder.

### Gawain - kunin ang boses mula sa Wio Terminal mo

1. Buksan ang `smart-timer` project sa VS Code kung hindi pa ito nakabukas.

1. Buksan ang `config.h` header file at idagdag ang URL para sa function app mo:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Palitan ang `<URL>` ng URL para sa `get-voices` HTTP trigger sa function app mo. Kapareho ito ng halaga para sa `TEXT_TO_TIMER_FUNCTION_URL`, maliban na ang pangalan ng function ay `get-voices` sa halip na `text-to-timer`.

1. Gumawa ng bagong file sa `src` folder na tatawaging `text_to_speech.h`. Gagamitin ito para tumukoy ng class na magko-convert mula text tungo sa speech.

1. Idagdag ang sumusunod na mga include directive sa itaas ng bagong `text_to_speech.h` file:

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

1. Idagdag ang sumusunod na code sa ibaba nito upang ideklara ang `TextToSpeech` class, kasama ang isang instance na magagamit sa natitirang bahagi ng application:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Para tawagin ang functions app mo, kailangan mong magdeklara ng WiFi client. Idagdag ang sumusunod sa `private` seksiyon ng class:

    ```cpp
    WiFiClient _client;
    ```

1. Sa `private` seksiyon, magdagdag ng field para sa napiling boses:

    ```cpp
    String _voice;
    ```

1. Sa `public` seksiyon, magdagdag ng `init` function na kukuha sa unang boses:

    ```cpp
    void init()
    {
    }
    ```

1. Para makuha ang mga boses, kailangang magpadala ng JSON document na naglalaman ng wika sa functions app. Idagdag ang sumusunod na code sa `init` function upang gawin ang JSON document na ito:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Sunod, gumawa ng `HTTPClient`, pagkatapos ay gamitin ito para tawagin ang functions app at kunin ang mga boses sa pamamagitan ng pagpapadala ng JSON document:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Sa ibaba nito, magdagdag ng code para tingnan ang response code, at kung 200 ito (tagumpay), kunin ang listahan ng mga boses at ang unang boses mula rito:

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

1. Pagkatapos nito, tapusin ang koneksiyon ng HTTP client:

    ```cpp
    httpClient.end();
    ```

1. Buksan ang `main.cpp` file, at idagdag ang sumusunod na include directive sa itaas nito para isama ang bagong header file na ito:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Sa `setup` function, sa ibaba ng tawag sa `speechToText.init();`, idagdag ang sumusunod para masimulan ang `TextToSpeech` class:

    ```cpp
    textToSpeech.init();
    ```

1. I-build ang code na ito, i-upload ito sa Wio Terminal mo, at subukan ito gamit ang serial monitor. Tiyaking tumatakbo ang function app mo.

    Makikita mo ang listahan ng mga available na boses na ibinalik ng function app, pati ang napiling boses.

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

## I-convert ang text sa speech

Kapag mayroon ka nang boses na gagamitin, magagamit ito para i-convert ang text sa speech. Nalalapat din ang parehong mga limitasyon sa memory gaya ng sa mga boses kapag kino-convert ang speech sa text, kaya kakailanganin mong isulat ang speech sa SD card upang maipapatugtog ito sa ReSpeaker.

> 💁 Sa mga naunang aralin sa proyektong ito, gumamit ka ng flash memory upang mag-imbak ng speech na nakuha mula sa mikropono. Gumagamit ang araling ito ng SD card dahil mas madaling magpatugtog ng audio mula rito gamit ang mga audio library ng Seeed.

May isa pang limitasyong dapat isaalang-alang: ang available na audio data mula sa speech service at ang mga format na sinusuportahan ng Wio Terminal. Di-gaya ng mga full-size na computer, maaaring napakalimitado ng mga format ng audio na sinusuportahan ng mga audio library para sa microcontroller. Halimbawa, 44.1KHz sample rate lang ang sinusuportahan ng Seeed Arduino Audio library na nakapagpapatugtog ng tunog sa ReSpeaker. Makakapagbigay ng audio ang Azure speech services sa iba't ibang format, ngunit wala sa mga ito ang gumagamit ng sample rate na ito; 8KHz, 16KHz, 24KHz at 48KHz lang ang ibinibigay ng mga ito. Nangangahulugan ito na kailangang i-resample ang audio sa 44.1KHz, isang prosesong mangangailangan ng mas maraming resource kaysa sa taglay ng Wio Terminal, lalo na ng memory.

Kapag kailangang manipulahin ang data nang ganito, mas mainam madalas na gumamit ng serverless code, lalo na kung kinukuha ang data sa pamamagitan ng web call. Maaaring tumawag ang Wio Terminal sa isang serverless function at ipasa rito ang text na iko-convert. Maaari namang tawagin ng serverless function ang speech service upang i-convert ang text sa speech, at i-resample din ang audio sa kinakailangang sample rate. Pagkatapos, maibabalik nito ang audio sa format na kailangan ng Wio Terminal upang maiimbak ito sa SD card at patugtugin sa ReSpeaker.

### Gawain - gumawa ng serverless function para i-convert ang text sa speech

1. Buksan ang iyong `smart-timer-trigger` project sa VS Code, at buksan ang terminal habang tinitiyak na naka-activate ang virtual environment. Kung hindi, isara at muling likhain ang terminal.

1. Magdagdag ng bagong HTTP trigger sa app na ito na tatawaging `text-to-speech` gamit ang sumusunod na command sa terminal ng VS Code, mula sa root folder ng proyekto ng functions app:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Gagawa ito ng HTTP trigger na tatawaging `text-to-speech`.

1. Ang [librosa](https://librosa.org) Pip package ay may mga function para mag-resample ng audio, kaya idagdag ito sa `requirements.txt` file:

    ```sh
    librosa
    ```

    Kapag naidagdag na ito, i-install ang mga Pip package gamit ang sumusunod na command sa terminal ng VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Kung gumagamit ka ng Linux, kabilang ang Raspberry Pi OS, maaaring kailanganin mong i-install ang `libsndfile` gamit ang sumusunod na command:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Para i-convert ang text sa speech, hindi mo maaaring direktang gamitin ang speech API key. Sa halip, kailangan mong humiling ng access token at gamitin ang API key upang patotohanan ang kahilingan para sa access token. Buksan ang `__init__.py` file mula sa `text-to-speech` folder at palitan ang lahat ng code dito ng sumusunod:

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

    Tinutukoy nito ang mga constant para sa lokasyon at speech key na babasahin mula sa mga setting. Pagkatapos, tinutukoy nito ang `get_access_token` function na kukuha ng access token para sa speech service.

1. Sa ibaba ng code na ito, idagdag ang sumusunod:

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

    Tinutukoy nito ang HTTP trigger na nagko-convert ng text sa speech. Kinukuha nito ang text na iko-convert, ang wika at ang boses mula sa JSON body na nakatakda sa request, bumubuo ng SSML upang humiling ng speech, at pagkatapos ay tinatawag ang kaugnay na REST API gamit ang access token para sa pagpapatotoo. Ibinabalik ng REST API call na ito ang audio na naka-encode bilang 16-bit, 48KHz mono WAV file, na tinutukoy ng halagang `playback_format`, na ipinapadala sa REST API call.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Patakbuhin nang lokal ang function app mo, o i-deploy ito sa cloud. Pagkatapos, maaari mo itong tawagin gamit ang tool gaya ng curl, sa paraang katulad ng pagsubok mo sa iyong `text-to-timer` HTTP trigger. Tiyaking ipasa ang wika, boses at text bilang JSON body:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Palitan ang `<language>` ng iyong wika, gaya ng `en-GB`, o `zh-CN`. Palitan ang `<voice>` ng boses na gusto mong gamitin. Palitan ang `<text>` ng text na gusto mong i-convert sa speech. Maaari mong i-save ang output sa isang file at patugtugin ito gamit ang anumang audio player na nakapagpapatugtog ng mga WAV file.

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

    Ise-save nito ang audio sa `hello.wav` sa kasalukuyang direktoryo.

> 💁 Makikita mo ang code na ito sa [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder.

### Gawain - kunin ang speech mula sa Wio Terminal mo

1. Buksan ang `smart-timer` project sa VS Code kung hindi pa ito nakabukas.

1. Buksan ang `config.h` header file at idagdag ang URL para sa function app mo:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Palitan ang `<URL>` ng URL para sa `text-to-speech` HTTP trigger sa function app mo. Kapareho ito ng halaga para sa `TEXT_TO_TIMER_FUNCTION_URL`, maliban na ang pangalan ng function ay `text-to-speech` sa halip na `text-to-timer`.

1. Buksan ang `text_to_speech.h` header file at idagdag ang sumusunod na method sa `public` seksiyon ng `TextToSpeech` class:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Sa `convertTextToSpeech` method, idagdag ang sumusunod na code upang gawin ang JSON na ipapadala sa functions app:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Isinusulat nito ang wika, boses at text sa JSON document, at pagkatapos ay sini-serialize ito bilang string.

1. Sa ibaba nito, idagdag ang sumusunod na code upang tawagin ang function app:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Gumagawa ito ng HTTPClient, at pagkatapos ay nagpapadala ng POST request gamit ang JSON document sa text to speech HTTP trigger.

1. Kung matagumpay ang tawag, maaaring i-stream ang hilaw na binary data na ibinalik ng tawag sa function app papunta sa isang file sa SD card. Idagdag ang sumusunod na code para gawin ito:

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

    Sinusuri ng code na ito ang response, at kung 200 ito (tagumpay), ini-stream ang binary data sa isang file sa root ng SD Card na pinangalanang `SPEECH.WAV`.

1. Sa dulo ng method na ito, isara ang HTTP connection:

    ```cpp
    httpClient.end();
    ```

1. Maaari na ngayong i-convert sa audio ang tekstong bibigkasin. Sa `main.cpp` file, idagdag ang sumusunod na linya sa dulo ng `say` function para i-convert sa audio ang tekstong sasabihin:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Gawain - magpatugtog ng audio mula sa iyong Wio Terminal

**Malapit na**

## Pag-de-deploy ng iyong functions app sa cloud

Ang dahilan kung bakit pinapatakbo nang lokal ang functions app ay dahil ang `librosa` Pip package sa Linux ay may dependency sa isang library na hindi naka-install bilang default, at kailangang i-install bago mapatakbo ang function app. Serverless ang mga function app—walang mga server na maaari mong pamahalaan mismo, kaya walang paraan para i-install nang maaga ang library na ito.

Sa halip, para magawa ito, i-deploy ang iyong functions app gamit ang Docker container. Ide-deploy ng cloud ang container na ito tuwing kailangan nitong magpaandar ng bagong instance ng iyong function app (gaya ng kapag lumampas ang demand sa mga available na resource, o kung hindi nagamit ang function app nang ilang panahon at isinara ito).

Makikita mo ang mga tagubilin para mag-set up ng function app at mag-deploy gamit ang Docker sa [dokumentasyon sa paggawa ng function sa Linux gamit ang custom na container sa Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Kapag na-deploy na ito, maaari mong i-port ang code ng iyong Wio Terminal upang ma-access ang function na ito:

1. Idagdag ang certificate ng Azure Functions sa `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Palitan ang lahat ng include na `<WiFiClient.h>` ng `<WiFiClientSecure.h>`.

1. Baguhin ang lahat ng `WiFiClient` field sa `WiFiClientSecure`.

1. Sa bawat class na may `WiFiClientSecure` field, magdagdag ng constructor at itakda ang certificate sa constructor na iyon:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
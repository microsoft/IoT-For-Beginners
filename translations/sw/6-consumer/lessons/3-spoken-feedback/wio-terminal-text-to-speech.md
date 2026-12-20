# Maandishi kwenda sauti - Wio Terminal

Katika sehemu hii ya somo, utabadilisha maandishi kuwa sauti ili kutoa mrejesho wa kusemwa.

## Maandishi kwenda sauti

SDK ya huduma za usemi uliyotumia katika somo lililopita kubadilisha usemi kuwa maandishi inaweza kutumika kubadilisha maandishi kuwa usemi tena.

## Pata orodha ya sauti

Unapoomba usemi, unahitaji kutoa sauti ya kutumia, kwa kuwa usemi unaweza kuzalishwa kwa sauti mbalimbali. Kila lugha inaauni sauti tofauti tofauti, na unaweza kupata orodha ya sauti zinazoungwa mkono kwa kila lugha kutoka kwenye SDK ya huduma za usemi. Hapa ndipo vikwazo vya vidhibiti vidogo vinapoanza kutumika - ombi la kupata orodha ya sauti zinazoungwa mkono na huduma za kubadilisha maandishi kuwa usemi ni hati ya JSON yenye ukubwa unaozidi 77KB, ambayo ni kubwa mno kuchakatwa na Wio Terminal. Wakati wa kuandika haya, orodha kamili ina sauti 215, kila moja ikiwa imefafanuliwa na hati ya JSON kama ifuatayo:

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

JSON hii ni ya sauti ya **Aria** , ambayo ina mitindo mingi ya sauti. Unachohitaji tu unapobadilisha maandishi kuwa usemi ni shortname, `en-US-AriaNeural`.

Badala ya kupakua na kusimbua orodha hii yote kwenye kidhibiti chako kidogo, utahitaji kuandika msimbo mwingine wa serverless ili kupata orodha ya sauti za lugha unayotumia, na kupiga simu hii kutoka kwenye Wio Terminal yako. Kisha msimbo wako unaweza kuchagua sauti inayofaa kutoka kwenye orodha, kama vile sauti ya kwanza inayopatikana.

### Kazi - unda chaguo la kukokotoa la serverless ili kupata orodha ya sauti

1. Fungua `smart-timer-trigger` mradi wako katika VS Code, na ufungue terminal huku ukihakikisha mazingira pepe yamewashwa. Ikiwa hayajawashwa, funga terminal na uunde nyingine.

1. Fungua faili ya `local.settings.json` na uongeze mipangilio ya ufunguo na eneo la API ya speech:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Badilisha `<key>` kwa ufunguo wa API wa rasilimali yako ya huduma ya usemi. Badilisha `<location>` kwa eneo ulilotumia ulipounda rasilimali ya huduma ya usemi.

1. Ongeza kichochezi kipya cha HTTP kwenye programu hii kinachoitwa `get-voices` kwa kutumia amri ifuatayo kutoka ndani ya terminal ya VS Code, katika folda kuu ya mradi wa programu ya functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Hii itaunda kichochezi cha HTTP kinachoitwa `get-voices`.

1. Badilisha yaliyomo kwenye faili ya `__init__.py` katika folda ya `get-voices` kwa yafuatayo:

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

    Msimbo huu hutuma ombi la HTTP kwenye endpoint ili kupata sauti. Orodha hii ya sauti ni kipande kikubwa cha JSON chenye sauti za lugha zote, kwa hiyo sauti za lugha iliyotumwa kwenye sehemu ya mwili wa ombi huchujwa, kisha shortname hutolewa na kurejeshwa kama orodha ya JSON. Shortname ndiyo thamani inayohitajika kubadilisha maandishi kuwa usemi, kwa hiyo thamani hii pekee ndiyo hurejeshwa.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Endesha programu yako ya function ndani ya kompyuta yako. Kisha unaweza kupiga simu hii kwa kutumia zana kama curl, kwa njia ileile uliyotumia kujaribu kichochezi chako cha `text-to-timer` HTTP. Hakikisha umetuma lugha yako kama sehemu ya mwili ya JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Badilisha `<language>` kwa lugha yako, kama vile `en-GB`, au `zh-CN`.

> 💁 Unaweza kupata msimbo huu katika folda ya [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Kazi - pata sauti kutoka kwenye Wio Terminal yako

1. Fungua `smart-timer` mradi katika VS Code ikiwa bado haujaufungua.

1. Fungua faili ya `config.h` header na uongeze URL ya programu yako ya function:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Badilisha `<URL>` kwa URL ya kichochezi cha `get-voices` HTTP kwenye programu yako ya function. Hii itakuwa sawa na thamani ya `TEXT_TO_TIMER_FUNCTION_URL`, isipokuwa jina la function litakuwa `get-voices` badala ya `text-to-timer`.

1. Unda faili mpya katika folda ya `src` inayoitwa `text_to_speech.h`. Faili hii itatumika kufafanua darasa la kubadilisha maandishi kuwa usemi.

1. Ongeza maagizo yafuatayo ya include juu ya faili mpya ya `text_to_speech.h` :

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

1. Ongeza msimbo ufuatao hapa chini ili kutangaza darasa la `TextToSpeech` , pamoja na mfano unaoweza kutumika katika sehemu nyingine za programu:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Ili kupiga simu kwenye programu yako ya functions, unahitaji kutangaza mteja wa WiFi. Ongeza yafuatayo kwenye sehemu ya `private` ya darasa:

    ```cpp
    WiFiClient _client;
    ```

1. Katika sehemu ya `private` , ongeza sehemu ya sauti iliyochaguliwa:

    ```cpp
    String _voice;
    ```

1. Katika sehemu ya `public` , ongeza chaguo la kukokotoa la `init` litakalopata sauti ya kwanza:

    ```cpp
    void init()
    {
    }
    ```

1. Ili kupata sauti, hati ya JSON yenye lugha inahitaji kutumwa kwenye programu ya function. Ongeza msimbo ufuatao kwenye chaguo la kukokotoa la `init` ili kuunda hati hii ya JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Kisha unda `HTTPClient`, halafu itumie kupiga simu kwenye programu ya functions ili kupata sauti, kwa kutuma hati ya JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Chini ya hapa ongeza msimbo wa kuangalia msimbo wa jibu, na ikiwa ni 200 (mafanikio), kisha utoe orodha ya sauti na uchukue sauti ya kwanza kutoka kwenye orodha:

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

1. Baada ya hapo, funga muunganisho wa mteja wa HTTP:

    ```cpp
    httpClient.end();
    ```

1. Fungua faili ya `main.cpp` , na uongeze maagizo yafuatayo ya include juu yake ili kujumuisha faili hii mpya ya header:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Katika chaguo la kukokotoa la `setup` , chini ya mwito wa `speechToText.init();`, ongeza yafuatayo ili kuanzisha darasa la `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Jenga msimbo huu, upakie kwenye Wio Terminal yako na ujaribu kupitia kifuatiliaji cha serial. Hakikisha programu yako ya function inaendeshwa.

    Utaona orodha ya sauti zinazopatikana ikirejeshwa kutoka kwenye programu ya function, pamoja na sauti iliyochaguliwa.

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

## Badilisha maandishi kuwa usemi

Ukishakuwa na sauti ya kutumia, inaweza kutumika kubadilisha maandishi kuwa usemi. Vikwazo vilevile vya kumbukumbu vinavyohusu sauti pia hutumika unapobadilisha usemi kuwa maandishi, kwa hiyo utahitaji kuhifadhi usemi kwenye kadi ya SD tayari kuchezwa kupitia ReSpeaker.

> 💁 Katika masomo yaliyotangulia ya mradi huu ulitumia kumbukumbu ya flash kuhifadhi usemi uliorekodiwa kutoka kwenye maikrofoni. Somo hili linatumia kadi ya SD kwa kuwa ni rahisi zaidi kucheza sauti kutoka humo kwa kutumia maktaba za sauti za Seeed.

Pia kuna kizuizi kingine cha kuzingatia: data ya sauti inayopatikana kutoka kwenye huduma ya usemi, na miundo inayoungwa mkono na Wio Terminal. Tofauti na kompyuta za kawaida, maktaba za sauti za vidhibiti vidogo zinaweza kuwa na vikwazo vingi kuhusu miundo ya sauti inayoungwa mkono. Kwa mfano, maktaba ya Seeed Arduino Audio inayoweza kucheza sauti kupitia ReSpeaker inaauni sauti yenye kiwango cha sampuli cha 44.1KHz pekee. Huduma za usemi za Azure zinaweza kutoa sauti katika miundo mbalimbali, lakini hakuna inayotumia kiwango hiki cha sampuli; zinatoa 8KHz, 16KHz, 24KHz na 48KHz pekee. Hii inamaanisha kuwa sauti inahitaji kusampuliwa upya hadi 44.1KHz, jambo linalohitaji rasilimali zaidi kuliko zile ambazo Wio Terminal inazo, hasa kumbukumbu.

Unapohitaji kubadilisha data ya aina hii, mara nyingi ni bora kutumia msimbo wa serverless, hasa ikiwa data inapatikana kupitia mwito wa wavuti. Wio Terminal inaweza kupiga simu kwenye chaguo la kukokotoa la serverless na kutuma maandishi ya kubadilisha; chaguo hilo la kukokotoa linaweza kupiga simu kwenye huduma ya usemi ili kubadilisha maandishi kuwa usemi, na pia kusampuli upya sauti hadi kiwango cha sampuli kinachohitajika. Kisha linaweza kurejesha sauti katika muundo ambao Wio Terminal inahitaji ili ihifadhiwe kwenye kadi ya SD na ichezwe kupitia ReSpeaker.

### Kazi - unda chaguo la kukokotoa la serverless ili kubadilisha maandishi kuwa usemi

1. Fungua `smart-timer-trigger` mradi wako katika VS Code, na ufungue terminal huku ukihakikisha mazingira pepe yamewashwa. Ikiwa hayajawashwa, funga terminal na uunde nyingine.

1. Ongeza kichochezi kipya cha HTTP kwenye programu hii kinachoitwa `text-to-speech` kwa kutumia amri ifuatayo kutoka ndani ya terminal ya VS Code, katika folda kuu ya mradi wa programu ya functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Hii itaunda kichochezi cha HTTP kinachoitwa `text-to-speech`.

1. Kifurushi cha [librosa](https://librosa.org) cha Pip kina chaguo za kukokotoa za kusampuli upya sauti, kwa hiyo ongeza hiki kwenye faili ya `requirements.txt` :

    ```sh
    librosa
    ```

    Baada ya kuongeza hiki, sakinisha vifurushi vya Pip kwa kutumia amri ifuatayo kutoka kwenye terminal ya VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Ikiwa unatumia Linux, ikiwemo Raspberry Pi OS, huenda ukahitaji kusakinisha `libsndfile` kwa kutumia amri ifuatayo:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Ili kubadilisha maandishi kuwa usemi, huwezi kutumia ufunguo wa API ya speech moja kwa moja; badala yake unahitaji kuomba tokeni ya ufikiaji, ukitumia ufunguo wa API kuthibitisha ombi la tokeni ya ufikiaji. Fungua faili ya `__init__.py` kutoka kwenye folda ya `text-to-speech` na ubadilishe msimbo wote uliomo kwa yafuatayo:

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

    Hii inafafanua viambajengo vya kudumu vya eneo na ufunguo wa speech ambavyo vitasomwa kutoka kwenye mipangilio. Kisha inafafanua chaguo la kukokotoa la `get_access_token` litakalopata tokeni ya ufikiaji ya huduma ya usemi.

1. Chini ya msimbo huu, ongeza yafuatayo:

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

    Hii inafafanua kichochezi cha HTTP kinachobadilisha maandishi kuwa usemi. Hutoa maandishi ya kubadilisha, lugha na sauti kutoka kwenye sehemu ya mwili ya JSON iliyowekwa kwenye ombi, huunda SSML ya kuomba usemi, kisha hupiga simu kwenye REST API husika na kuthibitisha kwa kutumia tokeni ya ufikiaji. Mwito huu wa REST API hurejesha sauti iliyosimbwa kama faili ya WAV ya mono ya biti 16, 48KHz, inayofafanuliwa na thamani ya `playback_format`, ambayo hutumwa kwenye mwito wa REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Endesha programu yako ya function ndani ya kompyuta yako, au isambaze kwenye wingu. Kisha unaweza kupiga simu hii kwa kutumia zana kama curl, kwa njia ileile uliyotumia kujaribu kichochezi chako cha `text-to-timer` HTTP. Hakikisha umetuma lugha, sauti na maandishi kama sehemu ya mwili ya JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Badilisha `<language>` kwa lugha yako, kama vile `en-GB`, au `zh-CN`. Badilisha `<voice>` kwa sauti unayotaka kutumia. Badilisha `<text>` kwa maandishi unayotaka kubadilisha kuwa usemi. Unaweza kuhifadhi matokeo kwenye faili na kuyacheza kwa kutumia kicheza sauti chochote kinachoweza kucheza faili za WAV.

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

    Hii itahifadhi sauti kwenye `hello.wav` katika saraka ya sasa.

> 💁 Unaweza kupata msimbo huu katika folda ya [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Kazi - pata usemi kutoka kwenye Wio Terminal yako

1. Fungua `smart-timer` mradi katika VS Code ikiwa bado haujaufungua.

1. Fungua faili ya `config.h` header na uongeze URL ya programu yako ya function:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Badilisha `<URL>` kwa URL ya kichochezi cha `text-to-speech` HTTP kwenye programu yako ya function. Hii itakuwa sawa na thamani ya `TEXT_TO_TIMER_FUNCTION_URL`, isipokuwa jina la function litakuwa `text-to-speech` badala ya `text-to-timer`.

1. Fungua faili ya `text_to_speech.h` header, na uongeze mbinu ifuatayo kwenye sehemu ya `public` ya darasa la `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Katika mbinu ya `convertTextToSpeech` , ongeza msimbo ufuatao ili kuunda JSON ya kutuma kwenye programu ya function:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Hii huandika lugha, sauti na maandishi kwenye hati ya JSON, kisha huisimbua kuwa mfuatano wa herufi.

1. Chini ya hapa, ongeza msimbo ufuatao wa kupiga simu kwenye programu ya function:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Hii huunda HTTPClient, kisha hutuma ombi la POST kwa kutumia hati ya JSON kwenye kichochezi cha HTTP cha kubadilisha maandishi kuwa usemi.

1. Ikiwa mwito utafanikiwa, data ghafi ya mfumo wa jozi iliyorejeshwa kutoka kwenye mwito wa programu ya function inaweza kutiririshwa hadi kwenye faili kwenye kadi ya SD. Ongeza msimbo ufuatao kufanya hivyo:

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

    Msimbo huu hukagua jibu, na ikiwa ni 200 (mafanikio), data ya mfumo wa jozi hutiririshwa hadi kwenye faili katika saraka kuu ya Kadi ya SD inayoitwa `SPEECH.WAV`.

1. Mwishoni mwa mbinu hii, funga muunganisho wa HTTP:

    ```cpp
    httpClient.end();
    ```

1. Maandishi yatakayosemwa sasa yanaweza kubadilishwa kuwa sauti. Katika `main.cpp` faili, ongeza mstari ufuatao mwishoni mwa `say` kitendaji ili kubadilisha maandishi yatakayosemwa kuwa sauti:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Kazi - cheza sauti kutoka kwenye Wio Terminal yako

**Inakuja hivi karibuni**

## Kusambaza programu yako ya functions kwenye wingu

Sababu ya kuendesha programu ya functions ndani ya kompyuta yako ni kwamba `librosa` kifurushi cha Pip kwenye Linux kinategemea maktaba ambayo haijasakinishwa kwa chaguomsingi, na ambayo itahitaji kusakinishwa kabla ya programu ya functions kuweza kuendeshwa. Programu za functions hazina seva maalumu za kusimamia, kwa hiyo hakuna njia ya kusakinisha maktaba hii mapema.

Badala yake, unaweza kusambaza programu yako ya functions kwa kutumia kontena ya Docker. Kontena hili husambazwa na wingu kila linapohitaji kuanzisha mfano mpya wa programu yako ya functions (kwa mfano, mahitaji yanapozidi rasilimali zinazopatikana, au ikiwa programu ya functions haijatumika kwa muda na kuzimwa).

Unaweza kupata maagizo ya kusanidi programu ya functions na kuisambaza kupitia Docker kwenye [nyaraka za kuunda function kwenye Linux kwa kutumia kontena maalum kwenye Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Baada ya kusambazwa, unaweza kurekebisha msimbo wako wa Wio Terminal ili ufikie function hii:

1. Ongeza cheti cha Azure Functions kwenye `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Badilisha maagizo yote ya include ya `<WiFiClient.h>` kuwa `<WiFiClientSecure.h>`.

1. Badilisha sehemu zote za `WiFiClient` kuwa `WiFiClientSecure`.

1. Katika kila darasa lenye `WiFiClientSecure` sehemu, ongeza kijenzi na uweke cheti ndani ya kijenzi hicho:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Tekstas į kalbą – Wio Terminal

Šioje pamokos dalyje tekstą paversite kalba, kad būtų pateikiamas garsinis atsakas.

## Teksto vertimas į kalbą

Kalbos paslaugų SDK, kurį praėjusioje pamokoje naudojote kalbai į tekstą versti, galima naudoti ir tekstui atgal į kalbą versti.

## Gauti balsų sąrašą

Norėdami generuoti kalbą, turite nurodyti naudojamą balsą, nes kalbą galima generuoti įvairiais balsais. Kiekviena kalba palaiko daugybę skirtingų balsų, o kiekvienos kalbos palaikomų balsų sąrašą galite gauti iš kalbos paslaugų SDK. Čia susiduriame su mikrovaldiklių apribojimais – norint gauti teksto vertimo į kalbą paslaugų palaikomų balsų sąrašą, gaunamas didesnis nei 77 KB JSON dokumentas, per didelis, kad Wio Terminal galėtų jį apdoroti. Rašymo metu visą sąrašą sudaro 215 balsų, kurių kiekvienas aprašytas tokiu JSON dokumentu:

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

Šis JSON skirtas **Aria** balsui, kuris turi kelis kalbėjimo stilius. Verčiant tekstą į kalbą reikia tik trumpojo pavadinimo, `en-US-AriaNeural`.

Užuot atsisiuntę ir iškodavę visą šį sąrašą mikrovaldiklyje, turėsite parašyti daugiau serverless kodo, kad gautumėte naudojamos kalbos balsų sąrašą, ir iškviesti jį iš Wio Terminal. Tada jūsų kodas galės pasirinkti tinkamą balsą iš sąrašo, pavyzdžiui, pirmą rastą.

### Užduotis – sukurti serverless funkciją balsų sąrašui gauti

1. Atverkite savo `smart-timer-trigger` projektą programoje VS Code ir atverkite terminalą, įsitikindami, kad aktyvuota virtualioji aplinka. Jei ne, uždarykite terminalą ir sukurkite jį iš naujo.

1. Atverkite `local.settings.json` failą ir įtraukite kalbos API rakto bei vietos nustatymus:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Pakeiskite `<key>` savo kalbos paslaugos ištekliaus API raktu. Pakeiskite `<location>` vieta, kurią nurodėte kurdami kalbos paslaugos išteklių.

1. Pridėkite prie šios programos naują HTTP aktyviklį pavadinimu `get-voices` naudodami šią komandą, įvestą VS Code terminale, atvertame funkcijų programos projekto šakniniame aplanke:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Taip bus sukurtas HTTP aktyviklis pavadinimu `get-voices`.

1. Pakeiskite failo `__init__.py` turinį aplanke `get-voices` šiuo turiniu:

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

    Šis kodas siunčia HTTP užklausą į galinį tašką, kad gautų balsus. Balsų sąrašas yra didelis JSON blokas su visų kalbų balsais, todėl išfiltruojami užklausos turinyje nurodytos kalbos balsai, iš jų ištraukiami trumpieji pavadinimai ir grąžinami kaip JSON sąrašas. Trumpasis pavadinimas yra reikšmė, reikalinga tekstui į kalbą versti, todėl grąžinama tik ši reikšmė.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Paleiskite funkcijų programą vietoje. Tada galite ją iškviesti naudodami tokį įrankį kaip curl, taip pat, kaip tikrinote savo `text-to-timer` HTTP aktyviklį. Nepamirškite JSON turinyje nurodyti kalbą:

    ```json
    {
        "language":"<language>"
    }
    ```

    Pakeiskite `<language>` savo kalba, pavyzdžiui, `en-GB`, arba `zh-CN`.

> 💁 Šį kodą rasite aplanke [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Užduotis – gauti balsą iš Wio Terminal

1. Atverkite `smart-timer` projektą programoje VS Code, jei jis dar neatvertas.

1. Atverkite `config.h` antraštės failą ir įtraukite savo funkcijų programos URL:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Pakeiskite `<URL>` savo `get-voices` HTTP aktyviklio URL funkcijų programoje. Jis bus toks pat kaip reikšmė `TEXT_TO_TIMER_FUNCTION_URL`, tik funkcijos pavadinimas bus `get-voices` vietoj `text-to-timer`.

1. Aplanke `src` sukurkite naują failą pavadinimu `text_to_speech.h`. Jame bus apibrėžta klasė, skirta tekstui į kalbą versti.

1. Naujo failo `text_to_speech.h` viršuje pridėkite šias įtraukimo direktyvas:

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

1. Po jomis pridėkite šį kodą, kad deklaruotumėte `TextToSpeech` klasę ir jos egzempliorių, kurį būtų galima naudoti likusioje programos dalyje:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Norėdami iškviesti funkcijų programą, turite deklaruoti WiFi klientą. Įtraukite šį kodą į klasės `private` sekciją:

    ```cpp
    WiFiClient _client;
    ```

1. Sekcijoje `private` pridėkite lauką pasirinktam balsui:

    ```cpp
    String _voice;
    ```

1. Į sekciją `public` pridėkite `init` funkciją, kuri gaus pirmąjį balsą:

    ```cpp
    void init()
    {
    }
    ```

1. Norint gauti balsus, funkcijų programai reikia siųsti JSON dokumentą su kalba. Pridėkite šį kodą prie `init` funkcijos, kad sukurtumėte šį JSON dokumentą:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Tada sukurkite `HTTPClient`ir naudokite jį funkcijų programai iškviesti bei balsams gauti, pateikdami JSON dokumentą:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Po šiuo kodu pridėkite kodą, kuris patikrins atsakymo kodą ir, jei jis yra 200 (sėkmė), ištrauks balsų sąrašą ir paims iš jo pirmąjį balsą:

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

1. Po to uždarykite HTTP kliento ryšį:

    ```cpp
    httpClient.end();
    ```

1. Atverkite `main.cpp` failą ir viršuje pridėkite šią įtraukimo direktyvą, kad įtrauktumėte šį naują antraštės failą:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Funkcijoje `setup` po iškvietimo `speechToText.init();`pridėkite šį kodą, kad inicializuotumėte `TextToSpeech` klasę:

    ```cpp
    textToSpeech.init();
    ```

1. Sukompiliuokite šį kodą, įkelkite jį į Wio Terminal ir išbandykite naudodami nuoseklųjį monitorių. Įsitikinkite, kad funkcijų programa veikia.

    Pamatysite iš funkcijų programos grąžintą galimų balsų sąrašą ir pasirinktą balsą.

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

## Versti tekstą į kalbą

Kai turėsite naudojamą balsą, galėsite jį naudoti tekstui į kalbą versti. Verčiant kalbą į tekstą taikomi tie patys atminties apribojimai, kaip ir dirbant su balsais, todėl kalbą turėsite įrašyti į SD kortelę, kad ją būtų galima atkurti per ReSpeaker.

> 💁 Ankstesnėse šio projekto pamokose kalbai, įrašytai mikrofonu, saugoti naudojote „flash“ atmintį. Šioje pamokoje naudojama SD kortelė, nes garsą iš jos lengviau atkurti naudojant Seeed garso bibliotekas.

Taip pat reikia atsižvelgti į kitą apribojimą – kalbos paslaugos pateikiamus garso duomenis ir Wio Terminal palaikomus formatus. Skirtingai nuo įprastų kompiuterių, mikrovaldikliams skirtos garso bibliotekos gali palaikyti labai nedaug garso formatų. Pavyzdžiui, Seeed Arduino Audio biblioteka, galinti atkurti garsą per ReSpeaker, palaiko tik 44,1 kHz diskretizavimo dažnio garsą. „Azure“ kalbos paslaugos gali pateikti kelių formatų garsą, tačiau nė vienas jų nenaudoja šio diskretizavimo dažnio – palaikomi tik 8 kHz, 16 kHz, 24 kHz ir 48 kHz dažniai. Tai reiškia, kad garsą reikia perskaičiuoti į 44,1 kHz, o tam reikia daugiau išteklių, nei turi Wio Terminal, ypač atminties.

Kai reikia taip apdoroti duomenis, dažnai geriau naudoti serverless kodą, ypač jei duomenys gaunami žiniatinklio užklausa. Wio Terminal gali iškviesti serverless funkciją ir perduoti jai verčiamą tekstą. Serverless funkcija gali iškviesti kalbos paslaugą tekstui į kalbą versti ir perskaičiuoti garso diskretizavimo dažnį. Tada ji gali grąžinti garsą tokiu formatu, kokio reikia Wio Terminal, kad garsą būtų galima įrašyti į SD kortelę ir atkurti per ReSpeaker.

### Užduotis – sukurti serverless funkciją tekstui į kalbą versti

1. Atverkite savo `smart-timer-trigger` projektą programoje VS Code ir atverkite terminalą, įsitikindami, kad aktyvuota virtualioji aplinka. Jei ne, uždarykite terminalą ir sukurkite jį iš naujo.

1. Pridėkite prie šios programos naują HTTP aktyviklį pavadinimu `text-to-speech` naudodami šią komandą, įvestą VS Code terminale, atvertame funkcijų programos projekto šakniniame aplanke:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Taip bus sukurtas HTTP aktyviklis pavadinimu `text-to-speech`.

1. Pip paketas [librosa](https://librosa.org) turi garso diskretizavimo dažniui perskaičiuoti skirtų funkcijų, todėl įtraukite jį į failą `requirements.txt` :

    ```sh
    librosa
    ```

    Tai atlikę, įdiekite Pip paketus naudodami šią komandą VS Code terminale:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Jei naudojate Linux, įskaitant Raspberry Pi OS, gali reikėti įdiegti `libsndfile` naudojant šią komandą:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Norėdami tekstą versti į kalbą, negalite tiesiogiai naudoti kalbos API rakto. Vietoj to turite paprašyti prieigos atpažinimo ženklo, o API raktu patvirtinti šią užklausą. Atverkite failą `__init__.py` aplanke `text-to-speech` ir pakeiskite visą jo kodą šiuo turiniu:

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

    Čia apibrėžiamos vietos ir kalbos rakto konstantos, kurios bus nuskaitytos iš nustatymų. Tada apibrėžiama `get_access_token` funkcija, kuri gaus kalbos paslaugos prieigos atpažinimo ženklą.

1. Po šiuo kodu pridėkite:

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

    Čia apibrėžiamas HTTP aktyviklis, kuris verčia tekstą į kalbą. Jis iš JSON užklausos turinio ištraukia verčiamą tekstą, kalbą ir balsą, sukuria SSML kalbos generavimo užklausai ir iškviečia atitinkamą REST API, autentifikuodamasis prieigos atpažinimo ženklu. REST API iškvietimas grąžina garsą, užkoduotą kaip 16 bitų, 48 kHz vieno kanalo WAV failą, apibrėžtą reikšme `playback_format`, kuri perduodama REST API iškvietimui.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Paleiskite funkcijų programą vietoje arba įdiekite ją debesyje. Tada galite ją iškviesti naudodami tokį įrankį kaip curl, taip pat, kaip tikrinote savo `text-to-timer` HTTP aktyviklį. Nepamirškite JSON turinyje nurodyti kalbą, balsą ir tekstą:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Pakeiskite `<language>` savo kalba, pavyzdžiui, `en-GB`, arba `zh-CN`. Pakeiskite `<voice>` balsu, kurį norite naudoti. Pakeiskite `<text>` tekstu, kurį norite versti į kalbą. Išvestį galite įrašyti į failą ir paleisti bet kuriuo WAV failus galinčiu atkurti garso grotuvu.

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

    Taip garsas bus įrašytas į failą `hello.wav` dabartiniame aplanke.

> 💁 Šį kodą rasite aplanke [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Užduotis – gauti kalbą iš Wio Terminal

1. Atverkite `smart-timer` projektą programoje VS Code, jei jis dar neatvertas.

1. Atverkite `config.h` antraštės failą ir įtraukite savo funkcijų programos URL:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Pakeiskite `<URL>` savo `text-to-speech` HTTP aktyviklio URL funkcijų programoje. Jis bus toks pat kaip reikšmė `TEXT_TO_TIMER_FUNCTION_URL`, tik funkcijos pavadinimas bus `text-to-speech` vietoj `text-to-timer`.

1. Atverkite `text_to_speech.h` antraštės failą ir įtraukite šį metodą į `public` sekciją `TextToSpeech` klasės:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Metode `convertTextToSpeech` pridėkite šį kodą, kad sukurtumėte funkcijų programai siunčiamą JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Taip į JSON dokumentą įrašoma kalba, balsas ir tekstas, o tada jis serializuojamas į eilutę.

1. Po šiuo kodu pridėkite šį kodą funkcijų programai iškviesti:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Taip sukuriamas HTTPClient ir pateikiama POST užklausa teksto vertimo į kalbą HTTP aktyvikliui, naudojant JSON dokumentą.

1. Jei iškvietimas pavyksta, funkcijų programos grąžintus neapdorotus dvejetainius duomenis galima srautiniu būdu įrašyti į SD kortelės failą. Pridėkite šį kodą:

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

    Šis kodas patikrina atsakymą ir, jei jis yra 200 (sėkmė), dvejetainiai duomenys srautiniu būdu įrašomi į failą SD kortelės šakniniame aplanke pavadinimu `SPEECH.WAV`.

1. Šio metodo pabaigoje uždarykite HTTP ryšį:

    ```cpp
    httpClient.end();
    ```

1. Ištariamą tekstą dabar galima konvertuoti į garsą. Į `main.cpp` failą įrašykite šią eilutę jo pabaigoje, kad `say` funkcija ištariamą tekstą konvertuotų į garsą:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Užduotis – paleisti garsą iš Wio Terminal

**Netrukus**

## Funkcijų programėlės diegimas debesyje

Funkcijų programėlė lokaliai paleidžiama todėl, kad `librosa` Linux sistemoje naudojamam Pip paketui reikia bibliotekos, kuri pagal numatytuosius nustatymus nėra įdiegta, todėl ją reikia įdiegti prieš paleidžiant funkcijų programėlę. Funkcijų programėlės veikia be serverių – nėra serverių, kuriuos galėtumėte patys valdyti, todėl šios bibliotekos neįmanoma įdiegti iš anksto.

Todėl funkcijų programėlę reikia įdiegti naudojant Docker konteinerį. Debesis įdiegia šį konteinerį kaskart, kai reikia paleisti naują funkcijų programėlės egzempliorių (pavyzdžiui, kai paklausa viršija turimus išteklius arba kai funkcijų programėlė kurį laiką nenaudojama ir yra išjungiama).

Nurodymus, kaip nustatyti funkcijų programėlę ir ją įdiegti naudojant Docker, rasite [Microsoft Docs dokumentacijoje „Funkcijos kūrimas sistemoje Linux naudojant pasirinktinį konteinerį“](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Įdiegę funkcijų programėlę, galite pritaikyti Wio Terminal kodą, kad jis galėtų pasiekti šią funkciją:

1. Pridėkite Azure Functions sertifikatą prie `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Pakeiskite visas `<WiFiClient.h>` į `<WiFiClientSecure.h>`.

1. Pakeiskite visus `WiFiClient` laukus į `WiFiClientSecure`.

1. Kiekvienoje klasėje, kurioje yra `WiFiClientSecure` laukas, pridėkite konstruktorių ir nustatykite sertifikatą tame konstruktoriuje:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Kõnesüntees – Wio Terminal

Selles õppetunni osas teisendad teksti kõneks, et anda suulist tagasisidet.

## Teksti kõneks teisendamine

Kõneteenuste SDK-d, mida kasutasid eelmises õppetunnis kõne tekstiks teisendamiseks, saab kasutada ka teksti kõneks teisendamiseks.

## Häälte loendi hankimine

Kõne taotlemisel tuleb määrata kasutatav hääl, sest kõnet saab luua paljude erinevate häältega. Iga keel toetab mitut erinevat häält ning iga keele toetatud häälte loendi saab kõneteenuste SDK-st. Siin ilmnevad mikrokontrollerite piirangud – kõne tekstiks teisendamise teenuste toetatud häälte loendi päring annab üle 77 KB suuruse JSON-dokumendi, mis on Wio Terminali jaoks töötlemiseks liiga suur. Kirjutamise ajal sisaldas täielik loend 215 häält, millest igaüht kirjeldab järgmise sarnane JSON-dokument:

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

See JSON kirjeldab häält **Aria** , millel on mitu kõnestiili. Teksti kõneks teisendamisel on vaja ainult lühinime, `en-US-AriaNeural`.

Selle asemel et kogu loend mikrokontrollerisse alla laadida ja seal dekodeerida, pead kirjutama serverita koodi, mis hangib kasutatava keele häälte loendi, ning kutsuma seda Wio Terminalist. Seejärel saab sinu kood loendist sobiva hääle valida, näiteks esimese leitud hääle.

### Ülesanne – loo serverita funktsioon häälte loendi hankimiseks

1. Ava oma `smart-timer-trigger` projekt VS Code'is ja ava terminal, veendudes, et virtuaalkeskkond on aktiveeritud. Kui see pole nii, sulge terminal ja loo see uuesti.

1. Ava `local.settings.json` fail ja lisa sinna kõne API-võtme ning asukoha seaded:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Asenda `<key>` oma kõneteenuse ressursi API-võtmega. Asenda `<location>` asukohaga, mida kasutasid kõneteenuse ressursi loomisel.

1. Lisa sellesse rakendusse uus HTTP-päästik nimega `get-voices` kasutades funktsioonirakenduse projekti juurkaustas VS Code'i terminalis järgmist käsku:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    See loob HTTP-päästiku nimega `get-voices`.

1. Asenda `__init__.py` faili sisu kaustas `get-voices` järgmisega:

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

    See kood saadab lõpp-punkti päringu häälte hankimiseks. Häälte loend on suur JSON-andmeplokk, mis sisaldab kõigi keelte hääli, seega filtreeritakse välja päringu sisus edastatud keele hääled ning eraldatakse lühinimi, mis tagastatakse JSON-loendina. Lühinimi on teksti kõneks teisendamiseks vajalik väärtus, seega tagastatakse ainult see väärtus.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Käivita funktsioonirakendus kohalikult. Seejärel saad seda kutsuda näiteks curl-tööriistaga samamoodi, nagu testisid oma `text-to-timer` HTTP-päästikut. Lisa kindlasti keele nimi JSON-sisuna:

    ```json
    {
        "language":"<language>"
    }
    ```

    Asenda `<language>` oma keelega, näiteks `en-GB`või `zh-CN`.

> 💁 Selle koodi leiad kaustast [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Ülesanne – hangi hääl Wio Terminali kaudu

1. Ava `smart-timer` projekt VS Code'is, kui see pole veel avatud.

1. Ava `config.h` päisefail ja lisa sinna oma funktsioonirakenduse URL:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Asenda `<URL>` oma `get-voices` HTTP-päästiku URL-iga funktsioonirakenduses. See on sama, mis väärtus `TEXT_TO_TIMER_FUNCTION_URL`, kuid funktsiooni nimi on `get-voices` asemel `text-to-timer`.

1. Loo kausta `src` uus fail nimega `text_to_speech.h`. Seda kasutatakse klassi määratlemiseks, mis teisendab teksti kõneks.

1. Lisa uue `text_to_speech.h` faili algusesse järgmised include-direktiivid:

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

1. Lisa selle alla järgmine kood, et deklareerida `TextToSpeech` klass koos eksemplariga, mida saab kasutada rakenduse ülejäänud osas:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Funktsioonirakenduse kutsumiseks tuleb deklareerida WiFi klient. Lisa klassi `private` jaotisse järgmine:

    ```cpp
    WiFiClient _client;
    ```

1. Jaotisse `private` lisa valitud hääle väli:

    ```cpp
    String _voice;
    ```

1. Jaotisse `public` lisa `init` funktsioon, mis hangib esimese hääle:

    ```cpp
    void init()
    {
    }
    ```

1. Häälte hankimiseks tuleb funktsioonirakendusele saata keelt sisaldav JSON-dokument. Lisa järgmine kood `init` funktsiooni, et see JSON-dokument luua:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Järgmiseks loo `HTTPClient`ja kasuta seda funktsioonirakenduse kutsumiseks ning häälte hankimiseks, edastades POST-päringuga JSON-dokumendi:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Lisa selle alla kood vastusekoodi kontrollimiseks ning juhul, kui see on 200 ((edukas)), häälte loendi eraldamiseks ja loendist esimese hääle hankimiseks:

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

1. Seejärel lõpeta HTTP-kliendi ühendus:

    ```cpp
    httpClient.end();
    ```

1. Ava `main.cpp` fail ja lisa selle algusesse järgmine include-direktiiv, et lisada uus päisefail:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Funktsiooni `setup` alla, pärast kutset `speechToText.init();`, lisa järgmine kood `TextToSpeech` klassi lähtestamiseks:

    ```cpp
    textToSpeech.init();
    ```

1. Koosta see kood, laadi see oma Wio Terminali üles ja testi jadamonitori kaudu. Veendu, et funktsioonirakendus töötab.

    Näed funktsioonirakendusest tagastatud saadaolevate häälte loendit ja valitud häält.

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

## Teksti kõneks teisendamine

Kui sul on kasutatav hääl olemas, saab seda kasutada teksti kõneks teisendamiseks. Häälte puhul esinevad samad mälupiirangud ka kõne tekstiks teisendamisel, seega tuleb kõne salvestada SD-kaardile, et seda saaks hiljem ReSpeakeri kaudu esitada.

> 💁 Selle projekti varasemates õppetundides kasutasid mikrofoniga salvestatud kõne hoidmiseks välkmälu. Selles õppetunnis kasutatakse SD-kaarti, sest Seeedi heliteekide abil on sellelt heli lihtsam esitada.

Arvestada tuleb ka teise piiranguga: kõneteenuse pakutavate heliandmete ja Wio Terminali toetatavate vormingutega. Erinevalt täisväärtuslikest arvutitest võivad mikrokontrollerite heliteegid toetada vaid väga piiratud hulka helivorminguid. Näiteks Seeedi Arduino Audio teek, millega saab ReSpeakeri kaudu heli esitada, toetab ainult 44,1 kHz diskreetimissagedusega heli. Azure'i kõneteenused saavad heli pakkuda mitmes vormingus, kuid ükski neist ei kasuta seda diskreetimissagedust: toetatud on ainult 8 kHz, 16 kHz, 24 kHz ja 48 kHz. See tähendab, et heli tuleb teisendada 44,1 kHz diskreetimissagedusele, milleks on vaja rohkem ressursse, kui Wio Terminalil on, eriti mälu.

Selliste andmete töötlemiseks on sageli parem kasutada serverita koodi, eriti kui andmed pärinevad veebipäringust. Wio Terminal saab kutsuda serverita funktsiooni ja edastada teisendatava teksti. Serverita funktsioon saab seejärel nii kutsuda kõneteenust teksti kõneks teisendamiseks kui ka heli vajalikule diskreetimissagedusele ümber diskreetida. Seejärel saab funktsioon tagastada heli vormingus, mida Wio Terminal vajab selle SD-kaardile salvestamiseks ja ReSpeakeri kaudu esitamiseks.

### Ülesanne – loo serverita funktsioon teksti kõneks teisendamiseks

1. Ava oma `smart-timer-trigger` projekt VS Code'is ja ava terminal, veendudes, et virtuaalkeskkond on aktiveeritud. Kui see pole nii, sulge terminal ja loo see uuesti.

1. Lisa sellesse rakendusse uus HTTP-päästik nimega `text-to-speech` kasutades funktsioonirakenduse projekti juurkaustas VS Code'i terminalis järgmist käsku:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    See loob HTTP-päästiku nimega `text-to-speech`.

1. Paketis [librosa](https://librosa.org) on funktsioonid heli ümber diskreetimiseks, seega lisa see `requirements.txt` faili:

    ```sh
    librosa
    ```

    Pärast selle lisamist installi Pipi paketid järgmise käsuga VS Code'i terminalis:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Kui kasutad Linuxit, sealhulgas Raspberry Pi OS-i, võib olla vaja installida `libsndfile` järgmise käsuga:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Teksti kõneks teisendamiseks ei saa kõne API-võtit otse kasutada. Selle asemel tuleb taotleda pääsutõendit, autentides pääsutõendi päringu API-võtmega. Ava fail `__init__.py` kaustast `text-to-speech` ja asenda kogu selle sisu järgmisega:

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

    See määratleb asukoha ja kõnevõtme konstandid, mille väärtused loetakse seadetest. Seejärel määratleb see `get_access_token` funktsiooni, mis hangib kõneteenuse pääsutõendi.

1. Lisa selle koodi alla järgmine:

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

    See määratleb HTTP-päästiku, mis teisendab teksti kõneks. See eraldab päringule lisatud JSON-sisust teisendatava teksti, keele ja hääle, koostab kõne taotlemiseks SSML-i ning kutsub seejärel vastavat REST API-t, kasutades autentimiseks pääsutõendit. See REST API päring tagastab heli 16-bitise, 48 kHz mono WAV-failina, mida määratleb väärtus `playback_format`, mis edastatakse REST API päringule.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Käivita funktsioonirakendus kohalikult või juuruta see pilve. Seejärel saad seda kutsuda näiteks curl-tööriistaga samamoodi, nagu testisid oma `text-to-timer` HTTP-päästikut. Lisa kindlasti keel, hääl ja tekst JSON-sisuna:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Asenda `<language>` oma keelega, näiteks `en-GB`või `zh-CN`. Asenda `<voice>` häälega, mida soovid kasutada. Asenda `<text>` tekstiga, mida soovid kõneks teisendada. Saad väljundi faili salvestada ja esitada mis tahes helipleieriga, mis suudab WAV-faile esitada.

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

    See salvestab heli faili `hello.wav` praeguses kaustas.

> 💁 Selle koodi leiad kaustast [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Ülesanne – hangi kõne Wio Terminali kaudu

1. Ava `smart-timer` projekt VS Code'is, kui see pole veel avatud.

1. Ava `config.h` päisefail ja lisa sinna oma funktsioonirakenduse URL:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Asenda `<URL>` oma `text-to-speech` HTTP-päästiku URL-iga funktsioonirakenduses. See on sama, mis väärtus `TEXT_TO_TIMER_FUNCTION_URL`, kuid funktsiooni nimi on `text-to-speech` asemel `text-to-timer`.

1. Ava `text_to_speech.h` päisefail ja lisa järgmine meetod `public` jaotisse `TextToSpeech` klassis:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Meetodisse `convertTextToSpeech` lisa järgmine kood, et luua funktsioonirakendusele saadetav JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    See kirjutab JSON-dokumenti keele, hääle ja teksti ning teisendab selle seejärel stringiks.

1. Lisa selle alla järgmine kood funktsioonirakenduse kutsumiseks:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    See loob HTTPClienti ning saadab seejärel JSON-dokumendi abil POST-päringu teksti kõneks teisendamise HTTP-päästikule.

1. Kui päring õnnestub, saab funktsioonirakenduse päringust tagastatud toored binaarandmed voogedastada SD-kaardil asuvasse faili. Lisa selleks järgmine kood:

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

    See kood kontrollib vastust ja kui see on 200 ((edukas)), voogedastatakse binaarandmed SD-kaardi juurkaustas asuvasse faili nimega `SPEECH.WAV`.

1. Selle meetodi lõpus sulge HTTP-ühendus:

    ```cpp
    httpClient.end();
    ```

1. Räägitava teksti saab nüüd heliks teisendada. Lisa faili `main.cpp` lõppu järgmine rida `say` funktsioonile, et teisendada öeldav tekst heliks:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Ülesanne – heli esitamine Wio Terminalist

**Peagi saadaval**

## Funktsioonirakenduse pilve juurutamine

Põhjus, miks funktsioonirakendust kohalikult käitatakse, on see, et `librosa` Pip-paketil Linuxis on sõltuvus teegist, mida vaikimisi ei installita ja mis tuleb enne funktsioonirakenduse käivitamist installida. Funktsioonirakendused on serverivabad – hallatavaid servereid pole, seega pole võimalik seda teeki ette installida.

Selle asemel tuleb funktsioonirakendus juurutada Dockeri konteineri abil. Pilv juurutab selle konteineri alati, kui on vaja käivitada funktsioonirakenduse uus eksemplar ((näiteks siis, kui nõudlus ületab saadaolevaid ressursse või kui funktsioonirakendust pole mõnda aega kasutatud ja see suletakse)).

Juhised funktsioonirakenduse seadistamiseks ja Dockeri kaudu juurutamiseks leiate siit: [Linuxis funktsiooni loomine kohandatud konteineri abil – Microsoft Docsi dokumentatsioon](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Pärast selle juurutamist saate kohandada oma Wio Terminali koodi, et selle funktsiooniga ühendust võtta:

1. Lisa Azure Functionsi sertifikaat faili `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Asenda kõik `<WiFiClient.h>` kaasamised väärtusega `<WiFiClientSecure.h>`.

1. Muuda kõik `WiFiClient` väljad väärtuseks `WiFiClientSecure`.

1. Lisa igasse klassi, millel on `WiFiClientSecure` väli, konstruktor ning määra selles konstruktoris sertifikaat:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
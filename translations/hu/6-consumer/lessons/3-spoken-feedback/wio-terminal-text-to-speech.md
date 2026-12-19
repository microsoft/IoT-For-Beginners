# Szövegfelolvasás – Wio Terminal

A lecke ezen részében a szöveget beszéddé alakítod, hogy hangos visszajelzést adhass.

## Szövegfelolvasás

A beszédszolgáltatások SDK-ja, amelyet az előző leckében a beszéd szöveggé alakítására használtál, a szöveg beszéddé alakítására is használható.

## Hangok listájának lekérése

Beszéd kérésekor meg kell adnod, hogy melyik hangot szeretnéd használni, mivel a beszéd sokféle hangon előállítható. Minden nyelvhez többféle hang érhető el, és az egyes nyelvek támogatott hangjainak listáját a beszédszolgáltatások SDK-jából kérheted le. Itt kerülnek előtérbe a mikrokontrollerek korlátai: a szövegfelolvasó szolgáltatások által támogatott hangok listájának lekérése egy több mint 77 KB méretű JSON-dokumentumot eredményez, amely túl nagy ahhoz, hogy a Wio Terminal feldolgozza. A szöveg írásakor a teljes lista 215 hangot tartalmaz, és mindegyiket egy ilyen JSON-dokumentum határozza meg:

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

Ez a JSON a **Aria** hanghoz tartozik, amely többféle hangstílussal rendelkezik. A szöveg beszéddé alakításához mindössze a rövid névre van szükség, `en-US-AriaNeural`.

Ahelyett, hogy a teljes listát letöltenéd és dekódolnád a mikrokontrollereden, további szerver nélküli kódot kell írnod, amely lekéri az általad használt nyelv hangjainak listáját; ezt a Wio Terminalról hívhatod meg. A kódod ezután kiválaszthat egy megfelelő hangot a listából, például az elsőt, amelyet talál.

### Feladat – szerver nélküli függvény létrehozása a hangok listájának lekéréséhez

1. Nyisd meg a `smart-timer-trigger` projektet a VS Code-ban, majd nyisd meg a terminált úgy, hogy a virtuális környezet aktív legyen. Ha nem aktív, zárd be, majd nyisd meg újra a terminált.

1. Nyisd meg a `local.settings.json` fájlt, és add hozzá a beszéd-API kulcsának és régiójának beállításait:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Cseréld le a `<key>` részt a beszédszolgáltatás-erőforrásod API-kulcsára. Cseréld le a `<location>` részt arra a régióra, amelyet a beszédszolgáltatás-erőforrás létrehozásakor használtál.

1. Adj hozzá egy új HTTP-triggerelésű függvényt az alkalmazáshoz ezzel a névvel: `get-voices` Ehhez futtasd a következő parancsot a VS Code termináljából, a functions app projekt gyökérmappájában:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Ez létrehoz egy ilyen nevű HTTP-triggerelésű függvényt: `get-voices`.

1. Cseréld le a `__init__.py` mappában található `get-voices` fájl tartalmát a következőre:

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

    Ez a kód HTTP-kérést küld a végpontra a hangok lekéréséhez. A hangok listája egy nagy JSON-blokk, amely minden nyelv hangjait tartalmazza, ezért a kérés törzsében megadott nyelv hangjait szűri ki, majd kinyeri a rövid neveket, és JSON-listaként adja vissza őket. A rövid név szükséges a szöveg beszéddé alakításához, ezért csak ezt az értéket adja vissza.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Futtasd helyben a függvényalkalmazást. Ezután egy olyan eszközzel, mint a curl, ugyanúgy meghívhatod, ahogyan a `text-to-timer` HTTP-triggerelésű függvényt tesztelted. Ne felejtsd el JSON-törzsként átadni a nyelvet:

    ```json
    {
        "language":"<language>"
    }
    ```

    Cseréld le a `<language>` részt a nyelvedre, például erre: `en-GB`, vagy erre: `zh-CN`.

> 💁 Ezt a kódot a [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) mappában találod.

### Feladat – a hang lekérése a Wio Terminalról

1. Nyisd meg a `smart-timer` projektet a VS Code-ban, ha még nincs megnyitva.

1. Nyisd meg a `config.h` fejlécfájlt, és add hozzá a függvényalkalmazás URL-címét:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Cseréld le a `<URL>` részt a függvényalkalmazás `get-voices` HTTP-triggerelésű függvényének URL-címére. Ez ugyanaz lesz, mint a `TEXT_TO_TIMER_FUNCTION_URL`értéke, azzal a különbséggel, hogy a függvény neve `get-voices` helyett `text-to-timer`.

1. Hozz létre egy új fájlt a `src` mappában, ezzel a névvel: `text_to_speech.h`. Ebben definiálsz majd egy osztályt a szöveg beszéddé alakításához.

1. Add hozzá a következő include-direktívákat az új `text_to_speech.h` fájl elejéhez:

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

1. Az alábbi kódot illeszd be ezek után az `TextToSpeech` osztály deklarálásához, valamint egy példány létrehozásához, amelyet az alkalmazás többi részében használhatsz:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. A függvényalkalmazás meghívásához deklarálnod kell egy WiFi-klienst. Add hozzá a következőt az osztály `private` szakaszához:

    ```cpp
    WiFiClient _client;
    ```

1. A `private` szakaszban adj hozzá egy mezőt a kiválasztott hang tárolásához:

    ```cpp
    String _voice;
    ```

1. A `public` szakaszhoz adj hozzá egy `init` függvényt, amely lekéri az első hangot:

    ```cpp
    void init()
    {
    }
    ```

1. A hangok lekéréséhez egy, a nyelvet tartalmazó JSON-dokumentumot kell elküldeni a függvényalkalmazásnak. Add hozzá a következő kódot a `init` függvényhez a JSON-dokumentum létrehozásához:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Ezután hozz létre egy `HTTPClient`objektumot, majd használd a függvényalkalmazás meghívására és a hangok lekérésére; ehhez küldd el a JSON-dokumentumot:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Ezután add hozzá a választ ellenőrző kódot, és ha a válaszkód 200, (sikeres)akkor nyerd ki a hangok listáját, és kérd le belőle az első hangot:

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

1. Ezután zárd le a HTTP-klienskapcsolatot:

    ```cpp
    httpClient.end();
    ```

1. Nyisd meg a `main.cpp` fájlt, és add hozzá a következő include-direktívát az elejéhez az új fejlécfájl beemeléséhez:

    ```cpp
    #include "text_to_speech.h"
    ```

1. A `setup` függvényben, a `speechToText.init();`hívás alatt add hozzá a következőt az `TextToSpeech` osztály inicializálásához:

    ```cpp
    textToSpeech.init();
    ```

1. Fordítsd le ezt a kódot, töltsd fel a Wio Terminalra, majd teszteld a soros monitoron keresztül. Győződj meg róla, hogy a függvényalkalmazás fut.

    A függvényalkalmazás által visszaadott elérhető hangok listája és a kiválasztott hang jelenik meg.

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

## Szöveg beszéddé alakítása

Miután kiválasztottál egy használható hangot, azzal a szöveget beszéddé alakíthatod. A hangoknál tapasztalt memóriakorlátok a beszéd szöveggé alakításakor is érvényesek, ezért a beszédet egy SD-kártyára kell írnod, hogy a ReSpeakeren lejátszható legyen.

> 💁 A projekt korábbi leckéiben a mikrofon által rögzített beszéd tárolására flashmemóriát használtál. Ez a lecke SD-kártyát használ, mivel a Seeed hangkönyvtáraival egyszerűbb róla hangot lejátszani.

Egy másik korlátot is figyelembe kell venni: a beszédszolgáltatás által biztosított hangadatokat és a Wio Terminal által támogatott formátumokat. A teljes értékű számítógépekkel ellentétben a mikrokontrollerek hangkönyvtárai által támogatott hangformátumok köre nagyon korlátozott lehet. A ReSpeakeren hangot lejátszó Seeed Arduino Audio könyvtár például csak 44,1 kHz-es mintavételezési frekvenciájú hangot támogat. Az Azure beszédszolgáltatásai többféle formátumú hangot tudnak biztosítani, de egyik sem ezt a mintavételezési frekvenciát használja: csak 8 kHz-es, 16 kHz-es, 24 kHz-es és 48 kHz-es hang érhető el. Ez azt jelenti, hogy a hangot 44,1 kHz-re kell újramintavételezni, ami több erőforrást igényelne, mint amennyivel a Wio Terminal rendelkezik, különösen memória tekintetében.

Az ilyen adatfeldolgozási feladatokhoz gyakran jobb szerver nélküli kódot használni, különösen akkor, ha az adatokat webes hívással szerzed be. A Wio Terminal meghívhat egy szerver nélküli függvényt, és átadhatja neki az átalakítandó szöveget; a szerver nélküli függvény pedig meghívhatja a beszédszolgáltatást a szöveg beszéddé alakításához, valamint újramintavételezheti a hangot a szükséges mintavételezési frekvenciára. Ezután olyan formában adhatja vissza a hangot, amelyet a Wio Terminal az SD-kártyára menthet és a ReSpeakeren lejátszhat.

### Feladat – szerver nélküli függvény létrehozása a szöveg beszéddé alakításához

1. Nyisd meg a `smart-timer-trigger` projektet a VS Code-ban, majd nyisd meg a terminált úgy, hogy a virtuális környezet aktív legyen. Ha nem aktív, zárd be, majd nyisd meg újra a terminált.

1. Adj hozzá egy új HTTP-triggerelésű függvényt az alkalmazáshoz ezzel a névvel: `text-to-speech` Ehhez futtasd a következő parancsot a VS Code termináljából, a functions app projekt gyökérmappájában:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Ez létrehoz egy ilyen nevű HTTP-triggerelésű függvényt: `text-to-speech`.

1. A [librosa](https://librosa.org) Pip-csomag függvényeket tartalmaz a hang újramintavételezéséhez, ezért add hozzá ezt a `requirements.txt` fájlhoz:

    ```sh
    librosa
    ```

    Miután ezt hozzáadtad, telepítsd a Pip-csomagokat a következő parancs futtatásával a VS Code termináljából:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Linux, például Raspberry Pi OS használata esetén előfordulhat, hogy telepítened kell a következőt: `libsndfile` a következő paranccsal:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. A szöveg beszéddé alakításához nem használhatod közvetlenül a beszéd-API kulcsát; helyette hozzáférési tokent kell kérned, és az API-kulccsal kell hitelesítened a token kérését. Nyisd meg a `__init__.py` fájlt a `text-to-speech` mappából, és cseréld le benne az összes kódot a következőre:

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

    Ez definiálja a beállításokból beolvasandó régió és beszédkulcs konstansait. Ezután definiálja a `get_access_token` függvényt, amely hozzáférési tokent kér a beszédszolgáltatáshoz.

1. A kód alá add hozzá a következőt:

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

    Ez definiálja a szöveget beszéddé alakító HTTP-triggerelésű függvényt. Kinyeri a kéréshez beállított JSON-törzsből az átalakítandó szöveget, a nyelvet és a hangot, összeállít egy SSML-kérést a beszéd előállításához, majd a hozzáférési tokennel hitelesítve meghívja a megfelelő REST API-t. A REST API hívása 16 bites, 48 kHz-es, monó WAV-fájlként kódolt hangot ad vissza; ezt a formátumot a `playback_format`érték határozza meg, amelyet a REST API-hívásnak küldünk.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Futtasd helyben a függvényalkalmazást, vagy telepítsd a felhőbe. Ezután egy olyan eszközzel, mint a curl, ugyanúgy meghívhatod, ahogyan a `text-to-timer` HTTP-triggerelésű függvényt tesztelted. Ne felejtsd el JSON-törzsként átadni a nyelvet, a hangot és a szöveget:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Cseréld le a `<language>` részt a nyelvedre, például erre: `en-GB`, vagy erre: `zh-CN`. Cseréld le a `<voice>` részt a használni kívánt hangra. Cseréld le a `<text>` részt a beszéddé alakítandó szövegre. A kimenetet fájlba mentheted, és bármely WAV-fájlok lejátszására alkalmas hanglejátszóval meghallgathatod.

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

    Ez a hangot az aktuális könyvtárban található `hello.wav` fájlba menti.

> 💁 Ezt a kódot a [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) mappában találod.

### Feladat – a beszéd lekérése a Wio Terminalra

1. Nyisd meg a `smart-timer` projektet a VS Code-ban, ha még nincs megnyitva.

1. Nyisd meg a `config.h` fejlécfájlt, és add hozzá a függvényalkalmazás URL-címét:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Cseréld le a `<URL>` részt a függvényalkalmazás `text-to-speech` HTTP-triggerelésű függvényének URL-címére. Ez ugyanaz lesz, mint a `TEXT_TO_TIMER_FUNCTION_URL`értéke, azzal a különbséggel, hogy a függvény neve `text-to-speech` helyett `text-to-timer`.

1. Nyisd meg a `text_to_speech.h` fejlécfájlt, és add hozzá a következő metódust a `public` szakaszához, a `TextToSpeech` osztályban:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. A `convertTextToSpeech` metódushoz add hozzá a következő kódot a függvényalkalmazásnak elküldendő JSON létrehozásához:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ez beírja a nyelvet, a hangot és a szöveget a JSON-dokumentumba, majd karakterlánccá alakítja.

1. Ez alá add hozzá a következő kódot a függvényalkalmazás meghívásához:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ez létrehoz egy HTTPClientet, majd a JSON-dokumentum használatával POST-kérést küld a szövegfelolvasó HTTP-triggerelésű függvénynek.

1. Ha a hívás sikeres, a függvényalkalmazástól kapott nyers bináris adatok egy SD-kártyán lévő fájlba továbbíthatók. Ehhez add hozzá a következő kódot:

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

    Ez a kód ellenőrzi a választ, és ha az értéke 200, (sikeres)akkor a bináris adatokat az SD-kártya gyökérkönyvtárában található, következő nevű fájlba továbbítja: `SPEECH.WAV`.

1. A metódus végén zárd le a HTTP-kapcsolatot:

    ```cpp
    httpClient.end();
    ```

1. A kimondandó szöveg most már hanggá alakítható. A `main.cpp` fájlba illeszd be a következő sort a `say` függvény végére, amely a kimondandó szöveget hanggá alakítja:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Feladat – hang lejátszása a Wio Terminalon

**Hamarosan**

## A függvényalkalmazás üzembe helyezése a felhőben

A függvényalkalmazás helyi futtatásának oka, hogy a `librosa` Linuxon használt Pip-csomag olyan könyvtártól függ, amely alapértelmezés szerint nincs telepítve, ezért a függvényalkalmazás futtatása előtt telepíteni kell. A függvényalkalmazások kiszolgáló nélküli alkalmazások – nincs olyan kiszolgáló, amelyet saját magad kezelhetnél, így ezt a könyvtárat sem lehet előre telepíteni.

Ehelyett úgy oldható meg, ha a függvényalkalmazást Docker-konténer használatával helyezed üzembe. A felhő akkor helyezi üzembe ezt a konténert, amikor új példányt kell indítania a függvényalkalmazásból (például amikor a kereslet meghaladja a rendelkezésre álló erőforrásokat, vagy ha a függvényalkalmazást egy ideje nem használták, ezért leállítják).

A függvényalkalmazás beállítására és Docker használatával történő üzembe helyezésére vonatkozó útmutatót a [Függvény létrehozása Linuxon egyéni konténer használatával című, Microsoft Docs-dokumentációban találod](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Az üzembe helyezés után módosíthatod a Wio Terminal kódját, hogy elérje ezt a függvényt:

1. Add hozzá az Azure Functions tanúsítványát a `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Módosítsd az összes olyan include utasítást, amelyben `<WiFiClient.h>` szerepel, erre: `<WiFiClientSecure.h>`.

1. Módosítsd az összes `WiFiClient` mezőt erre: `WiFiClientSecure`.

1. Minden olyan osztályban, amelynek van egy `WiFiClientSecure` mezője, adj hozzá egy konstruktort, és állítsd be a tanúsítványt ebben a konstruktorban:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
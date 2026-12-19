# Pretvorba besedila v govor – Wio Terminal

V tem delu lekcije boste besedilo pretvorili v govor, da boste lahko posredovali glasovne povratne informacije.

## Pretvorba besedila v govor

SDK za govorne storitve, ki ste ga v prejšnji lekciji uporabili za pretvorbo govora v besedilo, lahko uporabite tudi za pretvorbo besedila nazaj v govor.

## Pridobivanje seznama glasov

Pri zahtevi za govor morate navesti glas, ki ga želite uporabiti, saj je govor mogoče ustvariti z različnimi glasovi. Vsak jezik podpira več različnih glasov, seznam podprtih glasov za posamezni jezik pa lahko pridobite iz SDK-ja za govorne storitve. Tu pridejo do izraza omejitve mikrokrmilnikov – klic za pridobitev seznama glasov, ki jih podpirajo storitve za pretvorbo besedila v govor, vrne dokument JSON, velik več kot 77 KB, kar je veliko preveč za obdelavo na napravi Wio Terminal. V času pisanja vsebuje celoten seznam 215 glasov, pri čemer je vsak opredeljen z dokumentom JSON, kot je ta:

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

Ta JSON je za glas **Aria** , ki ima več slogov govora. Za pretvorbo besedila v govor potrebujete le kratko ime, `en-US-AriaNeural`.

Namesto da bi celoten seznam prenesli in dekodirali na mikrokrmilniku, boste morali napisati še nekaj kode brez strežnika, ki bo pridobila seznam glasov za jezik, ki ga uporabljate, in jo poklicati iz naprave Wio Terminal. Vaša koda lahko nato s seznama izbere ustrezen glas, na primer prvega, ki ga najde.

### Naloga – ustvarite funkcijo brez strežnika za pridobitev seznama glasov

1. Odprite svoj `smart-timer-trigger` projekt v VS Code in odprite terminal ter se prepričajte, da je aktivirano navidezno okolje. Če ni, zaprite terminal in ga znova ustvarite.

1. Odprite datoteko `local.settings.json` in dodajte nastavitve za ključ in lokacijo API-ja za govor:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Zamenjajte `<key>` s ključem API-ja za svoj vir govorne storitve. Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju vira govorne storitve.

1. V to aplikacijo dodajte nov sprožilec HTTP z imenom `get-voices` z naslednjim ukazom, ki ga zaženete v terminalu VS Code v korenski mapi projekta aplikacije funkcij:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    S tem boste ustvarili sprožilec HTTP z imenom `get-voices`.

1. Zamenjajte vsebino datoteke `__init__.py` v mapi `get-voices` z naslednjim:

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

    Ta koda pošlje zahtevo HTTP končni točki, da pridobi glasove. Seznam glasov je velik blok JSON z glasovi za vse jezike, zato se iz njega filtrirajo glasovi za jezik, posredovan v telesu zahteve, nato pa se izlušči kratko ime in vrne kot seznam JSON. Kratko ime je vrednost, ki jo potrebujete za pretvorbo besedila v govor, zato se vrne samo ta vrednost.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Zaženite aplikacijo funkcij lokalno. Nato jo lahko pokličete z orodjem, kot je curl, enako kot ste preizkusili svoj `text-to-timer` sprožilec HTTP. V telo JSON vključite svoj jezik:

    ```json
    {
        "language":"<language>"
    }
    ```

    Zamenjajte `<language>` s svojim jezikom, na primer `en-GB`, ali `zh-CN`.

> 💁 To kodo najdete v mapi [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Naloga – pridobite glas iz naprave Wio Terminal

1. Odprite svoj `smart-timer` projekt v VS Code, če še ni odprt.

1. Odprite datoteko `config.h` glave in dodajte URL za aplikacijo funkcij:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Zamenjajte `<URL>` z URL-jem za sprožilec HTTP `get-voices` v aplikaciji funkcij. Ta bo enak vrednosti za `TEXT_TO_TIMER_FUNCTION_URL`, le da bo ime funkcije `get-voices` namesto `text-to-timer`.

1. Ustvarite novo datoteko v mapi `src` z imenom `text_to_speech.h`. Uporabili jo boste za opredelitev razreda za pretvorbo besedila v govor.

1. Na vrh nove datoteke `text_to_speech.h` dodajte naslednje direktive include:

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

1. Spodaj dodajte naslednjo kodo za deklaracijo razreda `TextToSpeech` in njegovega primerka, ki ga lahko uporabite v preostalem delu aplikacije:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Za klic aplikacije funkcij morate deklarirati odjemalca WiFi. V razdelek `private` razreda dodajte naslednje:

    ```cpp
    WiFiClient _client;
    ```

1. V razdelek `private` dodajte polje za izbrani glas:

    ```cpp
    String _voice;
    ```

1. V razdelek `public` dodajte funkcijo `init` za pridobitev prvega glasu:

    ```cpp
    void init()
    {
    }
    ```

1. Za pridobitev glasov je treba aplikaciji funkcij poslati dokument JSON z jezikom. V funkcijo `init` dodajte naslednjo kodo za ustvarjanje tega dokumenta JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Nato ustvarite `HTTPClient`, nato pa ga uporabite za klic aplikacije funkcij in pridobitev glasov s pošiljanjem dokumenta JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Spodaj dodajte kodo za preverjanje odzivne kode in, če je 200 (uspeh), nato pa izluščite seznam glasov in s seznama pridobite prvega:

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

1. Nato končajte povezavo odjemalca HTTP:

    ```cpp
    httpClient.end();
    ```

1. Odprite datoteko `main.cpp` in na vrh dodajte naslednjo direktivo include, da vključite to novo datoteko glave:

    ```cpp
    #include "text_to_speech.h"
    ```

1. V funkciji `setup` , pod klicem funkcije `speechToText.init();`, dodajte naslednje za inicializacijo razreda `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Sestavite to kodo, jo naložite v napravo Wio Terminal in jo preizkusite prek serijskega monitorja. Prepričajte se, da aplikacija funkcij deluje.

    Videli boste seznam razpoložljivih glasov, ki ga vrne aplikacija funkcij, skupaj z izbranim glasom.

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

## Pretvorba besedila v govor

Ko imate glas, ki ga želite uporabiti, ga lahko uporabite za pretvorbo besedila v govor. Enake omejitve pomnilnika, ki veljajo za glasove, veljajo tudi pri pretvorbi govora v besedilo, zato boste morali govor zapisati na kartico SD, da ga boste lahko predvajali prek naprave ReSpeaker.

> 💁 V prejšnjih lekcijah tega projekta ste za shranjevanje govora, zajetega z mikrofonom, uporabili bliskovni pomnilnik. V tej lekciji uporabljamo kartico SD, saj je zvočne datoteke z nje lažje predvajati z uporabo zvočnih knjižnic Seeed.

Upoštevati je treba še eno omejitev: razpoložljive zvočne podatke govorne storitve in formate, ki jih podpira Wio Terminal. Za razliko od polnih računalnikov so zvočne knjižnice za mikrokrmilnike lahko zelo omejene glede podprtih zvočnih formatov. Knjižnica Seeed Arduino Audio, ki lahko predvaja zvok prek naprave ReSpeaker, na primer podpira le zvok s frekvenco vzorčenja 44,1 kHz. Govorne storitve Azure lahko zagotovijo zvok v več formatih, vendar nobeden od njih ne uporablja te frekvence vzorčenja; na voljo so le 8 kHz, 16 kHz, 24 kHz in 48 kHz. To pomeni, da je treba zvok ponovno vzorčiti na 44,1 kHz, za kar bi potrebovali več virov, kot jih ima Wio Terminal, zlasti pomnilnika.

Kadar je treba tako obdelovati podatke, je pogosto bolje uporabiti kodo brez strežnika, zlasti če so podatki pridobljeni prek spletnega klica. Wio Terminal lahko pokliče funkcijo brez strežnika in ji posreduje besedilo za pretvorbo. Funkcija brez strežnika lahko nato pokliče govorno storitev za pretvorbo besedila v govor ter ponovno vzorči zvok na zahtevano frekvenco vzorčenja. Nato lahko vrne zvok v obliki, ki jo Wio Terminal potrebuje za shranjevanje na kartico SD in predvajanje prek naprave ReSpeaker.

### Naloga – ustvarite funkcijo brez strežnika za pretvorbo besedila v govor

1. Odprite svoj `smart-timer-trigger` projekt v VS Code in odprite terminal ter se prepričajte, da je aktivirano navidezno okolje. Če ni, zaprite terminal in ga znova ustvarite.

1. V to aplikacijo dodajte nov sprožilec HTTP z imenom `text-to-speech` z naslednjim ukazom, ki ga zaženete v terminalu VS Code v korenski mapi projekta aplikacije funkcij:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    S tem boste ustvarili sprožilec HTTP z imenom `text-to-speech`.

1. Paket [librosa](https://librosa.org) Pip vsebuje funkcije za ponovno vzorčenje zvoka, zato ga dodajte v datoteko `requirements.txt` :

    ```sh
    librosa
    ```

    Ko to dodate, namestite pakete Pip z naslednjim ukazom v terminalu VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Če uporabljate Linux, vključno z Raspberry Pi OS, boste morda morali namestiti `libsndfile` z naslednjim ukazom:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Za pretvorbo besedila v govor ne morete neposredno uporabiti ključa API-ja za govor. Namesto tega morate zahtevati žeton za dostop, pri čemer ključ API-ja uporabite za preverjanje pristnosti zahteve za žeton. Odprite datoteko `__init__.py` iz mape `text-to-speech` in v njej zamenjajte vso kodo z naslednjo:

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

    Ta koda določa konstanti za lokacijo in ključ za govor, ki bosta prebrana iz nastavitev. Nato določa funkcijo `get_access_token` za pridobitev žetona za dostop do govorne storitve.

1. Pod to kodo dodajte naslednje:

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

    Ta koda določa sprožilec HTTP, ki pretvori besedilo v govor. Iz telesa JSON, dodanega zahtevi, izlušči besedilo za pretvorbo, jezik in glas, sestavi SSML za zahtevo za govor, nato pa pokliče ustrezni REST API s preverjanjem pristnosti z žetonom za dostop. Ta klic REST API-ja vrne zvok, kodiran kot 16-bitna mono datoteka WAV s frekvenco vzorčenja 48 kHz, kar določa vrednost `playback_format`, poslana v klic REST API-ja.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Zaženite aplikacijo funkcij lokalno ali jo uvedite v oblak. Nato jo lahko pokličete z orodjem, kot je curl, enako kot ste preizkusili svoj `text-to-timer` sprožilec HTTP. V telo JSON vključite jezik, glas in besedilo:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Zamenjajte `<language>` s svojim jezikom, na primer `en-GB`, ali `zh-CN`. Zamenjajte `<voice>` z glasom, ki ga želite uporabiti. Zamenjajte `<text>` z besedilom, ki ga želite pretvoriti v govor. Izhod lahko shranite v datoteko in ga predvajate s katerim koli predvajalnikom zvoka, ki podpira datoteke WAV.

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

    S tem boste zvok shranili v datoteko `hello.wav` v trenutnem imeniku.

> 💁 To kodo najdete v mapi [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Naloga – pridobite govor iz naprave Wio Terminal

1. Odprite svoj `smart-timer` projekt v VS Code, če še ni odprt.

1. Odprite datoteko `config.h` glave in dodajte URL za aplikacijo funkcij:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Zamenjajte `<URL>` z URL-jem za sprožilec HTTP `text-to-speech` v aplikaciji funkcij. Ta bo enak vrednosti za `TEXT_TO_TIMER_FUNCTION_URL`, le da bo ime funkcije `text-to-speech` namesto `text-to-timer`.

1. Odprite datoteko `text_to_speech.h` glave in dodajte naslednjo metodo v razdelek `public` razreda `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. V metodo `convertTextToSpeech` dodajte naslednjo kodo za ustvarjanje JSON-a, ki ga boste poslali aplikaciji funkcij:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ta koda zapiše jezik, glas in besedilo v dokument JSON, nato pa ga serializira v niz.

1. Spodaj dodajte naslednjo kodo za klic aplikacije funkcij:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ta koda ustvari HTTPClient in nato pošlje zahtevo POST z dokumentom JSON sprožilcu HTTP za pretvorbo besedila v govor.

1. Če je klic uspešen, lahko neobdelane binarne podatke, ki jih vrne klic aplikacije funkcij, pretočno zapišete v datoteko na kartici SD. To storite z naslednjo kodo:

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

    Ta koda preveri odziv in, če je 200 (uspeh), pretočno zapiše binarne podatke v datoteko v korenski mapi kartice SD z imenom `SPEECH.WAV`.

1. Na koncu te metode zaprite povezavo HTTP:

    ```cpp
    httpClient.end();
    ```

1. Besedilo, ki ga je treba izgovoriti, je zdaj mogoče pretvoriti v zvok. V `main.cpp` datoteki dodajte naslednjo vrstico na konec funkcije `say` za pretvorbo besedila, ki ga želite izgovoriti, v zvok:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Naloga – predvajanje zvoka iz terminala Wio

**Kmalu na voljo**

## Namestitev aplikacije Functions v oblak

Razlog za lokalni zagon aplikacije Functions je, da je `librosa` paket Pip v Linuxu odvisen od knjižnice, ki ni privzeto nameščena in jo je treba namestiti, preden se lahko aplikacija Functions zažene. Aplikacije Functions so brezstrežniške – strežnikov ne morete upravljati sami, zato knjižnice ni mogoče namestiti vnaprej.

Namesto tega aplikacijo Functions namestite tako, da jo uvedete v vsebniku Docker. Ta vsebnik oblak uvede, kadar koli mora zagnati nov primerek aplikacije Functions (na primer, ko povpraševanje preseže razpoložljive vire ali ko aplikacije Functions nekaj časa nihče ne uporablja in se zato zaustavi).

Navodila za nastavitev aplikacije Functions in njeno uvedbo prek Dockerja najdete v dokumentaciji [Ustvarjanje funkcije v sistemu Linux z uporabo vsebnika po meri na spletnem mestu Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Ko je aplikacija uvedena, lahko prilagodite kodo za Wio Terminal, da bo dostopala do te funkcije:

1. Dodajte potrdilo Azure Functions v `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Zamenjajte vse vključitve `<WiFiClient.h>` z `<WiFiClientSecure.h>`.

1. Spremenite vse `WiFiClient` polja v `WiFiClientSecure`.

1. V vsakem razredu, ki ima `WiFiClientSecure` polje, dodajte konstruktor in v njem nastavite potrdilo:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
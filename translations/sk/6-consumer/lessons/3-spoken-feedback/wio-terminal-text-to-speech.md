# Text na reč – Wio Terminal

V tejto časti lekcie prevediete text na reč, aby ste poskytli hovorenú spätnú väzbu.

## Text na reč

Súpravu SDK pre rečové služby, ktorú ste v minulej lekcii použili na prevod reči na text, možno použiť aj na prevod textu späť na reč.

## Získanie zoznamu hlasov

Pri požiadavke na reč musíte zadať hlas, ktorý sa má použiť, pretože reč možno generovať pomocou rôznych hlasov. Každý jazyk podporuje viacero hlasov a zoznam podporovaných hlasov pre každý jazyk môžete získať zo súpravy SDK pre rečové služby. Tu sa prejavia obmedzenia mikrokontrolérov – volanie na získanie zoznamu hlasov podporovaných službou prevodu textu na reč vráti dokument JSON s veľkosťou viac ako 77 KB, čo je pre zariadenie Wio Terminal príliš veľa na spracovanie. V čase písania tohto textu obsahuje úplný zoznam 215 hlasov, z ktorých každý je definovaný dokumentom JSON, ako je tento:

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

Tento JSON predstavuje hlas **Aria** , ktorý má viacero štýlov hlasu. Pri prevode textu na reč je potrebné iba skrátené meno, `en-US-AriaNeural`.

Namiesto sťahovania a dekódovania celého tohto zoznamu v mikrokontroléri budete musieť napísať ďalší bezserverový kód na získanie zoznamu hlasov pre používaný jazyk a zavolať ho zo zariadenia Wio Terminal. Váš kód potom môže zo zoznamu vybrať vhodný hlas, napríklad prvý, ktorý nájde.

### Úloha – vytvorenie bezserverovej funkcie na získanie zoznamu hlasov

1. Otvorte svoj `smart-timer-trigger` projekt vo VS Code a otvorte terminál tak, aby bolo aktivované virtuálne prostredie. Ak nie je, ukončite terminál a vytvorte ho znova.

1. Otvorte súbor `local.settings.json` a pridajte nastavenia kľúča a umiestnenia rozhrania API pre reč:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Nahraďte `<key>` kľúčom rozhrania API pre zdroj rečovej služby. Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní zdroja rečovej služby.

1. Pridajte do tejto aplikácie nový spúšťač HTTP s názvom `get-voices` pomocou nasledujúceho príkazu v termináli VS Code v koreňovom priečinku projektu aplikácie funkcií:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Tým sa vytvorí spúšťač HTTP s názvom `get-voices`.

1. Nahraďte obsah súboru `__init__.py` v priečinku `get-voices` nasledujúcim obsahom:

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

    Tento kód odošle požiadavku HTTP na koncový bod a získa hlasy. Tento zoznam hlasov je veľký blok JSON obsahujúci hlasy pre všetky jazyky, preto sa vyfiltrujú hlasy pre jazyk zadaný v tele požiadavky a následne sa extrahuje skrátené meno, ktoré sa vráti ako zoznam JSON. Skrátené meno je hodnota potrebná na prevod textu na reč, preto sa vracia iba táto hodnota.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Spustite aplikáciu funkcií lokálne. Potom ju môžete zavolať pomocou nástroja, ako je curl, rovnako ako pri testovaní svojho `text-to-timer` spúšťača HTTP. Nezabudnite zadať jazyk ako telo JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Nahraďte `<language>` svojím jazykom, napríklad `en-GB`, alebo `zh-CN`.

> 💁 Tento kód nájdete v priečinku [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Úloha – získanie hlasu zo zariadenia Wio Terminal

1. Otvorte `smart-timer` projekt vo VS Code, ak ešte nie je otvorený.

1. Otvorte hlavičkový súbor `config.h` a pridajte URL adresu svojej aplikácie funkcií:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL pre spúšťač HTTP `get-voices` vo svojej aplikácii funkcií. Bude rovnaká ako hodnota pre `TEXT_TO_TIMER_FUNCTION_URL`, ale s názvom funkcie `get-voices` namiesto `text-to-timer`.

1. Vytvorte nový súbor v priečinku `src` s názvom `text_to_speech.h`. Použije sa na definovanie triedy na prevod textu na reč.

1. Na začiatok nového súboru `text_to_speech.h` pridajte nasledujúce direktívy include:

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

1. Nižšie pridajte nasledujúci kód, ktorým deklarujete triedu `TextToSpeech` spolu s inštanciou, ktorú možno použiť vo zvyšku aplikácie:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Ak chcete volať svoju aplikáciu funkcií, musíte deklarovať klienta WiFi. Do `private` časti triedy pridajte nasledujúci kód:

    ```cpp
    WiFiClient _client;
    ```

1. Do časti `private` pridajte pole pre vybraný hlas:

    ```cpp
    String _voice;
    ```

1. Do časti `public` pridajte funkciu `init` na získanie prvého hlasu:

    ```cpp
    void init()
    {
    }
    ```

1. Ak chcete získať hlasy, aplikácii funkcií je potrebné odoslať dokument JSON s jazykom. Do funkcie `init` pridajte nasledujúci kód na vytvorenie tohto dokumentu JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Ďalej vytvorte objekt `HTTPClient`a potom ho použite na zavolanie aplikácie funkcií a získanie hlasov odoslaním dokumentu JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Nižšie pridajte kód na kontrolu kódu odpovede a ak je 200 (úspech), extrahujte zoznam hlasov a získajte z neho prvý hlas:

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

1. Potom ukončite pripojenie klienta HTTP:

    ```cpp
    httpClient.end();
    ```

1. Otvorte súbor `main.cpp` a na začiatok pridajte nasledujúcu direktívu include, ktorá zahrnie tento nový hlavičkový súbor:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Vo funkcii `setup` , pod volanie `speechToText.init();`pridajte nasledujúci kód na inicializáciu triedy `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Zostavte tento kód, nahrajte ho do zariadenia Wio Terminal a otestujte ho pomocou sériového monitora. Uistite sa, že aplikácia funkcií je spustená.

    Zobrazí sa zoznam dostupných hlasov vrátený aplikáciou funkcií spolu s vybraným hlasom.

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

## Prevod textu na reč

Keď už máte hlas, ktorý chcete použiť, môžete ho využiť na prevod textu na reč. Pri prevode reči na text platia rovnaké obmedzenia pamäte ako pri hlasoch, preto budete musieť reč zapísať na kartu SD, aby sa dala prehrávať cez ReSpeaker.

> 💁 V predchádzajúcich lekciách tohto projektu ste použili pamäť flash na uloženie reči zachytenej mikrofónom. V tejto lekcii sa používa karta SD, pretože pomocou zvukových knižníc Seeed sa z nej zvuk prehráva jednoduchšie.

Je potrebné zvážiť aj ďalšie obmedzenie: dostupné zvukové údaje zo služby reči a formáty podporované zariadením Wio Terminal. Na rozdiel od plnohodnotných počítačov môžu byť zvukové knižnice pre mikrokontroléry veľmi obmedzené, pokiaľ ide o podporované zvukové formáty. Napríklad knižnica Seeed Arduino Audio, ktorá dokáže prehrávať zvuk cez ReSpeaker, podporuje zvuk iba so vzorkovacou frekvenciou 44,1 kHz. Rečové služby Azure dokážu poskytovať zvuk v niekoľkých formátoch, ale žiadny z nich nepoužíva túto vzorkovaciu frekvenciu; poskytujú iba 8 kHz, 16 kHz, 24 kHz a 48 kHz. To znamená, že zvuk treba prevzorkovať na 44,1 kHz, čo by vyžadovalo viac prostriedkov, než má zariadenie Wio Terminal k dispozícii, najmä pamäte.

Keď je potrebné takto upravovať údaje, často je lepšie použiť bezserverový kód, najmä ak sa údaje získavajú prostredníctvom webového volania. Zariadenie Wio Terminal môže zavolať bezserverovú funkciu a odovzdať jej text na prevod. Bezserverová funkcia môže zavolať rečovú službu na prevod textu na reč a tiež prevzorkovať zvuk na požadovanú vzorkovaciu frekvenciu. Potom môže vrátiť zvuk vo forme, ktorú zariadenie Wio Terminal potrebuje na uloženie na kartu SD a prehrávanie cez ReSpeaker.

### Úloha – vytvorenie bezserverovej funkcie na prevod textu na reč

1. Otvorte svoj `smart-timer-trigger` projekt vo VS Code a otvorte terminál tak, aby bolo aktivované virtuálne prostredie. Ak nie je, ukončite terminál a vytvorte ho znova.

1. Pridajte do tejto aplikácie nový spúšťač HTTP s názvom `text-to-speech` pomocou nasledujúceho príkazu v termináli VS Code v koreňovom priečinku projektu aplikácie funkcií:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Tým sa vytvorí spúšťač HTTP s názvom `text-to-speech`.

1. Balík [librosa](https://librosa.org) pre Pip obsahuje funkcie na prevzorkovanie zvuku, preto ho pridajte do súboru `requirements.txt` :

    ```sh
    librosa
    ```

    Po pridaní nainštalujte balíky Pip pomocou nasledujúceho príkazu v termináli VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Ak používate Linux vrátane Raspberry Pi OS, možno budete musieť nainštalovať `libsndfile` pomocou nasledujúceho príkazu:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Na prevod textu na reč nemôžete použiť priamo kľúč rozhrania API pre reč. Namiesto toho musíte požiadať o prístupový token a pomocou kľúča rozhrania API sa pri žiadosti o prístupový token overiť. Otvorte súbor `__init__.py` z priečinka `text-to-speech` a nahraďte v ňom celý kód nasledujúcim obsahom:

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

    Týmto sa definujú konštanty pre umiestnenie a kľúč rečovej služby, ktoré sa načítajú z nastavení. Potom sa definuje funkcia `get_access_token` na získanie prístupového tokenu pre rečovú službu.

1. Pod tento kód pridajte nasledujúci obsah:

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

    Týmto sa definuje spúšťač HTTP, ktorý prevádza text na reč. Z tela JSON priradeného k požiadavke extrahuje text na prevod, jazyk a hlas, vytvorí SSML na vyžiadanie reči a potom zavolá príslušné rozhranie REST API s overením pomocou prístupového tokenu. Toto volanie rozhrania REST API vráti zvuk zakódovaný ako 16-bitový mono súbor WAV so vzorkovacou frekvenciou 48 kHz, ktorý je určený hodnotou `playback_format`, ktorá sa odošle do volania rozhrania REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Spustite aplikáciu funkcií lokálne alebo ju nasaďte do cloudu. Potom ju môžete zavolať pomocou nástroja, ako je curl, rovnako ako pri testovaní svojho `text-to-timer` spúšťača HTTP. Nezabudnite zadať jazyk, hlas a text ako telo JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Nahraďte `<language>` svojím jazykom, napríklad `en-GB`, alebo `zh-CN`. Nahraďte `<voice>` hlasom, ktorý chcete použiť. Nahraďte `<text>` textom, ktorý chcete previesť na reč. Výstup môžete uložiť do súboru a prehrať ho v ľubovoľnom zvukovom prehrávači, ktorý dokáže prehrávať súbory WAV.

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

    Tým sa zvuk uloží do súboru `hello.wav` v aktuálnom priečinku.

> 💁 Tento kód nájdete v priečinku [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Úloha – získanie reči zo zariadenia Wio Terminal

1. Otvorte `smart-timer` projekt vo VS Code, ak ešte nie je otvorený.

1. Otvorte hlavičkový súbor `config.h` a pridajte URL adresu svojej aplikácie funkcií:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL pre spúšťač HTTP `text-to-speech` vo svojej aplikácii funkcií. Bude rovnaká ako hodnota pre `TEXT_TO_TIMER_FUNCTION_URL`, ale s názvom funkcie `text-to-speech` namiesto `text-to-timer`.

1. Otvorte hlavičkový súbor `text_to_speech.h` a do časti `public` triedy `TextToSpeech` pridajte nasledujúcu metódu:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Do metódy `convertTextToSpeech` pridajte nasledujúci kód na vytvorenie JSON-u, ktorý sa odošle do aplikácie funkcií:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Týmto sa do dokumentu JSON zapíše jazyk, hlas a text a potom sa dokument serializuje na reťazec.

1. Nižšie pridajte nasledujúci kód na zavolanie aplikácie funkcií:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Týmto sa vytvorí objekt HTTPClient a potom sa pomocou dokumentu JSON odošle požiadavka POST do spúšťača HTTP na prevod textu na reč.

1. Ak volanie funguje, nespracované binárne údaje vrátené volaním aplikácie funkcií možno streamovať do súboru na karte SD. Pridajte nasledujúci kód:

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

    Tento kód skontroluje odpoveď a ak je 200 (úspech), binárne údaje sa streamujú do súboru v koreňovom priečinku karty SD s názvom `SPEECH.WAV`.

1. Na konci tejto metódy ukončite pripojenie HTTP:

    ```cpp
    httpClient.end();
    ```

1. Text, ktorý sa má vysloviť, teraz možno previesť na zvuk. Do `main.cpp` pridajte na koniec funkcie `say` nasledujúci riadok na prevod textu, ktorý sa má vysloviť, na zvuk:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Úloha – prehrávanie zvuku z vášho zariadenia Wio Terminal

**Už čoskoro**

## Nasadenie aplikácie Functions do cloudu

Dôvodom lokálneho spúšťania aplikácie Functions je, že balík `librosa` pre Linux závisí od knižnice, ktorá nie je predvolene nainštalovaná a ktorú treba nainštalovať pred spustením aplikácie Functions. Aplikácie Functions sú bezserverové – nie sú k dispozícii servery, ktoré by ste mohli sami spravovať, takže túto knižnicu nemožno nainštalovať vopred.

Namiesto toho treba aplikáciu Functions nasadiť pomocou kontajnera Docker. Tento kontajner nasadzuje cloud vždy, keď potrebuje spustiť novú inštanciu aplikácie Functions ((napríklad keď dopyt prekročí dostupné zdroje alebo ak sa aplikácia Functions chvíľu nepoužívala a bola vypnutá)).

Pokyny na nastavenie aplikácie Functions a jej nasadenie pomocou Dockeru nájdete v dokumentácii [Vytvorenie funkcie v systéme Linux pomocou vlastného kontajnera v Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Po nasadení môžete upraviť kód zariadenia Wio Terminal tak, aby pristupoval k tejto funkcii:

1. Pridajte certifikát Azure Functions do `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Zmeňte všetky direktívy include pre `<WiFiClient.h>` na `<WiFiClientSecure.h>`.

1. Zmeňte všetky `WiFiClient` polia na `WiFiClientSecure`.

1. V každej triede, ktorá obsahuje `WiFiClientSecure` pole, pridajte konštruktor a nastavte certifikát v tomto konštruktore:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
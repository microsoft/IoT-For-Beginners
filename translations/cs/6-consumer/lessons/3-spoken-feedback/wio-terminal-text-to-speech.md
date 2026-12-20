# Převod textu na řeč – Wio Terminal

V této části lekce převedete text na řeč, abyste mohli poskytovat hlasovou zpětnou vazbu.

## Převod textu na řeč

SDK služeb Speech, které jste v minulé lekci použili k převodu řeči na text, lze použít také k převodu textu zpět na řeč.

## Získání seznamu hlasů

Při požadavku na řeč musíte zadat hlas, který se má použít, protože řeč lze generovat pomocí různých hlasů. Každý jazyk podporuje řadu různých hlasů a seznam podporovaných hlasů pro každý jazyk můžete získat z SDK služeb Speech. Zde se projeví omezení mikrokontrolérů – volání, které získá seznam hlasů podporovaných službami převodu textu na řeč, vrací dokument JSON o velikosti přes 77 KB, což je příliš mnoho na to, aby jej Wio Terminal dokázal zpracovat. V době psaní tohoto textu obsahuje úplný seznam 215 hlasů, z nichž každý je definován dokumentem JSON, jako je tento:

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

Tento JSON je pro hlas **Aria** , který má několik stylů hlasu. Při převodu textu na řeč je potřeba pouze krátký název, `en-US-AriaNeural`.

Místo stahování a dekódování celého tohoto seznamu v mikrokontroléru budete muset napsat další bezserverový kód, který získá seznam hlasů pro používaný jazyk, a zavolat jej z Wio Terminalu. Váš kód pak může ze seznamu vybrat vhodný hlas, například první nalezený.

### Úkol – vytvoření bezserverové funkce pro získání seznamu hlasů

1. Otevřete svůj `smart-timer-trigger` projekt ve VS Code a otevřete terminál. Ujistěte se, že je aktivní virtuální prostředí. Pokud není, terminál ukončete a znovu vytvořte.

1. Otevřete soubor `local.settings.json` a přidejte nastavení pro klíč a umístění rozhraní API Speech:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Nahraďte `<key>` klíčem rozhraní API pro prostředek služby Speech. Nahraďte `<location>` umístěním, které jste použili při vytváření prostředku služby Speech.

1. Přidejte do této aplikace novou aktivační událost HTTP s názvem `get-voices` pomocí následujícího příkazu v terminálu VS Code v kořenové složce projektu aplikace Functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Tím se vytvoří aktivační událost HTTP s názvem `get-voices`.

1. Nahraďte obsah souboru `__init__.py` ve složce `get-voices` následujícím:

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

    Tento kód odešle požadavek HTTP na koncový bod a získá seznam hlasů. Seznam hlasů je velký blok JSON obsahující hlasy pro všechny jazyky, proto se z něj vyfiltrují hlasy pro jazyk předaný v těle požadavku, extrahuje se krátký název a vrátí se jako seznam JSON. Krátký název je hodnota potřebná k převodu textu na řeč, proto se vrací pouze tato hodnota.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Spusťte aplikaci Functions místně. Poté ji můžete zavolat pomocí nástroje, jako je curl, stejně jako při testování aktivační události HTTP `text-to-timer` . Nezapomeňte předat jazyk jako tělo JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Nahraďte `<language>` svým jazykem, například `en-GB`, nebo `zh-CN`.

> 💁 Tento kód najdete ve složce [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Úkol – načtení hlasu z Wio Terminalu

1. Otevřete `smart-timer` projekt ve VS Code, pokud již není otevřený.

1. Otevřete soubor `config.h` záhlaví a přidejte adresu URL své aplikace Functions:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL aktivační události HTTP `get-voices` ve vaší aplikaci Functions. Bude stejná jako hodnota pro `TEXT_TO_TIMER_FUNCTION_URL`, s výjimkou názvu funkce `get-voices` místo `text-to-timer`.

1. Vytvořte nový soubor ve složce `src` s názvem `text_to_speech.h`. Bude sloužit k definování třídy pro převod textu na řeč.

1. Na začátek nového souboru `text_to_speech.h` přidejte následující direktivy include:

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

1. Pod ně přidejte následující kód, kterým deklarujete třídu `TextToSpeech` a její instanci, kterou lze použít ve zbytku aplikace:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Abyste mohli volat aplikaci Functions, musíte deklarovat klienta Wi-Fi. Přidejte následující kód do `private` části třídy:

    ```cpp
    WiFiClient _client;
    ```

1. Do části `private` přidejte pole pro vybraný hlas:

    ```cpp
    String _voice;
    ```

1. Do části `public` přidejte funkci `init` pro získání prvního hlasu:

    ```cpp
    void init()
    {
    }
    ```

1. Chcete-li získat hlasy, je třeba do aplikace Functions odeslat dokument JSON s jazykem. Přidejte do funkce `init` následující kód pro vytvoření tohoto dokumentu JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Dále vytvořte objekt `HTTPClient`a pak jej použijte k zavolání aplikace Functions a získání hlasů odesláním dokumentu JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Pod něj přidejte kód, který zkontroluje kód odpovědi, a pokud je 200 (úspěch), extrahuje seznam hlasů a načte z něj první hlas:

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

1. Poté ukončete připojení klienta HTTP:

    ```cpp
    httpClient.end();
    ```

1. Otevřete soubor `main.cpp` a na jeho začátek přidejte následující direktivu include, která zahrne tento nový soubor záhlaví:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Ve funkci `setup` , pod volání `speechToText.init();`přidejte následující kód pro inicializaci třídy `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Sestavte tento kód, nahrajte jej do Wio Terminalu a otestujte jej pomocí sériového monitoru. Ujistěte se, že je aplikace Functions spuštěná.

    Uvidíte seznam dostupných hlasů vrácený aplikací Functions spolu s vybraným hlasem.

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

## Převod textu na řeč

Jakmile máte hlas, který chcete použít, můžete jej využít k převodu textu na řeč. Při převodu řeči na text platí stejná omezení paměti jako u hlasů, takže řeč budete muset uložit na kartu SD, aby ji bylo možné přehrát přes ReSpeaker.

> 💁 V dřívějších lekcích tohoto projektu jste k ukládání řeči zachycené mikrofonem používali paměť flash. Tato lekce používá kartu SD, protože přehrávání zvuku z ní pomocí zvukových knihoven Seeed je jednodušší.

Je třeba vzít v úvahu také další omezení: dostupná zvuková data ze služby Speech a formáty podporované zařízením Wio Terminal. Na rozdíl od plnohodnotných počítačů mohou být zvukové knihovny pro mikrokontroléry velmi omezené, pokud jde o podporované zvukové formáty. Například knihovna Seeed Arduino Audio, která dokáže přehrávat zvuk přes ReSpeaker, podporuje pouze zvuk se vzorkovací frekvencí 44,1 kHz. Služby Azure Speech mohou poskytovat zvuk v řadě formátů, ale žádný z nich nepoužívá tuto vzorkovací frekvenci; poskytují pouze 8, 16, 24 a 48 kHz. To znamená, že zvuk je třeba převzorkovat na 44,1 kHz, což vyžaduje více prostředků, než má Wio Terminal k dispozici, zejména paměti.

Pokud je třeba takto upravovat data, často je vhodnější použít bezserverový kód, zejména když se data získávají prostřednictvím webového volání. Wio Terminal může zavolat bezserverovou funkci a předat jí text k převodu. Bezserverová funkce pak může zavolat službu Speech, která převede text na řeč, a také převzorkovat zvuk na požadovanou vzorkovací frekvenci. Poté může vrátit zvuk ve formě, kterou Wio Terminal potřebuje k uložení na kartu SD a přehrání přes ReSpeaker.

### Úkol – vytvoření bezserverové funkce pro převod textu na řeč

1. Otevřete svůj `smart-timer-trigger` projekt ve VS Code a otevřete terminál. Ujistěte se, že je aktivní virtuální prostředí. Pokud není, terminál ukončete a znovu vytvořte.

1. Přidejte do této aplikace novou aktivační událost HTTP s názvem `text-to-speech` pomocí následujícího příkazu v terminálu VS Code v kořenové složce projektu aplikace Functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Tím se vytvoří aktivační událost HTTP s názvem `text-to-speech`.

1. Balíček [librosa](https://librosa.org) pro Python má funkce pro převzorkování zvuku, proto jej přidejte do souboru `requirements.txt` :

    ```sh
    librosa
    ```

    Po přidání nainstalujte balíčky Pip pomocí následujícího příkazu v terminálu VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Pokud používáte Linux, včetně Raspberry Pi OS, možná budete muset nainstalovat `libsndfile` pomocí následujícího příkazu:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. K převodu textu na řeč nemůžete použít přímo klíč rozhraní API Speech. Místo toho musíte požádat o přístupový token a klíčem rozhraní API ověřit tento požadavek. Otevřete soubor `__init__.py` ve složce `text-to-speech` a nahraďte v něm veškerý kód následujícím:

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

    Tím se definují konstanty pro umístění a klíč Speech, které se načtou z nastavení. Dále se definuje funkce `get_access_token` pro získání přístupového tokenu služby Speech.

1. Pod tento kód přidejte následující:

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

    Tím se definuje aktivační událost HTTP, která převádí text na řeč. Z těla JSON požadavku se extrahuje text k převodu, jazyk a hlas, sestaví se SSML pro požadavek na řeč a poté se zavolá příslušné rozhraní REST API s ověřením pomocí přístupového tokenu. Toto volání rozhraní REST API vrací zvuk zakódovaný jako 16bitový, 48kHz mono soubor WAV, určený hodnotou `playback_format`, která se předá volání rozhraní REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Spusťte aplikaci Functions místně nebo ji nasaďte do cloudu. Poté ji můžete zavolat pomocí nástroje, jako je curl, stejně jako při testování aktivační události HTTP `text-to-timer` . Nezapomeňte předat jazyk, hlas a text jako tělo JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Nahraďte `<language>` svým jazykem, například `en-GB`, nebo `zh-CN`. Nahraďte `<voice>` hlasem, který chcete použít. Nahraďte `<text>` textem, který chcete převést na řeč. Výstup můžete uložit do souboru a přehrát libovolným zvukovým přehrávačem, který umí přehrávat soubory WAV.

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

    Tím se zvuk uloží do souboru `hello.wav` v aktuálním adresáři.

> 💁 Tento kód najdete ve složce [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Úkol – načtení řeči do zařízení Wio Terminal

1. Otevřete `smart-timer` projekt ve VS Code, pokud již není otevřený.

1. Otevřete soubor `config.h` záhlaví a přidejte adresu URL své aplikace Functions:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL aktivační události HTTP `text-to-speech` ve vaší aplikaci Functions. Bude stejná jako hodnota pro `TEXT_TO_TIMER_FUNCTION_URL`, s výjimkou názvu funkce `text-to-speech` místo `text-to-timer`.

1. Otevřete soubor `text_to_speech.h` záhlaví a přidejte do části `public` následující metodu třídy `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Do metody `convertTextToSpeech` přidejte následující kód pro vytvoření JSON, který se odešle do aplikace Functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Tím se do dokumentu JSON zapíše jazyk, hlas a text a následně se dokument serializuje do řetězce.

1. Pod něj přidejte následující kód pro zavolání aplikace Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Tím se vytvoří objekt HTTPClient a poté se pomocí dokumentu JSON odešle požadavek POST na aktivační událost HTTP pro převod textu na řeč.

1. Pokud volání proběhne úspěšně, lze nezpracovaná binární data vrácená voláním aplikace Functions streamovat do souboru na kartě SD. Přidejte následující kód:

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

    Tento kód zkontroluje odpověď, a pokud je 200 (úspěch), binární data se streamují do souboru v kořenové složce karty SD s názvem `SPEECH.WAV`.

1. Na konci této metody ukončete připojení HTTP:

    ```cpp
    httpClient.end();
    ```

1. Text, který se má vyslovit, lze nyní převést na zvuk. V `main.cpp` souboru přidejte na konec `say` funkce následující řádek, který převede text určený k vyslovení na zvuk:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Úloha – přehrávání zvuku z Wio Terminalu

**Již brzy**

## Nasazení aplikace Functions do cloudu

Důvodem místního spouštění aplikace Functions je, že balíček `librosa` Pip pro Linux závisí na knihovně, která není ve výchozím nastavení nainstalována a kterou je třeba nainstalovat, než bude možné aplikaci Functions spustit. Aplikace Functions jsou bezserverové – nejsou k dispozici žádné servery, které byste mohli spravovat, takže knihovnu nelze nainstalovat předem.

Místo toho aplikaci Functions nasaďte pomocí kontejneru Docker. Cloud tento kontejner nasadí, kdykoli potřebuje spustit novou instanci vaší aplikace Functions (například když poptávka překročí dostupné zdroje nebo když se aplikace Functions delší dobu nepoužívá a je vypnuta).

Pokyny k nastavení aplikace Functions a jejímu nasazení prostřednictvím Dockeru najdete v [dokumentaci Vytvoření funkce v Linuxu pomocí vlastního kontejneru na webu Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Po nasazení můžete upravit kód pro Wio Terminal tak, aby přistupoval k této funkci:

1. Přidejte certifikát Azure Functions do `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Změňte všechny výskyty `<WiFiClient.h>` na `<WiFiClientSecure.h>`.

1. Změňte všechna pole `WiFiClient` na `WiFiClientSecure`.

1. V každé třídě, která má `WiFiClientSecure` pole, přidejte konstruktor a nastavte certifikát v tomto konstruktoru:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
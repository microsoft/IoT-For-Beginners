# Tekst til tale – Wio Terminal

I denne del af lektionen konverterer du tekst til tale for at give talebaseret feedback.

## Tekst til tale

SDK'et til taletjenester, som du brugte i den forrige lektion til at konvertere tale til tekst, kan bruges til at konvertere tekst tilbage til tale.

## Hent en liste over stemmer

Når du anmoder om tale, skal du angive, hvilken stemme der skal bruges, da tale kan genereres med en række forskellige stemmer. Hvert sprog understøtter en række forskellige stemmer, og du kan hente listen over understøttede stemmer for hvert sprog fra SDK'et til taletjenester. Her spiller mikrokontrollerens begrænsninger ind – kaldet for at hente listen over stemmer, der understøttes af tekst-til-tale-tjenesterne, returnerer et JSON-dokument på over 77 KB, hvilket er alt for stort til at blive behandlet af Wio Terminal. På tidspunktet for skrivningen indeholder den fulde liste 215 stemmer, som hver er defineret af et JSON-dokument som følgende:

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

Denne JSON er for **Aria** -stemmen, som har flere stemmestile. Når tekst konverteres til tale, er det eneste nødvendige kortnavnet, `en-US-AriaNeural`.

I stedet for at downloade og afkode hele denne liste på din mikrokontroller skal du skrive noget mere serverløs kode for at hente listen over stemmer til det sprog, du bruger, og kalde denne kode fra din Wio Terminal. Din kode kan derefter vælge en passende stemme fra listen, f.eks. den første, den finder.

### Opgave – opret en serverløs funktion til at hente en liste over stemmer

1. Åbn dit `smart-timer-trigger` projekt i VS Code, og åbn terminalen, mens du sikrer dig, at det virtuelle miljø er aktiveret. Hvis det ikke er tilfældet, skal du lukke terminalen og oprette den igen.

1. Åbn `local.settings.json` filen, og tilføj indstillinger for tale-API-nøglen og -placeringen:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Erstat `<key>` med API-nøglen til din taletjenesteressource. Erstat `<location>` med den placering, du brugte, da du oprettede taletjenesteressourcen.

1. Tilføj en ny HTTP-trigger til denne app med navnet `get-voices` ved hjælp af følgende kommando i VS Code-terminalen fra roden af projektmappen for funktionsappen:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Dette opretter en HTTP-trigger med navnet `get-voices`.

1. Erstat indholdet af `__init__.py` filen i mappen `get-voices` med følgende:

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

    Denne kode sender en HTTP-anmodning til slutpunktet for at hente stemmerne. Listen over stemmer er en stor blok JSON med stemmer til alle sprog, så stemmerne for det sprog, der er angivet i anmodningens brødtekst, filtreres fra, hvorefter kortnavnet udtrækkes og returneres som en JSON-liste. Kortnavnet er den værdi, der skal bruges til at konvertere tekst til tale, så kun denne værdi returneres.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Kør din funktionsapp lokalt. Du kan derefter kalde den med et værktøj som curl på samme måde, som du testede din `text-to-timer` HTTP-trigger. Sørg for at angive sproget som en JSON-brødtekst:

    ```json
    {
        "language":"<language>"
    }
    ```

    Erstat `<language>` med dit sprog, f.eks. `en-GB`, eller `zh-CN`.

> 💁 Du kan finde denne kode i mappen [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Opgave – hent stemmen fra din Wio Terminal

1. Åbn `smart-timer` projektet i VS Code, hvis det ikke allerede er åbent.

1. Åbn `config.h` headerfilen, og tilføj URL'en til din funktionsapp:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Erstat `<URL>` med URL'en til `get-voices` HTTP-triggeren i din funktionsapp. Den er den samme som værdien for `TEXT_TO_TIMER_FUNCTION_URL`, bortset fra at funktionsnavnet er `get-voices` i stedet for `text-to-timer`.

1. Opret en ny fil i mappen `src` med navnet `text_to_speech.h`. Denne fil skal bruges til at definere en klasse, der konverterer tekst til tale.

1. Tilføj følgende include-direktiver øverst i den nye `text_to_speech.h` fil:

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

1. Tilføj følgende kode nedenunder for at erklære `TextToSpeech` klassen samt en instans, der kan bruges i resten af programmet:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. For at kalde din funktionsapp skal du erklære en WiFi-klient. Tilføj følgende i klassens `private` sektion:

    ```cpp
    WiFiClient _client;
    ```

1. I sektionen `private` skal du tilføje et felt til den valgte stemme:

    ```cpp
    String _voice;
    ```

1. Til sektionen `public` skal du tilføje en `init` funktion, der henter den første stemme:

    ```cpp
    void init()
    {
    }
    ```

1. For at hente stemmerne skal et JSON-dokument med sproget sendes til funktionsappen. Tilføj følgende kode i funktionen `init` for at oprette dette JSON-dokument:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Opret derefter en `HTTPClient`, og brug den til at kalde funktionsappen for at hente stemmerne ved at sende JSON-dokumentet:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Tilføj nedenunder kode, der kontrollerer svarkoden, og hvis den er 200 (succes), udtrækker listen over stemmer og henter den første fra listen:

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

1. Afslut derefter HTTP-klientforbindelsen:

    ```cpp
    httpClient.end();
    ```

1. Åbn `main.cpp` filen, og tilføj følgende include-direktiv øverst for at inkludere denne nye headerfil:

    ```cpp
    #include "text_to_speech.h"
    ```

1. I funktionen `setup` skal du under kaldet til `speechToText.init();`tilføje følgende for at initialisere `TextToSpeech` klassen:

    ```cpp
    textToSpeech.init();
    ```

1. Byg denne kode, upload den til din Wio Terminal, og test den via serielmonitoren. Sørg for, at din funktionsapp kører.

    Du vil se listen over tilgængelige stemmer, der returneres fra funktionsappen, sammen med den valgte stemme.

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

## Konverter tekst til tale

Når du har valgt en stemme, kan du bruge den til at konvertere tekst til tale. De samme hukommelsesbegrænsninger, som gælder for stemmer, gælder også ved konvertering af tale til tekst, så du skal skrive talen til et SD-kort, så den er klar til at blive afspillet via ReSpeaker.

> 💁 I tidligere lektioner i dette projekt brugte du flashhukommelse til at gemme tale, der blev optaget fra mikrofonen. I denne lektion bruges et SD-kort, da det er nemmere at afspille lyd fra det med Seeeds lydbiblioteker.

Der er også en anden begrænsning at tage højde for: de tilgængelige lyddata fra taletjenesten og de formater, som Wio Terminal understøtter. I modsætning til fulde computere kan lydbiblioteker til mikrokontrollere have meget begrænset understøttelse af lydformater. Seeed Arduino Audio-biblioteket, der kan afspille lyd via ReSpeaker, understøtter for eksempel kun lyd med en samplingsfrekvens på 44,1 kHz. Azure Speech Services kan levere lyd i en række formater, men ingen af dem bruger denne samplingsfrekvens; de leverer kun 8 kHz, 16 kHz, 24 kHz og 48 kHz. Det betyder, at lyden skal resamples til 44,1 kHz, hvilket kræver flere ressourcer, end Wio Terminal har til rådighed, især hukommelse.

Når data som disse skal manipuleres, er det ofte bedre at bruge serverløs kode, især hvis dataene hentes via et webkald. Wio Terminal kan kalde en serverløs funktion og sende teksten, der skal konverteres. Den serverløse funktion kan både kalde taletjenesten for at konvertere tekst til tale og resample lyden til den krævede samplingsfrekvens. Derefter kan den returnere lyden i det format, som Wio Terminal skal bruge for at gemme den på SD-kortet og afspille den via ReSpeaker.

### Opgave – opret en serverløs funktion til at konvertere tekst til tale

1. Åbn dit `smart-timer-trigger` projekt i VS Code, og åbn terminalen, mens du sikrer dig, at det virtuelle miljø er aktiveret. Hvis det ikke er tilfældet, skal du lukke terminalen og oprette den igen.

1. Tilføj en ny HTTP-trigger til denne app med navnet `text-to-speech` ved hjælp af følgende kommando i VS Code-terminalen fra roden af projektmappen for funktionsappen:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Dette opretter en HTTP-trigger med navnet `text-to-speech`.

1. Pip-pakken [librosa](https://librosa.org) indeholder funktioner til at resample lyd, så tilføj den i `requirements.txt` filen:

    ```sh
    librosa
    ```

    Når dette er tilføjet, skal du installere Pip-pakkerne ved hjælp af følgende kommando i VS Code-terminalen:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Hvis du bruger Linux, herunder Raspberry Pi OS, skal du muligvis installere `libsndfile` med følgende kommando:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. For at konvertere tekst til tale kan du ikke bruge tale-API-nøglen direkte. I stedet skal du anmode om et adgangstoken og bruge API-nøglen til at godkende anmodningen om adgangstokenet. Åbn `__init__.py` filen fra mappen `text-to-speech` og erstat al koden i den med følgende:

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

    Dette definerer konstanter for placeringen og talenøglen, som læses fra indstillingerne. Derefter defineres funktionen `get_access_token` der henter et adgangstoken til taletjenesten.

1. Tilføj følgende kode nedenunder:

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

    Dette definerer HTTP-triggeren, der konverterer tekst til tale. Den udtrækker teksten, sproget og stemmen fra den JSON-brødtekst, der er knyttet til anmodningen, opbygger SSML for at anmode om talen og kalder derefter den relevante REST API med godkendelse ved hjælp af adgangstokenet. Dette REST API-kald returnerer lyden kodet som en 16-bit mono-WAV-fil med en samplingsfrekvens på 48 kHz, defineret af værdien af `playback_format`, som sendes med REST API-kaldet.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Kør din funktionsapp lokalt, eller udrul den til skyen. Du kan derefter kalde den med et værktøj som curl på samme måde, som du testede din `text-to-timer` HTTP-trigger. Sørg for at angive sproget, stemmen og teksten som JSON-brødtekst:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Erstat `<language>` med dit sprog, f.eks. `en-GB`, eller `zh-CN`. Erstat `<voice>` med den stemme, du vil bruge. Erstat `<text>` med teksten, du vil konvertere til tale. Du kan gemme resultatet i en fil og afspille det med en hvilken som helst lydafspiller, der kan afspille WAV-filer.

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

    Dette gemmer lyden i `hello.wav` i den aktuelle mappe.

> 💁 Du kan finde denne kode i mappen [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Opgave – hent talen fra din Wio Terminal

1. Åbn `smart-timer` projektet i VS Code, hvis det ikke allerede er åbent.

1. Åbn `config.h` headerfilen, og tilføj URL'en til din funktionsapp:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Erstat `<URL>` med URL'en til `text-to-speech` HTTP-triggeren i din funktionsapp. Den er den samme som værdien for `TEXT_TO_TIMER_FUNCTION_URL`, bortset fra at funktionsnavnet er `text-to-speech` i stedet for `text-to-timer`.

1. Åbn `text_to_speech.h` headerfilen, og tilføj følgende metode i sektionen `public` i `TextToSpeech` klassen:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Tilføj følgende kode i metoden `convertTextToSpeech` for at oprette den JSON, der skal sendes til funktionsappen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Dette skriver sproget, stemmen og teksten til JSON-dokumentet og serialiserer det derefter til en streng.

1. Tilføj følgende kode nedenunder for at kalde funktionsappen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Dette opretter en HTTPClient og sender derefter en POST-anmodning med JSON-dokumentet til HTTP-triggeren for tekst til tale.

1. Hvis kaldet lykkes, kan de rå binære data, der returneres fra funktionsappkaldet, streames til en fil på SD-kortet. Tilføj følgende kode for at gøre dette:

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

    Denne kode kontrollerer svaret, og hvis det er 200 (succes), streames de binære data til en fil i roden af SD-kortet med navnet `SPEECH.WAV`.

1. Luk HTTP-forbindelsen i slutningen af denne metode:

    ```cpp
    httpClient.end();
    ```

1. Den tekst, der skal siges, kan nu konverteres til lyd. I `main.cpp` skal du tilføje følgende linje i slutningen af `say` funktionen for at konvertere teksten til lyd:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Opgave – afspil lyd fra din Wio Terminal

**Kommer snart**

## Implementering af din funktionsapp i skyen

Grunden til, at funktionsappen køres lokalt, er, at `librosa` Pip-pakken på Linux afhænger af et bibliotek, der ikke er installeret som standard, og som skal installeres, før funktionsappen kan køre. Funktionsapps er serverløse – der er ingen servere, du selv kan administrere, så du kan ikke installere dette bibliotek på forhånd.

I stedet kan du implementere din funktionsapp ved hjælp af en Docker-container. Denne container implementeres af skyen, når den skal starte en ny instans af din funktionsapp (f.eks. når efterspørgslen overstiger de tilgængelige ressourcer, eller hvis funktionsappen ikke har været brugt i et stykke tid og lukkes ned).

Du kan finde vejledningen til at konfigurere en funktionsapp og implementere den via Docker i [dokumentationen Opret en funktion på Linux ved hjælp af en brugerdefineret container på Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Når dette er implementeret, kan du tilpasse din Wio Terminal-kode, så den får adgang til denne funktion:

1. Tilføj Azure Functions-certifikatet til `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Skift alle include-direktiver for `<WiFiClient.h>` til `<WiFiClientSecure.h>`.

1. Skift alle `WiFiClient` felter til `WiFiClientSecure`.

1. I hver klasse, der har et `WiFiClientSecure` felt skal du tilføje en konstruktør og angive certifikatet i den konstruktør:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
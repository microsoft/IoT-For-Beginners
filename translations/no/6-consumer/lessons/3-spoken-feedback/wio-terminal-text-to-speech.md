# Tekst til tale – Wio Terminal

I denne delen av leksjonen skal du konvertere tekst til tale for å gi muntlig tilbakemelding.

## Tekst til tale

SDK-en for taletjenester som du brukte i forrige leksjon til å konvertere tale til tekst, kan brukes til å konvertere tekst tilbake til tale.

## Hent en liste over stemmer

Når du ber om tale, må du oppgi hvilken stemme som skal brukes, siden tale kan genereres med en rekke ulike stemmer. Hvert språk støtter flere forskjellige stemmer, og du kan hente listen over støttede stemmer for hvert språk fra SDK-en for taletjenester. Begrensningene til mikrokontrollere blir relevante her – forespørselen om å hente listen over stemmer som støttes av tekst-til-tale-tjenestene, gir et JSON-dokument på over 77 KB, altfor stort til at Wio Terminal kan behandle det. Da dette ble skrevet, inneholdt hele listen 215 stemmer, hver definert av et JSON-dokument som dette:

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

Denne JSON-en gjelder **Aria** -stemmen, som har flere stemmestiler. Det eneste som trengs når tekst konverteres til tale, er kortnavnet, `en-US-AriaNeural`.

I stedet for å laste ned og dekode hele denne listen på mikrokontrolleren, må du skrive litt mer serverløs kode for å hente listen over stemmer for språket du bruker, og kalle denne koden fra Wio Terminal. Koden kan deretter velge en passende stemme fra listen, for eksempel den første den finner.

### Oppgave – opprett en serverløs funksjon for å hente en liste over stemmer

1. Åpne `smart-timer-trigger` prosjektet i VS Code, og åpne terminalen. Kontroller at det virtuelle miljøet er aktivert. Hvis ikke, avslutter du terminalen og oppretter den på nytt.

1. Åpne `local.settings.json` filen og legg til innstillinger for API-nøkkelen og plasseringen til tale-API-et:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Erstatt `<key>` med API-nøkkelen for taletjenesteressursen din. Erstatt `<location>` med plasseringen du brukte da du opprettet taletjenesteressursen.

1. Legg til en ny HTTP-utløser i denne appen med navnet `get-voices` ved å kjøre følgende kommando i VS Code-terminalen, fra rotmappen til funksjonsapp-prosjektet:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Dette oppretter en HTTP-utløser med navnet `get-voices`.

1. Erstatt innholdet i `__init__.py` filen i `get-voices` mappen med følgende:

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

    Denne koden sender en HTTP-forespørsel til endepunktet for å hente stemmene. Listen over stemmer er en stor blokk med JSON som inneholder stemmer for alle språk. Derfor filtreres stemmene for språket som sendes i forespørselsteksten ut, kortnavnet hentes ut og returneres som en JSON-liste. Kortnavnet er verdien som trengs for å konvertere tekst til tale, så bare denne verdien returneres.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Kjør funksjonsappen lokalt. Deretter kan du kalle den ved hjelp av et verktøy som curl, på samme måte som du testet `text-to-timer` HTTP-utløseren. Sørg for å sende språket som en JSON-forespørselstekst:

    ```json
    {
        "language":"<language>"
    }
    ```

    Erstatt `<language>` med språket ditt, for eksempel `en-GB`, eller `zh-CN`.

> 💁 Du finner denne koden i [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) mappen.

### Oppgave – hent stemmen fra Wio Terminal

1. Åpne `smart-timer` prosjektet i VS Code hvis det ikke allerede er åpent.

1. Åpne `config.h` header-filen og legg til URL-en til funksjonsappen:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Erstatt `<URL>` med URL-en til `get-voices` HTTP-utløseren i funksjonsappen. Denne er den samme som verdien for `TEXT_TO_TIMER_FUNCTION_URL`, bortsett fra at funksjonsnavnet er `get-voices` i stedet for `text-to-timer`.

1. Opprett en ny fil i `src` mappen med navnet `text_to_speech.h`. Denne skal brukes til å definere en klasse for å konvertere tekst til tale.

1. Legg til følgende include-direktiver øverst i den nye `text_to_speech.h` filen:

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

1. Legg til følgende kode nedenfor for å deklarere `TextToSpeech` -klassen, sammen med en instans som kan brukes i resten av programmet:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. For å kalle funksjonsappen må du deklarere en WiFi-klient. Legg til følgende i `private` delen av klassen:

    ```cpp
    WiFiClient _client;
    ```

1. I `private` delen legger du til et felt for den valgte stemmen:

    ```cpp
    String _voice;
    ```

1. I `public` delen legger du til en `init` funksjon som henter den første stemmen:

    ```cpp
    void init()
    {
    }
    ```

1. For å hente stemmene må et JSON-dokument med språket sendes til funksjonsappen. Legg til følgende kode i `init` funksjonen for å opprette dette JSON-dokumentet:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Opprett deretter en `HTTPClient`, og bruk den til å kalle funksjonsappen for å hente stemmene ved å sende JSON-dokumentet:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Legg til kode nedenfor for å kontrollere svarkoden, og hvis den er 200 (suksess), hent listen over stemmer og velg den første stemmen fra listen:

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

1. Avslutt deretter HTTP-klienttilkoblingen:

    ```cpp
    httpClient.end();
    ```

1. Åpne `main.cpp` filen og legg til følgende include-direktiv øverst for å inkludere denne nye header-filen:

    ```cpp
    #include "text_to_speech.h"
    ```

1. I `setup` funksjonen, under kallet til `speechToText.init();`, legger du til følgende for å initialisere `TextToSpeech` -klassen:

    ```cpp
    textToSpeech.init();
    ```

1. Bygg denne koden, last den opp til Wio Terminal og test den med seriemonitoren. Kontroller at funksjonsappen kjører.

    Du vil se listen over tilgjengelige stemmer som returneres fra funksjonsappen, sammen med den valgte stemmen.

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

Når du har valgt en stemme, kan du bruke den til å konvertere tekst til tale. De samme minnebegrensningene som gjelder for stemmer, gjelder også når tale konverteres til tekst. Derfor må du skrive talen til et SD-kort, slik at den kan spilles av via ReSpeaker.

> 💁 I tidligere leksjoner i dette prosjektet brukte du flashminne til å lagre tale som ble tatt opp fra mikrofonen. I denne leksjonen brukes et SD-kort, siden det er enklere å spille av lyd fra det med Seeed-lydbibliotekene.

Det er også en annen begrensning å ta hensyn til: tilgjengelige lyddata fra taletjenesten og formatene som Wio Terminal støtter. I motsetning til datamaskiner har lydbiblioteker for mikrokontrollere ofte svært begrenset støtte for lydformater. Seeed Arduino Audio-biblioteket, som kan spille av lyd via ReSpeaker, støtter for eksempel bare lyd med en samplingsfrekvens på 44,1 kHz. Azure-taletjenestene kan levere lyd i flere formater, men ingen av dem bruker denne samplingsfrekvensen. De tilbyr bare 8 kHz, 16 kHz, 24 kHz og 48 kHz. Det betyr at lyden må resamples til 44,1 kHz, noe som krever mer ressurser enn Wio Terminal har tilgjengelig, særlig minne.

Når du må manipulere data på denne måten, er det ofte bedre å bruke serverløs kode, særlig hvis dataene hentes via et webkall. Wio Terminal kan kalle en serverløs funksjon og sende inn teksten som skal konverteres. Den serverløse funksjonen kan både kalle taletjenesten for å konvertere tekst til tale og resample lyden til ønsket samplingsfrekvens. Deretter kan den returnere lyden i et format som Wio Terminal kan lagre på SD-kortet og spille av via ReSpeaker.

### Oppgave – opprett en serverløs funksjon for å konvertere tekst til tale

1. Åpne `smart-timer-trigger` prosjektet i VS Code, og åpne terminalen. Kontroller at det virtuelle miljøet er aktivert. Hvis ikke, avslutter du terminalen og oppretter den på nytt.

1. Legg til en ny HTTP-utløser i denne appen med navnet `text-to-speech` ved å kjøre følgende kommando i VS Code-terminalen, fra rotmappen til funksjonsapp-prosjektet:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Dette oppretter en HTTP-utløser med navnet `text-to-speech`.

1. Pakken [librosa](https://librosa.org) fra Pip har funksjoner for å resample lyd, så legg den til i `requirements.txt` filen:

    ```sh
    librosa
    ```

    Når dette er lagt til, installerer du Pip-pakkene ved å kjøre følgende kommando i VS Code-terminalen:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Hvis du bruker Linux, inkludert Raspberry Pi OS, må du kanskje installere `libsndfile` med følgende kommando:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. For å konvertere tekst til tale kan du ikke bruke tale-API-nøkkelen direkte. Du må i stedet be om et tilgangstoken og bruke API-nøkkelen til å autentisere forespørselen om tilgangstokenet. Åpne `__init__.py` filen fra `text-to-speech` mappen, og erstatt all koden i den med følgende:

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

    Dette definerer konstanter for plasseringen og tale-nøkkelen, som leses fra innstillingene. Deretter defineres `get_access_token` -funksjonen, som henter et tilgangstoken for taletjenesten.

1. Legg til følgende kode under dette:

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

    Dette definerer HTTP-utløseren som konverterer tekst til tale. Den henter ut teksten som skal konverteres, språket og stemmen fra JSON-innholdet i forespørselen, bygger SSML for å be om tale og kaller deretter det aktuelle REST-API-et ved hjelp av tilgangstokenet for autentisering. Dette REST API-kallet returnerer lyden kodet som en 16-bits, 48 kHz mono WAV-fil, angitt av verdien til `playback_format`, som sendes i REST API-kallet.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Kjør funksjonsappen lokalt, eller distribuer den til skyen. Deretter kan du kalle den ved hjelp av et verktøy som curl, på samme måte som du testet `text-to-timer` HTTP-utløseren. Sørg for å sende språket, stemmen og teksten som JSON-forespørselstekst:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Erstatt `<language>` med språket ditt, for eksempel `en-GB`, eller `zh-CN`. Erstatt `<voice>` med stemmen du vil bruke. Erstatt `<text>` med teksten du vil konvertere til tale. Du kan lagre resultatet i en fil og spille det av med en lydspiller som kan spille WAV-filer.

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

    Dette lagrer lyden i `hello.wav` i gjeldende mappe.

> 💁 Du finner denne koden i [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) mappen.

### Oppgave – hent talen fra Wio Terminal

1. Åpne `smart-timer` prosjektet i VS Code hvis det ikke allerede er åpent.

1. Åpne `config.h` header-filen og legg til URL-en til funksjonsappen:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Erstatt `<URL>` med URL-en til `text-to-speech` HTTP-utløseren i funksjonsappen. Denne er den samme som verdien for `TEXT_TO_TIMER_FUNCTION_URL`, bortsett fra at funksjonsnavnet er `text-to-speech` i stedet for `text-to-timer`.

1. Åpne `text_to_speech.h` header-filen, og legg til følgende metode i `public` delen av `TextToSpeech` -klassen:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. I `convertTextToSpeech` metoden legger du til følgende kode for å opprette JSON-en som skal sendes til funksjonsappen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Dette skriver språket, stemmen og teksten til JSON-dokumentet og serialiserer det deretter til en streng.

1. Legg til følgende kode under dette for å kalle funksjonsappen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Dette oppretter en HTTPClient og sender deretter en POST-forespørsel med JSON-dokumentet til HTTP-utløseren for tekst til tale.

1. Hvis kallet fungerer, kan de rå binærdataene som returneres fra funksjonsappkallet, strømmes til en fil på SD-kortet. Legg til følgende kode for å gjøre dette:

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

    Denne koden kontrollerer svaret, og hvis det er 200 (suksess), strømmes binærdataene til en fil i roten av SD-kortet med navnet `SPEECH.WAV`.

1. Avslutt HTTP-tilkoblingen på slutten av denne metoden:

    ```cpp
    httpClient.end();
    ```

1. Teksten som skal leses opp, kan nå konverteres til lyd. I `main.cpp` filen legger du til følgende linje på slutten av `say` funksjonen som konverterer teksten som skal leses opp, til lyd:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Oppgave – spill av lyd fra Wio Terminal

**Kommer snart**

## Distribuere funksjonsappen til skyen

Grunnen til at funksjonsappen kjøres lokalt, er at `librosa` Pip-pakken på Linux er avhengig av et bibliotek som ikke er installert som standard, og som må installeres før funksjonsappen kan kjøres. Funksjonsapper er serverløse – det finnes ingen servere du kan administrere selv, så det er ikke mulig å installere dette biblioteket på forhånd.

I stedet kan du distribuere funksjonsappen ved hjelp av en Docker-beholder. Denne beholderen distribueres av skyen når den trenger å starte en ny forekomst av funksjonsappen (for eksempel når etterspørselen overstiger de tilgjengelige ressursene, eller hvis funksjonsappen ikke har vært brukt på en stund og blir avsluttet).

Du finner instruksjonene for å sette opp en funksjonsapp og distribuere den via Docker i [dokumentasjonen om hvordan du oppretter en funksjon på Linux ved hjelp av en egendefinert beholder på Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Når dette er distribuert, kan du tilpasse Wio Terminal-koden slik at den får tilgang til denne funksjonen:

1. Legg til Azure Functions-sertifikatet i `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Endre alle forekomster av `<WiFiClient.h>` til `<WiFiClientSecure.h>`.

1. Endre alle `WiFiClient` feltene til `WiFiClientSecure`.

1. I hver klasse som har et `WiFiClientSecure` felt legger du til en konstruktør og angir sertifikatet i konstruktøren:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
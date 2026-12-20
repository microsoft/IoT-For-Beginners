# Tekst naar spraak - Wio Terminal

In dit deel van de les zet je tekst om naar spraak om gesproken feedback te geven.

## Tekst naar spraak

De Speech Services SDK die je in de vorige les hebt gebruikt om spraak naar tekst om te zetten, kan ook worden gebruikt om tekst weer naar spraak om te zetten.

## Een lijst met stemmen ophalen

Wanneer je spraak aanvraagt, moet je de te gebruiken stem opgeven, omdat spraak met allerlei verschillende stemmen kan worden gegenereerd. Elke taal ondersteunt verschillende stemmen. Je kunt de lijst met ondersteunde stemmen voor elke taal ophalen via de Speech Services SDK. Hier spelen de beperkingen van microcontrollers een rol: de aanvraag om de lijst met stemmen op te halen die door de tekst-naar-spraakservices worden ondersteund, levert een JSON-document van meer dan 77 KB op. Dat is veel te groot om door de Wio Terminal te worden verwerkt. Op het moment van schrijven bevat de volledige lijst 215 stemmen, die elk zijn gedefinieerd door een JSON-document zoals het volgende:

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

Deze JSON is voor de **Aria** -stem, die meerdere stemstijlen heeft. Om tekst naar spraak om te zetten, is alleen de korte naam nodig: `en-US-AriaNeural`.

In plaats van deze hele lijst op je microcontroller te downloaden en te decoderen, moet je wat meer serverloze code schrijven om de lijst met stemmen voor de taal die je gebruikt op te halen en deze vanuit je Wio Terminal aan te roepen. Je code kan vervolgens een geschikte stem uit de lijst kiezen, bijvoorbeeld de eerste die wordt gevonden.

### Taak - maak een serverloze functie om een lijst met stemmen op te halen

1. Open je `smart-timer-trigger` project in VS Code en open de terminal. Zorg ervoor dat de virtuele omgeving is geactiveerd. Is dat niet het geval, sluit de terminal dan af en maak deze opnieuw aan.

1. Open het `local.settings.json` bestand en voeg instellingen toe voor de API-sleutel en locatie van de spraakservice:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Vervang `<key>` door de API-sleutel van de resource voor je spraakservice. Vervang `<location>` door de locatie die je hebt gebruikt toen je de resource voor de spraakservice hebt gemaakt.

1. Voeg aan deze app een nieuwe HTTP-trigger toe met de naam `get-voices` met de volgende opdracht in de VS Code-terminal, vanuit de hoofdmap van het project van de functions-app:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Hiermee wordt een HTTP-trigger gemaakt met de naam `get-voices`.

1. Vervang de inhoud van het `__init__.py` bestand in de map `get-voices` door het volgende:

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

    Deze code stuurt een HTTP-aanvraag naar het eindpunt om de stemmen op te halen. De lijst met stemmen is een groot JSON-blok met stemmen voor alle talen. Daarom worden de stemmen voor de taal die in de aanvraagbody is doorgegeven eruit gefilterd. Vervolgens wordt de korte naam opgehaald en als een JSON-lijst teruggestuurd. De korte naam is de waarde die nodig is om tekst naar spraak om te zetten, dus alleen deze waarde wordt teruggestuurd.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Voer je function-app lokaal uit. Vervolgens kun je deze aanroepen met een programma zoals curl, op dezelfde manier als waarop je je `text-to-timer` HTTP-trigger hebt getest. Geef je taal mee als JSON-body:

    ```json
    {
        "language":"<language>"
    }
    ```

    Vervang `<language>` door je taal, zoals `en-GB`, of `zh-CN`.

> 💁 Je vindt deze code in de map [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Taak - haal de stem op vanuit je Wio Terminal

1. Open het `smart-timer` project in VS Code als dat nog niet geopend is.

1. Open het `config.h` headerbestand en voeg de URL van je function-app toe:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Vervang `<URL>` door de URL van de `get-voices` HTTP-trigger in je function-app. Deze is hetzelfde als de waarde voor `TEXT_TO_TIMER_FUNCTION_URL`, maar dan met de functienaam `get-voices` in plaats van `text-to-timer`.

1. Maak een nieuw bestand in de map `src` met de naam `text_to_speech.h`. Dit bestand wordt gebruikt om een klasse te definiëren die tekst naar spraak omzet.

1. Voeg de volgende include-instructies toe bovenaan het nieuwe `text_to_speech.h` bestand:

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

1. Voeg hieronder de volgende code toe om de klasse `TextToSpeech` te declareren, samen met een instantie die in de rest van de toepassing kan worden gebruikt:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Om je functions-app aan te roepen, moet je een WiFi-client declareren. Voeg het volgende toe aan het `private` gedeelte van de klasse:

    ```cpp
    WiFiClient _client;
    ```

1. Voeg in het `private` gedeelte een veld toe voor de geselecteerde stem:

    ```cpp
    String _voice;
    ```

1. Voeg aan het `public` gedeelte een functie `init` toe waarmee de eerste stem wordt opgehaald:

    ```cpp
    void init()
    {
    }
    ```

1. Om de stemmen op te halen, moet een JSON-document met de taal naar de function-app worden gestuurd. Voeg de volgende code toe aan de `init` functie om dit JSON-document te maken:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Maak vervolgens een `HTTPClient`en gebruik deze om de function-app aan te roepen en de stemmen op te halen door het JSON-document te versturen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Voeg hieronder code toe om de antwoordcode te controleren en, als deze 200 is (succes), de lijst met stemmen op te halen en de eerste stem uit de lijst te selecteren:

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

1. Sluit daarna de HTTP-clientverbinding:

    ```cpp
    httpClient.end();
    ```

1. Open het `main.cpp` bestand en voeg bovenaan de volgende include-instructie toe om dit nieuwe headerbestand op te nemen:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Voeg in de functie `setup` onder de aanroep van `speechToText.init();`de volgende code toe om de klasse `TextToSpeech` te initialiseren:

    ```cpp
    textToSpeech.init();
    ```

1. Bouw deze code, upload deze naar je Wio Terminal en test hem via de seriële monitor. Zorg ervoor dat je function-app actief is.

    Je ziet de lijst met beschikbare stemmen die door de function-app wordt teruggestuurd, samen met de geselecteerde stem.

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

## Tekst naar spraak omzetten

Zodra je een stem hebt gekozen, kun je die gebruiken om tekst naar spraak om te zetten. Dezelfde geheugenbeperkingen die gelden voor stemmen gelden ook wanneer je spraak naar tekst omzet. Daarom moet je de spraak opslaan op een SD-kaart, zodat deze via de ReSpeaker kan worden afgespeeld.

> 💁 In eerdere lessen van dit project heb je flashgeheugen gebruikt om spraak op te slaan die met de microfoon was opgenomen. In deze les wordt een SD-kaart gebruikt, omdat audio hieruit gemakkelijker kan worden afgespeeld met de Seeed-audiobibliotheken.

Er is nog een beperking om rekening mee te houden: de beschikbare audiogegevens van de spraakservice en de indelingen die de Wio Terminal ondersteunt. In tegenstelling tot volwaardige computers hebben audiobibliotheken voor microcontrollers vaak zeer beperkte ondersteuning voor audio-indelingen. De Seeed Arduino Audio-bibliotheek, waarmee geluid via de ReSpeaker kan worden afgespeeld, ondersteunt bijvoorbeeld alleen audio met een samplefrequentie van 44,1 kHz. De Azure Speech Services kunnen audio in verschillende indelingen leveren, maar geen daarvan gebruikt deze samplefrequentie: ze leveren alleen 8, 16, 24 en 48 kHz. Dit betekent dat de audio opnieuw gesampled moet worden naar 44,1 kHz. Daarvoor zijn meer resources nodig dan de Wio Terminal heeft, met name geheugen.

Wanneer gegevens zoals deze moeten worden bewerkt, is het vaak beter om serverloze code te gebruiken, vooral als de gegevens via een webaanroep worden opgehaald. De Wio Terminal kan een serverloze functie aanroepen en de om te zetten tekst meegeven. De serverloze functie kan vervolgens zowel de spraakservice aanroepen om tekst naar spraak om te zetten als de audio opnieuw samplen naar de vereiste samplefrequentie. Daarna kan de functie de audio retourneren in de vorm die de Wio Terminal nodig heeft om deze op de SD-kaart op te slaan en via de ReSpeaker af te spelen.

### Taak - maak een serverloze functie om tekst naar spraak om te zetten

1. Open je `smart-timer-trigger` project in VS Code en open de terminal. Zorg ervoor dat de virtuele omgeving is geactiveerd. Is dat niet het geval, sluit de terminal dan af en maak deze opnieuw aan.

1. Voeg aan deze app een nieuwe HTTP-trigger toe met de naam `text-to-speech` met de volgende opdracht in de VS Code-terminal, vanuit de hoofdmap van het project van de functions-app:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Hiermee wordt een HTTP-trigger gemaakt met de naam `text-to-speech`.

1. Het [librosa](https://librosa.org) Pip-pakket bevat functies om audio opnieuw te samplen. Voeg daarom dit pakket toe aan het `requirements.txt` bestand:

    ```sh
    librosa
    ```

    Nadat je dit hebt toegevoegd, installeer je de Pip-pakketten met de volgende opdracht in de VS Code-terminal:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Als je Linux gebruikt, waaronder Raspberry Pi OS, moet je mogelijk `libsndfile` installeren met de volgende opdracht:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Om tekst naar spraak om te zetten, kun je de API-sleutel voor spraak niet rechtstreeks gebruiken. Je moet eerst een toegangstoken aanvragen en de API-sleutel gebruiken om de aanvraag voor het toegangstoken te verifiëren. Open het `__init__.py` bestand in de map `text-to-speech` en vervang alle code daarin door het volgende:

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

    Hiermee worden constanten gedefinieerd voor de locatie en de spraaksleutel, die uit de instellingen worden gelezen. Vervolgens wordt de functie `get_access_token` gedefinieerd waarmee een toegangstoken voor de spraakservice wordt opgehaald.

1. Voeg onder deze code het volgende toe:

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

    Hiermee wordt de HTTP-trigger gedefinieerd die tekst naar spraak omzet. De trigger haalt de om te zetten tekst, de taal en de stem op uit de JSON-body van de aanvraag. Vervolgens wordt SSML samengesteld om de spraak aan te vragen en wordt de relevante REST API aangeroepen met het toegangstoken voor verificatie. Deze REST API-aanroep retourneert de audio als een mono-WAV-bestand van 16 bits en 48 kHz, zoals aangegeven door de waarde van `playback_format`, die naar de REST API-aanroep wordt verzonden.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Voer je function-app lokaal uit of implementeer deze in de cloud. Vervolgens kun je de app aanroepen met een programma zoals curl, op dezelfde manier als waarop je je `text-to-timer` HTTP-trigger hebt getest. Geef de taal, stem en tekst mee als JSON-body:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Vervang `<language>` door je taal, zoals `en-GB`, of `zh-CN`. Vervang `<voice>` door de stem die je wilt gebruiken. Vervang `<text>` door de tekst die je naar spraak wilt omzetten. Je kunt de uitvoer opslaan in een bestand en afspelen met elke audiospeler die WAV-bestanden kan afspelen.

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

    Hiermee wordt de audio opgeslagen in `hello.wav` in de huidige map.

> 💁 Je vindt deze code in de map [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Taak - haal de spraak op vanuit je Wio Terminal

1. Open het `smart-timer` project in VS Code als dat nog niet geopend is.

1. Open het `config.h` headerbestand en voeg de URL van je function-app toe:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Vervang `<URL>` door de URL van de `text-to-speech` HTTP-trigger in je function-app. Deze is hetzelfde als de waarde voor `TEXT_TO_TIMER_FUNCTION_URL`, maar dan met de functienaam `text-to-speech` in plaats van `text-to-timer`.

1. Open het `text_to_speech.h` headerbestand en voeg de volgende methode toe aan het `public` gedeelte van de `TextToSpeech` klasse:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Voeg aan de methode `convertTextToSpeech` de volgende code toe om de JSON te maken die naar de function-app wordt verstuurd:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Hiermee worden de taal, stem en tekst naar het JSON-document geschreven. Vervolgens wordt het document naar een tekenreeks geserialiseerd.

1. Voeg hieronder de volgende code toe om de function-app aan te roepen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Hiermee wordt een HTTPClient gemaakt en vervolgens wordt met het JSON-document een POST-aanvraag naar de HTTP-trigger voor tekst naar spraak verstuurd.

1. Als de aanroep slaagt, kunnen de onbewerkte binaire gegevens die door de function-app worden geretourneerd, naar een bestand op de SD-kaart worden gestreamd. Voeg de volgende code toe om dit te doen:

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

    Deze code controleert het antwoord en als dit 200 is (succes), worden de binaire gegevens gestreamd naar een bestand in de hoofdmap van de SD-kaart met de naam `SPEECH.WAV`.

1. Sluit aan het einde van deze methode de HTTP-verbinding af:

    ```cpp
    httpClient.end();
    ```

1. De tekst die moet worden uitgesproken, kan nu worden omgezet naar audio. Voeg in het `main.cpp` bestand de volgende regel toe aan het einde van de `say` functie om de uit te spreken tekst om te zetten naar audio:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Taak - audio afspelen vanaf je Wio Terminal

**Binnenkort beschikbaar**

## Je functies-app implementeren in de cloud

De reden om de functies-app lokaal uit te voeren, is dat het `librosa` Pip-pakket op Linux afhankelijk is van een bibliotheek die niet standaard is geïnstalleerd en die moet worden geïnstalleerd voordat de functies-app kan worden uitgevoerd. Functies-apps zijn serverloos: er zijn geen servers die je zelf kunt beheren, dus je kunt deze bibliotheek niet vooraf installeren.

Je kunt dit in plaats daarvan doen door je functies-app te implementeren met behulp van een Docker-container. Deze container wordt door de cloud geïmplementeerd wanneer er een nieuwe instantie van je functies-app moet worden gestart (bijvoorbeeld wanneer de vraag groter is dan de beschikbare resources, of wanneer de functies-app een tijdje niet is gebruikt en wordt afgesloten).

Je vindt de instructies voor het instellen van een functies-app en de implementatie ervan via Docker in de [documentatie over het maken van een functie op Linux met behulp van een aangepaste container op Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Nadat dit is geïmplementeerd, kun je je Wio Terminal-code aanpassen om toegang te krijgen tot deze functie:

1. Voeg het Azure Functions-certificaat toe aan `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Wijzig alle include-vermeldingen van `<WiFiClient.h>` in `<WiFiClientSecure.h>`.

1. Wijzig alle `WiFiClient` velden in `WiFiClientSecure`.

1. Voeg in elke klasse met een `WiFiClientSecure` veld een constructor toe en stel het certificaat in die constructor in:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
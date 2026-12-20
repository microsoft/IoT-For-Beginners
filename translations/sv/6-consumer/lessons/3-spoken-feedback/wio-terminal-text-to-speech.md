# Text till tal – Wio Terminal

I den här delen av lektionen omvandlar du text till tal för att ge återkoppling med tal.

## Text till tal

SDK:t för taltjänster som du använde i förra lektionen för att omvandla tal till text kan också användas för att omvandla text tillbaka till tal.

## Hämta en lista med röster

När du begär tal måste du ange vilken röst som ska användas, eftersom tal kan genereras med en mängd olika röster. Varje språk stöder flera olika röster, och du kan hämta listan över röster som stöds för varje språk från SDK:t för taltjänster. Här blir mikrokontrollernas begränsningar tydliga – anropet för att hämta listan över röster som stöds av text-till-tal-tjänsterna returnerar ett JSON-dokument på över 77 KB, vilket är alldeles för stort för att bearbetas av Wio Terminal. När detta skrivs innehåller den fullständiga listan 215 röster, som var och en definieras av ett JSON-dokument som det här:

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

Den här JSON-koden gäller **Aria** -rösten, som har flera röststilar. När text omvandlas till tal behövs bara det korta namnet, `en-US-AriaNeural`.

I stället för att hämta och avkoda hela den här listan på mikrokontrollern behöver du skriva mer serverlös kod för att hämta listan över röster för det språk du använder och anropa den från din Wio Terminal. Koden kan sedan välja en lämplig röst från listan, till exempel den första den hittar.

### Uppgift – skapa en serverlös funktion för att hämta en lista med röster

1. Öppna din `smart-timer-trigger` projekt i VS Code och öppna terminalen. Kontrollera att den virtuella miljön är aktiverad. Om den inte är det stänger du terminalen och skapar den på nytt.

1. Öppna filen `local.settings.json` och lägg till inställningar för API-nyckeln och platsen för taltjänsten:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Ersätt `<key>` med API-nyckeln för taltjänstresursen. Ersätt `<location>` med den plats du angav när du skapade taltjänstresursen.

1. Lägg till en ny HTTP-utlösare i appen med namnet `get-voices` med följande kommando i VS Code-terminalen, i rotmappen för funktionsappsprojektet:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Detta skapar en HTTP-utlösare med namnet `get-voices`.

1. Ersätt innehållet i filen `__init__.py` i mappen `get-voices` med följande:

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

    Den här koden skickar en HTTP-begäran till slutpunkten för att hämta rösterna. Röstlistan är ett stort JSON-block med röster för alla språk, så rösterna för språket som skickas i begärandetexten filtreras ut. Därefter hämtas det korta namnet och returneras som en JSON-lista. Det korta namnet är det värde som behövs för att omvandla text till tal, så det är det enda värde som returneras.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Kör funktionsappen lokalt. Du kan sedan anropa den med ett verktyg som curl, på samma sätt som när du testade din `text-to-timer` HTTP-utlösare. Se till att skicka språket som en JSON-begärandetext:

    ```json
    {
        "language":"<language>"
    }
    ```

    Ersätt `<language>` med ditt språk, till exempel `en-GB`, eller `zh-CN`.

> 💁 Du hittar den här koden i mappen [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Uppgift – hämta rösten från din Wio Terminal

1. Öppna `smart-timer` projektet i VS Code om det inte redan är öppet.

1. Öppna filen `config.h` och lägg till URL:en till funktionsappen:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Ersätt `<URL>` med URL:en till `get-voices` HTTP-utlösaren i funktionsappen. Den är samma som värdet för `TEXT_TO_TIMER_FUNCTION_URL`, men med funktionsnamnet `get-voices` i stället för `text-to-timer`.

1. Skapa en ny fil i mappen `src` med namnet `text_to_speech.h`. Den ska användas för att definiera en klass som omvandlar text till tal.

1. Lägg till följande include-direktiv högst upp i den nya `text_to_speech.h` filen:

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

1. Lägg till följande kod nedanför för att deklarera klassen `TextToSpeech` samt en instans som kan användas i resten av programmet:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. För att anropa funktionsappen behöver du deklarera en WiFi-klient. Lägg till följande i klassens `private` avsnitt:

    ```cpp
    WiFiClient _client;
    ```

1. I avsnittet `private` lägger du till ett fält för den valda rösten:

    ```cpp
    String _voice;
    ```

1. I avsnittet `public` lägger du till en `init` funktion som hämtar den första rösten:

    ```cpp
    void init()
    {
    }
    ```

1. För att hämta rösterna måste ett JSON-dokument med språket skickas till funktionsappen. Lägg till följande kod i funktionen `init` för att skapa JSON-dokumentet:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Skapa sedan en `HTTPClient`och använd den för att anropa funktionsappen och hämta rösterna genom att skicka JSON-dokumentet:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Lägg nedanför till kod som kontrollerar svarskoden och, om den är 200 (lyckades), hämtar röstlistan och den första rösten från listan:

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

1. Avsluta därefter HTTP-klientanslutningen:

    ```cpp
    httpClient.end();
    ```

1. Öppna filen `main.cpp` och lägg till följande include-direktiv högst upp för att inkludera den nya headerfilen:

    ```cpp
    #include "text_to_speech.h"
    ```

1. I funktionen `setup` lägger du, under anropet till `speechToText.init();`, till följande för att initiera klassen `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Bygg koden, ladda upp den till din Wio Terminal och testa den via seriemonitorn. Se till att funktionsappen körs.

    Du ser listan över tillgängliga röster som returneras från funktionsappen, tillsammans med den valda rösten.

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

## Omvandla text till tal

När du har en röst att använda kan den användas för att omvandla text till tal. Samma minnesbegränsningar som gäller för röster gäller även vid omvandling av tal till text, så du behöver skriva talet till ett SD-kort så att det kan spelas upp via ReSpeaker.

> 💁 I tidigare lektioner i det här projektet använde du flashminne för att lagra tal som spelats in med mikrofonen. I den här lektionen används ett SD-kort eftersom det är enklare att spela upp ljud från det med Seeeds ljudbibliotek.

Det finns ytterligare en begränsning att ta hänsyn till: de ljuddata som är tillgängliga från taltjänsten och de format som Wio Terminal stöder. Till skillnad från fullstora datorer kan ljudbiblioteken för mikrokontroller ha mycket begränsat stöd för ljudformat. Seeed Arduino Audio-biblioteket, som kan spela upp ljud via ReSpeaker, stöder till exempel bara ljud med en samplingsfrekvens på 44,1 kHz. Azure-taltjänsterna kan tillhandahålla ljud i flera format, men inget av dem använder den samplingsfrekvensen. De tillhandahåller endast 8 kHz, 16 kHz, 24 kHz och 48 kHz. Det betyder att ljudet måste omsamplas till 44,1 kHz, vilket kräver mer resurser än Wio Terminal har, särskilt minne.

När data behöver bearbetas på det här sättet är det ofta bättre att använda serverlös kod, särskilt om data hämtas via ett webbanrop. Wio Terminal kan anropa en serverlös funktion och skicka texten som ska omvandlas. Den serverlösa funktionen kan både anropa taltjänsten för att omvandla text till tal och omsampla ljudet till den nödvändiga samplingsfrekvensen. Därefter kan den returnera ljudet i ett format som Wio Terminal kan lagra på SD-kortet och spela upp via ReSpeaker.

### Uppgift – skapa en serverlös funktion för att omvandla text till tal

1. Öppna ditt `smart-timer-trigger` projekt i VS Code och öppna terminalen. Kontrollera att den virtuella miljön är aktiverad. Om den inte är det stänger du terminalen och skapar den på nytt.

1. Lägg till en ny HTTP-utlösare i appen med namnet `text-to-speech` med följande kommando i VS Code-terminalen, i rotmappen för funktionsappsprojektet:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Detta skapar en HTTP-utlösare med namnet `text-to-speech`.

1. Paketet [librosa](https://librosa.org) från Pip innehåller funktioner för att omsampla ljud, så lägg till det i filen `requirements.txt` :

    ```sh
    librosa
    ```

    När detta har lagts till installerar du Pip-paketen med följande kommando i VS Code-terminalen:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Om du använder Linux, inklusive Raspberry Pi OS, kan du behöva installera `libsndfile` med följande kommando:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. För att omvandla text till tal kan du inte använda API-nyckeln direkt. I stället behöver du begära en åtkomsttoken och använda API-nyckeln för att autentisera tokenbegäran. Öppna filen `__init__.py` i mappen `text-to-speech` och ersätt all kod i den med följande:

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

    Detta definierar konstanter för platsen och talsystemets nyckel, som läses från inställningarna. Därefter definieras funktionen `get_access_token` som hämtar en åtkomsttoken för taltjänsten.

1. Lägg till följande kod nedanför:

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

    Detta definierar HTTP-utlösaren som omvandlar text till tal. Den hämtar texten som ska omvandlas, språket och rösten från JSON-begärandetexten, bygger SSML för att begära talet och anropar sedan relevant REST-API med autentisering via åtkomsttokenen. REST API-anropet returnerar ljudet kodat som en 16-bitars monofonisk WAV-fil med en samplingsfrekvens på 48 kHz, vilket anges av värdet `playback_format`, som skickas i REST API-anropet.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Kör funktionsappen lokalt eller distribuera den till molnet. Du kan sedan anropa den med ett verktyg som curl, på samma sätt som när du testade din `text-to-timer` HTTP-utlösare. Se till att skicka språket, rösten och texten som JSON-begärandetext:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Ersätt `<language>` med ditt språk, till exempel `en-GB`, eller `zh-CN`. Ersätt `<voice>` med rösten du vill använda. Ersätt `<text>` med texten du vill omvandla till tal. Du kan spara utdata i en fil och spela upp den med valfri ljudspelare som kan spela WAV-filer.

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

    Detta sparar ljudet i `hello.wav` i den aktuella katalogen.

> 💁 Du hittar den här koden i mappen [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Uppgift – hämta talet från din Wio Terminal

1. Öppna `smart-timer` projektet i VS Code om det inte redan är öppet.

1. Öppna filen `config.h` och lägg till URL:en till funktionsappen:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Ersätt `<URL>` med URL:en till `text-to-speech` HTTP-utlösaren i funktionsappen. Den är samma som värdet för `TEXT_TO_TIMER_FUNCTION_URL`, men med funktionsnamnet `text-to-speech` i stället för `text-to-timer`.

1. Öppna filen `text_to_speech.h` och lägg till följande metod i avsnittet `public` i klassen `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. I metoden `convertTextToSpeech` lägger du till följande kod för att skapa JSON-dokumentet som ska skickas till funktionsappen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Detta skriver språket, rösten och texten till JSON-dokumentet och serialiserar det sedan till en sträng.

1. Lägg till följande kod nedanför för att anropa funktionsappen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Detta skapar en HTTPClient och gör sedan en POST-begäran med JSON-dokumentet till HTTP-utlösaren för text till tal.

1. Om anropet fungerar kan de råa binärdata som returneras från anropet till funktionsappen strömmas till en fil på SD-kortet. Lägg till följande kod för att göra detta:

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

    Den här koden kontrollerar svaret och, om det är 200 (lyckades), strömmas binärdata till en fil i roten på SD-kortet med namnet `SPEECH.WAV`.

1. Avsluta HTTP-anslutningen i slutet av den här metoden:

    ```cpp
    httpClient.end();
    ```

1. Texten som ska sägas kan nu konverteras till ljud. I `main.cpp` filen lägger du till följande rad i slutet av `say` funktionen för att konvertera texten som ska sägas till ljud:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Uppgift – spela upp ljud från din Wio Terminal

**Kommer snart**

## Distribuera funktionsappen till molnet

Anledningen till att funktionsappen körs lokalt är att `librosa` Pip-paketet på Linux är beroende av ett bibliotek som inte är installerat som standard och som måste installeras innan funktionsappen kan köras. Funktionsappar är serverlösa – det finns inga servrar som du själv kan hantera, så det går inte att installera det här biblioteket i förväg.

I stället gör du detta genom att distribuera funktionsappen med en Docker-container. Molnet distribuerar den här containern när det behöver starta en ny instans av funktionsappen ((till exempel när efterfrågan överstiger de tillgängliga resurserna eller om funktionsappen inte har använts på ett tag och stängs av)).

Du hittar instruktionerna för att konfigurera en funktionsapp och distribuera den via Docker i dokumentationen [om hur du skapar en funktion på Linux med en anpassad container på Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

När detta har distribuerats kan du anpassa Wio Terminal-koden för att komma åt den här funktionen:

1. Lägg till Azure Functions-certifikatet i `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Ändra alla inkluderingar av `<WiFiClient.h>` till `<WiFiClientSecure.h>`.

1. Ändra alla `WiFiClient` fält till `WiFiClientSecure`.

1. I varje klass som har ett `WiFiClientSecure` fält lägger du till en konstruktor och anger certifikatet i den konstruktorn:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Sintesi vocale - Wio Terminal

In questa parte della lezione convertirai il testo in voce per fornire un feedback parlato.

## Sintesi vocale

L'SDK dei servizi vocali che hai usato nella lezione precedente per convertire il parlato in testo può essere usato per riconvertire il testo in parlato.

## Ottenere un elenco di voci

Quando richiedi la sintesi vocale, devi specificare la voce da usare, poiché il parlato può essere generato usando diverse voci. Ogni lingua supporta una serie di voci diverse e puoi ottenere l'elenco delle voci supportate per ciascuna lingua dall'SDK dei servizi vocali. In questo caso entrano in gioco i limiti dei microcontrollori: la chiamata per ottenere l'elenco delle voci supportate dai servizi di sintesi vocale restituisce un documento JSON di oltre 77 KB, troppo grande per essere elaborato da Wio Terminal. Al momento della stesura, l'elenco completo contiene 215 voci, ciascuna definita da un documento JSON come il seguente:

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

Questo JSON si riferisce alla voce **Aria** , che dispone di diversi stili vocali. Per convertire il testo in parlato serve solo il nome breve, `en-US-AriaNeural`.

Invece di scaricare e decodificare l'intero elenco sul microcontrollore, dovrai scrivere altro codice serverless per recuperare l'elenco delle voci della lingua che stai usando e richiamarlo da Wio Terminal. Il tuo codice potrà quindi scegliere una voce adatta dall'elenco, ad esempio la prima disponibile.

### Attività: crea una funzione serverless per ottenere un elenco di voci

1. Apri il tuo `smart-timer-trigger` progetto in VS Code e apri il terminale, assicurandoti che l'ambiente virtuale sia attivo. In caso contrario, chiudi e riapri il terminale.

1. Apri il `local.settings.json` file e aggiungi le impostazioni per la chiave API e la località dei servizi vocali:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Sostituisci `<key>` con la chiave API della risorsa dei servizi vocali. Sostituisci `<location>` con la località che hai usato quando hai creato la risorsa dei servizi vocali.

1. Aggiungi a questa app un nuovo trigger HTTP chiamato `get-voices` usando il seguente comando nel terminale di VS Code, dalla cartella principale del progetto dell'app Functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Questo creerà un trigger HTTP chiamato `get-voices`.

1. Sostituisci il contenuto del file `__init__.py` nella cartella `get-voices` con quanto segue:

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

    Questo codice effettua una richiesta HTTP all'endpoint per ottenere le voci. L'elenco delle voci è un grande blocco JSON con le voci di tutte le lingue, quindi vengono filtrate quelle relative alla lingua passata nel corpo della richiesta; successivamente, viene estratto il nome breve e restituito come elenco JSON. Il nome breve è il valore necessario per convertire il testo in parlato, quindi viene restituito solo questo valore.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Esegui l'app Functions in locale. Potrai quindi effettuare una chiamata usando uno strumento come curl, proprio come hai fatto per verificare il tuo `text-to-timer` trigger HTTP. Assicurati di passare la lingua nel corpo JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Sostituisci `<language>` con la tua lingua, ad esempio `en-GB`, oppure `zh-CN`.

> 💁 Puoi trovare questo codice nella cartella [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Attività: recupera la voce da Wio Terminal

1. Apri il `smart-timer` progetto in VS Code, se non è già aperto.

1. Apri il `config.h` file header e aggiungi l'URL della tua app Functions:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Sostituisci `<URL>` con l'URL del trigger HTTP `get-voices` della tua app Functions. Sarà lo stesso valore di `TEXT_TO_TIMER_FUNCTION_URL`, ma con il nome della funzione `get-voices` anziché `text-to-timer`.

1. Crea un nuovo file nella cartella `src` chiamato `text_to_speech.h`. Verrà usato per definire una classe che converte il testo in parlato.

1. Aggiungi le seguenti direttive include all'inizio del nuovo file `text_to_speech.h` :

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

1. Aggiungi il seguente codice qui sotto per dichiarare la classe `TextToSpeech` , insieme a un'istanza che può essere usata nel resto dell'applicazione:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Per chiamare l'app Functions, devi dichiarare un client Wi-Fi. Aggiungi quanto segue alla sezione `private` della classe:

    ```cpp
    WiFiClient _client;
    ```

1. Nella sezione `private` , aggiungi un campo per la voce selezionata:

    ```cpp
    String _voice;
    ```

1. Nella sezione `public` , aggiungi una funzione `init` che recupera la prima voce:

    ```cpp
    void init()
    {
    }
    ```

1. Per ottenere le voci, è necessario inviare all'app Functions un documento JSON contenente la lingua. Aggiungi il seguente codice alla funzione `init` per creare questo documento JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Successivamente crea un `HTTPClient`, quindi usalo per chiamare l'app Functions e ottenere le voci, inviando il documento JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Aggiungi qui sotto del codice per controllare il codice di risposta e, se è 200 (esito positivo), estrarre l'elenco delle voci e recuperare la prima:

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

1. Dopodiché, chiudi la connessione del client HTTP:

    ```cpp
    httpClient.end();
    ```

1. Apri il `main.cpp` file e aggiungi la seguente direttiva include all'inizio, per includere questo nuovo file header:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Nella funzione `setup` , sotto la chiamata a `speechToText.init();`, aggiungi quanto segue per inizializzare la classe `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Compila questo codice, caricalo su Wio Terminal e provalo tramite il monitor seriale. Assicurati che l'app Functions sia in esecuzione.

    Vedrai l'elenco delle voci disponibili restituito dall'app Functions, insieme alla voce selezionata.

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

## Convertire il testo in parlato

Una volta scelta una voce, puoi usarla per convertire il testo in parlato. I limiti di memoria relativi alle voci si applicano anche quando si converte il parlato in testo, quindi dovrai scrivere il parlato su una scheda SD, pronto per essere riprodotto tramite ReSpeaker.

> 💁 Nelle lezioni precedenti di questo progetto hai usato la memoria flash per memorizzare il parlato acquisito dal microfono. In questa lezione si usa una scheda SD, perché è più facile riprodurre l'audio da essa usando le librerie audio Seeed.

C'è anche un'altra limitazione da considerare: i dati audio disponibili dal servizio vocale e i formati supportati da Wio Terminal. A differenza dei computer tradizionali, le librerie audio per microcontrollori possono essere molto limitate nei formati audio supportati. Ad esempio, la libreria audio Seeed Arduino, che può riprodurre l'audio tramite ReSpeaker, supporta solo l'audio con una frequenza di campionamento di 44,1 KHz. I servizi vocali di Azure possono fornire audio in diversi formati, ma nessuno usa questa frequenza di campionamento: forniscono solo 8 KHz, 16 KHz, 24 KHz e 48 KHz. Ciò significa che l'audio deve essere ricampionato a 44,1 KHz, un'operazione che richiederebbe più risorse di quelle disponibili su Wio Terminal, soprattutto in termini di memoria.

Quando è necessario manipolare dati in questo modo, spesso è preferibile usare codice serverless, soprattutto se i dati provengono da una chiamata web. Wio Terminal può chiamare una funzione serverless passando il testo da convertire; la funzione serverless può quindi chiamare il servizio vocale per convertire il testo in parlato e ricampionare l'audio alla frequenza richiesta. Infine, può restituire l'audio nel formato necessario a Wio Terminal per salvarlo sulla scheda SD e riprodurlo tramite ReSpeaker.

### Attività: crea una funzione serverless per convertire il testo in parlato

1. Apri il tuo `smart-timer-trigger` progetto in VS Code e apri il terminale, assicurandoti che l'ambiente virtuale sia attivo. In caso contrario, chiudi e riapri il terminale.

1. Aggiungi a questa app un nuovo trigger HTTP chiamato `text-to-speech` usando il seguente comando nel terminale di VS Code, dalla cartella principale del progetto dell'app Functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Questo creerà un trigger HTTP chiamato `text-to-speech`.

1. Il pacchetto Pip [librosa](https://librosa.org) contiene funzioni per ricampionare l'audio, quindi aggiungilo al file `requirements.txt` :

    ```sh
    librosa
    ```

    Dopo averlo aggiunto, installa i pacchetti Pip usando il seguente comando dal terminale di VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Se usi Linux, incluso Raspberry Pi OS, potrebbe essere necessario installare `libsndfile` con il seguente comando:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Per convertire il testo in parlato, non puoi usare direttamente la chiave API dei servizi vocali; devi invece richiedere un token di accesso, usando la chiave API per autenticare la richiesta del token di accesso. Apri il file `__init__.py` dalla cartella `text-to-speech` e sostituisci tutto il codice al suo interno con quanto segue:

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

    Questo definisce le costanti per la località e la chiave dei servizi vocali, che verranno lette dalle impostazioni. Definisce poi la funzione `get_access_token` che recupera un token di accesso per il servizio vocale.

1. Aggiungi il seguente codice sotto questo:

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

    Questo definisce il trigger HTTP che converte il testo in parlato. Estrae il testo da convertire, la lingua e la voce dal corpo JSON della richiesta, crea del codice SSML per richiedere la sintesi vocale, quindi chiama l'API REST appropriata autenticandosi con il token di accesso. Questa chiamata all'API REST restituisce l'audio codificato come file WAV mono a 16 bit e 48 KHz, specificato dal valore di `playback_format`, che viene inviato nella chiamata all'API REST.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Esegui l'app Functions in locale oppure distribuiscila nel cloud. Potrai quindi effettuare una chiamata usando uno strumento come curl, proprio come hai fatto per verificare il tuo `text-to-timer` trigger HTTP. Assicurati di passare la lingua, la voce e il testo nel corpo JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Sostituisci `<language>` con la tua lingua, ad esempio `en-GB`, oppure `zh-CN`. Sostituisci `<voice>` con la voce che vuoi usare. Sostituisci `<text>` con il testo che vuoi convertire in parlato. Puoi salvare l'output in un file e riprodurlo con qualsiasi lettore audio in grado di riprodurre file WAV.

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

    Questo salverà l'audio in `hello.wav` nella directory corrente.

> 💁 Puoi trovare questo codice nella cartella [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Attività: recupera il parlato da Wio Terminal

1. Apri il `smart-timer` progetto in VS Code, se non è già aperto.

1. Apri il `config.h` file header e aggiungi l'URL della tua app Functions:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Sostituisci `<URL>` con l'URL del trigger HTTP `text-to-speech` della tua app Functions. Sarà lo stesso valore di `TEXT_TO_TIMER_FUNCTION_URL`, ma con il nome della funzione `text-to-speech` anziché `text-to-timer`.

1. Apri il `text_to_speech.h` file header e aggiungi il seguente metodo alla sezione `public` della classe `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Nel metodo `convertTextToSpeech` , aggiungi il seguente codice per creare il JSON da inviare all'app Functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Questo scrive la lingua, la voce e il testo nel documento JSON, quindi lo serializza in una stringa.

1. Aggiungi qui sotto il seguente codice per chiamare l'app Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Questo crea un HTTPClient e poi effettua una richiesta POST usando il documento JSON, indirizzata al trigger HTTP di sintesi vocale.

1. Se la chiamata va a buon fine, i dati binari grezzi restituiti dall'app Functions possono essere trasmessi in streaming a un file sulla scheda SD. Aggiungi il seguente codice per farlo:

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

    Questo codice controlla la risposta e, se è 200 (esito positivo), i dati binari vengono trasmessi in streaming a un file nella directory principale della scheda SD chiamato `SPEECH.WAV`.

1. Al termine di questo metodo, chiudi la connessione HTTP:

    ```cpp
    httpClient.end();
    ```

1. Il testo da pronunciare può ora essere convertito in audio. Nel `main.cpp` file, aggiungi la seguente riga alla fine della `say` funzione per convertire in audio il testo da pronunciare:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Attività - riprodurre audio dal tuo Wio Terminal

**In arrivo**

## Distribuzione dell'app per le funzioni nel cloud

Il motivo per cui si esegue localmente l'app per le funzioni è che il `librosa` pacchetto Pip su Linux dipende da una libreria che non è installata per impostazione predefinita e che dovrà essere installata prima che l'app per le funzioni possa essere eseguita. Le app per le funzioni sono serverless: non ci sono server che puoi gestire autonomamente, quindi non è possibile installare questa libreria in anticipo.

Il modo per farlo è invece distribuire l'app per le funzioni usando un container Docker. Questo container viene distribuito dal cloud ogni volta che deve avviare una nuova istanza dell'app per le funzioni (ad esempio, quando la domanda supera le risorse disponibili o se l'app per le funzioni non è stata usata per un po' e viene arrestata).

Puoi trovare le istruzioni per configurare un'app per le funzioni e distribuirla tramite Docker nella [documentazione di Microsoft Docs su come creare una funzione in Linux usando un container personalizzato](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Una volta completata la distribuzione, puoi modificare il codice del tuo Wio Terminal per accedere a questa funzione:

1. Aggiungi il certificato di Azure Functions a `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Modifica tutte le inclusioni di `<WiFiClient.h>` con `<WiFiClientSecure.h>`.

1. Modifica tutti i `WiFiClient` campi in `WiFiClientSecure`.

1. In ogni classe che ha un `WiFiClientSecure` campo, aggiungi un costruttore e imposta il certificato in quel costruttore:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
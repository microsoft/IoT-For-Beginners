# Tradurre il parlato - Wio Terminal

In questa parte della lezione scriverai il codice per tradurre il testo usando il servizio di traduzione.

## Convertire il testo in parlato usando il servizio di traduzione

L'API REST del servizio vocale non supporta le traduzioni dirette; puoi invece usare il servizio Translator per tradurre il testo generato dal servizio di conversione da parlato a testo e il testo della risposta pronunciata. Questo servizio offre un'API REST che puoi usare per tradurre il testo, ma per renderne più semplice l'uso verrà racchiusa in un altro trigger HTTP nell'app per le funzioni.

### Attività - creare una funzione serverless per tradurre il testo

1. Apri il tuo `smart-timer-trigger` progetto in VS Code e apri il terminale, assicurandoti che l'ambiente virtuale sia attivato. In caso contrario, chiudi e ricrea il terminale.

1. Apri il `local.settings.json` file e aggiungi le impostazioni per la chiave API e la località del servizio Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Sostituisci `<key>` con la chiave API della risorsa del servizio Translator. Sostituisci `<location>` con la località usata quando hai creato la risorsa del servizio Translator.

1. Aggiungi a questa app un nuovo trigger HTTP chiamato `translate-text` usando il comando seguente dal terminale di VS Code nella cartella principale del progetto dell'app per le funzioni:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    In questo modo verrà creato un trigger HTTP chiamato `translate-text`.

1. Sostituisci il contenuto del file `__init__.py` nella cartella `translate-text` con quanto segue:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Questo codice estrae il testo e le lingue dalla richiesta HTTP. Quindi invia una richiesta all'API REST del servizio Translator, passando le lingue come parametri nell'URL e il testo da tradurre nel corpo della richiesta. Infine, restituisce la traduzione.

1. Esegui localmente l'app per le funzioni. Puoi quindi chiamarla con uno strumento come curl, nello stesso modo in cui hai provato il trigger HTTP `text-to-timer` . Assicurati di passare il testo da tradurre e le lingue nel corpo JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Questo esempio traduce *Définir une minuterie de 30 secondes* dal francese all'inglese (Stati Uniti). Restituirà *Imposta un timer di 30 secondi*.

> 💁 Puoi trovare questo codice nella cartella [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Attività - usare la funzione Translator per tradurre il testo

1. Apri il `smart-timer` progetto in VS Code, se non è già aperto.

1. Il tuo timer intelligente avrà 2 lingue impostate: la lingua del server usata per addestrare LUIS (la stessa lingua viene usata anche per creare i messaggi da pronunciare all'utente), e la lingua parlata dall'utente. Aggiorna la `LANGUAGE` costante nel file di intestazione `config.h` impostandola sulla lingua che verrà parlata dall'utente, e aggiungi una nuova costante chiamata `SERVER_LANGUAGE` per la lingua usata per addestrare LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Sostituisci `<user language>` con il nome della località della lingua che parlerai, ad esempio `fr-FR` per il francese o `zn-HK` per il cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/it/bing-translate.348aa796d6efe2a9.webp)

1. Aggiungi la chiave API e la località del servizio Translator sotto `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Sostituisci `<KEY>` con la chiave API della risorsa del servizio Translator. Sostituisci `<LOCATION>` con la località usata quando hai creato la risorsa del servizio Translator.

1. Aggiungi l'URL del trigger Translator sotto `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Sostituisci `<URL>` con l'URL del trigger `translate-text` HTTP dell'app per le funzioni. Sarà uguale al valore di `TEXT_TO_TIMER_FUNCTION_URL`, ma con il nome della funzione `translate-text` anziché `text-to-timer`.

1. Aggiungi un nuovo file alla cartella `src` chiamato `text_translator.h`.

1. Questo nuovo file `text_translator.h` di intestazione conterrà una classe per tradurre il testo. Aggiungi quanto segue a questo file per dichiarare la classe:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Questo dichiara la classe `TextTranslator` insieme a un'istanza di questa classe. La classe ha un unico campo per il client Wi-Fi.

1. Alla sezione `public` di questa classe, aggiungi un metodo per tradurre il testo:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Questo metodo riceve la lingua da cui tradurre e quella verso cui tradurre. Quando gestisce il parlato, il testo viene tradotto dalla lingua dell'utente a quella del server LUIS; quando fornisce le risposte, viene tradotto dalla lingua del server LUIS a quella degli utenti.

1. In questo metodo, aggiungi il codice per creare un corpo JSON contenente il testo da tradurre e le lingue:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Subito sotto, aggiungi il codice seguente per inviare il corpo all'app per le funzioni serverless:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Poi, aggiungi il codice per ottenere la risposta:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Infine, aggiungi il codice per chiudere la connessione e restituire il testo tradotto:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Attività - tradurre il parlato riconosciuto e le risposte

1. Apri il `main.cpp` file.

1. Aggiungi all'inizio del file una direttiva include per il file di intestazione della classe `TextTranslator` :

    ```cpp
    #include "text_translator.h"
    ```

1. Il testo pronunciato quando un timer viene impostato o scade deve essere tradotto. Per farlo, aggiungi quanto segue come prima riga della funzione `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    In questo modo il testo verrà tradotto nella lingua degli utenti.

1. Nella funzione `processAudio` , il testo viene recuperato dall'audio acquisito tramite la chiamata `String text = speechToText.convertSpeechToText();` . Dopo questa chiamata, traduci il testo:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    In questo modo il testo verrà tradotto dalla lingua degli utenti a quella usata sul server.

1. Compila questo codice, caricalo sul tuo Wio Terminal e provalo tramite il monitor seriale. Quando vedi `Ready` nel monitor seriale, premi il pulsante C (quello sul lato sinistro, più vicino all'interruttore di alimentazione)e parla. Assicurati che l'app per le funzioni sia in esecuzione e chiedi un timer nella lingua dell'utente, parlando tu stesso in quella lingua oppure usando un'app di traduzione.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Puoi trovare questo codice nella cartella [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Il programma del timer multilingue è riuscito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
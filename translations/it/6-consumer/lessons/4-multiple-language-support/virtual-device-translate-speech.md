# Tradurre il parlato - dispositivo IoT virtuale

In questa parte della lezione scriverai codice per tradurre il parlato durante la conversione in testo usando il servizio Voce, quindi tradurre il testo con il servizio Translator prima di generare una risposta parlata.

## Usare il servizio Voce per tradurre il parlato

Il servizio Voce può acquisire il parlato e non solo convertirlo in testo nella stessa lingua, ma anche tradurre il risultato in altre lingue.

### Attività: usare il servizio Voce per tradurre il parlato

1. Apri il `smart-timer` progetto in VS Code e assicurati che l'ambiente virtuale sia caricato nel terminale.

1. Aggiungi le seguenti istruzioni di importazione sotto quelle esistenti:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Questo importa le classi usate per tradurre il parlato e una `requests` libreria che verrà usata più avanti in questa lezione per effettuare una chiamata al servizio Translator.

1. Il tuo timer intelligente avrà 2 lingue impostate: la lingua del server usata per addestrare LUIS (la stessa lingua viene usata anche per creare i messaggi da pronunciare all'utente), e la lingua parlata dall'utente. Aggiorna la `language` variabile in modo che corrisponda alla lingua che parlerà l'utente e aggiungi una nuova variabile chiamata `server_language` per la lingua usata per addestrare LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Sostituisci `<user language>` con il nome locale della lingua in cui parlerai, ad esempio `fr-FR` per il francese oppure `zn-HK` per il cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/it/bing-translate.348aa796d6efe2a9.webp)

1. Sostituisci le dichiarazioni `recognizer_config` e `recognizer` con le seguenti:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Questo crea una configurazione di traduzione per riconoscere il parlato nella lingua dell'utente e creare traduzioni nella lingua dell'utente e del server. Usa quindi questa configurazione per creare un riconoscitore di traduzione: un riconoscitore vocale in grado di tradurre il risultato del riconoscimento vocale in più lingue.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Aggiorna la `recognized` funzione, sostituendone l'intero contenuto con quanto segue:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Questo codice verifica se l'evento di riconoscimento è stato generato perché il parlato è stato tradotto (questo evento può essere generato anche in altri momenti, ad esempio quando il parlato viene riconosciuto ma non tradotto). Se il parlato è stato tradotto, trova la traduzione nel `args.result.translations` dizionario che corrisponde alla lingua del server.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Esegui questo codice per provare le traduzioni. Assicurati che l'app per le funzioni sia in esecuzione e richiedi un timer nella lingua dell'utente, parlando tu stesso quella lingua oppure usando un'app di traduzione.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Tradurre il testo con il servizio Translator

Il servizio Voce non supporta la traduzione del testo in parlato; puoi invece usare il servizio Translator per tradurre il testo. Questo servizio dispone di un'API REST che puoi usare per tradurre il testo.

### Attività: usare la risorsa Translator per tradurre il testo

1. Aggiungi la chiave API di Translator sotto `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Sostituisci `<key>` con la chiave API della risorsa del servizio Translator.

1. Sopra la `say` funzione, definisci una `translate_text` funzione che traduca il testo dalla lingua del server a quella dell'utente:

    ```python
    def translate_text(text):
    ```

1. All'interno di questa funzione, definisci l'URL e le intestazioni per la chiamata all'API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    L'URL di questa API non dipende dalla località; la località viene invece passata in un'intestazione. La chiave API viene usata direttamente, quindi, a differenza del servizio Voce, non è necessario ottenere un token di accesso dall'API dell'emittente di token.

1. Definisci qui sotto i parametri e il corpo della chiamata:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Il `params` definisce i parametri da passare alla chiamata API, specificando le lingue di origine e di destinazione. Questa chiamata tradurrà il testo nella lingua `from` nella lingua `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Effettua la chiamata all'API REST e ottieni la risposta:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    La risposta restituita è un array JSON con un elemento che contiene le traduzioni. Questo elemento include un array con le traduzioni di tutti gli elementi passati nel corpo della richiesta.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Restituisci la proprietà `test` della prima traduzione del primo elemento dell'array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aggiorna la `say` funzione in modo che traduca il testo da pronunciare prima che venga generato l'SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Questo codice stampa anche nella console le versioni originale e tradotta del testo.

1. Esegui il codice. Assicurati che l'app per le funzioni sia in esecuzione e richiedi un timer nella lingua dell'utente, parlando tu stesso quella lingua oppure usando un'app di traduzione.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Poiché le espressioni variano da una lingua all'altra, potresti ottenere traduzioni leggermente diverse dagli esempi forniti a LUIS. In tal caso, aggiungi altri esempi a LUIS, addestra nuovamente il modello e pubblicalo di nuovo.

> 💁 Puoi trovare questo codice nella [cartella/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Il tuo programma per timer multilingue ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
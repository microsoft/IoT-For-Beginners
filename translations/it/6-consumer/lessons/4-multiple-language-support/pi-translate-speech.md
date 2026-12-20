# Tradurre il parlato - Raspberry Pi

In questa parte della lezione scriverai del codice per tradurre il testo usando il servizio di traduzione.

## Convertire il testo in parlato usando il servizio di traduzione

L'API REST del servizio voce non supporta le traduzioni dirette. Puoi invece usare il servizio Translator per tradurre il testo generato dal servizio di conversione da parlato a testo e il testo della risposta pronunciata. Questo servizio dispone di un'API REST che puoi usare per tradurre il testo.

### Attività: usare la risorsa Translator per tradurre il testo

1. Il timer intelligente avrà due lingue impostate: la lingua del server usata per addestrare LUIS (la stessa lingua viene usata anche per creare i messaggi da pronunciare all'utente), e la lingua parlata dall'utente. Aggiorna la `language` variabile in modo che corrisponda alla lingua che parlerà l'utente e aggiungi una nuova variabile chiamata `server_language` per la lingua usata per addestrare LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Sostituisci `<user language>` con il nome locale della lingua in cui parlerai, ad esempio `fr-FR` per il francese oppure `zn-HK` per il cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/it/bing-translate.348aa796d6efe2a9.webp)

1. Aggiungi la chiave API di Translator sotto la `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Sostituisci `<key>` con la chiave API della risorsa del servizio Translator.

1. Sopra la `say` funzione, definisci una `translate_text` funzione che traduca il testo dalla lingua del server a quella dell'utente:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Le lingue di origine e di destinazione vengono passate a questa funzione: l'app deve convertire dalla lingua dell'utente a quella del server quando riconosce il parlato e dalla lingua del server a quella dell'utente quando fornisce una risposta vocale.

1. All'interno di questa funzione, definisci l'URL e le intestazioni per la chiamata all'API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    L'URL di questa API non dipende dalla posizione geografica; la posizione viene invece passata in un'intestazione. La chiave API viene usata direttamente, quindi, a differenza del servizio voce, non è necessario ottenere un token di accesso dall'API dell'emittente di token.

1. Sotto questa definisci i parametri e il corpo della chiamata:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Il `params` definisce i parametri da passare alla chiamata API, specificando le lingue di origine e di destinazione. Questa chiamata tradurrà il testo dalla lingua `from` alla lingua `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Effettua la chiamata all'API REST e ottieni la risposta:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    La risposta ricevuta è un array JSON con un elemento contenente le traduzioni. Questo elemento contiene un array con le traduzioni di tutti gli elementi passati nel corpo della richiesta.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Restituisci la proprietà `test` della prima traduzione del primo elemento dell'array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aggiorna il `while True` ciclo per tradurre il testo della chiamata a `convert_speech_to_text` dalla lingua dell'utente a quella del server:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Questo codice stampa anche nella console le versioni originale e tradotta del testo.

1. Aggiorna la `say` funzione per tradurre il testo da pronunciare dalla lingua del server a quella dell'utente:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Questo codice stampa anche nella console le versioni originale e tradotta del testo.

1. Esegui il codice. Assicurati che l'app per le funzioni sia in esecuzione e richiedi un timer nella lingua dell'utente, parlando tu stesso quella lingua oppure usando un'app di traduzione.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 A causa dei diversi modi di esprimersi nelle varie lingue, potresti ottenere traduzioni leggermente diverse dagli esempi forniti a LUIS. In tal caso, aggiungi altri esempi a LUIS, addestra di nuovo il modello e poi pubblicalo nuovamente.

> 💁 Puoi trovare questo codice nella cartella [del codice/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Il programma del timer multilingue ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
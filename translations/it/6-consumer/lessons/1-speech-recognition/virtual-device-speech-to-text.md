# Da voce a testo - Dispositivo IoT virtuale

In questa parte della lezione scriverai del codice per convertire in testo il parlato acquisito dal microfono usando il servizio di riconoscimento vocale.

## Convertire il parlato in testo

Su Windows, Linux e macOS, è possibile usare l'SDK Python dei servizi vocali per ascoltare il microfono e convertire in testo il parlato rilevato. L'SDK continuerà ad ascoltare, rilevando i livelli audio e inviando il parlato per la conversione in testo quando il livello audio scende, ad esempio al termine di un segmento di parlato.

### Attività - convertire il parlato in testo

1. Crea una nuova app Python sul computer in una cartella chiamata `smart-timer` con un singolo file chiamato `app.py` e un ambiente virtuale Python.

1. Installa il pacchetto Pip per i servizi vocali. Assicurati di eseguire l'installazione da un terminale con l'ambiente virtuale attivato.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Se ricevi il seguente errore:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Dovrai aggiornare Pip. Esegui il comando seguente, quindi prova di nuovo a installare il pacchetto
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Aggiungi le seguenti istruzioni di importazione al `app.py` file:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Queste istruzioni importano alcune classi usate per riconoscere il parlato.

1. Aggiungi il codice seguente per dichiarare alcune impostazioni:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Sostituisci `<key>` con la chiave API del servizio vocale. Sostituisci `<location>` con la località scelta quando hai creato la risorsa del servizio vocale.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Aggiungi il codice seguente per creare un riconoscitore vocale:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Il riconoscitore vocale viene eseguito in un thread in background, ascolta l'audio e converte in testo il parlato che contiene. Puoi ottenere il testo usando una funzione di callback, cioè una funzione che definisci e passi al riconoscitore. Ogni volta che viene rilevato del parlato, viene chiamata la funzione di callback. Aggiungi il codice seguente per definire una funzione di callback e passarla al riconoscitore, oltre a definire una funzione che elabora il testo scrivendolo nella console:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Il riconoscitore inizia ad ascoltare solo quando lo avvii esplicitamente. Aggiungi il codice seguente per avviare il riconoscimento. Questo viene eseguito in background, quindi l'applicazione dovrà anche avere un ciclo infinito che si mette in pausa per mantenerla in esecuzione.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Esegui questa app. Parla nel microfono e il testo convertito dall'audio verrà visualizzato nella console.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prova diversi tipi di frasi, incluse quelle con parole che suonano allo stesso modo ma hanno significati diversi. Ad esempio, se parli in inglese, pronuncia «I want to buy two bananas and an apple too» e nota come, in base al contesto della parola e non solo al suo suono, vengano usate le forme corrette to, two e too.

> 💁 Puoi trovare questo codice nella cartella [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Il tuo programma di conversione da voce a testo ha funzionato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
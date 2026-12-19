# Sintesi vocale - dispositivo IoT virtuale

In questa parte della lezione scriverai codice per convertire il testo in voce usando il servizio vocale.

## Convertire il testo in voce

L'SDK dei servizi vocali che hai usato nella lezione precedente per convertire la voce in testo può essere usato per convertire il testo in voce. Quando richiedi la sintesi vocale, devi specificare quale voce usare, poiché la voce può essere generata usando voci diverse.

Ogni lingua supporta una serie di voci diverse e puoi ottenere l'elenco delle voci supportate per ogni lingua dall'SDK dei servizi vocali.

### Attività - convertire il testo in voce

1. Apri il `smart-timer` progetto in VS Code e assicurati che l'ambiente virtuale sia caricato nel terminale.

1. Importa `SpeechSynthesizer` dal `azure.cognitiveservices.speech` pacchetto, aggiungendolo alle importazioni esistenti:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Sopra la `say` funzione, crea una configurazione vocale da usare con il sintetizzatore vocale:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Questa usa la stessa chiave API, la stessa località e la stessa lingua usate dal riconoscitore.

1. Sotto, aggiungi il codice seguente per ottenere una voce e impostarla nella configurazione vocale:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Questo recupera un elenco di tutte le voci disponibili, quindi trova la prima voce corrispondente alla lingua utilizzata.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Aggiorna il contenuto della `say` funzione per generare SSML per la risposta:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Sotto, interrompi il riconoscimento vocale, pronuncia l'SSML, quindi riavvia il riconoscimento:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Il riconoscimento viene interrotto mentre il testo viene pronunciato, per evitare che l'annuncio dell'avvio del timer venga rilevato, inviato a LUIS e magari interpretato come una richiesta di impostare un nuovo timer.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Esegui l'app e assicurati che anche l'app function sia in esecuzione. Imposta alcuni timer: sentirai una risposta vocale che conferma l'impostazione del timer e poi un'altra risposta vocale quando il timer scade.

> 💁 Puoi trovare questo codice nella [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) cartella.

😀 Il programma del timer è stato un successo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
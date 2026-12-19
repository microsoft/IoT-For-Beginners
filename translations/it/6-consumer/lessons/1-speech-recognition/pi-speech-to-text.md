# Da voce a testo - Raspberry Pi

In questa parte della lezione scriverai del codice per convertire in testo il parlato contenuto nell'audio acquisito, usando il servizio vocale.

## Inviare l'audio al servizio vocale

L'audio può essere inviato al servizio vocale usando l'API REST. Per usare il servizio vocale, devi prima richiedere un token di accesso e poi usare quel token per accedere all'API REST. Questi token di accesso scadono dopo 10 minuti, quindi il codice dovrebbe richiederli regolarmente per assicurarsi che siano sempre aggiornati.

### Attività: ottenere un token di accesso

1. Apri il `smart-timer` progetto sul tuo Pi.

1. Rimuovi la `play_audio` funzione. Non è più necessaria, perché non vuoi che un timer intelligente ripeta quello che hai detto.

1. Aggiungi la seguente importazione all'inizio del `app.py` file:

    ```python
    import requests
    ```

1. Aggiungi il seguente codice prima del `while True` ciclo per dichiarare alcune impostazioni per il servizio vocale:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Sostituisci `<key>` con la chiave API della risorsa del servizio vocale. Sostituisci `<location>` con la località che hai usato quando hai creato la risorsa del servizio vocale.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Sotto, aggiungi la seguente funzione per ottenere un token di accesso:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Questa funzione chiama un endpoint che rilascia token, passando la chiave API come intestazione. La chiamata restituisce un token di accesso che può essere usato per chiamare i servizi vocali.

1. Sotto, dichiara una funzione per convertire in testo il parlato contenuto nell'audio acquisito, usando l'API REST:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. All'interno di questa funzione, configura l'URL e le intestazioni dell'API REST:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Questa funzione crea un URL usando la località della risorsa dei servizi vocali. Poi compila le intestazioni con il token di accesso ottenuto dalla `get_access_token` funzione, oltre che con la frequenza di campionamento usata per acquisire l'audio. Infine, definisce alcuni parametri da passare con l'URL, contenenti la lingua dell'audio.

1. Sotto, aggiungi il seguente codice per chiamare l'API REST e recuperare il testo:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Questa funzione chiama l'URL e decodifica il valore JSON contenuto nella risposta. Il valore `RecognitionStatus` nella risposta indica se la chiamata è riuscita a estrarre il parlato in testo; se questo valore è `Success` allora il testo viene restituito dalla funzione, altrimenti viene restituita una stringa vuota.

1. Prima del `while True:` ciclo, definisci una funzione per elaborare il testo restituito dal servizio di conversione da voce a testo. Per ora, questa funzione si limiterà a stampare il testo nella console.

    ```python
    def process_text(text):
        print(text)
    ```

1. Infine, sostituisci la chiamata a `play_audio` nel `while True` ciclo con una chiamata alla `convert_speech_to_text` funzione, passando il testo alla `process_text` funzione:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Esegui il codice. Premi il pulsante e parla nel microfono. Rilascia il pulsante quando hai finito: l'audio verrà convertito in testo e stampato nella console.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prova diversi tipi di frasi, incluse frasi con parole che hanno lo stesso suono ma significati diversi. Per esempio, se parli inglese, di' «I want to buy two bananas and an apple too» e nota come, in base al contesto della parola e non solo al suo suono, vengano usati correttamente «to», «two» e «too».

> 💁 Puoi trovare questo codice nella [cartella/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Il tuo programma di conversione da voce a testo ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
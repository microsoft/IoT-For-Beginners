# Sintesi vocale - Raspberry Pi

In questa parte della lezione scriverai codice per convertire il testo in voce usando il servizio di sintesi vocale.

## Convertire il testo in voce usando il servizio di sintesi vocale

Il testo può essere inviato al servizio di sintesi vocale tramite l'API REST per ottenere un file audio che può essere riprodotto sul dispositivo IoT. Quando richiedi la sintesi vocale, devi specificare la voce da usare, perché il parlato può essere generato con diverse voci.

Ogni lingua supporta una serie di voci diverse e puoi inviare una richiesta REST al servizio di sintesi vocale per ottenere l'elenco delle voci supportate per ciascuna lingua.

### Attività - ottenere una voce

1. Apri il `smart-timer` progetto in VS Code.

1. Aggiungi il codice seguente sopra la `say` funzione per richiedere l'elenco delle voci per una lingua:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    Questo codice definisce una funzione chiamata `get_voice` che usa il servizio di sintesi vocale per ottenere un elenco di voci. Trova poi la prima voce corrispondente alla lingua utilizzata.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Attività - convertire il testo in voce

1. Sotto questo codice, definisci una costante per il formato audio da recuperare dal servizio di sintesi vocale. Quando richiedi l'audio, puoi scegliere tra diversi formati.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Il formato che puoi usare dipende dall'hardware. Se ricevi `Invalid sample rate` errori durante la riproduzione dell'audio, cambia questo valore. Puoi trovare l'elenco dei valori supportati nella [documentazione dell'API REST di sintesi vocale su Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Dovrai usare il `riff` formato audio e i valori da provare sono `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` e `riff-48khz-16bit-mono-pcm`.

1. Sotto questo codice, dichiara una funzione chiamata `get_speech` che converte il testo in voce usando l'API REST del servizio di sintesi vocale:

    ```python
    def get_speech(text):
    ```

1. Nella `get_speech` funzione, definisci l'URL da chiamare e le intestazioni da passare:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Queste intestazioni specificano di usare un token di accesso generato, impostano il contenuto come SSML e definiscono il formato audio necessario.

1. Sotto questo codice, definisci l'SSML da inviare all'API REST:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Questo SSML imposta la lingua e la voce da usare, insieme al testo da convertire.

1. Infine, aggiungi codice a questa funzione per effettuare la richiesta REST e restituire i dati audio binari:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Attività - riprodurre l'audio

1. Sotto la `get_speech` funzione, definisci una nuova funzione per riprodurre l'audio restituito dalla chiamata all'API REST:

    ```python
    def play_speech(speech):
    ```

1. Il `speech` passato a questa funzione sarà costituito dai dati audio binari restituiti dall'API REST. Usa il codice seguente per aprirli come file wave e passarli a PyAudio per riprodurre l'audio:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    Questo codice usa uno stream PyAudio, proprio come quando si acquisisce l'audio. La differenza è che qui lo stream è impostato come stream di output e i dati vengono letti dai dati audio e inviati allo stream.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Sostituisci il contenuto della `say` funzione con quanto segue:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Questo codice converte il testo in dati audio binari e riproduce l'audio.

1. Esegui l'app e assicurati che sia in esecuzione anche l'app della funzione. Imposta alcuni timer: sentirai una risposta vocale che annuncia l'impostazione del timer e poi un'altra risposta vocale al termine del timer.

    Se ricevi `Invalid sample rate` errori, modifica il `playback_format` come descritto sopra.

> 💁 Puoi trovare questo codice nella cartella [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Il programma del timer è riuscito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Text-to-Speech – Raspberry Pi

In diesem Teil der Lektion schreiben Sie Code, um mithilfe des Sprachdiensts Text in Sprache umzuwandeln.

## Text mithilfe des Sprachdiensts in Sprache umwandeln

Der Text kann über die REST-API an den Sprachdienst gesendet werden, um Sprache als Audiodatei zu erhalten, die auf Ihrem IoT-Gerät wiedergegeben werden kann. Wenn Sie Sprache anfordern, müssen Sie die zu verwendende Stimme angeben, da Sprache mit verschiedenen Stimmen erzeugt werden kann.

Für jede Sprache stehen verschiedene Stimmen zur Verfügung. Sie können eine REST-Anfrage an den Sprachdienst senden, um die Liste der unterstützten Stimmen für eine Sprache abzurufen.

### Aufgabe – eine Stimme abrufen

1. Öffnen Sie das `smart-timer` Projekt in VS Code.

1. Fügen Sie den folgenden Code oberhalb der `say` Funktion ein, um die Liste der Stimmen für eine Sprache abzurufen:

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

    Dieser Code definiert eine Funktion namens `get_voice` die mithilfe des Sprachdiensts eine Liste der Stimmen abruft. Anschließend sucht sie die erste Stimme, die zur verwendeten Sprache passt.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Aufgabe – Text in Sprache umwandeln

1. Definieren Sie darunter eine Konstante für das Audioformat, das vom Sprachdienst abgerufen werden soll. Wenn Sie Audio anfordern, können Sie dafür verschiedene Formate verwenden.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Welches Format Sie verwenden können, hängt von Ihrer Hardware ab. Wenn beim Abspielen der Audiodaten `Invalid sample rate` Fehler auftreten, ändern Sie diesen Wert. Eine Liste der unterstützten Werte finden Sie in der [Dokumentation zur REST-API für Text-to-Speech auf Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Sie müssen `riff` als Audioformat verwenden; mögliche Werte sind `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` und `riff-48khz-16bit-mono-pcm`.

1. Deklarieren Sie darunter eine Funktion namens `get_speech` die mithilfe der REST-API des Sprachdiensts Text in Sprache umwandelt:

    ```python
    def get_speech(text):
    ```

1. Definieren Sie in der `get_speech` Funktion die aufzurufende URL und die zu übergebenden Header:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Damit werden die Header so gesetzt, dass ein generiertes Zugriffstoken verwendet, der Inhalt als SSML festgelegt und das benötigte Audioformat angegeben wird.

1. Definieren Sie darunter das SSML, das an die REST-API gesendet werden soll:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Dieses SSML legt die Sprache und die zu verwendende Stimme sowie den umzuwandelnden Text fest.

1. Fügen Sie dieser Funktion schließlich Code hinzu, der die REST-Anfrage sendet und die binären Audiodaten zurückgibt:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Aufgabe – Audio wiedergeben

1. Definieren Sie unter der `get_speech` Funktion eine neue Funktion, um die vom REST-API-Aufruf zurückgegebenen Audiodaten wiederzugeben:

    ```python
    def play_speech(speech):
    ```

1. Der Wert `speech` wird an diese Funktion übergeben und enthält die von der REST-API zurückgegebenen binären Audiodaten. Verwenden Sie den folgenden Code, um diese als Wave-Datei zu öffnen und an PyAudio zur Wiedergabe zu übergeben:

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

    Dieser Code verwendet einen PyAudio-Stream, wie auch bei der Audioaufnahme. Der Unterschied besteht darin, dass der Stream hier als Ausgabestream festgelegt ist und die Daten aus den Audiodaten gelesen und an den Stream übergeben werden.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Ersetzen Sie den Inhalt der `say` Funktion durch Folgendes:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Dieser Code wandelt den Text in binäre Audiodaten um und gibt die Audiodaten wieder.

1. Führen Sie die App aus und stellen Sie sicher, dass auch die Funktions-App ausgeführt wird. Stellen Sie einige Timer ein. Sie hören dann eine gesprochene Antwort, dass Ihr Timer eingestellt wurde, und eine weitere, wenn der Timer abgelaufen ist.

    Wenn `Invalid sample rate` Fehler auftreten, ändern Sie das `playback_format` wie oben beschrieben.

> 💁 Diesen Code finden Sie im Ordner [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Ihr Timerprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
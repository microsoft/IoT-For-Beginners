# Sprache-zu-Text – Raspberry Pi

In diesem Teil der Lektion schreibst du Code, der Sprache in der aufgenommenen Audiodatei mithilfe des Spracherkennungsdienstes in Text umwandelt.

## Audio an den Spracherkennungsdienst senden

Das Audio kann mithilfe der REST-API an den Spracherkennungsdienst gesendet werden. Um den Spracherkennungsdienst zu verwenden, musst du zunächst ein Zugriffstoken anfordern und dieses Token dann für den Zugriff auf die REST-API verwenden. Diese Zugriffstoken laufen nach 10 Minuten ab. Daher sollte dein Code sie regelmäßig anfordern, damit sie immer aktuell sind.

### Aufgabe – Zugriffstoken abrufen

1. Öffne das `smart-timer` Projekt auf deinem Pi.

1. Entferne die `play_audio` Funktion. Sie wird nicht mehr benötigt, da du keinen intelligenten Timer möchtest, der wiederholt, was du gesagt hast.

1. Füge den folgenden Import am Anfang der `app.py` Datei hinzu:

    ```python
    import requests
    ```

1. Füge den folgenden Code oberhalb der `while True` Schleife hinzu, um einige Einstellungen für den Spracherkennungsdienst zu deklarieren:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Ersetze `<key>` durch den API-Schlüssel für deine Spracherkennungsdienst-Ressource. Ersetze `<location>` durch den Standort, den du beim Erstellen der Spracherkennungsdienst-Ressource verwendet hast.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Füge darunter die folgende Funktion hinzu, um ein Zugriffstoken abzurufen:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Hier wird ein Token-Ausgabe-Endpunkt aufgerufen und der API-Schlüssel als Header übergeben. Dieser Aufruf gibt ein Zugriffstoken zurück, mit dem die Spracherkennungsdienste aufgerufen werden können.

1. Deklariere darunter eine Funktion, die mithilfe der REST-API Sprache in der aufgenommenen Audiodatei in Text umwandelt:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Richte in dieser Funktion die URL und die Header der REST-API ein:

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

    Hier wird eine URL anhand des Standorts der Spracherkennungsdienst-Ressource erstellt. Anschließend werden die Header mit dem Zugriffstoken aus der `get_access_token` Funktion sowie der Abtastrate gefüllt, mit der das Audio aufgenommen wurde. Schließlich werden einige Parameter definiert, die zusammen mit der URL übergeben werden und die Sprache im Audio angeben.

1. Füge darunter den folgenden Code hinzu, um die REST-API aufzurufen und den Text zurückzuerhalten:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Hier wird die URL aufgerufen und der JSON-Wert decodiert, der in der Antwort enthalten ist. Der `RecognitionStatus` Wert in der Antwort gibt an, ob der Aufruf Sprache erfolgreich in Text umwandeln konnte. Wenn dies `Success` der Fall ist, wird der Text von der Funktion zurückgegeben. Andernfalls wird eine leere Zeichenfolge zurückgegeben.

1. Deklariere oberhalb der `while True:` Schleife eine Funktion, die den vom Sprache-zu-Text-Dienst zurückgegebenen Text verarbeitet. Diese Funktion gibt den Text vorerst einfach auf der Konsole aus.

    ```python
    def process_text(text):
        print(text)
    ```

1. Ersetze schließlich den Aufruf von `play_audio` in der `while True` Schleife durch einen Aufruf der `convert_speech_to_text` Funktion und übergib den Text an die `process_text` Funktion:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Führe den Code aus. Drücke die Taste und sprich ins Mikrofon. Lass die Taste los, wenn du fertig bist. Das Audio wird dann in Text umgewandelt und auf der Konsole ausgegeben.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Probiere verschiedene Arten von Sätzen aus, darunter auch Sätze mit Wörtern, die gleich klingen, aber unterschiedliche Bedeutungen haben. Wenn du beispielsweise Englisch sprichst, sage „I want to buy two bananas and an apple too“ und achte darauf, wie je nach Kontext des Wortes das passende „to“, „two“ oder „too“ verwendet wird und nicht nur anhand des Klangs.

> 💁 Du findest diesen Code im [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) Ordner.

😀 Dein Sprache-zu-Text-Programm hat erfolgreich funktioniert!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
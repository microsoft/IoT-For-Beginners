# Sprachübersetzung – Raspberry Pi

In diesem Teil der Lektion schreiben Sie Code, um Text mithilfe des Übersetzungsdienstes zu übersetzen.

## Text mithilfe des Übersetzungsdienstes in Sprache umwandeln

Die REST-API des Sprachdienstes unterstützt keine direkten Übersetzungen. Stattdessen können Sie den Übersetzungsdienst verwenden, um den vom Sprach-zu-Text-Dienst erzeugten Text und den Text der gesprochenen Antwort zu übersetzen. Dieser Dienst verfügt über eine REST-API, mit der Sie Text übersetzen können.

### Aufgabe – Text mithilfe der Übersetzungsressource übersetzen

1. Ihr intelligenter Timer verwendet zwei festgelegte Sprachen: die Sprache des Servers, mit der LUIS trainiert wurde (dieselbe Sprache wird auch zum Erstellen der Nachrichten verwendet, die dem Benutzer vorgelesen werden), sowie die vom Benutzer gesprochene Sprache. Aktualisieren Sie die `language` Variable so, dass sie der Sprache entspricht, die der Benutzer sprechen wird, und fügen Sie eine neue Variable namens `server_language` für die Sprache hinzu, mit der LUIS trainiert wurde:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Ersetzen Sie `<user language>` durch den Gebietsschemanamen der Sprache, in der Sie sprechen werden, zum Beispiel `fr-FR` für Französisch oder `zn-HK` für Kantonesisch.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/de/bing-translate.348aa796d6efe2a9.webp)

1. Fügen Sie den API-Schlüssel des Übersetzungsdienstes unterhalb von `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Ersetzen Sie `<key>` durch den API-Schlüssel Ihrer Übersetzungsdienstressource.

1. Definieren Sie oberhalb der `say` Funktion eine `translate_text` Funktion, die Text von der Serversprache in die Benutzersprache übersetzt:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Die Sprachen „von“ und „nach“ werden an diese Funktion übergeben. Ihre App muss beim Erkennen von Sprache von der Benutzersprache in die Serversprache und bei gesprochenen Rückmeldungen von der Serversprache in die Benutzersprache übersetzen.

1. Definieren Sie innerhalb dieser Funktion die URL und die Header für den REST-API-Aufruf:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Die URL für diese API ist nicht standortspezifisch; stattdessen wird der Standort als Header übergeben. Der API-Schlüssel wird direkt verwendet. Anders als beim Sprachdienst ist es daher nicht nötig, beim Tokenaussteller eine Zugriffstoken anzufordern.

1. Definieren Sie darunter die Parameter und den Textkörper des Aufrufs:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Die `params` legt die an den API-Aufruf zu übergebenden Parameter fest und übergibt die Ausgangs- und Zielsprachen. Dieser Aufruf übersetzt Text aus der `from` Sprache in die `to` Sprache.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Führen Sie den REST-API-Aufruf aus und rufen Sie die Antwort ab:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Die zurückgegebene Antwort ist ein JSON-Array mit einem Element, das die Übersetzungen enthält. Dieses Element enthält ein Array mit Übersetzungen für alle im Textkörper übergebenen Elemente.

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

1. Geben Sie den Wert der `test` -Eigenschaft der ersten Übersetzung des ersten Elements im Array zurück:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aktualisieren Sie die `while True` Schleife so, dass der Text aus dem Aufruf an `convert_speech_to_text` von der Benutzersprache in die Serversprache übersetzt wird:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Dieser Code gibt außerdem die Original- und die übersetzte Version des Textes in der Konsole aus.

1. Aktualisieren Sie die `say` Funktion, sodass der auszusprechende Text von der Serversprache in die Benutzersprache übersetzt wird:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Dieser Code gibt außerdem die Original- und die übersetzte Version des Textes in der Konsole aus.

1. Führen Sie Ihren Code aus. Stellen Sie sicher, dass Ihre Function-App ausgeführt wird, und fordern Sie einen Timer in der Benutzersprache an – entweder, indem Sie selbst in dieser Sprache sprechen, oder mithilfe einer Übersetzungs-App.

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

    > 💁 Da sich etwas in verschiedenen Sprachen unterschiedlich ausdrücken lässt, können die Übersetzungen leicht von den Beispielen abweichen, die Sie LUIS gegeben haben. Ist das der Fall, fügen Sie LUIS weitere Beispiele hinzu, trainieren Sie das Modell erneut und veröffentlichen Sie es dann wieder.

> 💁 Sie finden diesen Code im [Code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) Ordner.

😀 Ihr mehrsprachiges Timerprogramm war ein Erfolg!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
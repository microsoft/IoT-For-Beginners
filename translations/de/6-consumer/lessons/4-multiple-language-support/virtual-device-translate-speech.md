# Sprache übersetzen – Virtuelles IoT-Gerät

In diesem Teil der Lektion schreibst du Code, um Sprache beim Umwandeln in Text mithilfe des Sprachdienstes zu übersetzen. Anschließend übersetzt du Text mit dem Translator-Dienst, bevor du eine gesprochene Antwort generierst.

## Sprache mithilfe des Sprachdienstes übersetzen

Der Sprachdienst kann Sprache nicht nur in Text derselben Sprache umwandeln, sondern auch die Ausgabe in andere Sprachen übersetzen.

### Aufgabe – Sprache mithilfe des Sprachdienstes übersetzen

1. Öffne das `smart-timer` Projekt in VS Code und stelle sicher, dass die virtuelle Umgebung im Terminal aktiviert ist.

1. Füge die folgenden Importanweisungen unter den vorhandenen Importanweisungen ein:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Dadurch werden Klassen zum Übersetzen von Sprache sowie eine `requests` Bibliothek importiert, die später in dieser Lektion für einen Aufruf des Translator-Dienstes verwendet wird.

1. Für deinen intelligenten Timer sind zwei Sprachen festgelegt: die Sprache des Servers, mit der LUIS trainiert wurde ((dieselbe Sprache wird auch zum Erstellen der gesprochenen Nachrichten für den Benutzer verwendet)), und die vom Benutzer gesprochene Sprache. Aktualisiere die `language` Variable so, dass sie der vom Benutzer gesprochenen Sprache entspricht, und füge eine neue Variable namens `server_language` für die Sprache hinzu, mit der LUIS trainiert wurde:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Ersetze `<user language>` durch den Gebietsschemanamen der Sprache, in der du sprechen wirst, zum Beispiel `fr-FR` für Französisch oder `zn-HK` für Kantonesisch.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/de/bing-translate.348aa796d6efe2a9.webp)

1. Ersetze die `recognizer_config` und `recognizer` Deklarationen durch Folgendes:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Dadurch wird eine Übersetzungskonfiguration erstellt, mit der Sprache in der Benutzersprache erkannt und Übersetzungen in der Benutzer- und Serversprache erstellt werden. Anschließend wird diese Konfiguration zum Erstellen eines Übersetzungserkenners verwendet – eines Spracherkenners, der die Ausgabe der Spracherkennung in mehrere Sprachen übersetzen kann.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Aktualisiere die `recognized` Funktion und ersetze den gesamten Inhalt der Funktion durch Folgendes:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Dieser Code prüft, ob das Erkennungsereignis ausgelöst wurde, weil Sprache übersetzt wurde (Dieses Ereignis kann auch zu anderen Zeitpunkten ausgelöst werden, zum Beispiel wenn die Sprache erkannt, aber nicht übersetzt wurde). Wenn die Sprache übersetzt wurde, wird die Übersetzung im `args.result.translations` Wörterbuch gesucht, die der Serversprache entspricht.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Führe diesen Code aus, um die Übersetzungen zu testen. Stelle sicher, dass deine Funktions-App ausgeführt wird, und fordere einen Timer in der Benutzersprache an – entweder, indem du selbst in dieser Sprache sprichst, oder mithilfe einer Übersetzungs-App.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Text mithilfe des Translator-Dienstes übersetzen

Der Sprachdienst unterstützt keine Übersetzung von Text zurück in Sprache. Stattdessen kannst du den Translator-Dienst verwenden, um den Text zu übersetzen. Dieser Dienst verfügt über eine REST-API, mit der du den Text übersetzen kannst.

### Aufgabe – Text mithilfe der Translator-Ressource übersetzen

1. Füge den API-Schlüssel für den Translator unterhalb von `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Ersetze `<key>` durch den API-Schlüssel für deine Translator-Dienstressource.

1. Definiere oberhalb der `say` Funktion eine `translate_text` Funktion, die Text aus der Serversprache in die Benutzersprache übersetzt:

    ```python
    def translate_text(text):
    ```

1. Definiere innerhalb dieser Funktion die URL und die Header für den REST-API-Aufruf:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Die URL für diese API ist nicht standortspezifisch. Der Standort wird stattdessen als Header übergeben. Der API-Schlüssel wird direkt verwendet, daher muss – anders als beim Sprachdienst – kein Zugriffstoken von der Token-Aussteller-API abgerufen werden.

1. Definiere darunter die Parameter und den Textkörper für den Aufruf:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Die `params` legt die Parameter fest, die an den API-Aufruf übergeben werden, einschließlich der Sprachen „from“ und „to“. Dieser Aufruf übersetzt Text aus der `from` Sprache in die `to` Sprache.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Rufe die REST-API auf und rufe die Antwort ab:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Die zurückgegebene Antwort ist ein JSON-Array mit einem Element, das die Übersetzungen enthält. Dieses Element enthält ein Array mit den Übersetzungen aller im Textkörper übergebenen Elemente.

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

1. Gib die `test` Eigenschaft der ersten Übersetzung des ersten Elements im Array zurück:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aktualisiere die `say` Funktion, um den Text zu übersetzen, der gesprochen werden soll, bevor das SSML generiert wird:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Dieser Code gibt außerdem die ursprünglichen und übersetzten Textversionen in der Konsole aus.

1. Führe deinen Code aus. Stelle sicher, dass deine Funktions-App ausgeführt wird, und fordere einen Timer in der Benutzersprache an – entweder, indem du selbst in dieser Sprache sprichst, oder mithilfe einer Übersetzungs-App.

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

    > 💁 Da etwas in verschiedenen Sprachen unterschiedlich ausgedrückt wird, können die Übersetzungen leicht von den Beispielen abweichen, die du LUIS gegeben hast. Füge in diesem Fall weitere Beispiele zu LUIS hinzu, trainiere das Modell erneut und veröffentliche es anschließend erneut.

> Diesen Code findest du im [Quellcode/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) Ordner.

😀 Dein mehrsprachiges Timerprogramm war ein Erfolg!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
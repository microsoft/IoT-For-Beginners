# Sprache-zu-Text – virtuelles IoT-Gerät

In diesem Teil der Lektion schreiben Sie Code, um mithilfe des Sprachdiensts Sprache, die über Ihr Mikrofon aufgenommen wurde, in Text umzuwandeln.

## Sprache in Text umwandeln

Unter Windows, Linux und macOS kann das Python-SDK für Sprachdienste Ihr Mikrofon abhören und erkannte Sprache in Text umwandeln. Es hört kontinuierlich zu, erkennt die Lautstärke und sendet die Sprache zur Umwandlung in Text, sobald die Lautstärke abnimmt, beispielsweise am Ende eines gesprochenen Satzabschnitts.

### Aufgabe – Sprache in Text umwandeln

1. Erstellen Sie auf Ihrem Computer in einem Ordner namens `smart-timer` mit einer einzelnen Datei namens `app.py` und einer virtuellen Python-Umgebung eine neue Python-App.

1. Installieren Sie das Pip-Paket für die Sprachdienste. Achten Sie darauf, die Installation in einem Terminal mit aktivierter virtueller Umgebung auszuführen.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Wenn der folgende Fehler auftritt:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > müssen Sie Pip aktualisieren. Führen Sie dazu den folgenden Befehl aus und versuchen Sie dann erneut, das Paket zu installieren.
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Fügen Sie die folgenden Import-Anweisungen zur `app.py` Datei hinzu:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Damit werden einige Klassen importiert, die zur Spracherkennung verwendet werden.

1. Fügen Sie den folgenden Code hinzu, um einige Konfigurationseinstellungen festzulegen:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Ersetzen Sie `<key>` durch den API-Schlüssel für Ihren Sprachdienst. Ersetzen Sie `<location>` durch den Standort, den Sie beim Erstellen der Sprachdienstressource verwendet haben.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Fügen Sie den folgenden Code hinzu, um einen Spracherkenner zu erstellen:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Der Spracherkenner läuft in einem Hintergrundthread, hört auf Audiodaten und wandelt darin enthaltene Sprache in Text um. Sie können den Text mithilfe einer Callback-Funktion abrufen – einer Funktion, die Sie definieren und an den Erkenner übergeben. Jedes Mal, wenn Sprache erkannt wird, wird der Callback aufgerufen. Fügen Sie den folgenden Code hinzu, um einen Callback zu definieren und ihn an den Erkenner zu übergeben. Definieren Sie außerdem eine Funktion, die den Text verarbeitet und in der Konsole ausgibt:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Der Erkenner beginnt erst dann zuzuhören, wenn Sie ihn ausdrücklich starten. Fügen Sie den folgenden Code hinzu, um die Erkennung zu starten. Sie läuft im Hintergrund, daher benötigt Ihre Anwendung außerdem eine Endlosschleife, die wartet, damit die Anwendung weiterläuft.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Führen Sie diese App aus. Sprechen Sie in Ihr Mikrofon. Die in Text umgewandelte Sprache wird in der Konsole ausgegeben.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Probieren Sie verschiedene Satzarten aus, auch Sätze mit Wörtern, die gleich klingen, aber unterschiedliche Bedeutungen haben. Wenn Sie beispielsweise Englisch sprechen, sagen Sie „I want to buy two bananas and an apple too“ und achten Sie darauf, dass je nach Kontext das richtige „to“, „two“ und „too“ verwendet wird – nicht nur aufgrund des Klangs.

> 💁 Diesen Code finden Sie im Ordner [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Ihr Sprache-zu-Text-Programm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
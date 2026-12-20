# Text-zu-Sprache – Virtuelles IoT-Gerät

In diesem Teil der Lektion schreibst du Code, um mithilfe des Sprachdienstes Text in Sprache umzuwandeln.

## Text in Sprache umwandeln

Das SDK der Sprachdienste, das du in der letzten Lektion verwendet hast, um Sprache in Text umzuwandeln, kann auch verwendet werden, um Text wieder in Sprache umzuwandeln. Wenn du Sprache anforderst, musst du die zu verwendende Stimme angeben, da Sprache mit einer Vielzahl unterschiedlicher Stimmen erzeugt werden kann.

Jede Sprache unterstützt eine Reihe unterschiedlicher Stimmen, und du kannst die Liste der unterstützten Stimmen für jede Sprache über das SDK der Sprachdienste abrufen.

### Aufgabe – Text in Sprache umwandeln

1. Öffne das `smart-timer` Projekt in VS Code und stelle sicher, dass die virtuelle Umgebung im Terminal aktiviert ist.

1. Importiere das `SpeechSynthesizer` aus dem `azure.cognitiveservices.speech` Paket, indem du es zu den vorhandenen Imports hinzufügst:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Oberhalb der `say` Funktion erstellst du eine Sprachkonfiguration, die mit dem Sprachsynthesizer verwendet wird:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Dabei werden derselbe API-Schlüssel, derselbe Standort und dieselbe Sprache verwendet wie beim Spracherkennungsdienst.

1. Füge darunter den folgenden Code hinzu, um eine Stimme abzurufen und in der Sprachkonfiguration festzulegen:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Damit wird eine Liste aller verfügbaren Stimmen abgerufen und anschließend die erste Stimme gesucht, die der verwendeten Sprache entspricht.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Aktualisiere den Inhalt der `say` Funktion, um SSML für die Antwort zu erzeugen:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Beende darunter die Spracherkennung, gib die SSML aus und starte anschließend die Erkennung erneut:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Während der Text gesprochen wird, ist die Erkennung angehalten. So wird verhindert, dass die Ansage zum Starten des Timers erkannt, an LUIS gesendet und möglicherweise als Aufforderung zum Einstellen eines neuen Timers interpretiert wird.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Führe die App aus und stelle sicher, dass auch die Funktions-App läuft. Stelle einige Timer ein. Du hörst eine gesprochene Bestätigung, dass dein Timer eingestellt wurde, und eine weitere gesprochene Meldung, wenn der Timer abgelaufen ist.

> 💁 Du findest diesen Code im [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) Ordner.

😀 Dein Timerprogramm war ein Erfolg!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
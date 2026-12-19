# Sprache übersetzen – Wio Terminal

In diesem Teil der Lektion schreibst du Code, um Text mit dem Übersetzungsdienst zu übersetzen.

## Text mit dem Übersetzungsdienst in Sprache umwandeln

Die REST-API des Sprachdiensts unterstützt keine direkten Übersetzungen. Stattdessen kannst du den Übersetzungsdienst verwenden, um den vom Sprach-zu-Text-Dienst erzeugten Text sowie den Text der gesprochenen Antwort zu übersetzen. Dieser Dienst verfügt über eine REST-API, mit der du Text übersetzen kannst. Damit sie einfacher zu verwenden ist, wird sie jedoch in einen weiteren HTTP-Trigger in deiner Functions-App eingebunden.

### Aufgabe – Eine serverlose Funktion zum Übersetzen von Text erstellen

1. Öffne dein `smart-timer-trigger` Projekt in VS Code und öffne das Terminal. Achte darauf, dass die virtuelle Umgebung aktiviert ist. Falls nicht, beende das Terminal und erstelle es neu.

1. Öffne die `local.settings.json` Datei und füge Einstellungen für den API-Schlüssel und den Standort des Übersetzungsdiensts hinzu:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Ersetze `<key>` durch den API-Schlüssel für deine Ressource des Übersetzungsdiensts. Ersetze `<location>` durch den Standort, den du beim Erstellen der Ressource des Übersetzungsdiensts verwendet hast.

1. Füge dieser App einen neuen HTTP-Trigger mit dem Namen `translate-text` hinzu. Verwende dazu im Stammordner des Functions-App-Projekts den folgenden Befehl im VS-Code-Terminal:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Dadurch wird ein HTTP-Trigger mit dem Namen `translate-text`.

1. Ersetze den Inhalt der `__init__.py` Datei im `translate-text` Ordner durch Folgendes:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Dieser Code extrahiert den Text und die Sprachen aus der HTTP-Anforderung. Anschließend sendet er eine Anforderung an die REST-API des Übersetzungsdiensts und übergibt die Sprachen als URL-Parameter und den zu übersetzenden Text im Anforderungstext. Zum Schluss wird die Übersetzung zurückgegeben.

1. Führe deine Functions-App lokal aus. Du kannst sie dann mit einem Tool wie curl auf dieselbe Weise aufrufen, wie du deinen `text-to-timer` HTTP-Trigger getestet hast. Achte darauf, den zu übersetzenden Text und die Sprachen als JSON-Text zu übergeben:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    In diesem Beispiel wird *Définir une minuterie de 30 secondes* aus dem Französischen ins US-Englisch übersetzt. Das Ergebnis lautet *Set a 30-second timer*.

> 💁 Diesen Code findest du im [Code/Functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) Ordner.

### Aufgabe – Die Übersetzungsfunktion zum Übersetzen von Text verwenden

1. Öffne das `smart-timer` Projekt in VS Code, falls es noch nicht geöffnet ist.

1. Für deinen smarten Timer sind zwei Sprachen festgelegt: die Sprache des Servers, mit der LUIS trainiert wurde ((dieselbe Sprache wird auch zum Erstellen der gesprochenen Nachrichten für den Benutzer verwendet)), sowie die vom Benutzer gesprochene Sprache. Ändere die `LANGUAGE` Konstante in der `config.h` Headerdatei so, dass sie der vom Benutzer gesprochenen Sprache entspricht, und füge eine neue Konstante namens `SERVER_LANGUAGE` für die Sprache hinzu, mit der LUIS trainiert wurde:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Ersetze `<user language>` durch den Gebietsschemanamen der Sprache, in der du sprechen wirst, zum Beispiel `fr-FR` für Französisch oder `zn-HK` für Kantonesisch.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/de/bing-translate.348aa796d6efe2a9.webp)

1. Füge den API-Schlüssel und den Standort des Übersetzungsdiensts unterhalb von `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Ersetze `<KEY>` durch den API-Schlüssel für deine Ressource des Übersetzungsdiensts. Ersetze `<LOCATION>` durch den Standort, den du beim Erstellen der Ressource des Übersetzungsdiensts verwendet hast.

1. Füge die URL des Übersetzungs-Triggers unterhalb von `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Ersetze `<URL>` durch die URL des `translate-text` HTTP-Triggers in deiner Functions-App. Sie entspricht dem Wert für `TEXT_TO_TIMER_FUNCTION_URL`, hat jedoch den Funktionsnamen `translate-text` anstelle von `text-to-timer`.

1. Füge der `src` Ordner eine neue Datei namens `text_translator.h`.

1. Diese neue `text_translator.h` Headerdatei enthält eine Klasse zum Übersetzen von Text. Füge Folgendes in diese Datei ein, um die Klasse zu deklarieren:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Damit wird die `TextTranslator` Klasse sowie eine Instanz dieser Klasse deklariert. Die Klasse besitzt ein einziges Feld für den WLAN-Client.

1. Füge dem `public` Abschnitt dieser Klasse eine Methode zum Übersetzen von Text hinzu:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Diese Methode erhält die Ausgangs- und die Zielsprache. Bei der Verarbeitung von Sprache wird die Spracheingabe von der Benutzersprache in die Sprache des LUIS-Servers übersetzt. Bei der Ausgabe von Antworten wird sie von der Sprache des LUIS-Servers in die Sprache des Benutzers übersetzt.

1. Füge dieser Methode Code hinzu, der einen JSON-Text mit dem zu übersetzenden Text und den Sprachen erstellt:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Füge darunter den folgenden Code hinzu, um den Text an die serverlose Functions-App zu senden:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Füge als Nächstes Code hinzu, um die Antwort abzurufen:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Füge zum Schluss Code hinzu, um die Verbindung zu schließen und den übersetzten Text zurückzugeben:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Aufgabe – Die erkannte Spracheingabe und die Antworten übersetzen

1. Öffne die `main.cpp` Datei.

1. Füge am Anfang der Datei eine Include-Direktive für die `TextTranslator` Headerdatei der Klasse hinzu:

    ```cpp
    #include "text_translator.h"
    ```

1. Der Text, der beim Einstellen oder Ablaufen eines Timers gesprochen wird, muss übersetzt werden. Füge dazu die folgende Zeile als erste Zeile der `say` Funktion ein:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dadurch wird der Text in die Sprache des Benutzers übersetzt.

1. In der `processAudio` Funktion wird der Text mithilfe des `String text = speechToText.convertSpeechToText();` Aufrufs aus der aufgezeichneten Spracheingabe abgerufen. Übersetze den Text nach diesem Aufruf:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dadurch wird der Text aus der Sprache des Benutzers in die auf dem Server verwendete Sprache übersetzt.

1. Erstelle diesen Code, lade ihn auf dein Wio Terminal hoch und teste ihn über den seriellen Monitor. Sobald du `Ready` im seriellen Monitor siehst, drücke die C-Taste (die Taste auf der linken Seite, am nächsten beim Netzschalter)und sprich. Stelle sicher, dass deine Functions-App ausgeführt wird, und fordere in der Sprache des Benutzers einen Timer an. Du kannst selbst in dieser Sprache sprechen oder eine Übersetzungs-App verwenden.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Diesen Code findest du im [Code/Wio-Terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) Ordner.

😀 Dein mehrsprachiges Timerprogramm war ein Erfolg!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
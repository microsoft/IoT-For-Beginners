# Einen Timer einstellen – Wio Terminal

In diesem Teil der Lektion rufst du deinen serverlosen Code auf, um die Sprache zu erkennen und anhand der Ergebnisse einen Timer auf deinem Wio Terminal einzustellen.

## Einen Timer einstellen

Der Text, der von der Spracherkennung zurückgegeben wird, muss zur Verarbeitung durch LUIS an deinen serverlosen Code gesendet werden. Dieser gibt die Anzahl der Sekunden für den Timer zurück. Mit dieser Sekundenanzahl lässt sich ein Timer einstellen.

Mikrocontroller unterstützen in Arduino nativ keine mehreren Threads. Daher gibt es keine standardmäßigen Timerklassen, wie du sie vielleicht beim Programmieren mit Python oder anderen höheren Programmiersprachen findest. Stattdessen kannst du Timerbibliotheken verwenden, die die verstrichene Zeit in der `loop` Funktion messen und Funktionen aufrufen, wenn die Zeit abgelaufen ist.

### Aufgabe – Den Text an die serverlose Funktion senden

1. Öffne das `smart-timer` Projekt in VS Code, falls es nicht bereits geöffnet ist.

1. Öffne die `config.h` Headerdatei und füge die URL deiner Function App hinzu:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Ersetze `<URL>` durch die URL deiner Function App, die du im letzten Schritt der vorherigen Lektion erhalten hast. Sie sollte auf die IP-Adresse deines lokalen Computers verweisen, auf dem die Function App ausgeführt wird.

1. Erstelle eine neue Datei im `src` Ordner mit dem Namen `language_understanding.h`. Damit wird eine Klasse definiert, die die erkannte Sprache an deine Function App sendet, wo sie mithilfe von LUIS in Sekunden umgewandelt wird.

1. Füge am Anfang dieser Datei Folgendes hinzu:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Damit werden einige erforderliche Headerdateien eingebunden.

1. Definiere eine Klasse namens `LanguageUnderstanding`, und deklariere eine Instanz dieser Klasse:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Um deine Functions-App aufzurufen, musst du einen WiFi-Client deklarieren. Füge Folgendes zum `private` Abschnitt der Klasse hinzu:

    ```cpp
    WiFiClient _client;
    ```

1. Deklariere im `public` Abschnitt eine Methode namens `GetTimerDuration` zum Aufrufen der Functions-App:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Füge der `GetTimerDuration` Methode den folgenden Code hinzu, um das an die Functions-App zu sendende JSON zu erstellen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Dadurch wird der an die `GetTimerDuration` Methode übergebene Text in folgendes JSON umgewandelt:

    ```json
    {
        "text" : "<text>"
    }
    ```

    wobei `<text>` der an die Funktion übergebene Text ist.

1. Füge darunter den folgenden Code hinzu, um die Functions-App aufzurufen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Damit wird eine POST-Anfrage an die Functions-App gesendet, die den JSON-Body übergibt und den Antwortcode abruft.

1. Füge darunter den folgenden Code hinzu:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Dieser Code überprüft den Antwortcode. Wenn er 200 (Erfolg)lautet, wird die Anzahl der Timersekunden aus dem Antwort-Body abgerufen. Andernfalls wird eine Fehlermeldung an den seriellen Monitor gesendet und die Sekundenanzahl auf 0 gesetzt.

1. Füge am Ende dieser Methode den folgenden Code hinzu, um die HTTP-Verbindung zu schließen und die Sekundenanzahl zurückzugeben:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Binde in der `main.cpp` Datei diesen neuen Header ein:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Rufe am Ende der `processAudio` Funktion die `GetTimerDuration` Methode auf, um die Timerdauer abzurufen:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Dadurch wird der Text aus dem Aufruf der `SpeechToText` Klasse in die Anzahl der Timersekunden umgewandelt.

### Aufgabe – Einen Timer einstellen

Mit der Sekundenanzahl lässt sich ein Timer einstellen.

1. Füge die folgende Bibliotheksabhängigkeit zur `platformio.ini` Datei hinzu, um eine Bibliothek zum Einstellen eines Timers einzubinden:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Füge eine Include-Direktive für diese Bibliothek zur `main.cpp` Datei hinzu:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Füge oberhalb der `processAudio` Funktion den folgenden Code hinzu:

    ```cpp
    auto timer = timer_create_default();
    ```

    Dieser Code deklariert einen Timer namens `timer`.

1. Füge darunter den folgenden Code hinzu:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Diese `say` Funktion wandelt später Text in Sprache um, schreibt vorerst aber nur den übergebenen Text auf den seriellen Monitor.

1. Füge unterhalb der `say` Funktion den folgenden Code hinzu:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Dies ist eine Callback-Funktion, die aufgerufen wird, wenn ein Timer abläuft. Sie erhält eine Meldung, die beim Ablauf des Timers ausgegeben werden soll. Timer können wiederholt werden. Dies lässt sich über den Rückgabewert dieses Callbacks steuern – hier wird `false`zurückgegeben, damit der Timer nicht erneut ausgeführt wird.

1. Füge am Ende der `processAudio` Funktion den folgenden Code hinzu:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Dieser Code prüft die Gesamtanzahl der Sekunden und kehrt bei 0 aus dem Funktionsaufruf zurück, sodass keine Timer eingestellt werden. Anschließend wird die Gesamtanzahl der Sekunden in Minuten und Sekunden umgewandelt.

1. Füge unterhalb dieses Codes Folgendes hinzu, um eine Meldung zu erstellen, die beim Start des Timers ausgegeben wird:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Füge darunter ähnlichen Code hinzu, um eine Meldung zu erstellen, die beim Ablauf des Timers ausgegeben wird:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Gib anschließend die Meldung zum Timerstart aus:

    ```cpp
    say(begin_message);
    ```

1. Starte den Timer am Ende dieser Funktion:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Dadurch wird der Timer ausgelöst. Der Timer wird in Millisekunden eingestellt, daher wird die Gesamtanzahl der Sekunden mit 1.000 multipliziert, um sie in Millisekunden umzurechnen. Die `timerExpired` Funktion wird als Callback übergeben, und das `end_message` wird als Argument übergeben, das an den Callback weitergereicht wird. Dieser Callback akzeptiert nur `void *` Argumente, daher wird die Zeichenfolge entsprechend umgewandelt.

1. Schließlich muss der Timer *ticken*, und dies geschieht in der `loop` Funktion. Füge am Ende der `loop` Funktion den folgenden Code hinzu:

    ```cpp
    timer.tick();
    ```

1. Erstelle den Code, lade ihn auf dein Wio Terminal hoch und teste ihn über den seriellen Monitor. Sobald du `Ready` im seriellen Monitor siehst, drücke die C-Taste (die Taste auf der linken Seite, am nächsten beim Netzschalter), und sprich. Es werden 4 Sekunden Audio aufgenommen, in Text umgewandelt und anschließend an deine Function App gesendet. Daraufhin wird ein Timer eingestellt. Stelle sicher, dass deine Functions-App lokal ausgeführt wird.

    Du siehst, wann der Timer startet und wann er endet.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Diesen Code findest du im Ordner [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Dein Timerprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
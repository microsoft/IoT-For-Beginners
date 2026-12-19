# Text-to-Speech – Wio Terminal

In diesem Teil der Lektion wandeln Sie Text in Sprache um, um gesprochenes Feedback bereitzustellen.

## Text-to-Speech

Das Speech Services SDK, das Sie in der letzten Lektion zum Umwandeln von Sprache in Text verwendet haben, kann auch dazu verwendet werden, Text wieder in Sprache umzuwandeln.

## Eine Liste mit Stimmen abrufen

Wenn Sie Sprache anfordern, müssen Sie die zu verwendende Stimme angeben, da Sprache mit einer Vielzahl unterschiedlicher Stimmen generiert werden kann. Jede Sprache unterstützt verschiedene Stimmen, und Sie können die Liste der unterstützten Stimmen für jede Sprache über das Speech Services SDK abrufen. Hier kommen die Einschränkungen von Mikrocontrollern ins Spiel: Der Aufruf zum Abrufen der von den Text-to-Speech-Diensten unterstützten Stimmen liefert ein JSON-Dokument mit einer Größe von über 77 KB, das viel zu groß ist, um vom Wio Terminal verarbeitet zu werden. Zum Zeitpunkt der Erstellung enthält die vollständige Liste 215 Stimmen, die jeweils durch ein JSON-Dokument wie das folgende definiert sind:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

Dieses JSON ist für die **Aria** Stimme, die mehrere Sprechstile unterstützt. Beim Umwandeln von Text in Sprache wird nur der Kurzname benötigt, `en-US-AriaNeural`.

Anstatt diese ganze Liste auf Ihren Mikrocontroller herunterzuladen und zu decodieren, müssen Sie weiteren serverlosen Code schreiben, um die Liste der Stimmen für die von Ihnen verwendete Sprache abzurufen, und diesen von Ihrem Wio Terminal aus aufrufen. Ihr Code kann dann eine geeignete Stimme aus der Liste auswählen, zum Beispiel die erste, die er findet.

### Aufgabe – eine serverlose Funktion zum Abrufen einer Liste mit Stimmen erstellen

1. Öffnen Sie Ihr `smart-timer-trigger` Projekt in VS Code und öffnen Sie das Terminal. Achten Sie darauf, dass die virtuelle Umgebung aktiviert ist. Falls nicht, schließen Sie das Terminal und erstellen Sie es erneut.

1. Öffnen Sie die `local.settings.json` Datei und fügen Sie Einstellungen für den Speech-API-Schlüssel und den Standort hinzu:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Ersetzen Sie `<key>` durch den API-Schlüssel für Ihre Speech-Service-Ressource. Ersetzen Sie `<location>` durch den Standort, den Sie beim Erstellen der Speech-Service-Ressource verwendet haben.

1. Fügen Sie dieser App einen neuen HTTP-Trigger mit dem Namen `get-voices` hinzu. Verwenden Sie dazu im VS-Code-Terminal im Stammordner des Funktions-App-Projekts den folgenden Befehl:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Dadurch wird ein HTTP-Trigger mit dem Namen `get-voices`.

1. Ersetzen Sie den Inhalt der `__init__.py` Datei im `get-voices` Ordner durch Folgendes:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    Dieser Code sendet eine HTTP-Anforderung an den Endpunkt, um die Stimmen abzurufen. Die Stimmenliste ist ein großer JSON-Block mit Stimmen für alle Sprachen. Daher werden die Stimmen für die im Anforderungstext übergebene Sprache herausgefiltert, anschließend wird der Kurzname extrahiert und als JSON-Liste zurückgegeben. Der Kurzname ist der Wert, der zum Umwandeln von Text in Sprache benötigt wird. Deshalb wird nur dieser Wert zurückgegeben.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Führen Sie Ihre Funktions-App lokal aus. Sie können sie dann mit einem Tool wie curl auf dieselbe Weise aufrufen, wie Sie Ihren `text-to-timer` HTTP-Trigger getestet haben. Achten Sie darauf, Ihre Sprache als JSON-Text zu übergeben:

    ```json
    {
        "language":"<language>"
    }
    ```

    Ersetzen Sie `<language>` durch Ihre Sprache, zum Beispiel `en-GB`, oder `zh-CN`.

> 💁 Diesen Code finden Sie im Ordner [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Aufgabe – die Stimme von Ihrem Wio Terminal abrufen

1. Öffnen Sie das `smart-timer` Projekt in VS Code, falls es nicht bereits geöffnet ist.

1. Öffnen Sie die `config.h` Headerdatei und fügen Sie die URL für Ihre Funktions-App hinzu:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Ersetzen Sie `<URL>` durch die URL für den `get-voices` HTTP-Trigger Ihrer Funktions-App. Sie ist identisch mit dem Wert für `TEXT_TO_TIMER_FUNCTION_URL`, mit dem Unterschied, dass der Funktionsname `get-voices` stattdessen `text-to-timer`.

1. Erstellen Sie eine neue Datei im `src` Ordner mit dem Namen `text_to_speech.h`. Damit wird eine Klasse zum Umwandeln von Text in Sprache definiert.

1. Fügen Sie die folgenden Include-Direktiven am Anfang der neuen `text_to_speech.h` Datei hinzu:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. Fügen Sie darunter den folgenden Code hinzu, um die `TextToSpeech` Klasse sowie eine Instanz zu deklarieren, die im restlichen Anwendungsprogramm verwendet werden kann:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Um Ihre Funktions-App aufzurufen, müssen Sie einen Wi-Fi-Client deklarieren. Fügen Sie Folgendes zum `private` Abschnitt der Klasse hinzu:

    ```cpp
    WiFiClient _client;
    ```

1. Fügen Sie im `private` Abschnitt ein Feld für die ausgewählte Stimme hinzu:

    ```cpp
    String _voice;
    ```

1. Fügen Sie dem `public` Abschnitt eine `init` Funktion hinzu, die die erste Stimme abruft:

    ```cpp
    void init()
    {
    }
    ```

1. Zum Abrufen der Stimmen muss ein JSON-Dokument mit der Sprache an die Funktions-App gesendet werden. Fügen Sie den folgenden Code zur `init` Funktion hinzu, um dieses JSON-Dokument zu erstellen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Erstellen Sie als Nächstes einen `HTTPClient`und verwenden Sie ihn dann, um die Funktions-App aufzurufen und die Stimmen abzurufen, indem Sie das JSON-Dokument senden:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Fügen Sie darunter Code hinzu, um den Antwortcode zu überprüfen und, falls er 200 lautet (Erfolg), die Stimmenliste zu extrahieren und den ersten Eintrag aus der Liste abzurufen:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Beenden Sie anschließend die HTTP-Clientverbindung:

    ```cpp
    httpClient.end();
    ```

1. Öffnen Sie die `main.cpp` Datei und fügen Sie oben die folgende Include-Direktive hinzu, um diese neue Headerdatei einzubinden:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Fügen Sie in der Funktion `setup` unterhalb des Aufrufs von `speechToText.init();`den folgenden Code hinzu, um die Klasse `TextToSpeech` zu initialisieren:

    ```cpp
    textToSpeech.init();
    ```

1. Erstellen Sie den Build dieses Codes, laden Sie ihn auf Ihr Wio Terminal hoch und testen Sie ihn über den seriellen Monitor. Achten Sie darauf, dass Ihre Funktions-App ausgeführt wird.

    Sie sehen die Liste der verfügbaren Stimmen, die von der Funktions-App zurückgegeben wird, sowie die ausgewählte Stimme.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## Text in Sprache umwandeln

Sobald Sie eine Stimme ausgewählt haben, können Sie damit Text in Sprache umwandeln. Beim Umwandeln von Sprache in Text gelten dieselben Speicherbeschränkungen wie bei den Stimmen. Deshalb müssen Sie die Sprache auf einer SD-Karte speichern, damit sie über den ReSpeaker wiedergegeben werden kann.

> 💁 In früheren Lektionen dieses Projekts haben Sie den Flash-Speicher verwendet, um vom Mikrofon aufgenommene Sprache zu speichern. In dieser Lektion wird eine SD-Karte verwendet, da sich Audio mit den Seeed-Audiobibliotheken einfacher davon wiedergeben lässt.

Eine weitere Einschränkung betrifft die verfügbaren Audiodaten des Speech-Dienstes und die Formate, die das Wio Terminal unterstützt. Anders als bei vollwertigen Computern sind die Audioformate, die Audiobibliotheken für Mikrocontroller unterstützen, oft stark eingeschränkt. Die Seeed Arduino Audio-Bibliothek beispielsweise, mit der sich Ton über den ReSpeaker wiedergeben lässt, unterstützt nur Audio mit einer Abtastrate von 44,1 kHz. Die Azure Speech Services können Audio in mehreren Formaten bereitstellen, aber keines davon verwendet diese Abtastrate. Unterstützt werden nur 8 kHz, 16 kHz, 24 kHz und 48 kHz. Das bedeutet, dass das Audio auf 44,1 kHz neu abgetastet werden muss. Dafür wären mehr Ressourcen erforderlich, als dem Wio Terminal zur Verfügung stehen, insbesondere mehr Speicher.

Wenn Daten wie diese bearbeitet werden müssen, ist es oft besser, serverlosen Code zu verwenden, insbesondere wenn die Daten über einen Webaufruf bezogen werden. Das Wio Terminal kann eine serverlose Funktion aufrufen und den umzuwandelnden Text übergeben. Die serverlose Funktion kann dann sowohl den Speech-Dienst zum Umwandeln von Text in Sprache aufrufen als auch das Audio auf die erforderliche Abtastrate neu abtasten. Anschließend kann sie das Audio in dem Format zurückgeben, das das Wio Terminal benötigt, um es auf der SD-Karte zu speichern und über den ReSpeaker wiederzugeben.

### Aufgabe – eine serverlose Funktion zum Umwandeln von Text in Sprache erstellen

1. Öffnen Sie Ihr `smart-timer-trigger` Projekt in VS Code und öffnen Sie das Terminal. Achten Sie darauf, dass die virtuelle Umgebung aktiviert ist. Falls nicht, schließen Sie das Terminal und erstellen Sie es erneut.

1. Fügen Sie dieser App einen neuen HTTP-Trigger mit dem Namen `text-to-speech` hinzu. Verwenden Sie dazu im VS-Code-Terminal im Stammordner des Funktions-App-Projekts den folgenden Befehl:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Dadurch wird ein HTTP-Trigger mit dem Namen `text-to-speech`.

1. Das [librosa](https://librosa.org) Pip-Paket enthält Funktionen zum erneuten Abtasten von Audio. Fügen Sie es deshalb der `requirements.txt` Datei hinzu:

    ```sh
    librosa
    ```

    Installieren Sie anschließend die Pip-Pakete mit dem folgenden Befehl im VS-Code-Terminal:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Wenn Sie Linux, einschließlich Raspberry Pi OS, verwenden, müssen Sie möglicherweise `libsndfile` mit dem folgenden Befehl installieren:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Zum Umwandeln von Text in Sprache können Sie den Speech-API-Schlüssel nicht direkt verwenden. Stattdessen müssen Sie ein Zugriffstoken anfordern und dabei den API-Schlüssel zur Authentifizierung der Anforderung für das Zugriffstoken verwenden. Öffnen Sie die `__init__.py` Datei im `text-to-speech` Ordner und ersetzen Sie den gesamten darin enthaltenen Code durch Folgendes:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Hiermit werden Konstanten für den Standort und den Speech-Schlüssel definiert, die aus den Einstellungen gelesen werden. Anschließend wird die `get_access_token` Funktion definiert, die ein Zugriffstoken für den Speech-Dienst abruft.

1. Fügen Sie unter diesem Code Folgendes hinzu:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    Hiermit wird der HTTP-Trigger definiert, der Text in Sprache umwandelt. Er extrahiert den umzuwandelnden Text, die Sprache und die Stimme aus dem JSON-Text der Anforderung, erstellt SSML zum Anfordern der Sprache und ruft dann die entsprechende REST-API auf, wobei die Authentifizierung über das Zugriffstoken erfolgt. Dieser REST-API-Aufruf gibt das Audio als 16-Bit-Mono-WAV-Datei mit 48 kHz zurück, definiert durch den Wert von `playback_format`, der an den REST-API-Aufruf gesendet wird.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Führen Sie Ihre Funktions-App lokal aus oder stellen Sie sie in der Cloud bereit. Sie können sie dann mit einem Tool wie curl auf dieselbe Weise aufrufen, wie Sie Ihren `text-to-timer` HTTP-Trigger getestet haben. Achten Sie darauf, Sprache, Stimme und Text als JSON-Text zu übergeben:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Ersetzen Sie `<language>` durch Ihre Sprache, zum Beispiel `en-GB`, oder `zh-CN`. Ersetzen Sie `<voice>` durch die Stimme, die Sie verwenden möchten. Ersetzen Sie `<text>` durch den Text, den Sie in Sprache umwandeln möchten. Sie können die Ausgabe in einer Datei speichern und mit einem beliebigen Audioplayer wiedergeben, der WAV-Dateien abspielen kann.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    Dadurch wird das Audio unter `hello.wav` im aktuellen Verzeichnis gespeichert.

> 💁 Diesen Code finden Sie im Ordner [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Aufgabe – Sprache von Ihrem Wio Terminal abrufen

1. Öffnen Sie das `smart-timer` Projekt in VS Code, falls es nicht bereits geöffnet ist.

1. Öffnen Sie die `config.h` Headerdatei und fügen Sie die URL für Ihre Funktions-App hinzu:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Ersetzen Sie `<URL>` durch die URL für den `text-to-speech` HTTP-Trigger Ihrer Funktions-App. Sie ist identisch mit dem Wert für `TEXT_TO_TIMER_FUNCTION_URL`, mit dem Unterschied, dass der Funktionsname `text-to-speech` stattdessen `text-to-timer`.

1. Öffnen Sie die `text_to_speech.h` Headerdatei und fügen Sie die folgende Methode zum `public` Abschnitt der `TextToSpeech` Klasse hinzu:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Fügen Sie der Methode `convertTextToSpeech` den folgenden Code hinzu, um das an die Funktions-App zu sendende JSON zu erstellen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Damit werden Sprache, Stimme und Text in das JSON-Dokument geschrieben und anschließend in eine Zeichenfolge serialisiert.

1. Fügen Sie darunter den folgenden Code hinzu, um die Funktions-App aufzurufen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Damit wird ein HTTPClient erstellt und anschließend eine POST-Anforderung mit dem JSON-Dokument an den Text-to-Speech-HTTP-Trigger gesendet.

1. Wenn der Aufruf erfolgreich ist, können die von der Funktions-App zurückgegebenen unformatierten Binärdaten in eine Datei auf der SD-Karte gestreamt werden. Fügen Sie dazu den folgenden Code hinzu:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Dieser Code überprüft die Antwort und streamt bei einem Statuscode von 200 (Erfolg)die Binärdaten in eine Datei im Stammverzeichnis der SD-Karte mit dem Namen `SPEECH.WAV`.

1. Schließen Sie am Ende dieser Methode die HTTP-Verbindung:

    ```cpp
    httpClient.end();
    ```

1. Der auszugebende Text kann jetzt in Audio umgewandelt werden. Fügen Sie in der `main.cpp` Datei die folgende Zeile am Ende der `say` Funktion hinzu, um den auszugebenden Text in Audio umzuwandeln:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Aufgabe – Audio über Ihr Wio Terminal abspielen

**Demnächst verfügbar**

## Ihre Functions-App in der Cloud bereitstellen

Der Grund für die lokale Ausführung der Functions-App ist, dass das `librosa` Pip-Paket unter Linux von einer Bibliothek abhängt, die standardmäßig nicht installiert ist und vor der Ausführung der Functions-App installiert werden muss. Functions-Apps sind serverlos – es gibt keine Server, die Sie selbst verwalten können, und daher auch keine Möglichkeit, diese Bibliothek im Voraus zu installieren.

Stattdessen stellen Sie Ihre Functions-App mithilfe eines Docker-Containers bereit. Dieser Container wird von der Cloud bei Bedarf gestartet, um eine neue Instanz Ihrer Functions-App bereitzustellen ((zum Beispiel, wenn die Nachfrage die verfügbaren Ressourcen übersteigt oder wenn die Functions-App eine Weile nicht verwendet wurde und heruntergefahren ist)).

Die Anleitung zum Einrichten einer Functions-App und deren Bereitstellung mit Docker finden Sie in der [Dokumentation zum Erstellen einer Funktion unter Linux mithilfe eines benutzerdefinierten Containers in Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Nach der Bereitstellung können Sie Ihren Wio-Terminal-Code so anpassen, dass er auf diese Funktion zugreift:

1. Fügen Sie das Azure-Functions-Zertifikat zu `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Ändern Sie alle Include-Anweisungen von `<WiFiClient.h>` in `<WiFiClientSecure.h>`.

1. Ändern Sie alle `WiFiClient` Felder in `WiFiClientSecure`.

1. Fügen Sie in jeder Klasse, die ein `WiFiClientSecure` Feld hat, einen Konstruktor hinzu und legen Sie das Zertifikat in diesem Konstruktor fest:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
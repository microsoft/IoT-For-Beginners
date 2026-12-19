# Migriere deine Anwendungslogik in die Cloud

![Ein Sketchnote-Überblick über diese Lektion](../../../../../translated_images/de/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzusehen.


Diese Lektion wurde als Teil der Reihe [IoT für Anfänger – Projekt 2: Digitale Landwirtschaft](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) von [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Steuere dein IoT-Gerät mit serverlosem Code](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Einführung

In der letzten Lektion hast du gelernt, wie du die Überwachung der Bodenfeuchtigkeit deiner Pflanzen und die Relaissteuerung mit einem cloudbasierten IoT-Dienst verbindest. Der nächste Schritt besteht darin, den Servercode, der das Timing des Relais steuert, in die Cloud zu verlagern. In dieser Lektion lernst du, wie das mit serverlosen Funktionen geht.

In dieser Lektion behandeln wir:

* [Was bedeutet serverlos?](#what-is-serverless)
* [Eine serverlose Anwendung erstellen](#create-a-serverless-application)
* [Einen IoT-Hub-Ereignistrigger erstellen](#create-an-iot-hub-event-trigger)
* [Direkte Methodenaufrufe aus serverlosem Code senden](#send-direct-method-requests-from-serverless-code)
* [Deinen serverlosen Code in der Cloud bereitstellen](#deploy-your-serverless-code-to-the-cloud)

## Was bedeutet serverlos?

Serverloses Computing bedeutet, kleine Codeblöcke zu erstellen, die als Reaktion auf verschiedene Ereignisse in der Cloud ausgeführt werden. Wenn das Ereignis eintritt, wird dein Code ausgeführt und erhält Daten zu diesem Ereignis. Solche Ereignisse können aus vielen verschiedenen Quellen stammen, darunter Webanfragen, Nachrichten in einer Warteschlange, Änderungen an Daten in einer Datenbank oder Nachrichten, die von IoT-Geräten an einen IoT-Dienst gesendet werden.

![Ereignisse werden von einem IoT-Dienst an einen serverlosen Dienst gesendet und gleichzeitig von mehreren Funktionen verarbeitet](../../../../../translated_images/de/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Wenn du schon einmal Datenbanktrigger verwendet hast, kannst du dir das so vorstellen: Code wird durch ein Ereignis ausgelöst, etwa das Einfügen einer Zeile.

![Wenn viele Ereignisse gleichzeitig gesendet werden, skaliert der serverlose Dienst hoch, um sie alle gleichzeitig zu verarbeiten](../../../../../translated_images/de/serverless-scaling.f8c769adf0413fd1.webp)

Dein Code wird nur ausgeführt, wenn das Ereignis eintritt. Zu anderen Zeiten bleibt er nicht aktiv. Das Ereignis tritt ein, dein Code wird geladen und ausgeführt. Dadurch ist serverloses Computing sehr gut skalierbar: Wenn viele Ereignisse gleichzeitig auftreten, kann der Cloudanbieter deine Funktion so oft wie nötig gleichzeitig auf allen verfügbaren Servern ausführen. Der Nachteil ist, dass du Informationen, die du zwischen Ereignissen gemeinsam nutzen möchtest, irgendwo speichern musst, zum Beispiel in einer Datenbank, statt sie im Arbeitsspeicher abzulegen.

Dein Code wird als Funktion geschrieben, die Details zum Ereignis als Parameter entgegennimmt. Für diese serverlosen Funktionen kannst du eine Vielzahl von Programmiersprachen verwenden.

> 🎓 Serverloses Computing wird auch als Functions as a Service bezeichnet (FaaS) da jeder Ereignistrigger als Funktion im Code implementiert ist.

Trotz der Bezeichnung werden beim serverlosen Computing tatsächlich Server verwendet. Der Name kommt daher, dass du dich als Entwickler nicht um die Server kümmern musst, die zur Ausführung deines Codes erforderlich sind. Wichtig ist nur, dass dein Code als Reaktion auf ein Ereignis ausgeführt wird. Der Cloudanbieter stellt eine serverlose *Laufzeitumgebung* bereit, die die Zuweisung von Servern, Netzwerk, Speicher, CPU, Arbeitsspeicher und allem anderen verwaltet, was zur Ausführung deines Codes erforderlich ist. Bei diesem Modell zahlst du nicht pro Server, da es keinen einzelnen Server gibt. Stattdessen zahlst du für die Laufzeit deines Codes und die verwendete Arbeitsspeichermenge.

> 💰 Serverloses Computing ist eine der kostengünstigsten Möglichkeiten, Code in der Cloud auszuführen. Zum Beispiel erlaubt ein Cloudanbieter zum Zeitpunkt der Erstellung dieses Textes, dass alle deine serverlosen Funktionen zusammen 1.000.000 Mal pro Monat ausgeführt werden, bevor Gebühren anfallen. Danach berechnet er dir$0.20 für jeweils 1.000.000 Ausführungen. Wenn dein Code nicht ausgeführt wird, zahlst du nichts.

Für dich als IoT-Entwickler ist das serverlose Modell ideal. Du kannst eine Funktion schreiben, die als Reaktion auf Nachrichten aufgerufen wird, die von einem beliebigen IoT-Gerät gesendet werden, das mit deinem in der Cloud gehosteten IoT-Dienst verbunden ist. Dein Code verarbeitet alle gesendeten Nachrichten, wird aber nur bei Bedarf ausgeführt.

✅ Sieh dir noch einmal den Code an, den du als Servercode geschrieben hast, um Nachrichten über MQTT zu empfangen. Wie könnte dieser Code mithilfe von serverlosem Computing in der Cloud ausgeführt werden? Wie müsste der Code deiner Meinung nach angepasst werden, um serverloses Computing zu unterstützen?

> 💁 Das serverlose Modell findet neben der Ausführung von Code auch bei anderen Cloud-Diensten Anwendung. In der Cloud sind beispielsweise serverlose Datenbanken verfügbar, bei denen du nach einem serverlosen Preismodell pro Anfrage an die Datenbank zahlst, etwa für eine Abfrage oder das Einfügen von Daten. Die Preisberechnung richtet sich üblicherweise danach, wie viel Arbeit zur Bearbeitung der Anfrage erforderlich ist. Beispielsweise kostet eine einzelne Auswahl einer Zeile anhand eines Primärschlüssels weniger als ein komplexer Vorgang, der viele Tabellen verbindet und Tausende von Zeilen zurückgibt.

## Eine serverlose Anwendung erstellen

Der serverlose Computing-Dienst von Microsoft heißt Azure Functions.

![Das Azure-Functions-Logo](../../../../../translated_images/de/azure-functions-logo.1cfc8e3204c9c44a.webp)

Das folgende kurze Video gibt einen Überblick über Azure Functions

[![Übersichtsvideo zu Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Klicke auf das Bild oben, um ein Video anzusehen

✅ Nimm dir einen Moment Zeit, um dich zu informieren und die Übersicht zu Azure Functions in der [Microsoft Azure Functions-Dokumentation](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Um Azure Functions zu schreiben, beginnst du mit einer Azure-Functions-App in der Sprache deiner Wahl. Azure Functions unterstützt standardmäßig Python, JavaScript, TypeScript, C#, F#, Java und PowerShell. In dieser Lektion lernst du, wie du eine Azure-Functions-App in Python schreibst.

> 💁 Azure Functions unterstützt auch benutzerdefinierte Handler. Damit kannst du deine Funktionen in jeder Sprache schreiben, die HTTP-Anfragen unterstützt, auch in älteren Sprachen wie COBOL.

Functions-Apps bestehen aus einem oder mehreren *Triggern* – Funktionen, die auf Ereignisse reagieren. In einer Functions-App können mehrere Trigger enthalten sein, die alle gemeinsame Konfigurationseinstellungen nutzen. In der Konfigurationsdatei deiner Functions-App kannst du zum Beispiel die Verbindungsdetails deines IoT Hubs hinterlegen. Alle Funktionen in der App können diese verwenden, um eine Verbindung herzustellen und auf Ereignisse zu warten.

### Aufgabe – Azure-Functions-Tools installieren

> Zum Zeitpunkt der Erstellung dieses Textes funktionieren die Azure-Functions-Entwicklertools bei Python-Projekten noch nicht vollständig auf Apple Silicon. Du musst stattdessen einen Mac mit Intel-Prozessor, einen Windows-PC oder einen Linux-PC verwenden.

Ein großer Vorteil von Azure Functions ist, dass du die Funktionen lokal ausführen kannst. Dieselbe Laufzeitumgebung, die in der Cloud verwendet wird, kann auch auf deinem Computer ausgeführt werden. So kannst du Code schreiben, der auf IoT-Nachrichten reagiert, und ihn lokal ausführen. Du kannst deinen Code sogar debuggen, während Ereignisse verarbeitet werden. Sobald du mit deinem Code zufrieden bist, kannst du ihn in der Cloud bereitstellen.

Die Azure-Functions-Tools sind als CLI verfügbar und als Azure Functions Core Tools bekannt.

1. Installiere die Azure Functions Core Tools gemäß den Anweisungen in der [Dokumentation zu den Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installiere die Azure-Functions-Erweiterung für VS Code. Diese Erweiterung unterstützt das Erstellen, Debuggen und Bereitstellen von Azure Functions. Weitere Informationen findest du in der [Dokumentation zur Azure-Functions-Erweiterung](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) mit Anweisungen zur Installation dieser Erweiterung in VS Code.

Wenn du deine Azure-Functions-App in der Cloud bereitstellst, benötigt sie eine kleine Menge Cloudspeicher, um beispielsweise Anwendungs- und Protokolldateien abzulegen. Auch wenn du deine Functions-App lokal ausführst, musst du eine Verbindung zu einem Cloudspeicher herstellen. Statt tatsächlichen Cloudspeicher zu verwenden, kannst du aber einen Speicheremulator namens [Azurite](https://github.com/Azure/Azurite)verwenden. Dieser wird lokal ausgeführt, verhält sich aber wie ein Cloudspeicher.

> 🎓 In Azure wird der von Azure Functions verwendete Speicher in einem Azure Storage Account bereitgestellt. Diese Konten können Dateien, Blobs, Tabellendaten oder Daten in Warteschlangen speichern. Ein Storage Account kann von mehreren Apps gemeinsam genutzt werden, beispielsweise von einer Functions-App und einer Web-App.

1. Azurite ist eine Node.js-App, du musst also Node.js installieren. Die Anweisungen zum Herunterladen und Installieren findest du auf der [Node.js-Website](https://nodejs.org/). Wenn du einen Mac verwendest, kannst du es auch über [Homebrew](https://formulae.brew.sh/formula/node).

1. Installiere Azurite mit dem folgenden Befehl (`npm` ist ein Tool, das bei der Installation von Node.js mitinstalliert wird):

    ```sh
    npm install -g azurite
    ```

1. Erstelle einen Ordner namens `azurite` in dem Azurite Daten speichern kann:

    ```sh
    mkdir azurite
    ```

1. Führe Azurite aus und übergib ihm diesen neuen Ordner:

    ```sh
    azurite --location azurite
    ```

    Der Azurite-Speicheremulator wird gestartet und ist bereit, eine Verbindung mit der lokalen Functions-Laufzeitumgebung herzustellen.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Aufgabe – ein Azure-Functions-Projekt erstellen

Mit der Azure-Functions-CLI kannst du eine neue Functions-App erstellen.

1. Erstelle einen Ordner für deine Functions-App und wechsle in diesen Ordner. Nenne ihn `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Erstelle in diesem Ordner eine virtuelle Python-Umgebung:

    ```sh
    python3 -m venv .venv
    ```

1. Aktiviere die virtuelle Umgebung:

    * Unter Windows:
        * Wenn du die Eingabeaufforderung oder die Eingabeaufforderung in Windows Terminal verwendest, führe Folgendes aus:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Wenn du PowerShell verwendest, führe Folgendes aus:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Unter macOS oder Linux führst du Folgendes aus:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Diese Befehle müssen am selben Speicherort ausgeführt werden, an dem du den Befehl zum Erstellen der virtuellen Umgebung ausgeführt hast. Du musst nie in den Ordner `.venv` wechseln. Führe den Aktivierungsbefehl sowie alle Befehle zum Installieren von Paketen oder Ausführen von Code immer in dem Ordner aus, in dem du die virtuelle Umgebung erstellt hast.

1. Führe den folgenden Befehl aus, um in diesem Ordner eine Functions-App zu erstellen:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Dadurch werden im aktuellen Ordner drei Dateien erstellt:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Die `local.settings.json` Datei enthält eine Einstellung für das Speicherkonto, das von der Functions-App verwendet wird. Standardmäßig ist diese Einstellung leer und muss daher festgelegt werden. Um eine Verbindung mit dem lokalen Azurite-Speicheremulator herzustellen, setze diesen Wert auf Folgendes:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installiere die erforderlichen Pip-Pakete mithilfe der Requirements-Datei:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Die erforderlichen Pip-Pakete müssen in dieser Datei aufgeführt sein, damit die Laufzeitumgebung beim Bereitstellen der Functions-App in der Cloud die richtigen Pakete installieren kann.

1. Um zu überprüfen, ob alles ordnungsgemäß funktioniert, kannst du die Functions-Laufzeitumgebung starten. Führe dazu den folgenden Befehl aus:

    ```sh
    func start
    ```

    Du siehst, wie die Laufzeitumgebung startet und meldet, dass sie keine Jobfunktionen gefunden hat (Trigger).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Wenn eine Firewallbenachrichtigung angezeigt wird, erteile den Zugriff, da die `func` Anwendung dein Netzwerk lesen und beschreiben können muss.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Du kannst diese Meldungen ignorieren, solange die Functions-App korrekt startet und die ausgeführten Funktionen auflistet. Wie in [dieser Frage in den Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) erläutert, kannst du sie ignorieren.

1. Beende die Functions-App durch Drücken von `ctrl+c`.

1. Öffne den aktuellen Ordner in VS Code, entweder indem du VS Code startest und dann diesen Ordner öffnest, oder indem du Folgendes ausführst:

    ```sh
    code .
    ```

    VS Code erkennt dein Functions-Projekt und zeigt eine Benachrichtigung mit folgendem Text an:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Die Benachrichtigung](../../../../../translated_images/de/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Vergewissere dich, dass die Python-Virtual-Environment im VS-Code-Terminal aktiviert ist. Beende sie und starte sie bei Bedarf neu.

## IoT-Hub-Ereignistrigger erstellen

Die Functions-App ist das Grundgerüst deines serverlosen Codes. Damit sie auf IoT-Hub-Ereignisse reagieren kann, kannst du dieser App einen IoT-Hub-Trigger hinzufügen. Dieser Trigger muss eine Verbindung zum Ereignisstream herstellen, der an den IoT Hub gesendet wird, und auf die Ereignisse reagieren. Um diesen Ereignisstream abzurufen, muss dein Trigger eine Verbindung zum *Event-Hub-kompatiblen Endpunkt des IoT Hubs*.

IoT Hub basiert auf einem anderen Azure-Dienst namens Azure Event Hubs. Event Hubs ist ein Dienst, mit dem du Nachrichten senden und empfangen kannst. IoT Hub erweitert diesen Dienst um Funktionen für IoT-Geräte. Die Verbindung zum IoT Hub, über die Nachrichten abgerufen werden, funktioniert genauso wie bei Event Hubs.

✅ Recherchiere: Lies die Übersicht zu Event Hubs in der [Dokumentation zu Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Wie unterscheiden sich die grundlegenden Funktionen von IoT Hub?

Damit sich ein IoT-Gerät mit dem IoT Hub verbinden kann, muss es einen geheimen Schlüssel verwenden, der sicherstellt, dass nur zugelassene Geräte eine Verbindung herstellen können. Dasselbe gilt für das Abrufen von Nachrichten: Dein Code benötigt eine Verbindungszeichenfolge mit einem geheimen Schlüssel und den Angaben zum IoT Hub.

> 💁 Die standardmäßige Verbindungszeichenfolge, die du erhältst, verfügt über **iothubowner** Berechtigungen. Damit erhält jeder Code, der sie verwendet, uneingeschränkte Berechtigungen für den IoT Hub. Im Idealfall solltest du dich mit den geringstmöglichen erforderlichen Berechtigungen verbinden. Darauf gehen wir in der nächsten Lektion ein.

Sobald dein Trigger eine Verbindung hergestellt hat, wird der Code in der Funktion für jede an den IoT Hub gesendete Nachricht aufgerufen – unabhängig davon, von welchem Gerät sie stammt. Die Nachricht wird der Funktion als Parameter übergeben.

### Aufgabe – Verbindungszeichenfolge für den Event-Hub-kompatiblen Endpunkt abrufen

1. Führe im VS-Code-Terminal den folgenden Befehl aus, um die Verbindungszeichenfolge für den Event-Hub-kompatiblen Endpunkt des IoT Hubs abzurufen:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Ersetze `<hub_name>` durch den Namen, den du für deinen IoT Hub verwendet hast.

1. Öffne in VS Code die `local.settings.json` Datei. Füge im `Values` Abschnitt den folgenden zusätzlichen Wert hinzu:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Ersetze `<connection string>` durch den Wert aus dem vorherigen Schritt. Damit das gültiges JSON ist, musst du nach der Zeile darüber ein Komma einfügen.

### Aufgabe – Ereignistrigger erstellen

Du kannst jetzt den Ereignistrigger erstellen.

1. Führe im VS-Code-Terminal im `soil-moisture-trigger` Ordner den folgenden Befehl aus:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Dadurch wird eine neue Funktion namens `iot-hub-trigger`erstellt. Der Trigger stellt eine Verbindung zum Event-Hub-kompatiblen Endpunkt des IoT Hubs her, daher kannst du einen Event-Hub-Trigger verwenden. Einen speziellen IoT-Hub-Trigger gibt es nicht.

Dadurch wird im `soil-moisture-trigger` Ordner ein Ordner namens `iot-hub-trigger` erstellt, der diese Funktion enthält. Dieser Ordner enthält die folgenden Dateien:

* `__init__.py` – Dies ist die Python-Codedatei mit dem Trigger. Dabei wird die standardmäßige Python-Dateinamenskonvention verwendet, um aus diesem Ordner ein Python-Modul zu machen.

    Diese Datei enthält den folgenden Code:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Das Herzstück des Triggers ist die `main` Funktion. Diese Funktion wird mit den Ereignissen aus dem IoT Hub aufgerufen. Sie hat einen Parameter namens `event` der ein `EventHubEvent`enthält. Jedes Mal, wenn eine Nachricht an IoT Hub gesendet wird, wird diese Funktion aufgerufen und die Nachricht als `event`übergeben, zusammen mit Eigenschaften, die den Anmerkungen entsprechen, die du in der letzten Lektion gesehen hast.

    The core of this function logs the event.

* `function.json` – Diese Datei enthält die Konfiguration für den Trigger. Die wichtigste Konfiguration befindet sich in einem Abschnitt namens `bindings`. Eine Bindung ist eine Verbindung zwischen Azure Functions und anderen Azure-Diensten. Diese Funktion verfügt über eine Eingabebindung für einen Event Hub – sie verbindet sich mit einem Event Hub und empfängt Daten.

    > 💁 Du kannst auch Ausgabebindungen verwenden, damit die Ausgabe einer Funktion an einen anderen Dienst gesendet wird. Du könntest beispielsweise eine Ausgabebindung für eine Datenbank hinzufügen und das IoT-Hub-Ereignis aus der Funktion zurückgeben. Es würde dann automatisch in die Datenbank eingefügt.

    ✅ Recherchiere: Lies mehr über Bindungen in der Dokumentation zu [Konzepten für Trigger und Bindungen in Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Der Abschnitt `bindings` enthält die Konfiguration für die Bindung. Die interessanten Werte sind:

  * `"type": "eventHubTrigger"` – Damit wird der Funktion mitgeteilt, dass sie auf Ereignisse aus einem Event Hub warten soll.
  * `"name": "events"` – Dies ist der Parametername für die Event-Hub-Ereignisse. Er entspricht dem Parameternamen in der `main` Funktion im Python-Code.
  * `"direction": "in"` – Dies ist eine Eingabebindung. Die Daten aus dem Event Hub werden an die Funktion übergeben.
  * `"connection": ""` – Hiermit wird der Name der Einstellung festgelegt, aus der die Verbindungszeichenfolge gelesen wird. Bei lokaler Ausführung wird diese Einstellung aus der `local.settings.json` Datei gelesen.

    > 💁 Die Verbindungszeichenfolge kann nicht in der `function.json` Datei gespeichert werden, sondern muss aus den Einstellungen gelesen werden. So wird verhindert, dass du die Verbindungszeichenfolge versehentlich offenlegst.

1. Aufgrund [eines Fehlers in der Azure-Functions-Vorlage](https://github.com/Azure/azure-functions-templates/issues/1250)hat der `function.json` einen falschen Wert für das Feld `cardinality` . Ändere dieses Feld von `many` in `one`:

    ```json
    "cardinality": "one",
    ```

1. Ändere den Wert von `"connection"` in der `function.json` Datei so, dass er auf den neuen Wert verweist, den du der `local.settings.json` Datei hinzugefügt hast:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Denk daran: Hier muss auf die Einstellung verwiesen werden, nicht die tatsächliche Verbindungszeichenfolge stehen.

1. Die Verbindungszeichenfolge enthält den Wert `eventHubName` . Daher muss der entsprechende Wert in der `function.json` Datei gelöscht werden. Ändere ihn in eine leere Zeichenfolge:

    ```json
    "eventHubName": "",
    ```

### Aufgabe – Ereignistrigger ausführen

1. Vergewissere dich, dass der IoT-Hub-Ereignismonitor nicht ausgeführt wird. Wenn er gleichzeitig mit der Functions-App läuft, kann die Functions-App keine Verbindung herstellen und keine Ereignisse empfangen.

    > 💁 Mehrere Apps können über verschiedene *Consumergruppen*. eine Verbindung zu den IoT-Hub-Endpunkten herstellen. Darauf gehen wir in einer späteren Lektion ein.

1. Führe zum Starten der Functions-App im VS-Code-Terminal den folgenden Befehl aus:

    ```sh
    func start
    ```

    Die Functions-App wird gestartet und erkennt die `iot-hub-trigger` Funktion. Anschließend verarbeitet sie alle Ereignisse, die in den letzten 24 Stunden an den IoT Hub gesendet wurden.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Jeder Aufruf der Funktion wird in der Ausgabe von einem `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` Block eingerahmt. So kannst du sehen, wie viele Nachrichten bei jedem Funktionsaufruf verarbeitet wurden.

1. Vergewissere dich, dass dein IoT-Gerät läuft. In der Functions-App werden neue Bodenfeuchtigkeitsnachrichten angezeigt.

1. Beende die Functions-App und starte sie neu. Du wirst sehen, dass sie bereits verarbeitete Nachrichten nicht noch einmal verarbeitet, sondern nur neue Nachrichten.

> 💁 VS Code unterstützt auch das Debuggen deiner Functions. Du kannst Haltepunkte setzen, indem du auf den Rand neben dem Anfang einer Codezeile klickst oder den Cursor auf eine Codezeile setzt und *Ausführen –> Haltepunkt umschalten*, auswählst oder `F9`drückst. Du kannst den Debugger starten, indem du *Ausführen –> Debugging starten*, drückst oder `F5`auswählst oder den Bereich *Ausführen und debuggen* öffnest und die Schaltfläche **Debugging starten** auswählst. So kannst du dir die Details der verarbeiteten Ereignisse ansehen.

#### Problembehandlung

* Wenn der folgende Fehler auftritt:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Vergewissere dich, dass Azurite läuft und du den Wert `AzureWebJobsStorage` in der `local.settings.json` Datei auf `UseDevelopmentStorage=true`.

* gesetzt hast. Wenn der folgende Fehler auftritt:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Vergewissere dich, dass du den Wert `cardinality` in der `function.json` Datei auf `one`.

* gesetzt hast. Wenn der folgende Fehler auftritt:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Vergewissere dich, dass du den Wert `eventHubName` in der `function.json` Datei auf eine leere Zeichenfolge gesetzt hast.

## Direkte Methodenaufrufe aus serverlosem Code senden

Bisher hat deine Functions-App über den Event-Hub-kompatiblen Endpunkt Nachrichten vom IoT Hub empfangen. Jetzt musst du Befehle an das IoT-Gerät senden. Dazu wird über den *Registry Manager*. eine andere Verbindung zum IoT Hub hergestellt. Der Registry Manager ist ein Tool, mit dem du die im IoT Hub registrierten Geräte anzeigen und mit ihnen kommunizieren kannst, indem du Cloud-zu-Gerät-Nachrichten oder direkte Methodenaufrufe sendest oder den Gerätezwilling aktualisierst. Außerdem kannst du damit IoT-Geräte im IoT Hub registrieren, aktualisieren oder löschen.

Für die Verbindung mit dem Registry Manager benötigst du eine Verbindungszeichenfolge.

### Aufgabe – Verbindungszeichenfolge für den Registry Manager abrufen

1. Führe zum Abrufen der Verbindungszeichenfolge den folgenden Befehl aus:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Ersetze `<hub_name>` durch den Namen, den du für deinen IoT Hub verwendet hast.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Öffne in VS Code die `local.settings.json` Datei. Füge im `Values` Abschnitt den folgenden zusätzlichen Wert hinzu:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Ersetze `<connection string>` durch den Wert aus dem vorherigen Schritt. Damit das gültiges JSON ist, musst du nach der Zeile darüber ein Komma einfügen.

### Aufgabe – direkten Methodenaufruf an ein Gerät senden

1. Das SDK für den Registry Manager ist als Pip-Paket verfügbar. Füge der `requirements.txt` Datei die folgende Zeile hinzu, um eine Abhängigkeit von diesem Paket hinzuzufügen:

    ```sh
    azure-iot-hub
    ```

1. Vergewissere dich, dass die virtuelle Umgebung im VS-Code-Terminal aktiviert ist, und führe den folgenden Befehl aus, um die Pip-Pakete zu installieren:

    ```sh
    pip install -r requirements.txt
    ```

1. Füge der `__init__.py` Datei die folgenden Importanweisungen hinzu:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Dadurch werden einige Systembibliotheken sowie die Bibliotheken zum Interagieren mit dem Registry Manager und zum Senden direkter Methodenaufrufe importiert.

1. Entferne den Code aus der `main` Methode, aber lass die Methode selbst bestehen.

1. Füge in der `main` Methode den folgenden Code hinzu:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Dieser Code extrahiert den Ereignistext, der die vom IoT-Gerät gesendete JSON-Nachricht enthält.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Füge darunter den folgenden Code ein:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Dieser Code liest die Bodenfeuchtigkeit aus der Nachricht aus. Anschließend prüft er die Bodenfeuchtigkeit und erstellt abhängig vom Wert eine Hilfsklasse für den direkten Methodenaufruf für `relay_on` oder `relay_off` die direkte Methode. Für den Methodenaufruf ist keine Nutzlast erforderlich, daher wird ein leeres JSON-Dokument gesendet.

1. Füge darunter den folgenden Code ein:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Dieser Code lädt den Wert `REGISTRY_MANAGER_CONNECTION_STRING` aus der `local.settings.json` Datei. Die Werte in dieser Datei stehen als Umgebungsvariablen zur Verfügung und können mit der `os.environ` Funktion gelesen werden, die ein Wörterbuch mit allen Umgebungsvariablen zurückgibt.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Füge darunter folgenden Code ein:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Dieser Code weist den Registry-Manager an, die direkte Methodenanforderung an das Gerät zu senden, von dem die Telemetriedaten stammen.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Starte die Functions-App und stelle sicher, dass dein IoT-Gerät Daten sendet. Du siehst, wie die Nachrichten verarbeitet und die direkten Methodenanforderungen gesendet werden. Bewege den Bodenfeuchtigkeitssensor in die Erde und wieder heraus, um zu sehen, wie sich die Werte ändern und das Relais ein- und ausschaltet

> 💁 Diesen Code findest du im [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) -Ordner.

## Serverlosen Code in der Cloud bereitstellen

Dein Code funktioniert jetzt lokal. Als Nächstes stellst du die Functions-App in der Cloud bereit.

### Aufgabe – Cloudressourcen erstellen

Deine Functions-App muss in einer Functions-App-Ressource in Azure bereitgestellt werden, die sich innerhalb der für deinen IoT Hub erstellten Ressourcengruppe befindet. Außerdem benötigst du ein in Azure erstelltes Speicherkonto, das das lokal ausgeführte emulierte Konto ersetzt.

1. Führe den folgenden Befehl aus, um ein Speicherkonto zu erstellen:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Ersetze `<storage_name>` durch einen Namen für dein Speicherkonto. Dieser muss global eindeutig sein, da er Teil der URL ist, über die auf das Speicherkonto zugegriffen wird. Für diesen Namen sind nur Kleinbuchstaben und Ziffern zulässig, keine anderen Zeichen. Außerdem darf er höchstens 24 Zeichen lang sein. Verwende etwas wie `sms` und füge am Ende eine eindeutige Kennung hinzu, zum Beispiel einige zufällige Wörter oder deinen Namen.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Führe den folgenden Befehl aus, um eine Function App zu erstellen:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Ersetze `<location>` durch den Standort, den du beim Erstellen der Ressourcengruppe in der vorherigen Lektion verwendet hast.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Aufgabe – Anwendungseinstellungen hochladen

Als du deine Functions-App entwickelt hast, hast du einige Einstellungen in der `local.settings.json` Datei für die Verbindungszeichenfolgen deines IoT Hubs gespeichert. Diese müssen in den Anwendungseinstellungen deiner Functions-App in Azure hinterlegt werden, damit dein Code sie verwenden kann.

> 🎓 Die `local.settings.json` Datei dient nur für lokale Entwicklungseinstellungen. Diese sollten nicht in die Quellcodeverwaltung, etwa GitHub, eingecheckt werden. Bei der Bereitstellung in der Cloud werden Anwendungseinstellungen verwendet. Anwendungseinstellungen sind Schlüssel/Wert-Paare, die in der Cloud gehostet werden. Sie werden entweder in deinem Code oder von der Laufzeitumgebung gelesen, wenn eine Verbindung zwischen deinem Code und dem IoT Hub hergestellt wird.

1. Führe den folgenden Befehl aus, um die Einstellung `IOT_HUB_CONNECTION_STRING` in den Anwendungseinstellungen der Functions-App festzulegen:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Ersetze `<functions_app_name>` durch den Namen, den du für deine Functions-App verwendet hast.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Wiederhole den obigen Schritt, lege aber den Wert von `REGISTRY_MANAGER_CONNECTION_STRING` auf den entsprechenden Wert aus deiner `local.settings.json` Datei fest.

Wenn du diese Befehle ausführst, wird außerdem eine Liste aller Anwendungseinstellungen für die Functions-App ausgegeben. Damit kannst du überprüfen, ob deine Werte richtig festgelegt wurden.

> 💁 Du wirst sehen, dass für `AzureWebJobsStorage`. In deiner `local.settings.json` Datei war dieser Wert so festgelegt, dass der lokale Speicherkonto-Emulator verwendet wird. Beim Erstellen der Functions-App hast du das Speicherkonto als Parameter angegeben. Dadurch wird dieser Wert automatisch für diese Einstellung festgelegt.

### Aufgabe – deine Functions-App in der Cloud bereitstellen

Da die Functions-App jetzt bereit ist, kann dein Code bereitgestellt werden.

1. Führe im VS Code-Terminal den folgenden Befehl aus, um deine Functions-App zu veröffentlichen:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Ersetze `<functions_app_name>` durch den Namen, den du für deine Functions-App verwendet hast.

Der Code wird paketiert und an die Functions-App gesendet, wo er bereitgestellt und gestartet wird. Es werden zahlreiche Konsolenausgaben angezeigt, die mit einer Bestätigung der Bereitstellung und einer Liste der bereitgestellten Funktionen enden. In diesem Fall enthält die Liste nur den Trigger.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Stelle sicher, dass dein IoT-Gerät läuft. Ändere die Feuchtigkeit, indem du die Bodenfeuchtigkeit anpasst oder den Sensor in die Erde hinein- und wieder herausbewegst. Du wirst sehen, wie sich das Relais ein- und ausschaltet, wenn sich die Bodenfeuchtigkeit ändert.

---

## 🚀 Herausforderung

In der vorherigen Lektion hast du die Zeitsteuerung für das Relais geregelt, indem du während des Einschaltens des Relais und kurz nach dem Ausschalten MQTT-Nachrichten abbestellt hast. Diese Methode kannst du hier nicht verwenden – du kannst deinen IoT Hub-Trigger nicht abbestellen.

Überlege dir verschiedene Möglichkeiten, wie du das in deiner Functions-App handhaben könntest.

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Wiederholung und Selbststudium

* Informiere dich auf der Seite über serverloses Computing: [Serverloses Computing auf Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Lies im Azure-Blogbeitrag über den Einsatz von Serverless in Azure und weitere Beispiele: [Go serverless for your IoT needs](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Erfahre mehr über Azure Functions auf dem [Azure Functions YouTube-Kanal](https://www.youtube.com/c/AzureFunctions)

## Aufgabe

[Manuelle Relaissteuerung hinzufügen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
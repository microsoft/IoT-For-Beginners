# Virtueller Einplatinencomputer

Anstatt ein IoT-Gerät zusammen mit Sensoren und Aktoren zu kaufen, kannst du deinen Computer verwenden, um IoT-Hardware zu simulieren. Das [CounterFit-Projekt](https://github.com/CounterFit-IoT/CounterFit) ermöglicht es dir, lokal eine App auszuführen, die IoT-Hardware wie Sensoren und Aktoren simuliert, und über lokalen Python-Code auf die Sensoren und Aktoren zuzugreifen. Der Code wird auf dieselbe Weise geschrieben wie der Code, den du auf einem Raspberry Pi mit physischer Hardware schreiben würdest.

## Einrichtung

Um CounterFit zu verwenden, musst du einige kostenlose Softwareprogramme auf deinem Computer installieren.

### Aufgabe

Installiere die erforderliche Software.

1. Installiere Python. Eine Anleitung zur Installation der neuesten Version von Python findest du auf der [Python-Downloadseite](https://www.python.org/downloads/) Installationsanweisungen für die neueste Version von Python.

1. Installiere Visual Studio Code (VS Code). Dies ist der Editor, mit dem du den Code für dein virtuelles Gerät in Python schreiben wirst. Eine Anleitung zur Installation von VS Code findest du in der [VS-Code-Dokumentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) Anweisungen zur Installation dieser Erweiterung in VS Code.

    > 💁 Du kannst für diese Lektionen jede beliebige Python-IDE oder jeden beliebigen Editor verwenden, wenn du ein bevorzugtes Werkzeug hast. Die Anleitungen in den Lektionen beziehen sich jedoch auf VS Code.

1. Installiere die VS-Code-Erweiterung Pylance. Diese Erweiterung für VS Code bietet Unterstützung für die Programmiersprache Python. Eine Anleitung zur Installation dieser Erweiterung in VS Code findest du in der [Dokumentation zur Pylance-Erweiterung](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Anweisungen zur Installation dieser Erweiterung in VS Code.

Die Anleitungen zur Installation und Konfiguration der CounterFit-App erhältst du zum passenden Zeitpunkt in den Aufgabenstellungen, da sie für jedes Projekt einzeln installiert wird.

## Hello World

Beim Einstieg in eine neue Programmiersprache oder Technologie ist es Tradition, eine „Hello World“-Anwendung zu erstellen – eine kleine Anwendung, die beispielsweise den Text `"Hello World"` ausgibt, um zu zeigen, dass alle Werkzeuge korrekt konfiguriert sind.

Mit der Hello-World-App für die virtuelle IoT-Hardware stellst du sicher, dass Python und Visual Studio Code korrekt installiert sind. Außerdem wird eine Verbindung zu CounterFit für die virtuellen IoT-Sensoren und -Aktoren hergestellt. Die App verwendet keine Hardware, sondern stellt nur eine Verbindung her, um zu überprüfen, ob alles funktioniert.

Diese App befindet sich in einem Ordner namens `nightlight`, und sie wird in späteren Teilen dieser Aufgabe mit anderem Code wiederverwendet, um die Nachtlicht-App zu erstellen.

### Eine virtuelle Python-Umgebung konfigurieren

Eine der leistungsstarken Funktionen von Python ist die Möglichkeit, [Pip-Pakete](https://pypi.org) zu installieren. Das sind Codepakete, die von anderen Personen geschrieben und im Internet veröffentlicht wurden. Du kannst ein Pip-Paket mit einem einzigen Befehl auf deinem Computer installieren und es anschließend in deinem Code verwenden. Mit Pip installierst du ein Paket, um mit CounterFit zu kommunizieren.

Standardmäßig ist ein Paket nach der Installation überall auf deinem Computer verfügbar. Das kann zu Problemen mit Paketversionen führen – beispielsweise, wenn eine Anwendung von einer Version eines Pakets abhängt, die nicht mehr funktioniert, nachdem du für eine andere Anwendung eine neue Version installiert hast. Um dieses Problem zu umgehen, kannst du eine [virtuelle Python-Umgebung](https://docs.python.org/3/library/venv.html)verwenden. Dabei handelt es sich im Wesentlichen um eine Kopie von Python in einem eigenen Ordner. Wenn du Pip-Pakete installierst, werden sie nur in diesem Ordner abgelegt.

> 💁 Wenn du einen Raspberry Pi verwendest, hast du auf diesem Gerät keine virtuelle Umgebung zur Verwaltung der Pip-Pakete eingerichtet. Stattdessen verwendest du globale Pakete, da die Grove-Pakete vom Installationsskript global installiert werden.

#### Aufgabe – eine virtuelle Python-Umgebung konfigurieren

Konfiguriere eine virtuelle Python-Umgebung und installiere die Pip-Pakete für CounterFit.

1. Führe in deinem Terminal oder in der Befehlszeile an einem Ort deiner Wahl den folgenden Befehl aus, um ein neues Verzeichnis zu erstellen und dorthin zu wechseln:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Führe nun den folgenden Befehl aus, um im Ordner `.venv` eine virtuelle Umgebung zu erstellen

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du musst ausdrücklich `python3` aufrufen, um die virtuelle Umgebung zu erstellen. So stellst du sicher, dass sie mit Python 3 erstellt wird, falls zusätzlich Python 2 installiert ist (neueste Version). Falls Python2 installiert ist und du `python` aufrufst, wird Python 2 statt Python 3 verwendet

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

            > Wenn eine Fehlermeldung erscheint, dass die Ausführung von Skripts auf diesem System deaktiviert ist, musst du die Skriptausführung aktivieren, indem du eine geeignete Ausführungsrichtlinie festlegst. Starte dazu PowerShell als Administrator und führe anschließend den folgenden Befehl aus:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Gib `Y` ein, wenn du zur Bestätigung aufgefordert wirst. Starte PowerShell danach erneut und versuche es noch einmal.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Diese Befehle müssen am selben Ort ausgeführt werden, an dem du den Befehl zum Erstellen der virtuellen Umgebung ausgeführt hast. Du musst nie in den Ordner `.venv` wechseln. Führe den Aktivierungsbefehl sowie alle Befehle zum Installieren von Paketen oder Ausführen von Code immer in dem Ordner aus, in dem du die virtuelle Umgebung erstellt hast.

1. Sobald die virtuelle Umgebung aktiviert ist, führt der Standardbefehl `python` die Version von Python aus, mit der die virtuelle Umgebung erstellt wurde. Führe den folgenden Befehl aus, um die Version abzurufen:

    ```sh
    python --version
    ```

    Die Ausgabe sollte Folgendes enthalten:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Deine Python-Version kann abweichen – solange es Version 3.6 oder höher ist, ist alles in Ordnung. Falls nicht, lösche diesen Ordner, installiere eine neuere Version von Python und versuche es erneut.

1. Führe die folgenden Befehle aus, um die Pip-Pakete für CounterFit zu installieren. Diese Pakete umfassen die CounterFit-App sowie Schnittstellen für Grove-Hardware. Mit diesen Schnittstellen kannst du Code so schreiben, als würdest du mit physischen Sensoren und Aktoren aus dem Grove-Ökosystem programmieren, die jedoch mit virtuellen IoT-Geräten verbunden sind.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Diese Pip-Pakete werden nur in der virtuellen Umgebung installiert und sind außerhalb dieser Umgebung nicht verfügbar.

### Code schreiben

Sobald die virtuelle Python-Umgebung bereit ist, kannst du den Code für die „Hello World“-Anwendung schreiben

#### Aufgabe – Code schreiben

Erstelle eine Python-Anwendung, die `"Hello World"` in der Konsole ausgibt.

1. Führe in deinem Terminal oder in der Befehlszeile innerhalb der virtuellen Umgebung den folgenden Befehl aus, um eine Python-Datei namens `app.py`:

    * Unter Windows führe Folgendes aus:

        ```cmd
        type nul > app.py
        ```

    * Unter macOS oder Linux führe Folgendes aus:

        ```cmd
        touch app.py
        ```

1. Öffne den aktuellen Ordner in VS Code:

    ```sh
    code .
    ```

    > 💁 Wenn dein Terminal `command not found` zurückgibt, bedeutet das unter macOS, dass VS Code nicht zu deinem PATH hinzugefügt wurde. Du kannst VS Code zu deinem PATH hinzufügen, indem du die Anweisungen im Abschnitt [„Über die Befehlszeile starten“ der VS-Code-Dokumentation](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) befolgst und anschließend den Befehl ausführst. Unter Windows und Linux wird VS Code standardmäßig zu deinem PATH hinzugefügt.

1. Beim Start von VS Code wird die virtuelle Python-Umgebung aktiviert. Die ausgewählte virtuelle Umgebung wird in der Statusleiste am unteren Rand angezeigt:

    ![VS Code mit der ausgewählten virtuellen Umgebung](../../../../../translated_images/de/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Wenn das VS-Code-Terminal bereits läuft, wenn VS Code gestartet wird, ist die virtuelle Umgebung darin nicht aktiviert. Am einfachsten beendest du das Terminal über die Schaltfläche **Aktive Terminalinstanz beenden** :

    ![Schaltfläche „Aktive Terminalinstanz beenden“ in VS Code](../../../../../translated_images/de/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Du erkennst, ob die virtuelle Umgebung im Terminal aktiviert ist, daran, dass ihr Name am Anfang der Terminal-Eingabeaufforderung steht. Zum Beispiel könnte dort Folgendes stehen:

    ```sh
    (.venv) ➜  nightlight
    ```

    Wenn `.venv` nicht als Präfix in der Eingabeaufforderung steht, ist die virtuelle Umgebung im Terminal nicht aktiv.

1. Öffne ein neues VS-Code-Terminal, indem du *Terminal –> Neues Terminal auswählst oder `` CTRL+` ``drückst. Das neue Terminal lädt die virtuelle Umgebung, und der Aktivierungsbefehl wird im Terminal angezeigt. Auch der Name der virtuellen Umgebung erscheint in der Eingabeaufforderung (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Öffne die Datei `app.py` im VS-Code-Explorer und füge den folgenden Code hinzu:

    ```python
    print('Hello World!')
    ```

    Die Funktion `print` gibt alles, was ihr übergeben wird, in der Konsole aus.

1. Führe im VS-Code-Terminal den folgenden Befehl aus, um deine Python-App zu starten:

    ```sh
    python app.py
    ```

    Die Ausgabe enthält Folgendes:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Dein „Hello World“-Programm war erfolgreich!

### Die „Hardware“ verbinden

Als zweiten Schritt von „Hello World“ führst du die CounterFit-App aus und verbindest deinen Code mit ihr. Dies entspricht virtuell dem Anschließen von IoT-Hardware an ein Entwicklungsboard.

#### Aufgabe – die „Hardware“ verbinden

1. Starte die CounterFit-App über das VS-Code-Terminal mit dem folgenden Befehl:

    ```sh
    counterfit
    ```

    Die App wird gestartet und in deinem Webbrowser geöffnet:

    ![The Counter Fit app running in a browser](../../../../../translated_images/de/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Füge den folgenden Code am Anfang von `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Dieser Code importiert die Klasse `CounterFitConnection` aus dem Modul `counterfit_connection` , das aus dem zuvor installierten Pip-Paket stammt. Anschließend wird eine Verbindung zur CounterFit-App hergestellt, die unter `counterfit-connection` läuft. Dabei handelt es sich um eine IP-Adresse, über die du immer auf deinen lokalen Computer zugreifen kannst `127.0.0.1`, also eine IP-Adresse (oft bezeichnet als *localhost*), und zwar über Port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Du musst ein neues VS-Code-Terminal öffnen, indem du die Schaltfläche **Neues integriertes Terminal erstellen** auswählst. Das ist nötig, weil die CounterFit-App im aktuellen Terminal läuft.

    ![Schaltfläche „Neues integriertes Terminal erstellen“ in VS Code](../../../../../translated_images/de/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Führe in diesem neuen Terminal wie zuvor die Datei `app.py` aus. Der Status von CounterFit ändert sich zu **Verbunden** und die LED leuchtet auf.

    ![CounterFit mit angezeigter Verbindung](../../../../../translated_images/de/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Diesen Code findest du im Ordner [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Die Verbindung zur Hardware war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
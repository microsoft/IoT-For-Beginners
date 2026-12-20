# Wio Terminal

Das [Wio Terminal von Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ist ein Arduino-kompatibler Mikrocontroller mit integriertem WLAN sowie einigen Sensoren und Aktoren und Anschlüssen zum Hinzufügen weiterer Sensoren und Aktoren über ein Hardware-Ökosystem namens [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Ein Wio Terminal von Seeed Studios](../../../../../translated_images/de/wio-terminal.b8299ee16587db9a.webp)

## Einrichtung

Um dein Wio Terminal zu verwenden, musst du einige kostenlose Softwareprogramme auf deinem Computer installieren. Außerdem musst du die Firmware des Wio Terminal aktualisieren, bevor du es mit dem WLAN verbinden kannst.

### Aufgabe – Einrichtung

Installiere die erforderliche Software und aktualisiere die Firmware.

1. Installiere Visual Studio Code (VS Code). Dies ist der Editor, mit dem du deinen Gerätecode in C/C++ schreiben wirst. Eine Anleitung zur Installation von VS Code findest du in der [VS-Code-Dokumentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Eine weitere beliebte IDE für die Arduino-Entwicklung ist die [Arduino IDE](https://www.arduino.cc/en/software). Wenn du mit diesem Tool bereits vertraut bist, kannst du es anstelle von VS Code und PlatformIO verwenden. Die Anleitungen in den Lektionen beziehen sich jedoch auf die Verwendung von VS Code.

1. Installiere die VS-Code-Erweiterung PlatformIO. Diese Erweiterung für VS Code unterstützt die Programmierung von Mikrocontrollern in C/C++. Eine Anleitung zur Installation dieser Erweiterung in VS Code findest du in der [Dokumentation zur PlatformIO-Erweiterung](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . Diese Erweiterung benötigt die Microsoft-C/C++-Erweiterung, um mit C- und C++-Code zu funktionieren. Die C/C++-Erweiterung wird bei der Installation von PlatformIO automatisch mitinstalliert.

1. Verbinde dein Wio Terminal mit deinem Computer. Das Wio Terminal hat an der Unterseite einen USB-C-Anschluss, der mit einem USB-Anschluss deines Computers verbunden werden muss. Zum Wio Terminal gehört ein USB-C-auf-USB-A-Kabel. Wenn dein Computer jedoch nur USB-C-Anschlüsse hat, benötigst du entweder ein USB-C-Kabel oder einen USB-A-auf-USB-C-Adapter.

1. Folge den Anweisungen in der [Dokumentation „WiFi Overview“ im Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) , um dein Wio Terminal einzurichten und die Firmware zu aktualisieren.

## Hallo Welt

Wenn man mit einer neuen Programmiersprache oder Technologie anfängt, ist es üblich, eine „Hallo Welt“-Anwendung zu erstellen – eine kleine Anwendung, die beispielsweise den Text `"Hello World"` ausgibt, um zu zeigen, dass alle Tools korrekt eingerichtet sind.

Mit der Hallo-Welt-App für das Wio Terminal kannst du überprüfen, ob Visual Studio Code korrekt mit PlatformIO installiert und für die Mikrocontroller-Entwicklung eingerichtet ist.

### Ein PlatformIO-Projekt erstellen

Der erste Schritt besteht darin, mit PlatformIO ein neues Projekt zu erstellen, das für das Wio Terminal konfiguriert ist.

#### Aufgabe – ein PlatformIO-Projekt erstellen

Erstelle das PlatformIO-Projekt.

1. Verbinde das Wio Terminal mit deinem Computer

1. Starte VS Code

1. Das PlatformIO-Symbol befindet sich in der Seitenleiste:

    ![Die PlatformIO-Menüoption](../../../../../translated_images/de/vscode-platformio-menu.297be26b9733e5c4.webp)

    Wähle diesen Menüpunkt und anschließend *PIO Home –> Öffnen*

    ![Die PlatformIO-Option „Open“](../../../../../translated_images/de/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Wähle auf dem Willkommensbildschirm die Schaltfläche **+ New Project** aus

    ![Die Schaltfläche „New Project“](../../../../../translated_images/de/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfiguriere das Projekt im *Projektassistenten*:

    1. Gib deinem Projekt einen Namen `nightlight`

    1. Gib im Dropdown-Menü *Board* ein, um die Boards zu filtern, und wähle `WIO` aus *Seeeduino Wio Terminal*

    1. Lass *Framework* auf *Arduino*

    1. Lass das Kontrollkästchen *Use default location* entweder aktiviert oder deaktiviere es und wähle einen Speicherort für dein Projekt aus

    1. Wähle die Schaltfläche **Finish** aus

    ![Der fertiggestellte Projektassistent](../../../../../translated_images/de/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO lädt die benötigten Komponenten herunter, um Code für das Wio Terminal zu kompilieren, und erstellt dein Projekt. Das kann einige Minuten dauern.

### Das PlatformIO-Projekt untersuchen

Im VS-Code-Explorer werden verschiedene Dateien und Ordner angezeigt, die vom PlatformIO-Assistenten erstellt wurden.

#### Ordner

* `.pio` – dieser Ordner enthält temporäre Daten, die PlatformIO benötigt, etwa Bibliotheken oder kompilierten Code. Er wird bei Bedarf automatisch neu erstellt, wenn er gelöscht wird. Wenn du dein Projekt auf Websites wie GitHub teilst, musst du ihn nicht in die Versionsverwaltung aufnehmen.
* `.vscode` – dieser Ordner enthält die von PlatformIO und VS Code verwendete Konfiguration. Er wird bei Bedarf automatisch neu erstellt, wenn er gelöscht wird. Wenn du dein Projekt auf Websites wie GitHub teilst, musst du ihn nicht in die Versionsverwaltung aufnehmen.
* `include` – dieser Ordner ist für externe Headerdateien vorgesehen, die du benötigst, wenn du deinem Code zusätzliche Bibliotheken hinzufügst. In keiner dieser Lektionen wirst du diesen Ordner verwenden.
* `lib` – dieser Ordner ist für externe Bibliotheken vorgesehen, die du in deinem Code aufrufen möchtest. In keiner dieser Lektionen wirst du diesen Ordner verwenden.
* `src` – dieser Ordner enthält den Hauptquellcode deiner Anwendung. Zu Beginn enthält er eine einzelne Datei – `main.cpp`.
* `test` – in diesem Ordner kannst du Unit-Tests für deinen Code ablegen

#### Dateien

* `main.cpp` – diese Datei im Ordner `src` enthält den Einstiegspunkt deiner Anwendung. Öffne die Datei. Sie enthält den folgenden Code:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Wenn das Gerät startet, führt das Arduino-Framework einmal die Funktion `setup` aus und anschließend wiederholt die Funktion `loop` , bis das Gerät ausgeschaltet wird.

* `.gitignore` – diese Datei enthält eine Liste der Dateien und Verzeichnisse, die bei der Aufnahme deines Codes in die Git-Versionsverwaltung ignoriert werden sollen, etwa beim Hochladen in ein Repository auf GitHub.

* `platformio.ini` – diese Datei enthält die Konfiguration für dein Gerät und deine App. Öffne die Datei. Sie enthält den folgenden Code:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Der `[env:seeed_wio_terminal]` Abschnitt enthält die Konfiguration für das Wio Terminal. Du kannst mehrere `env` Abschnitte verwenden, damit dein Code für mehrere Boards kompiliert werden kann.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` legt die vom Wio Terminal verwendete Hardware fest (einen Mikrocontroller auf ATSAMD51-Basis)
  * `board = seeed_wio_terminal` legt den Typ des Mikrocontroller-Boards fest (das Wio Terminal)
  * `framework = arduino` legt fest, dass dieses Projekt das Arduino-Framework verwendet.

### Die Hallo-Welt-App schreiben

Jetzt kannst du die Hallo-Welt-App schreiben.

#### Aufgabe – die Hallo-Welt-App schreiben

Schreibe die Hallo-Welt-App.

1. Öffne die Datei `main.cpp` in VS Code

1. Ändere den Code so, dass er dem folgenden entspricht:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    Die Funktion `setup` initialisiert eine Verbindung zum seriellen Anschluss – in diesem Fall zum USB-Anschluss, über den das Wio Terminal mit deinem Computer verbunden ist. Der Parameter `9600` gibt die [Baudrate](https://wikipedia.org/wiki/Symbol_rate) (auch Symbolrate genannt,)oder die Geschwindigkeit an, mit der Daten über den seriellen Anschluss in Bit pro Sekunde übertragen werden. Diese Einstellung bedeutet, dass 9.600 Bit (0en und 1en) pro Sekunde übertragen werden. Anschließend wartet die Funktion, bis der serielle Anschluss bereit ist.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Versetze dein Wio Terminal in den Upload-Modus. Das musst du jedes Mal tun, wenn du neuen Code auf das Gerät hochlädst:

    1. Ziehe den Netzschalter zweimal schnell nach unten – er springt jedes Mal wieder in die Einschaltposition zurück.

    1. Prüfe die blaue Status-LED rechts neben dem USB-Anschluss. Sie sollte pulsieren.
    
    [![Ein Video, das zeigt, wie du das Wio Terminal in den Upload-Modus versetzt](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Klicke oben auf das Bild, um ein Video zu sehen, das dies zeigt.

1. Erstelle und lade den Code auf das Wio Terminal hoch

    1. Öffne die VS-Code-Befehlspalette

    1. Gib `PlatformIO Upload` ein, um nach der Upload-Option zu suchen, und wähle *PlatformIO: Upload*

        ![Die PlatformIO-Upload-Option in der Befehlspalette](../../../../../translated_images/de/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO erstellt bei Bedarf automatisch den Build des Codes, bevor der Upload erfolgt.

    1. Der Code wird kompiliert und auf das Wio Terminal hochgeladen

        > 💁 Wenn du macOS verwendest, wird eine Meldung über *DISK NOT EJECTED PROPERLY* angezeigt. Das liegt daran, dass das Wio Terminal während des Flash-Vorgangs als Laufwerk eingebunden wird und die Verbindung getrennt wird, wenn der kompilierte Code auf das Gerät geschrieben wird. Du kannst diese Meldung ignorieren.

    ⚠️ Wenn beim Upload Fehler auftreten, dass der Upload-Anschluss nicht verfügbar ist, überprüfe zuerst, ob das Wio Terminal mit deinem Computer verbunden und mit dem Schalter links neben dem Bildschirm eingeschaltet ist und sich im Upload-Modus befindet. Das grüne Licht an der Unterseite sollte leuchten und das blaue Licht pulsieren. Wenn der Fehler weiterhin auftritt, ziehe den Ein/Aus-Schalter erneut zweimal schnell nach unten, um das Wio Terminal zwangsweise in den Upload-Modus zu versetzen, und versuche den Upload erneut.

PlatformIO verfügt über einen seriellen Monitor, mit dem Daten überwacht werden können, die über das USB-Kabel vom Wio Terminal gesendet werden. So kannst du die von dem Befehl `Serial.println("Hello World");` gesendeten Daten überwachen.

1. Öffne die VS-Code-Befehlspalette

1. Gib `PlatformIO Serial` ein, um nach der Option „Serial Monitor“ zu suchen, und wähle *PlatformIO: Serial Monitor*

    ![Die PlatformIO-Option „Serial Monitor“ in der Befehlspalette](../../../../../translated_images/de/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Es wird ein neues Terminal geöffnet, und die über den seriellen Anschluss gesendeten Daten werden darin angezeigt:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` wird alle 5 Sekunden im seriellen Monitor ausgegeben.

> 💁 Diesen Code findest du im Ordner [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Dein „Hallo Welt“-Programm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
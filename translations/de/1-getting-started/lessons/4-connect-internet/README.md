# Verbinde dein Gerät mit dem Internet

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-4.7344e074ea68fa54.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzusehen.

Diese Lektion wurde im Rahmen der [Hello IoT-Reihe](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) des [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)unterrichtet. Die Lektion wurde als zwei Videos angeboten – eine einstündige Lektion und eine einstündige Fragestunde, in der einzelne Teile der Lektion vertieft und Fragen beantwortet wurden.

[![Lektion 4: Verbinde dein Gerät mit dem Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lektion 4: Verbinde dein Gerät mit dem Internet – Fragestunde](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klicke auf die Bilder oben, um die Videos anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Einführung

Das **I** in IoT steht für **Internet** – die Cloud-Konnektivität und -Dienste, die viele Funktionen von IoT-Geräten ermöglichen: vom Erfassen von Messwerten der mit dem Gerät verbundenen Sensoren bis zum Senden von Nachrichten zur Steuerung der Aktoren. IoT-Geräte verbinden sich in der Regel über ein standardisiertes Kommunikationsprotokoll mit einem einzelnen IoT-Clouddienst. Dieser Dienst ist wiederum mit dem Rest deiner IoT-Anwendung verbunden – von KI-Diensten, die auf Grundlage deiner Daten intelligente Entscheidungen treffen, bis hin zu Web-Apps zur Steuerung oder Berichterstellung.

> 🎓 Daten, die von Sensoren erfasst und an die Cloud gesendet werden, nennt man Telemetriedaten.

IoT-Geräte können Nachrichten aus der Cloud empfangen. Oft enthalten die Nachrichten Befehle – also Anweisungen, eine Aktion auszuführen, entweder intern (zum Beispiel einen Neustart oder ein Firmware-Update)oder mithilfe eines Aktors (zum Beispiel zum Einschalten eines Lichts).

In dieser Lektion lernst du einige Kommunikationsprotokolle kennen, mit denen IoT-Geräte eine Verbindung zur Cloud herstellen können, sowie die Arten von Daten, die sie senden oder empfangen können. Außerdem probierst du beides praktisch aus: Du fügst deiner Nachtleuchte eine Internetsteuerung hinzu und verlegst die Steuerungslogik der LED in lokal ausgeführten „Server“-Code.

In dieser Lektion behandeln wir:

* [Kommunikationsprotokolle](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Befehle](#commands)

## Kommunikationsprotokolle

IoT-Geräte verwenden verschiedene beliebte Kommunikationsprotokolle, um mit dem Internet zu kommunizieren. Die beliebtesten basieren auf Publish-/Subscribe-Nachrichten über eine Art Broker. Die IoT-Geräte verbinden sich mit dem Broker, veröffentlichen Telemetriedaten und abonnieren Befehle. Auch die Clouddienste verbinden sich mit dem Broker, abonnieren alle Telemetrienachrichten und veröffentlichen Befehle entweder für bestimmte Geräte oder für Gerätegruppen.

![IoT-Geräte verbinden sich mit einem Broker, veröffentlichen Telemetriedaten und abonnieren Befehle. Clouddienste verbinden sich mit dem Broker, abonnieren alle Telemetriedaten und senden Befehle an bestimmte Geräte.](../../../../../translated_images/de/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT ist das beliebteste Kommunikationsprotokoll für IoT-Geräte und wird in dieser Lektion behandelt. Zu den weiteren Protokollen gehören AMQP und HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) ist ein leichtgewichtiges Messaging-Protokoll mit offenem Standard, über das Nachrichten zwischen Geräten gesendet werden können. Es wurde 1999 zur Überwachung von Ölpipelines entwickelt und 15 Jahre später von IBM als offener Standard veröffentlicht.

MQTT verwendet einen einzelnen Broker und mehrere Clients. Alle Clients verbinden sich mit dem Broker, der Nachrichten an die jeweiligen Clients weiterleitet. Nachrichten werden anhand benannter Topics weitergeleitet, anstatt direkt an einen einzelnen Client gesendet zu werden. Ein Client kann Nachrichten auf einem Topic veröffentlichen; alle Clients, die dieses Topic abonniert haben, empfangen die Nachricht.

![Ein IoT-Gerät veröffentlicht Telemetriedaten auf dem /Telemetrie-Topic, und der Clouddienst abonniert dieses Topic](../../../../../translated_images/de/mqtt.cbf7f21d9adc3e17.webp)

✅ Recherchiere: Wie kannst du sicherstellen, dass dein MQTT-Broker alle Nachrichten verarbeiten kann, wenn du viele IoT-Geräte hast?

### Verbinde dein IoT-Gerät mit MQTT

Der erste Schritt, um deiner Nachtleuchte eine Internetsteuerung hinzuzufügen, besteht darin, sie mit einem MQTT-Broker zu verbinden.

#### Aufgabe

Verbinde dein Gerät mit einem MQTT-Broker.

In diesem Teil der Lektion verbindest du deine IoT-Nachtleuchte mit dem Internet, damit sie aus der Ferne gesteuert werden kann. Später in dieser Lektion sendet dein IoT-Gerät über MQTT eine Telemetrienachricht mit dem Helligkeitswert an einen öffentlichen MQTT-Broker. Anschließend wird sie von Server-Code verarbeitet, den du schreiben wirst. Dieser Code prüft den Helligkeitswert und sendet eine Befehlsnachricht an das Gerät zurück, in der es angewiesen wird, die LED ein- oder auszuschalten.

Ein praktischer Anwendungsfall für einen solchen Aufbau wäre, Daten von mehreren Lichtsensoren zu erfassen, bevor entschieden wird, ob das Licht an einem Ort mit vielen Lampen, beispielsweise in einem Stadion, eingeschaltet werden soll. So ließe sich verhindern, dass das Licht eingeschaltet wird, wenn nur ein Sensor durch Wolken oder einen Vogel verdeckt ist, während die anderen Sensoren genügend Licht erfassen.

✅ In welchen anderen Situationen müssten Daten mehrerer Sensoren ausgewertet werden, bevor Befehle gesendet werden?

Anstatt im Rahmen dieser Aufgabe einen MQTT-Broker aufwendig selbst einzurichten, kannst du einen öffentlichen Testserver verwenden, auf dem [Eclipse Mosquitto](https://www.mosquitto.org), ein Open-Source-MQTT-Broker, läuft. Dieser Testbroker ist öffentlich unter [test.mosquitto.org](https://test.mosquitto.org)verfügbar und erfordert keine Kontoerstellung. Damit eignet er sich hervorragend zum Testen von MQTT-Clients und -Servern.

> 💁 Dieser Testbroker ist öffentlich und nicht sicher. Jeder könnte mithören, was du veröffentlichst. Deshalb solltest du keine Daten verwenden, die vertraulich bleiben müssen

![Ein Ablaufdiagramm zur Aufgabe: Helligkeitswerte werden ausgelesen und überprüft, anschließend wird die LED angesteuert](../../../../../translated_images/de/assignment-1-internet-flow.3256feab5f052fd2.webp)

Folge dem passenden Schritt unten, um dein Gerät mit dem MQTT-Broker zu verbinden:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-mqtt.md)

### MQTT genauer betrachtet

Topics können hierarchisch aufgebaut sein, und Clients können mithilfe von Platzhaltern verschiedene Ebenen der Hierarchie abonnieren. Beispielsweise kannst du Temperaturtelemetrienachrichten an das `/telemetry/temperature` Topic und Feuchtigkeitsnachrichten an das `/telemetry/humidity` Topic senden und dann in deiner Cloud-App das `/telemetry/*` Topic abonnieren, um sowohl die Temperatur- als auch die Feuchtigkeitsnachrichten zu empfangen.

Nachrichten können mit einer Dienstgüte (QoS)gesendet werden, die festlegt, wie zuverlässig der Empfang der Nachricht garantiert wird.

* Höchstens einmal – die Nachricht wird nur einmal gesendet; Client und Broker unternehmen keine weiteren Schritte, um den Empfang zu bestätigen (Senden und vergessen).
* Mindestens einmal – der Absender sendet die Nachricht wiederholt, bis er eine Empfangsbestätigung erhält (Bestätigte Zustellung).
* Genau einmal – Absender und Empfänger führen einen zweistufigen Handshake durch, um sicherzustellen, dass nur eine Kopie der Nachricht empfangen wird (Garantierte Zustellung).

✅ In welchen Situationen wäre eine Nachricht mit garantierter Zustellung erforderlich, statt einer Nachricht nach dem Prinzip „Senden und vergessen“?

Obwohl der Name Message Queueing (den ausgeschriebenen Namen von MQTT)enthält, unterstützt das Protokoll tatsächlich keine Nachrichtenwarteschlangen. Das bedeutet: Wenn ein Client die Verbindung trennt und später wiederherstellt, empfängt er keine Nachrichten, die während der Unterbrechung gesendet wurden – ausgenommen Nachrichten, deren Verarbeitung er mithilfe des QoS-Verfahrens bereits begonnen hatte. Nachrichten können mit einem Retain-Flag versehen werden. Ist dieses Flag gesetzt, speichert der MQTT-Broker die zuletzt auf einem Topic gesendete Nachricht mit diesem Flag und sendet sie an alle Clients, die das Topic später abonnieren. Auf diese Weise erhalten die Clients immer die neueste Nachricht.

MQTT unterstützt auch eine Keep-Alive-Funktion, die bei längeren Pausen zwischen Nachrichten prüft, ob die Verbindung noch aktiv ist.

> 🦟 [Mosquitto von der Eclipse Foundation](https://mosquitto.org) bietet einen kostenlosen MQTT-Broker, den du selbst betreiben kannst, um mit MQTT zu experimentieren. Außerdem gibt es einen öffentlichen MQTT-Broker zum Testen deines Codes unter [test.mosquitto.org](https://test.mosquitto.org).

MQTT-Verbindungen können öffentlich und offen sein oder mithilfe von Benutzernamen und Kennwörtern oder Zertifikaten verschlüsselt und gesichert werden.

> 💁 MQTT kommuniziert über TCP/IP, dasselbe zugrunde liegende Netzwerkprotokoll wie HTTP, aber über einen anderen Port. Du kannst MQTT auch über WebSockets verwenden, um mit Web-Apps in einem Browser zu kommunizieren oder in Situationen, in denen Firewalls oder andere Netzwerkregeln standardmäßige MQTT-Verbindungen blockieren.

## Telemetrie

Das Wort Telemetrie stammt von griechischen Wortwurzeln ab und bedeutet, aus der Ferne zu messen. Telemetrie bezeichnet das Erfassen von Sensordaten und deren Übermittlung an die Cloud.

> 💁 Eines der ersten Telemetriegeräte wurde 1874 in Frankreich erfunden. Es übermittelte Wetterdaten und die Schneehöhe in Echtzeit vom Mont Blanc nach Paris. Da es damals noch keine drahtlosen Technologien gab, wurden physische Kabel verwendet.

Sehen wir uns noch einmal das Beispiel des intelligenten Thermostats aus Lektion 1 an.

![Ein mit dem Internet verbundener Thermostat mit mehreren Raumsensoren](../../../../../translated_images/de/telemetry.21e5d8b97649d2eb.webp)

Der Thermostat besitzt Temperatursensoren zur Erfassung von Telemetriedaten. Wahrscheinlich verfügt er über einen eingebauten Temperatursensor und kann über ein drahtloses Protokoll wie [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

verbunden sein. Ein Beispiel für die Telemetriedaten, die er senden würde:

| Name | Wert | Beschreibung |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Die Temperatur, die vom eingebauten Temperatursensor des Thermostats gemessen wurde |
| `livingroom_temperature` | 19 °C | Die Temperatur, die von einem entfernten Temperatursensor gemessen wurde, der benannt wurde `livingroom` um den Raum zu kennzeichnen, in dem er sich befindet |
| `bedroom_temperature` | 21 °C | Die Temperatur, die von einem entfernten Temperatursensor gemessen wurde, der benannt wurde `bedroom` um den Raum zu kennzeichnen, in dem er sich befindet |

Der Clouddienst kann diese Telemetriedaten anschließend nutzen, um zu entscheiden, welche Befehle zur Steuerung der Heizung gesendet werden sollen.

### Telemetriedaten von deinem IoT-Gerät senden

Der nächste Schritt, um deiner Nachtleuchte eine Internetsteuerung hinzuzufügen, besteht darin, die Telemetriedaten zum Helligkeitswert auf einem Telemetrie-Topic an den MQTT-Broker zu senden.

#### Aufgabe – Telemetriedaten von deinem IoT-Gerät senden

Sende Telemetriedaten zum Helligkeitswert an den MQTT-Broker.

Daten werden als JSON codiert – die Abkürzung steht für JavaScript Object Notation. Dabei handelt es sich um einen Standard zum Codieren von Daten in Textform mithilfe von Schlüssel-/Wert-Paaren.

✅ Wenn du JSON noch nicht kennst, erfährst du mehr darüber in der [Dokumentation auf JSON.org](https://www.json.org/).

Folge dem passenden Schritt unten, um Telemetriedaten von deinem Gerät an den MQTT-Broker zu senden:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-telemetry.md)

### Telemetriedaten vom MQTT-Broker empfangen

Es bringt nichts, Telemetriedaten zu senden, wenn am anderen Ende niemand darauf wartet. Die Telemetriedaten zum Helligkeitswert müssen von etwas empfangen und verarbeitet werden. Solcher „Server“-Code wird im Rahmen einer größeren IoT-Anwendung normalerweise auf einem Clouddienst bereitgestellt. Hier führst du ihn jedoch lokal auf deinem Computer aus (oder auf deinem Pi, wenn du direkt dort programmierst). Der Server-Code besteht aus einer Python-App, die Telemetrienachrichten mit Helligkeitswerten über MQTT empfängt. Später in dieser Lektion bringst du sie dazu, mit einer Befehlsnachricht zu antworten, die Anweisungen zum Ein- oder Ausschalten der LED enthält.

✅ Recherchiere: Was passiert mit MQTT-Nachrichten, wenn es keinen Empfänger gibt?

#### Python und VS Code installieren

Wenn Python und VS Code nicht lokal installiert sind, musst du beides installieren, um den Server-Code zu schreiben. Wenn du ein virtuelles IoT-Gerät verwendest oder auf deinem Raspberry Pi arbeitest, kannst du diesen Schritt überspringen, da beides dort bereits installiert und eingerichtet sein sollte.

##### Aufgabe – Python und VS Code installieren

Installiere Python und VS Code.

1. Installiere Python. Eine Anleitung zum Installieren der neuesten Python-Version findest du auf der [Python-Downloadseite](https://www.python.org/downloads/) .

1. Installiere Visual Studio Code (VS Code). Mit diesem Editor schreibst du den Python-Code für dein virtuelles Gerät. Eine Anleitung zur Installation von VS Code findest du in der [VS-Code-Dokumentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Du kannst für diese Lektionen jede beliebige Python-IDE oder jeden beliebigen Editor verwenden, wenn du ein bevorzugtes Werkzeug hast. Die Anleitungen in den Lektionen basieren jedoch auf der Verwendung von VS Code.

1. Installiere die VS-Code-Erweiterung Pylance. Diese Erweiterung bietet Python-Sprachunterstützung für VS Code. Eine Anleitung zur Installation dieser Erweiterung in VS Code findest du in der [Dokumentation zur Pylance-Erweiterung](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Eine virtuelle Python-Umgebung einrichten

Eine der leistungsstarken Funktionen von Python ist die Möglichkeit, [pip-Pakete](https://pypi.org) zu installieren. Dabei handelt es sich um Codepakete, die von anderen Personen geschrieben und im Internet veröffentlicht wurden. Du kannst ein pip-Paket mit einem einzigen Befehl auf deinem Computer installieren und es anschließend in deinem Code verwenden. Mit pip installierst du ein Paket für die MQTT-Kommunikation.

Standardmäßig ist ein Paket nach der Installation überall auf Ihrem Computer verfügbar. Das kann zu Problemen mit Paketversionen führen – etwa wenn eine Anwendung von einer Version eines Pakets abhängt, die nicht mehr funktioniert, sobald Sie für eine andere Anwendung eine neue Version installieren. Um dieses Problem zu umgehen, können Sie eine [virtuelle Python-Umgebung](https://docs.python.org/3/library/venv.html)verwenden, also eine Kopie von Python in einem eigenen Ordner. Wenn Sie pip-Pakete installieren, werden sie nur in diesem Ordner installiert.

##### Aufgabe – eine virtuelle Python-Umgebung konfigurieren

Konfigurieren Sie eine virtuelle Python-Umgebung und installieren Sie die MQTT-Pip-Pakete.

1. Führen Sie in Ihrem Terminal oder Ihrer Eingabeaufforderung an einem Ort Ihrer Wahl Folgendes aus, um ein neues Verzeichnis zu erstellen und dorthin zu wechseln:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Führen Sie nun Folgendes aus, um eine virtuelle Umgebung im `.venv` Ordner

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Sie müssen explizit `python3` aufrufen, um die virtuelle Umgebung zu erstellen, falls zusätzlich zu Python 3 auch Python 2 installiert ist (die neueste Version). Wenn Python 2 installiert ist, wird durch den Aufruf von `python` Python 2 anstelle von Python 3 verwendet

1. Aktivieren Sie die virtuelle Umgebung:

    * Unter Windows:
        * Führen Sie in der Eingabeaufforderung oder in der Eingabeaufforderung von Windows Terminal Folgendes aus:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Wenn Sie PowerShell verwenden, führen Sie Folgendes aus:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Unter macOS oder Linux führen Sie Folgendes aus:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Führen Sie diese Befehle am selben Ort aus, an dem Sie den Befehl zum Erstellen der virtuellen Umgebung ausgeführt haben. Sie müssen niemals in den `.venv` Ordner wechseln. Führen Sie den Aktivierungsbefehl sowie alle Befehle zum Installieren von Paketen oder Ausführen von Code stets in dem Ordner aus, in dem Sie die virtuelle Umgebung erstellt haben.

1. Sobald die virtuelle Umgebung aktiviert ist, wird mit dem standardmäßigen `python` Befehl die Python-Version ausgeführt, mit der die virtuelle Umgebung erstellt wurde. Führen Sie Folgendes aus, um die Version abzurufen:

    ```sh
    python --version
    ```

    Die Ausgabe sieht in etwa so aus:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Verwenden Sie eine aktuell unterstützte Python-Version. Paho-MQTT 2 erfordert Python 3.7 oder neuer. Wenn Ihre Python-Version zu alt ist, installieren Sie eine unterstützte Version und erstellen Sie diese virtuelle Umgebung neu.

1. Führen Sie die folgenden Befehle aus, um das Pip-Paket für [Paho-MQTT](https://pypi.org/project/paho-mqtt/), eine beliebte MQTT-Bibliothek, zu installieren.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Dieses Pip-Paket wird nur in der virtuellen Umgebung installiert und ist außerhalb dieser Umgebung nicht verfügbar.

#### Den Servercode schreiben

Der Servercode kann nun in Python geschrieben werden.

##### Aufgabe – den Servercode schreiben

Schreiben Sie den Servercode.

1. Führen Sie in Ihrem Terminal oder Ihrer Eingabeaufforderung innerhalb der virtuellen Umgebung Folgendes aus, um eine Python-Datei mit dem Namen `app.py`:

    * Unter Windows führen Sie Folgendes aus:

        ```cmd
        type nul > app.py
        ```

    * Unter macOS oder Linux führen Sie Folgendes aus:

        ```cmd
        touch app.py
        ```

1. Öffnen Sie den aktuellen Ordner in VS Code:

    ```sh
    code .
    ```

1. Beim Start von VS Code wird die virtuelle Python-Umgebung aktiviert. Dies wird in der unteren Statusleiste angezeigt:

    ![VS Code mit ausgewählter virtueller Umgebung](../../../../../translated_images/de/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Wenn das VS-Code-Terminal beim Start von VS Code bereits geöffnet ist, ist die virtuelle Umgebung darin nicht aktiviert. Am einfachsten schließen Sie das Terminal über die Schaltfläche **Aktive Terminalinstanz beenden** :

    ![Schaltfläche „Aktive Terminalinstanz beenden“ in VS Code](../../../../../translated_images/de/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Öffnen Sie ein neues VS-Code-Terminal, indem Sie *Terminal –> Neues Terminal auswählen oder `` CTRL+` ``drücken. Im neuen Terminal wird die virtuelle Umgebung geladen und der Aktivierungsaufruf wird im Terminal angezeigt. Der Name der virtuellen Umgebung (`.venv`) wird auch in der Eingabeaufforderung angezeigt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Öffnen Sie die `app.py` Datei im VS-Code-Explorer und fügen Sie den folgenden Code hinzu:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Ersetzen Sie `<ID>` in Zeile 6 durch die eindeutige ID, die Sie beim Erstellen Ihres Gerätec eine verwendet haben.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Führen Sie im VS-Code-Terminal Folgendes aus, um Ihre Python-App zu starten:

    ```sh
    python app.py
    ```

    Die App beginnt, Nachrichten vom IoT-Gerät zu empfangen.

1. Stellen Sie sicher, dass Ihr Gerät läuft und Telemetriedaten sendet. Ändern Sie die von Ihrem physischen oder virtuellen Gerät erfassten Lichtwerte. Empfangene Nachrichten werden im Terminal ausgegeben.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Die Datei app.py in der virtuellen Umgebung nightlight muss ausgeführt werden, damit die Datei app.py in der virtuellen Umgebung nightlight-server die gesendeten Nachrichten empfangen kann.

> 💁 Diesen Code finden Sie im Ordner [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Wie oft sollten Telemetriedaten gesendet werden?

Ein wichtiger Aspekt bei Telemetriedaten ist, wie oft die Daten gemessen und gesendet werden sollen. Die Antwort lautet: Es kommt darauf an. Wenn Sie häufig messen, können Sie schneller auf Änderungen der Messwerte reagieren, verbrauchen aber mehr Strom und Bandbreite, erzeugen mehr Daten und benötigen mehr Cloud-Ressourcen für deren Verarbeitung. Sie müssen häufig genug messen, aber nicht zu häufig.

Bei einem Thermostat reichen Messungen alle paar Minuten wahrscheinlich völlig aus, da sich Temperaturen nicht so oft ändern. Wenn Sie nur einmal am Tag messen, könnte Ihr Haus mitten an einem sonnigen Tag auf Nachttemperaturen beheizt werden. Messen Sie hingegen jede Sekunde, erhalten Sie Tausende unnötig wiederholter Temperaturmessungen, die die Internetgeschwindigkeit und Bandbreite der Benutzer beeinträchtigen (– ein Problem für Menschen mit begrenzten Datentarifen –), mehr Strom verbrauchen, was bei batteriebetriebenen Geräten wie Fernsensoren problematisch sein kann, und die Kosten für die Cloud-Computing-Ressourcen des Anbieters erhöhen, die für die Verarbeitung und Speicherung benötigt werden.

Wenn Sie Daten zu einer Maschine in einer Fabrik überwachen, deren Ausfall katastrophale Schäden und Umsatzeinbußen in Millionenhöhe verursachen könnte, sind möglicherweise mehrere Messungen pro Sekunde erforderlich. Es ist besser, Bandbreite zu verschwenden, als Telemetriedaten zu übersehen, die anzeigen, dass eine Maschine angehalten und repariert werden muss, bevor sie ausfällt.

> 💁 In diesem Fall könnten Sie ein Edge-Gerät einsetzen, das die Telemetriedaten zuerst verarbeitet, um die Abhängigkeit vom Internet zu verringern.

### Verbindungsverlust

Internetverbindungen können unzuverlässig sein und Ausfälle sind häufig. Was sollte ein IoT-Gerät unter diesen Umständen tun – die Daten verlieren oder sie speichern, bis die Verbindung wiederhergestellt ist? Auch hier lautet die Antwort: Es kommt darauf an.

Bei einem Thermostat können die Daten wahrscheinlich verworfen werden, sobald eine neue Temperaturmessung vorliegt. Dem Heizsystem ist es egal, dass es vor 20 Minuten 20,5 °C waren, wenn die Temperatur jetzt bei 19 °C liegt. Entscheidend dafür, ob die Heizung ein- oder ausgeschaltet sein sollte, ist die aktuelle Temperatur.

Bei Maschinen möchten Sie die Daten möglicherweise behalten, besonders wenn sie zur Erkennung von Trends verwendet werden. Es gibt Modelle für maschinelles Lernen, die Anomalien in Datenströmen erkennen können, indem sie Daten aus einem festgelegten Zeitraum betrachten (– etwa der letzten Stunde –) und ungewöhnliche Daten erkennen. Dies wird häufig für die vorausschauende Wartung verwendet, um Anzeichen dafür zu erkennen, dass etwas bald kaputtgehen könnte, damit Sie es vorher reparieren oder ersetzen können. Möglicherweise möchten Sie jedes einzelne Telemetriedatum einer Maschine zur Anomalieerkennung senden lassen. Sobald das IoT-Gerät wieder eine Verbindung herstellen kann, sendet es dann alle während des Internetausfalls erzeugten Telemetriedaten.

Entwickler von IoT-Geräten sollten außerdem berücksichtigen, ob das IoT-Gerät während eines Internetausfalls oder eines durch den Standort verursachten Signalverlusts verwendet werden kann. Ein intelligenter Thermostat sollte begrenzte Entscheidungen zur Heizungssteuerung treffen können, wenn er aufgrund eines Ausfalls keine Telemetriedaten an die Cloud senden kann.

[![Dieser Ferrari wurde unbrauchbar, weil jemand versucht hat, ihn unter der Erde ohne Mobilfunkempfang zu aktualisieren](../../../../../translated_images/de/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Damit MQTT mit einem Verbindungsverlust umgehen kann, müssen der Geräte- und der Servercode bei Bedarf die Zustellung der Nachrichten sicherstellen. Beispielsweise können alle gesendeten Nachrichten eine Antwort über ein Antwortthema erfordern. Falls keine Antwort eintrifft, werden die Nachrichten manuell in eine Warteschlange gestellt und später erneut gesendet.

## Befehle

Befehle sind Nachrichten, die von der Cloud an ein Gerät gesendet werden und diesem Anweisungen geben. Meistens wird dabei über einen Aktor irgendeine Ausgabe gesteuert. Es kann sich aber auch um eine Anweisung an das Gerät selbst handeln, etwa einen Neustart durchzuführen oder zusätzliche Telemetriedaten zu erfassen und als Antwort auf den Befehl zurückzusenden.

![Ein mit dem Internet verbundener Thermostat erhält den Befehl, die Heizung einzuschalten](../../../../../translated_images/de/commands.d6c06bbbb3a02cce.webp)

Ein Thermostat könnte von der Cloud den Befehl erhalten, die Heizung einzuschalten. Wenn der Cloud-Dienst anhand der Telemetriedaten aller Sensoren entschieden hat, dass die Heizung eingeschaltet werden sollte, sendet er den entsprechenden Befehl.

### Befehle an den MQTT-Broker senden

Im nächsten Schritt für unsere internetgesteuerte Nachtleuchte sendet der Servercode einen Befehl an das IoT-Gerät zurück, um das Licht anhand der erfassten Lichtwerte zu steuern.

1. Öffnen Sie den Servercode in VS Code

1. Fügen Sie die folgende Zeile nach der Deklaration von `client_telemetry_topic` ein, um festzulegen, an welches Thema Befehle gesendet werden:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Fügen Sie den folgenden Code am Ende der `handle_telemetry` Funktion hinzu:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Damit wird eine JSON-Nachricht mit dem Wert `led_on` an das Befehlsthema gesendet. Je nachdem, ob der Lichtwert unter 300 liegt, wird true oder false festgelegt. Liegt der Lichtwert unter 300, wird true gesendet, um das Gerät anzuweisen, die LED einzuschalten.

1. Führen Sie den Code wie zuvor aus

1. Ändern Sie die von Ihrem physischen oder virtuellen Gerät erfassten Lichtwerte. Empfangene Nachrichten und gesendete Befehle werden im Terminal ausgegeben:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetriedaten und Befehle werden jeweils über ein einziges Thema gesendet. Das bedeutet, dass Telemetriedaten mehrerer Geräte im selben Telemetrie-Thema angezeigt werden und Befehle an mehrere Geräte im selben Befehlsthema erscheinen. Wenn Sie einen Befehl an ein bestimmtes Gerät senden möchten, können Sie mehrere Themen verwenden, deren Namen eine eindeutige Geräte-ID enthalten, zum Beispiel `/commands/device1`, `/commands/device2`. So kann ein Gerät nur Nachrichten empfangen, die für dieses Gerät bestimmt sind.

> 💁 Diesen Code finden Sie im Ordner [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Befehle auf dem IoT-Gerät verarbeiten

Da nun Befehle vom Server gesendet werden, können Sie dem IoT-Gerät Code hinzufügen, der sie verarbeitet und die LED steuert.

Führen Sie die entsprechenden folgenden Schritte aus, um Befehle vom MQTT-Broker zu empfangen:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-commands.md)

Nachdem Sie diesen Code geschrieben und ausgeführt haben, experimentieren Sie mit verschiedenen Lichtwerten. Beobachten Sie die Ausgabe auf dem Server und dem Gerät sowie die LED, während Sie die Lichtwerte ändern.

### Verbindungsverlust

Was sollte ein Cloud-Dienst tun, wenn er einen Befehl an ein IoT-Gerät senden muss, das offline ist? Auch hier lautet die Antwort: Es kommt darauf an.

Wenn der neueste Befehl einen früheren überschreibt, können die früheren Befehle wahrscheinlich ignoriert werden. Sendet ein Cloud-Dienst den Befehl, die Heizung einzuschalten, und anschließend den Befehl, sie auszuschalten, kann der Einschaltbefehl ignoriert und muss nicht erneut gesendet werden.

Müssen die Befehle der Reihe nach verarbeitet werden – etwa einen Roboterarm anheben und anschließend einen Greifer schließen –, müssen sie nach Wiederherstellung der Verbindung in der richtigen Reihenfolge gesendet werden.

✅ Wie könnte der Geräte- oder Servercode sicherstellen, dass Befehle bei Bedarf immer in der richtigen Reihenfolge über MQTT gesendet und verarbeitet werden?

---

## 🚀 Herausforderung

Bei der Herausforderung der letzten drei Lektionen sollten Sie möglichst viele IoT-Geräte in Ihrem Zuhause, Ihrer Schule oder Ihrem Arbeitsplatz auflisten und entscheiden, ob sie auf Mikrocontrollern, Einplatinencomputern oder einer Mischung aus beidem basieren. Überlegen Sie außerdem, welche Sensoren und Aktoren sie verwenden.

Überlegen Sie bei diesen Geräten, welche Nachrichten sie senden oder empfangen könnten. Welche Telemetriedaten senden sie? Welche Nachrichten oder Befehle könnten sie empfangen? Glauben Sie, dass sie sicher sind?

## Abschlusstest

[Abschlusstest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Wiederholung und Selbststudium

Lesen Sie mehr über MQTT auf der [MQTT-Wikipedia-Seite](https://wikipedia.org/wiki/MQTT).

Versuche, selbst einen MQTT-Broker auszuführen, indem du [Mosquitto](https://www.mosquitto.org) und verbinde dich von deinem IoT-Gerät und deinem Servercode aus damit.

> 💁 Tipp – standardmäßig erlaubt Mosquitto keine anonymen Verbindungen (also Verbindungen ohne Benutzernamen und Passwort), und erlaubt keine Verbindungen von außerhalb des Computers, auf dem es ausgeführt wird.
> Du kannst das mit einer [`mosquitto.conf` Konfigurationsdatei](https://www.mosquitto.org/man/mosquitto-conf-5.html) mit folgendem Inhalt beheben:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Aufgabe

[Vergleiche MQTT mit anderen Kommunikationsprotokollen und stelle Gemeinsamkeiten und Unterschiede heraus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
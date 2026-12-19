# Verbinde dein Gerät mit dem Internet

![Ein Sketchnote-Überblick über diese Lektion](../../../../../translated_images/de/lesson-4.7344e074ea68fa54.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzuzeigen.

Diese Lektion wurde als Teil der [Hello-IoT-Reihe](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) des [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)unterrichtet. Die Lektion wurde in zwei Videos unterrichtet – einer einstündigen Lektion und einer einstündigen Fragestunde, in der Teile der Lektion vertieft und Fragen beantwortet wurden.

[![Lektion 4: Verbinde dein Gerät mit dem Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lektion 4: Verbinde dein Gerät mit dem Internet – Fragestunde](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klicke auf die Bilder oben, um die Videos anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Einführung

Das **I** im IoT steht für **Internet** – die Cloud-Konnektivität und -Dienste, die viele der Funktionen von IoT-Geräten ermöglichen: vom Erfassen von Messwerten der mit dem Gerät verbundenen Sensoren bis hin zum Senden von Nachrichten zur Steuerung der Aktoren. IoT-Geräte verbinden sich typischerweise über ein Standardkommunikationsprotokoll mit einem einzelnen IoT-Clouddienst. Dieser Dienst ist wiederum mit dem Rest deiner IoT-Anwendung verbunden – von KI-Diensten, die auf Grundlage deiner Daten intelligente Entscheidungen treffen, bis hin zu Web-Apps für Steuerung oder Berichterstellung.

> 🎓 Von Sensoren erfasste und an die Cloud gesendete Daten werden Telemetrie genannt.

IoT-Geräte können Nachrichten aus der Cloud empfangen. Oft enthalten die Nachrichten Befehle – also Anweisungen, eine Aktion entweder intern auszuführen (zum Beispiel einen Neustart oder ein Firmware-Update), oder mithilfe eines Aktors (zum Beispiel durch Einschalten eines Lichts).

In dieser Lektion werden einige Kommunikationsprotokolle vorgestellt, mit denen IoT-Geräte eine Verbindung zur Cloud herstellen können, sowie die Arten von Daten, die sie senden oder empfangen können. Du kannst dich auch praktisch mit beidem beschäftigen und deiner Nachtleuchte eine Internetsteuerung hinzufügen, indem du die LED-Steuerungslogik in lokal ausgeführten „Server“-Code verschiebst.

In dieser Lektion behandeln wir:

* [Kommunikationsprotokolle](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Befehle](#commands)

## Kommunikationsprotokolle

IoT-Geräte verwenden eine Reihe beliebter Kommunikationsprotokolle, um über das Internet zu kommunizieren. Die beliebtesten basieren auf Publish-/Subscribe-Nachrichten über eine Art Broker. Die IoT-Geräte verbinden sich mit dem Broker, veröffentlichen Telemetriedaten und abonnieren Befehle. Auch die Clouddienste verbinden sich mit dem Broker, abonnieren alle Telemetrienachrichten und veröffentlichen Befehle entweder für bestimmte Geräte oder für Gerätegruppen.

![IoT-Geräte verbinden sich mit einem Broker, veröffentlichen Telemetriedaten und abonnieren Befehle. Clouddienste verbinden sich mit dem Broker, abonnieren alle Telemetriedaten und senden Befehle an bestimmte Geräte.](../../../../../translated_images/de/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT ist das beliebteste Kommunikationsprotokoll für IoT-Geräte und wird in dieser Lektion behandelt. Weitere Protokolle sind AMQP und HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) ist ein leichtgewichtiges Nachrichtenprotokoll mit offenem Standard, über das Nachrichten zwischen Geräten gesendet werden können. Es wurde 1999 zur Überwachung von Ölpipelines entwickelt und 15 Jahre später von IBM als offener Standard veröffentlicht.

MQTT verfügt über einen einzelnen Broker und mehrere Clients. Alle Clients verbinden sich mit dem Broker, und dieser leitet Nachrichten an die entsprechenden Clients weiter. Nachrichten werden anhand benannter Topics statt direkt an einzelne Clients weitergeleitet. Ein Client kann Nachrichten in einem Topic veröffentlichen, und alle Clients, die dieses Topic abonnieren, erhalten die Nachricht.

![Ein IoT-Gerät veröffentlicht Telemetriedaten im /Telemetrie-Topic, und der Clouddienst abonniert dieses Topic](../../../../../translated_images/de/mqtt.cbf7f21d9adc3e17.webp)

✅ Recherchiere: Wenn du viele IoT-Geräte hast, wie kannst du sicherstellen, dass dein MQTT-Broker alle Nachrichten verarbeiten kann?

### Verbinde dein IoT-Gerät mit MQTT

Der erste Schritt, um deiner Nachtleuchte eine Internetsteuerung hinzuzufügen, besteht darin, sie mit einem MQTT-Broker zu verbinden.

#### Aufgabe

Verbinde dein Gerät mit einem MQTT-Broker.

In diesem Teil der Lektion verbindest du deine IoT-Nachtleuchte mit dem Internet, damit sie ferngesteuert werden kann. Später in dieser Lektion sendet dein IoT-Gerät über MQTT eine Telemetrienachricht mit dem Lichtpegel an einen öffentlichen MQTT-Broker. Ein von dir geschriebener Servercode empfängt die Nachricht. Dieser Code prüft den Lichtpegel und sendet eine Befehlsnachricht zurück an das Gerät, in der es angewiesen wird, die LED ein- oder auszuschalten.

Ein möglicher Anwendungsfall in der Praxis wäre, Daten von mehreren Lichtsensoren zu erfassen, bevor entschieden wird, ob das Licht an einem Ort mit vielen Leuchten – etwa in einem Stadion – eingeschaltet werden soll. So könnte verhindert werden, dass die Beleuchtung eingeschaltet wird, wenn nur ein Sensor von einer Wolke oder einem Vogel verdeckt wird, während die anderen Sensoren genügend Licht erkennen.

✅ In welchen anderen Situationen müssten Daten von mehreren Sensoren ausgewertet werden, bevor Befehle gesendet werden?

Anstatt im Rahmen dieser Aufgabe einen MQTT-Broker aufwendig einzurichten, kannst du einen öffentlichen Testserver verwenden, auf dem [Eclipse Mosquitto](https://www.mosquitto.org), ein Open-Source-MQTT-Broker, läuft. Dieser Testbroker ist öffentlich unter [test.mosquitto.org](https://test.mosquitto.org)verfügbar und erfordert kein Benutzerkonto. Damit eignet er sich hervorragend zum Testen von MQTT-Clients und -Servern.

> 💁 Dieser Testbroker ist öffentlich und nicht sicher. Jeder könnte mithören, was du veröffentlichst. Verwende ihn daher nicht mit Daten, die vertraulich bleiben müssen

![Ablaufdiagramm der Aufgabe: Lichtpegel werden ausgelesen und geprüft, anschließend wird die LED gesteuert](../../../../../translated_images/de/assignment-1-internet-flow.3256feab5f052fd2.webp)

Führe die entsprechenden Schritte unten aus, um dein Gerät mit dem MQTT-Broker zu verbinden:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-mqtt.md)

### MQTT genauer betrachtet

Topics können hierarchisch aufgebaut sein, und Clients können mithilfe von Platzhaltern verschiedene Ebenen der Hierarchie abonnieren. Beispielsweise kannst du Temperaturtelemetrienachrichten an das `/telemetry/temperature` -Topic und Feuchtigkeitsnachrichten an das `/telemetry/humidity` -Topic senden und dann in deiner Cloud-App das `/telemetry/*` -Topic abonnieren, um sowohl die Temperatur- als auch die Feuchtigkeitsnachrichten zu erhalten.

Nachrichten können mit einer Dienstqualität (QoS)gesendet werden, die festlegt, wie zuverlässig der Empfang der Nachricht gewährleistet ist.

* Höchstens einmal – die Nachricht wird nur einmal gesendet; Client und Broker unternehmen keine weiteren Schritte, um den Empfang zu bestätigen (Senden und vergessen).
* Mindestens einmal – der Sender sendet die Nachricht wiederholt, bis er eine Empfangsbestätigung erhält (Zustellung mit Bestätigung).
* Genau einmal – Sender und Empfänger führen einen zweistufigen Handshake durch, um sicherzustellen, dass nur eine Kopie der Nachricht empfangen wird (Zustellung garantiert).

✅ In welchen Situationen wäre eine Nachricht mit garantierter Zustellung gegenüber einer Nachricht nach dem Prinzip „Senden und vergessen“ erforderlich?

Obwohl der Name Message Queueing lautet ((die Initialen in MQTT)), unterstützt MQTT tatsächlich keine Nachrichtenwarteschlangen. Das bedeutet: Wenn ein Client die Verbindung trennt und sich später wieder verbindet, erhält er keine während der Trennung gesendeten Nachrichten – außer solchen, deren Verarbeitung er mithilfe des QoS-Verfahrens bereits begonnen hatte. Nachrichten können mit einem Retain-Flag versehen werden. Ist es gesetzt, speichert der MQTT-Broker die zuletzt in einem Topic gesendete Nachricht mit diesem Flag und sendet sie an alle Clients, die das Topic später abonnieren. So erhalten die Clients immer die neueste Nachricht.

MQTT unterstützt außerdem eine Keep-Alive-Funktion, die bei längeren Nachrichtenpausen prüft, ob die Verbindung noch besteht.

> 🦟 [Mosquitto von der Eclipse Foundation](https://mosquitto.org) bietet einen kostenlosen MQTT-Broker, den du selbst ausführen kannst, um mit MQTT zu experimentieren. Außerdem gibt es einen öffentlichen MQTT-Broker zum Testen deines Codes unter [test.mosquitto.org](https://test.mosquitto.org).

MQTT-Verbindungen können öffentlich und offen oder durch Benutzernamen und Passwörter beziehungsweise Zertifikate verschlüsselt und gesichert sein.

> 💁 MQTT kommuniziert über TCP/IP, dasselbe zugrunde liegende Netzwerkprotokoll wie HTTP, aber über einen anderen Port. Du kannst MQTT auch über WebSockets nutzen, um mit Web-Apps in einem Browser zu kommunizieren oder wenn Firewalls oder andere Netzwerkregeln standardmäßige MQTT-Verbindungen blockieren.

## Telemetrie

Das Wort Telemetrie hat griechische Wurzeln und bedeutet „aus der Ferne messen“. Telemetrie bezeichnet das Erfassen von Sensordaten und deren Übermittlung an die Cloud.

> 💁 Eines der ersten Telemetriegeräte wurde 1874 in Frankreich erfunden und übermittelte Wetterdaten und Schneehöhen in Echtzeit vom Mont Blanc nach Paris. Da es damals noch keine drahtlosen Technologien gab, verwendete es physische Kabel.

Sehen wir uns noch einmal das Beispiel des intelligenten Thermostats aus Lektion 1 an.

![Ein mit dem Internet verbundener Thermostat mit mehreren Raumsensoren](../../../../../translated_images/de/telemetry.21e5d8b97649d2eb.webp)

Der Thermostat verfügt über Temperatursensoren, die Telemetriedaten erfassen. Wahrscheinlich hat er einen eingebauten Temperatursensor und kann über ein drahtloses Protokoll wie [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Ein Beispiel für die gesendeten Telemetriedaten könnte so aussehen:

| Name | Wert | Beschreibung |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Die vom eingebauten Temperatursensor des Thermostats gemessene Temperatur |
| `livingroom_temperature` | 19 °C | Die von einem entfernten Temperatursensor gemessene Temperatur, der zur Kennzeichnung des Raums, in dem er sich befindet, benannt wurde `livingroom` um den Raum zu kennzeichnen, in dem er sich befindet |
| `bedroom_temperature` | 21 °C | Die von einem entfernten Temperatursensor gemessene Temperatur, der zur Kennzeichnung des Raums, in dem er sich befindet, benannt wurde `bedroom` um den Raum zu kennzeichnen, in dem er sich befindet |

Der Clouddienst kann diese Telemetriedaten dann verwenden, um zu entscheiden, welche Befehle zur Steuerung der Heizung gesendet werden sollen.

### Sende Telemetriedaten von deinem IoT-Gerät

Der nächste Schritt, um deiner Nachtleuchte eine Internetsteuerung hinzuzufügen, besteht darin, die Telemetriedaten zum Lichtpegel über ein Telemetrie-Topic an den MQTT-Broker zu senden.

#### Aufgabe – Telemetriedaten von deinem IoT-Gerät senden

Sende Telemetriedaten zum Lichtpegel an den MQTT-Broker.

Daten werden als JSON codiert – die Abkürzung steht für JavaScript Object Notation. Dabei handelt es sich um einen Standard zur Textcodierung von Daten mithilfe von Schlüssel-/Wert-Paaren.

✅ Wenn du JSON noch nicht kennst, erfährst du mehr dazu in der Dokumentation von [JSON.org](https://www.json.org/).

Führe die entsprechenden Schritte unten aus, um Telemetriedaten von deinem Gerät an den MQTT-Broker zu senden:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-telemetry.md)

### Telemetriedaten vom MQTT-Broker empfangen

Es bringt nichts, Telemetriedaten zu senden, wenn es am anderen Ende niemanden gibt, der sie empfängt. Die Telemetriedaten zum Lichtpegel müssen von etwas empfangen und verarbeitet werden. Dieser „Server“-Code ist die Art von Code, die du als Teil einer größeren IoT-Anwendung in einem Clouddienst bereitstellen würdest. Hier führst du den Code jedoch lokal auf deinem Computer aus (oder auf deinem Pi, wenn du direkt dort programmierst). Der Servercode besteht aus einer Python-App, die Telemetrienachrichten mit Lichtpegeln über MQTT empfängt. Später in dieser Lektion sorgst du dafür, dass sie mit einer Befehlsnachricht antwortet, die Anweisungen zum Ein- oder Ausschalten der LED enthält.

✅ Recherchiere: Was geschieht mit MQTT-Nachrichten, wenn es keinen Empfänger gibt?

#### Python und VS Code installieren

Wenn Python und VS Code nicht lokal installiert sind, musst du beides installieren, um den Servercode zu schreiben. Wenn du ein virtuelles IoT-Gerät verwendest oder auf deinem Raspberry Pi arbeitest, kannst du diesen Schritt überspringen, da die Programme dort bereits installiert und eingerichtet sein sollten.

##### Aufgabe – Python und VS Code installieren

Installiere Python und VS Code.

1. Installiere Python. Eine Anleitung findest du auf der [Python-Downloadseite](https://www.python.org/downloads/) . Dort wird erklärt, wie du die neueste Python-Version installierst.

1. Installiere Visual Studio Code (VS Code). Dies ist der Editor, mit dem du den Code für dein virtuelles Gerät in Python schreiben wirst. Eine Anleitung findest du in der [VS-Code-Dokumentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) . Dort wird erklärt, wie du VS Code installierst.

    > 💁 Wenn du ein bevorzugtes Tool hast, kannst du für diese Lektionen auch eine beliebige Python-IDE oder einen beliebigen Editor verwenden. Die Anleitungen in den Lektionen beziehen sich jedoch auf VS Code.

1. Installiere die VS-Code-Erweiterung Pylance. Diese Erweiterung bietet Python-Sprachunterstützung für VS Code. Eine Anleitung findest du in der [Dokumentation zur Pylance-Erweiterung](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) . Dort wird erklärt, wie du diese Erweiterung in VS Code installierst.

#### Eine virtuelle Python-Umgebung einrichten

Eine der leistungsstarken Funktionen von Python ist die Möglichkeit, [pip-Pakete](https://pypi.org) zu installieren – das sind von anderen Personen geschriebene und im Internet veröffentlichte Codepakete. Du kannst ein pip-Paket mit einem einzigen Befehl auf deinem Computer installieren und es anschließend in deinem Code verwenden. Mit pip installierst du ein Paket für die MQTT-Kommunikation.

Standardmäßig ist ein Paket nach der Installation überall auf deinem Computer verfügbar. Das kann zu Problemen mit Paketversionen führen – etwa wenn eine Anwendung von einer Paketversion abhängt, die nicht mehr funktioniert, nachdem du für eine andere Anwendung eine neue Version installiert hast. Um dieses Problem zu umgehen, kannst du [eine Python-Virtual-Umgebung](https://docs.python.org/3/library/venv.html)verwenden, also im Wesentlichen eine Kopie von Python in einem eigenen Ordner. Wenn du pip-Pakete installierst, werden sie nur in diesem Ordner installiert.

##### Aufgabe – eine Python-Virtual-Umgebung konfigurieren

Konfiguriere eine Python-Virtual-Umgebung und installiere die MQTT-pip-Pakete.

1. Führe in deinem Terminal oder in der Eingabeaufforderung an einem Ort deiner Wahl den folgenden Befehl aus, um ein neues Verzeichnis zu erstellen und dorthin zu wechseln:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Führe nun Folgendes aus, um im Ordner `.venv` eine Virtual-Umgebung zu erstellen

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du musst ausdrücklich `python3` aufrufen, um die Virtual-Umgebung zu erstellen, falls zusätzlich zu Python 3 auch Python 2 installiert ist (die neueste Version). Wenn Python 2 installiert ist, wird durch den Aufruf von `python` Python 2 anstelle von Python 3 verwendet

1. Aktiviere die Virtual-Umgebung:

    * Unter Windows:
        * Wenn du die Eingabeaufforderung oder die Eingabeaufforderung in Windows Terminal verwendest, führe Folgendes aus:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Wenn du PowerShell verwendest, führe Folgendes aus:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Unter macOS oder Linux führe Folgendes aus:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Diese Befehle solltest du am selben Ort ausführen, an dem du den Befehl zum Erstellen der Virtual-Umgebung ausgeführt hast. Du musst nie in den Ordner `.venv` wechseln. Führe den Aktivierungsbefehl sowie alle Befehle zum Installieren von Paketen oder Ausführen von Code immer in dem Ordner aus, in dem du die Virtual-Umgebung erstellt hast.

1. Sobald die Virtual-Umgebung aktiviert ist, wird mit dem standardmäßigen Befehl `python` die Python-Version ausgeführt, mit der die Virtual-Umgebung erstellt wurde. Führe Folgendes aus, um die Version abzurufen:

    ```sh
    python --version
    ```

    Die Ausgabe sieht in etwa so aus:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Verwende eine derzeit unterstützte Python-Version. Paho-MQTT 2 erfordert Python 3.7 oder neuer. Wenn deine Python-Version zu alt ist, installiere eine unterstützte Version und erstelle diese Virtual-Umgebung neu.

1. Führe die folgenden Befehle aus, um das pip-Paket für [Paho-MQTT](https://pypi.org/project/paho-mqtt/), eine beliebte MQTT-Bibliothek, zu installieren.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Dieses pip-Paket wird nur in der Virtual-Umgebung installiert und ist außerhalb davon nicht verfügbar.

#### Den Servercode schreiben

Der Servercode kann jetzt in Python geschrieben werden.

##### Aufgabe – den Servercode schreiben

Schreibe den Servercode.

1. Führe in deinem Terminal oder in der Eingabeaufforderung innerhalb der Virtual-Umgebung den folgenden Befehl aus, um eine Python-Datei mit dem Namen `app.py`:

    * Unter Windows:

        ```cmd
        type nul > app.py
        ```

    * Unter macOS oder Linux:

        ```cmd
        touch app.py
        ```

1. Öffne den aktuellen Ordner in VS Code:

    ```sh
    code .
    ```

1. Beim Start von VS Code wird die Python-Virtual-Umgebung aktiviert. Dies wird in der unteren Statusleiste angezeigt:

    ![VS Code mit ausgewählter Virtual-Umgebung](../../../../../translated_images/de/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Wenn das VS-Code-Terminal beim Start von VS Code bereits läuft, ist die Virtual-Umgebung darin nicht aktiviert. Am einfachsten beendest du das Terminal mit der Schaltfläche **Aktive Terminalinstanz beenden** :

    ![Schaltfläche „Aktive Terminalinstanz beenden“ in VS Code](../../../../../translated_images/de/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Öffne ein neues VS-Code-Terminal, indem du *Terminal –> Neues Terminal auswählst oder `` CTRL+` ``drückst. Im neuen Terminal wird die Virtual-Umgebung geladen; der Aktivierungsaufruf wird im Terminal angezeigt. Der Name der Virtual-Umgebung (`.venv`) wird auch in der Eingabeaufforderung angezeigt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Öffne die Datei `app.py` im VS-Code-Explorer und füge den folgenden Code hinzu:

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

    Ersetze `<ID>` in Zeile 6 durch die eindeutige ID, die du beim Erstellen deines Gerätecodes verwendet hast.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Führe im VS-Code-Terminal den folgenden Befehl aus, um deine Python-App zu starten:

    ```sh
    python app.py
    ```

    Die App beginnt, Nachrichten vom IoT-Gerät abzurufen.

1. Vergewissere dich, dass dein Gerät läuft und Telemetriedaten sendet. Verändere die von deinem physischen oder virtuellen Gerät erfassten Lichtstärken. Empfangene Nachrichten werden im Terminal ausgegeben.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Die Datei app.py in der Virtual-Umgebung nightlight muss ausgeführt werden, damit die Datei app.py in der Virtual-Umgebung nightlight-server die gesendeten Nachrichten empfangen kann.

> 💁 Du findest diesen Code im Ordner [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Wie häufig sollten Telemetriedaten gesendet werden?

Eine wichtige Überlegung bei Telemetriedaten ist, wie häufig die Daten gemessen und gesendet werden sollen. Die Antwort lautet: Das kommt darauf an. Wenn du häufig misst, kannst du schneller auf Messwertänderungen reagieren, verbrauchst aber mehr Strom und Bandbreite, erzeugst mehr Daten und benötigst mehr Cloud-Ressourcen zu deren Verarbeitung. Du musst häufig genug messen, aber nicht zu häufig.

Bei einem Thermostat reichen Messungen alle paar Minuten wahrscheinlich völlig aus, da sich Temperaturen nicht so häufig ändern. Wenn du nur einmal am Tag misst, könntest du dein Haus mitten an einem sonnigen Tag auf Nachttemperaturen heizen. Wenn du dagegen jede Sekunde misst, erhältst du Tausende unnötiger, doppelter Temperaturmessungen, die die Internetgeschwindigkeit und Bandbreite der Nutzer beanspruchen (– ein Problem für Menschen mit begrenzten Datentarifen), mehr Strom verbrauchen, was bei batteriebetriebenen Geräten wie entfernten Sensoren problematisch sein kann, und die Kosten für die Cloud-Computing-Ressourcen der Anbieter erhöhen, die zur Verarbeitung und Speicherung benötigt werden.

Wenn du Daten von einer Maschine in einer Fabrik überwachst, deren Ausfall katastrophale Schäden und Millionenverluste verursachen könnte, sind möglicherweise mehrere Messungen pro Sekunde nötig. Es ist besser, Bandbreite zu verschwenden, als Telemetriedaten zu verpassen, die anzeigen, dass eine Maschine angehalten und repariert werden muss, bevor sie kaputtgeht.

> 💁 In dieser Situation könntest du ein Edge-Gerät einsetzen, das die Telemetriedaten zunächst verarbeitet und so die Abhängigkeit vom Internet verringert.

### Verbindungsverlust

Internetverbindungen können unzuverlässig sein und fallen häufig aus. Was sollte ein IoT-Gerät in solchen Fällen tun – die Daten verlieren oder sie speichern, bis die Verbindung wiederhergestellt ist? Auch hier lautet die Antwort: Das kommt darauf an.

Bei einem Thermostat können die Daten wahrscheinlich verworfen werden, sobald eine neue Temperaturmessung vorliegt. Für die Heizungsanlage ist es unerheblich, dass die Temperatur vor 20 Minuten 20,5 °C betrug, wenn sie jetzt bei 19 °C liegt. Entscheidend dafür, ob die Heizung ein- oder ausgeschaltet sein sollte, ist die aktuelle Temperatur.

Bei Maschinen möchtest du die Daten vielleicht behalten, besonders wenn sie zur Erkennung von Trends verwendet werden. Es gibt Machine-Learning-Modelle, die Anomalien in Datenströmen erkennen können, indem sie Daten aus einem festgelegten Zeitraum betrachten (– zum Beispiel aus der letzten Stunde –) und ungewöhnliche Daten erkennen. Dies wird häufig für die vorausschauende Wartung eingesetzt, um Hinweise darauf zu finden, dass etwas bald kaputtgehen könnte, sodass du es vorher reparieren oder ersetzen kannst. Vielleicht möchtest du jedes einzelne Telemetriedatum einer Maschine senden lassen, damit es auf Anomalien geprüft werden kann. Sobald das IoT-Gerät wieder eine Verbindung herstellen kann, sendet es dann alle während des Internetausfalls erfassten Telemetriedaten.

Entwickler von IoT-Geräten sollten auch bedenken, ob das Gerät während eines Internetausfalls oder eines durch seinen Standort bedingten Signalverlusts genutzt werden kann. Ein intelligenter Thermostat sollte einige begrenzte Entscheidungen zur Heizungssteuerung treffen können, wenn er wegen eines Ausfalls keine Telemetriedaten an die Cloud senden kann.

[![Dieser Ferrari wurde unbrauchbar, weil jemand versucht hat, ihn unter der Erde zu aktualisieren, wo es keinen Mobilfunkempfang gibt](../../../../../translated_images/de/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Damit MQTT einen Verbindungsverlust bewältigen kann, müssen der Geräte- und der Servercode bei Bedarf die zuverlässige Zustellung von Nachrichten sicherstellen. Beispielsweise kann verlangt werden, dass auf alle gesendeten Nachrichten mit zusätzlichen Nachrichten auf einem Antwortthema geantwortet wird. Andernfalls werden sie manuell in eine Warteschlange gestellt, um später erneut gesendet zu werden.

## Befehle

Befehle sind Nachrichten, die von der Cloud an ein Gerät gesendet werden und es anweisen, etwas zu tun. Meistens geht es dabei darum, über einen Aktor eine bestimmte Ausgabe zu erzeugen. Es kann sich aber auch um eine Anweisung an das Gerät selbst handeln, etwa einen Neustart durchzuführen oder zusätzliche Telemetriedaten zu erfassen und als Antwort auf den Befehl zurückzusenden.

![Ein mit dem Internet verbundener Thermostat erhält den Befehl, die Heizung einzuschalten](../../../../../translated_images/de/commands.d6c06bbbb3a02cce.webp)

Ein Thermostat könnte von der Cloud den Befehl erhalten, die Heizung einzuschalten. Anhand der Telemetriedaten aller Sensoren entscheidet der Cloud-Dienst möglicherweise, dass die Heizung eingeschaltet werden sollte, und sendet den entsprechenden Befehl.

### Befehle an den MQTT-Broker senden

Der nächste Schritt für unsere internetgesteuerte Nachtbeleuchtung besteht darin, den Servercode einen Befehl an das IoT-Gerät senden zu lassen, damit dieses die Beleuchtung anhand der erfassten Lichtstärke steuert.

1. Öffne den Servercode in VS Code

1. Füge die folgende Zeile nach der Deklaration von `client_telemetry_topic` ein, um festzulegen, an welches Thema Befehle gesendet werden sollen:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Füge den folgenden Code am Ende der Funktion `handle_telemetry` hinzu:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Damit wird eine JSON-Nachricht mit dem Wert von `led_on` an das Befehlsthema gesendet. Der Wert wird abhängig davon, ob die Lichtstärke unter 300 liegt, auf true oder false gesetzt. Liegt die Lichtstärke unter 300, wird true gesendet, um das Gerät anzuweisen, die LED einzuschalten.

1. Führe den Code wie zuvor aus

1. Verändere die von deinem physischen oder virtuellen Gerät erfassten Lichtstärken. Empfangene Nachrichten und gesendete Befehle werden im Terminal ausgegeben:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetriedaten und Befehle werden jeweils über ein einziges Thema gesendet. Das bedeutet, dass Telemetriedaten von mehreren Geräten im selben Telemetriethema erscheinen und Befehle an mehrere Geräte im selben Befehlsthema. Wenn du einen Befehl an ein bestimmtes Gerät senden möchtest, kannst du mehrere Themen verwenden, die nach einer eindeutigen Geräte-ID benannt sind, zum Beispiel `/commands/device1`, `/commands/device2`. So kann ein Gerät nur Nachrichten empfangen, die für genau dieses Gerät bestimmt sind.

> 💁 Du findest diesen Code im Ordner [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Befehle auf dem IoT-Gerät verarbeiten

Da nun Befehle vom Server gesendet werden, kannst du dem IoT-Gerät Code hinzufügen, der sie verarbeitet und die LED steuert.

Führe den passenden Schritt unten aus, um Befehle vom MQTT-Broker abzurufen:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-commands.md)

Wenn dieser Code geschrieben ist und läuft, probiere aus, die Lichtstärke zu verändern. Beobachte die Ausgaben des Servers und des Geräts sowie die LED, während du die Lichtstärke veränderst.

### Verbindungsverlust

Was sollte ein Cloud-Dienst tun, wenn er einen Befehl an ein IoT-Gerät senden muss, das offline ist? Auch hier lautet die Antwort: Das kommt darauf an.

Wenn der neueste Befehl einen früheren überschreibt, können die früheren Befehle wahrscheinlich ignoriert werden. Sendet ein Cloud-Dienst den Befehl, die Heizung einzuschalten, und danach den Befehl, sie auszuschalten, kann der Einschaltbefehl ignoriert und muss nicht erneut gesendet werden.

Wenn die Befehle der Reihe nach verarbeitet werden müssen – zum Beispiel zuerst einen Roboterarm anheben und dann einen Greifer schließen –, müssen sie nach Wiederherstellung der Verbindung der Reihe nach gesendet werden.

✅ Wie könnte der Geräte- oder Servercode sicherstellen, dass Befehle bei Bedarf über MQTT immer in der richtigen Reihenfolge gesendet und verarbeitet werden?

---

## 🚀 Herausforderung

Bei der Herausforderung der letzten drei Lektionen solltest du möglichst viele IoT-Geräte auflisten, die es bei dir zu Hause, in der Schule oder am Arbeitsplatz gibt, und entscheiden, ob sie auf Mikrocontrollern, Einplatinencomputern oder sogar einer Mischung aus beidem basieren. Überlege außerdem, welche Sensoren und Aktoren sie verwenden.

Überlege bei diesen Geräten, welche Nachrichten sie möglicherweise senden oder empfangen. Welche Telemetriedaten senden sie? Welche Nachrichten oder Befehle könnten sie empfangen? Glaubst du, dass sie sicher sind?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Wiederholung und Selbststudium

Lies mehr über MQTT auf der [Wikipedia-Seite zu MQTT](https://wikipedia.org/wiki/MQTT).

Versuche, selbst einen MQTT-Broker mit [Mosquitto](https://www.mosquitto.org) zu betreiben und verbinde dich damit von deinem IoT-Gerät und deinem Servercode aus.

> 💁 Tipp – standardmäßig erlaubt Mosquitto keine anonymen Verbindungen (also Verbindungen ohne Benutzername und Passwort), und erlaubt keine Verbindungen von außerhalb des Computers, auf dem es ausgeführt wird.
> Das kannst du mit einer [`mosquitto.conf` Konfigurationsdatei](https://www.mosquitto.org/man/mosquitto-conf-5.html) mit folgendem Inhalt beheben:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Aufgabe

[Vergleiche MQTT mit anderen Kommunikationsprotokollen und arbeite die Unterschiede heraus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
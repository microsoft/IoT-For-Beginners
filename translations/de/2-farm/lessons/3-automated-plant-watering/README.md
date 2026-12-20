# Automatisierte Pflanzenbewässerung

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzuzeigen.

Diese Lektion wurde im Rahmen der [IoT for Beginners Project 2 - Digital Agriculture series](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) des [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![IoT-gestützte automatisierte Pflanzenbewässerung](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Einführung

In der letzten Lektion hast du gelernt, wie man die Bodenfeuchtigkeit überwacht. In dieser Lektion lernst du, wie du die zentralen Komponenten eines automatisierten Bewässerungssystems aufbaust, das auf die Bodenfeuchtigkeit reagiert. Außerdem lernst du etwas über zeitliche Abläufe – darüber, dass Sensoren möglicherweise eine Weile brauchen, um auf Änderungen zu reagieren, und dass Aktoren Zeit benötigen können, um die von Sensoren gemessenen Eigenschaften zu verändern.

In dieser Lektion behandeln wir Folgendes:

* [Leistungsstarke Geräte mit einem IoT-Gerät mit geringer Leistung steuern](#control-high-power-devices-from-a-low-power-iot-device)
* [Ein Relais steuern](#control-a-relay)
* [Deine Pflanze über MQTT steuern](#control-a-relay)
* [Zeitverhalten von Sensoren und Aktoren](#sensor-and-actuator-timing)
* [Zeitsteuerung zu deinem Pflanzensteuerungsserver hinzufügen](#add-timing-to-your-plant-control-server)

## Leistungsstarke Geräte mit einem IoT-Gerät mit geringer Leistung steuern

IoT-Geräte arbeiten mit niedriger Spannung. Das reicht für Sensoren und Aktoren mit geringem Leistungsbedarf wie LEDs aus, ist aber zu wenig, um größere Geräte wie eine zur Bewässerung verwendete Wasserpumpe zu steuern. Selbst kleine Pumpen für Zimmerpflanzen verbrauchen zu viel Strom für ein IoT-Entwicklungsboard und würden es durchbrennen lassen.

> 🎓 Die Stromstärke, gemessen in Ampere (A), gibt an, wie viel Strom durch einen Stromkreis fließt. Die Spannung sorgt für den Antrieb, die Stromstärke gibt an, wie viel Strom fließt. Mehr über die Stromstärke erfährst du auf der Seite zu [elektrischem Strom auf Wikipedia](https://wikipedia.org/wiki/Electric_current).

Die Lösung besteht darin, eine Pumpe an eine externe Stromversorgung anzuschließen und einen Aktor zu verwenden, um die Pumpe einzuschalten – ähnlich wie du ein Licht einschalten würdest. Es ist nur eine winzige Menge Energie erforderlich, (die in deinem Körper steckt,) damit dein Finger einen Schalter umlegt. Dadurch wird das Licht mit dem Netzstrom verbunden, der mit 110 V/bis 240 V läuft.

![Ein Lichtschalter schaltet den Strom für eine Lampe ein](../../../../../translated_images/de/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Netzstrom](https://wikipedia.org/wiki/Mains_electricity) bezeichnet den Strom, der in vielen Teilen der Welt über die nationale Infrastruktur an Haushalte und Unternehmen geliefert wird.

✅ IoT-Geräte können in der Regel 3,3 V oder 5 V bei weniger als 1 A (1 A) Stromstärke bereitstellen. Vergleiche das mit Netzstrom, der meist 230 V ((120 V in Nordamerika und 100 V in Japan) beträgt)und Geräte mit einer Stromstärke von 30 A versorgen kann.

Es gibt verschiedene Aktoren, die dies ermöglichen, darunter mechanische Geräte, die an vorhandenen Schaltern befestigt werden können und das Einschalten mit einem Finger nachahmen. Am weitesten verbreitet ist ein Relais.

### Relais

Ein Relais ist ein elektromechanischer Schalter, der ein elektrisches Signal in eine mechanische Bewegung umwandelt, die einen Schalter betätigt. Das Herzstück eines Relais ist ein Elektromagnet.

> 🎓 [Elektromagnete](https://wikipedia.org/wiki/Electromagnet) sind Magnete, die entstehen, wenn Strom durch eine Drahtspule fließt. Wird der Strom eingeschaltet, wird die Spule magnetisch. Wird der Strom ausgeschaltet, verliert die Spule ihre magnetische Wirkung.

![Im eingeschalteten Zustand erzeugt der Elektromagnet ein Magnetfeld und schaltet dadurch den Schalter des Ausgangsstromkreises ein](../../../../../translated_images/de/relay-on.4db16a0fd6b66926.webp)

In einem Relais versorgt ein Steuerstromkreis den Elektromagneten mit Strom. Wenn der Elektromagnet eingeschaltet ist, zieht er einen Hebel an, der einen Schalter bewegt, ein Kontaktpaar schließt und so einen Ausgangsstromkreis vervollständigt.

![Im ausgeschalteten Zustand erzeugt der Elektromagnet kein Magnetfeld und schaltet dadurch den Schalter des Ausgangsstromkreises aus](../../../../../translated_images/de/relay-off.c34a178a2960fecd.webp)

Wenn der Steuerstromkreis ausgeschaltet ist, wird auch der Elektromagnet ausgeschaltet. Dadurch wird der Hebel freigegeben, die Kontakte öffnen sich und der Ausgangsstromkreis wird unterbrochen. Relais sind digitale Aktoren: Ein hohes Signal schaltet das Relais ein, ein niedriges Signal schaltet es aus.

Der Ausgangsstromkreis kann zur Stromversorgung zusätzlicher Geräte wie einer Bewässerungsanlage verwendet werden. Das IoT-Gerät kann das Relais einschalten und dadurch den Ausgangsstromkreis schließen, der die Bewässerungsanlage mit Strom versorgt – die Pflanzen werden bewässert. Anschließend kann das IoT-Gerät das Relais ausschalten und damit die Stromzufuhr zur Bewässerungsanlage unterbrechen, sodass das Wasser abgestellt wird.

![Ein Relais schaltet sich ein und aktiviert eine Pumpe, die Wasser zu einer Pflanze leitet](../../../../../images/strawberry-pump.gif)

Im Video oben wird ein Relais eingeschaltet. Eine LED am Relais leuchtet auf und zeigt an, dass es eingeschaltet ist (einige Relaisplatinen haben LEDs, die anzeigen, ob das Relais ein- oder ausgeschaltet ist), und die Pumpe wird mit Strom versorgt, schaltet sich ein und pumpt Wasser zu einer Pflanze.

> 💁 Relais können auch dazu verwendet werden, zwischen zwei Ausgangsstromkreisen umzuschalten, anstatt einen ein- und auszuschalten. Während sich der Hebel bewegt, schaltet er einen Schalter um: Statt einen Ausgangsstromkreis zu schließen, wird ein anderer geschlossen. Dabei wird normalerweise ein gemeinsamer Stromanschluss oder eine gemeinsame Masseverbindung genutzt.

✅ Informiere dich: Es gibt verschiedene Arten von Relais, die sich unter anderem darin unterscheiden, ob der Steuerstromkreis das Relais beim Anlegen von Strom ein- oder ausschaltet oder ob mehrere Ausgangsstromkreise vorhanden sind. Informiere dich über diese verschiedenen Arten.

Wenn sich der Hebel bewegt, kannst du normalerweise hören, wie er mit einem deutlich hörbaren Klick den Elektromagneten berührt.

> 💁 Ein Relais kann so verdrahtet werden, dass das Herstellen der Verbindung tatsächlich die Stromzufuhr zum Relais unterbricht und es dadurch ausschaltet. Dadurch wird wiederum die Stromzufuhr zum Relais aktiviert, sodass es sich wieder einschaltet, und so weiter. Das Relais klickt dadurch extrem schnell und erzeugt ein Brummgeräusch. So funktionierten einige der ersten Summer in elektrischen Türklingeln.

### Stromversorgung des Relais

Der Elektromagnet benötigt nur wenig Strom, um aktiviert zu werden und den Hebel anzuziehen. Er kann über den 3,3-V- oder 5-V-Ausgang eines IoT-Entwicklungsboards gesteuert werden. Der Ausgangsstromkreis kann je nach Relais deutlich mehr Strom führen, einschließlich Netzspannung oder sogar höherer Spannungspegel für industrielle Anwendungen. Auf diese Weise kann ein IoT-Entwicklungsboard eine Bewässerungsanlage steuern – von einer kleinen Pumpe für eine einzelne Pflanze bis hin zu einer riesigen Industrieanlage für einen ganzen kommerziellen Landwirtschaftsbetrieb.

![Ein Grove-Relais mit Beschriftungen für Steuerstromkreis, Ausgangsstromkreis und Relais](../../../../../translated_images/de/grove-relay-labelled.293e068f5c3c2a19.webp)

Das Bild oben zeigt ein Grove-Relais. Der Steuerstromkreis wird mit einem IoT-Gerät verbunden und schaltet das Relais mithilfe von 3,3 V oder 5 V ein oder aus. Der Ausgangsstromkreis hat zwei Anschlüsse; jeder davon kann für Strom oder Masse verwendet werden. Der Ausgangsstromkreis kann bis zu 250 V bei 10 A verarbeiten – genug für eine Reihe von netzbetriebenen Geräten. Es gibt auch Relais, die noch höhere Leistungen verarbeiten können.

![Eine Pumpe, die über ein Relais angeschlossen ist](../../../../../translated_images/de/pump-wired-to-relay.66c5cfc0d8918990.webp)

Im Bild oben wird eine Pumpe über ein Relais mit Strom versorgt. Ein rotes Kabel verbindet den +5-V-Anschluss eines USB-Netzteils mit einem Anschluss des Ausgangsstromkreises des Relais. Ein weiteres rotes Kabel verbindet den anderen Anschluss des Ausgangsstromkreises mit der Pumpe. Ein schwarzes Kabel verbindet die Pumpe mit dem Masseanschluss des USB-Netzteils. Wenn das Relais eingeschaltet wird, schließt es den Stromkreis und versorgt die Pumpe mit 5 V. Dadurch schaltet sich die Pumpe ein.

## Ein Relais steuern

Du kannst ein Relais über dein IoT-Entwicklungsboard steuern.

### Aufgabe – ein Relais steuern

Führe die passende Anleitung durch, um ein Relais mit deinem IoT-Gerät zu steuern:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Einplatinencomputer – Raspberry Pi](pi-relay.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-relay.md)

## Deine Pflanze über MQTT steuern

Bisher wird dein Relais direkt vom IoT-Gerät gesteuert, und zwar auf Grundlage eines einzelnen Messwerts der Bodenfeuchtigkeit. In einer kommerziellen Bewässerungsanlage wird die Steuerungslogik zentralisiert. So können Entscheidungen zur Bewässerung anhand von Daten mehrerer Sensoren getroffen und Konfigurationen an einer einzigen Stelle geändert werden. Um dies zu simulieren, kannst du das Relais über MQTT steuern.

### Aufgabe – das Relais über MQTT steuern

1. Füge die passenden MQTT-Bibliotheken,/pip-Pakete und den Code zu deinem `soil-moisture-sensor` Projekt hinzu, um eine Verbindung zu MQTT herzustellen. Vergib für die Client-ID den Namen `soilmoisturesensor_client` mit deiner ID als Präfix.

    > ⚠️ Bei Bedarf findest du hier [die Anleitung zum Verbinden mit MQTT aus Projekt 1, Lektion 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Füge den passenden Gerätecode hinzu, um Telemetriedaten mit den Einstellungen zur Bodenfeuchtigkeit zu senden. Gib für die Telemetrienachricht der Eigenschaft den Namen `soil_moisture`.

    > ⚠️ Bei Bedarf findest du hier [die Anleitung zum Senden von Telemetriedaten an MQTT aus Projekt 1, Lektion 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Erstelle in einem Ordner namens `soil-moisture-sensor-server`lokalen Servercode, der Telemetriedaten abonniert und einen Befehl zur Steuerung des Relais sendet. Gib der Eigenschaft in der Befehlsnachricht den Namen `relay_on`und lege als Client-ID `soilmoisturesensor_server` mit deiner ID als Präfix fest. Verwende dieselbe Struktur wie im Servercode, den du für Projekt 1, Lektion 4 geschrieben hast, denn du wirst diesen Code später in dieser Lektion erweitern.

    > ⚠️ Bei Bedarf findest du hier [die Anleitung zum Senden von Telemetriedaten an MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) und [zum Senden von Befehlen über MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) aus Projekt 1, Lektion 4.

1. Füge den passenden Gerätecode hinzu, um das Relais mithilfe der `relay_on` Eigenschaft aus der Nachricht über empfangene Befehle zu steuern. Sende true, wenn `relay_on` der Wert `soil_moisture` größer als 450 ist, andernfalls sende false. Verwende dieselbe Logik wie zuvor für das IoT-Gerät.

    > ⚠️ Bei Bedarf findest du hier [die Anleitung zum Reagieren auf Befehle von MQTT aus Projekt 1, Lektion 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Diesen Code findest du im Ordner [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Vergewissere dich, dass der Code auf deinem Gerät und dem lokalen Server läuft, und teste ihn, indem du die Bodenfeuchtigkeit änderst. Ändere dazu entweder die vom virtuellen Sensor gesendeten Werte oder verändere die Bodenfeuchtigkeit, indem du Wasser hinzufügst oder den Sensor aus der Erde nimmst.

## Zeitverhalten von Sensoren und Aktoren

In Lektion 3 hast du eine Nachtleuchte gebaut – eine LED, die sich einschaltet, sobald ein niedriger Lichtpegel von einem Lichtsensor erkannt wird. Der Lichtsensor erkannte Änderungen der Lichtverhältnisse sofort, und das Gerät konnte schnell reagieren. Begrenzend war dabei nur die Dauer der Verzögerung in der `loop` Funktion oder `while True:` Schleife. Als IoT-Entwickler kannst du dich nicht immer auf eine derart schnelle Rückkopplung verlassen.

### Zeitverhalten bei der Bodenfeuchtigkeit

Wenn du die letzte Lektion zur Bodenfeuchtigkeit mit einem physischen Sensor durchgeführt hast, ist dir vielleicht aufgefallen, dass es nach dem Gießen deiner Pflanze einige Sekunden dauerte, bis der Messwert für die Bodenfeuchtigkeit sank. Das liegt nicht daran, dass der Sensor langsam ist, sondern daran, dass das Wasser Zeit braucht, um durch die Erde zu sickern.

> 💁 Wenn du zu nahe am Sensor gegossen hast, ist der Messwert möglicherweise schnell gesunken und anschließend wieder angestiegen. Das liegt daran, dass sich das Wasser in der Nähe des Sensors in der restlichen Erde verteilt und dadurch die Bodenfeuchtigkeit am Sensor sinkt.

![Ein Messwert der Bodenfeuchtigkeit von 658 ändert sich während des Gießens nicht. Erst nachdem das Wasser durch die Erde gesickert ist, sinkt er auf 320](../../../../../translated_images/de/soil-moisture-travel.a0e31af222cf1438.webp)

Im Diagramm oben zeigt der Messwert der Bodenfeuchtigkeit 658 an. Die Pflanze wird gegossen, aber der Messwert ändert sich nicht sofort, weil das Wasser den Sensor noch nicht erreicht hat. Das Gießen kann sogar schon beendet sein, bevor das Wasser den Sensor erreicht und der Messwert sinkt, um die neue Feuchtigkeit anzuzeigen.

Wenn du Code schreiben würdest, der eine Bewässerungsanlage über ein Relais anhand der Bodenfeuchtigkeit steuert, müsstest du diese Verzögerung berücksichtigen und eine intelligentere Zeitsteuerung in dein IoT-Gerät einbauen.

✅ Nimm dir einen Moment Zeit und überlege, wie du das umsetzen könntest.

### Zeitverhalten von Sensoren und Aktoren steuern

Stell dir vor, du sollst eine Bewässerungsanlage für einen Bauernhof bauen. Je nach Bodenart wurde festgestellt, dass der ideale Bodenfeuchtigkeitswert für die angebauten Pflanzen einem analogen Spannungswert von 400–450 entspricht.

Du könntest das Gerät wie die Nachtleuchte programmieren: Solange der Sensor einen Wert über 450 misst, schaltet er ein Relais ein, das eine Pumpe aktiviert. Das Problem ist, dass das Wasser eine Weile braucht, um von der Pumpe durch die Erde bis zum Sensor zu gelangen. Der Sensor stoppt die Wasserzufuhr, sobald er einen Wert von 450 erkennt. Der Wert sinkt jedoch weiter, während das gepumpte Wasser durch die Erde sickert. Das Ergebnis ist Wasserverschwendung und das Risiko, die Wurzeln zu beschädigen.

✅ Denk daran: Zu viel Wasser kann für Pflanzen genauso schädlich sein wie zu wenig und verschwendet eine kostbare Ressource.

Die bessere Lösung besteht darin, zu verstehen, dass zwischen dem Einschalten des Aktors und der Änderung der vom Sensor erfassten Eigenschaft eine Verzögerung liegt. Das bedeutet, dass nicht nur der Sensor eine Weile warten sollte, bevor er den Wert erneut misst, sondern dass auch der Aktor eine Weile ausgeschaltet bleiben muss, bevor die nächste Sensormessung erfolgt.

Wie lange sollte das Relais jeweils eingeschaltet sein? Es ist besser, auf Nummer sicher zu gehen und das Relais nur kurz einzuschalten, dann zu warten, bis das Wasser eingesickert ist, und anschließend den Feuchtigkeitsgehalt erneut zu prüfen. Schließlich kannst du es jederzeit wieder einschalten, um mehr Wasser hinzuzufügen; Wasser aus der Erde entfernen kannst du nicht.

> 💁 Diese Art der Zeitsteuerung hängt ganz konkret vom IoT-Gerät ab, das du entwickelst, von der gemessenen Eigenschaft sowie von den verwendeten Sensoren und Aktoren.

![Eine Erdbeerpflanze, die über eine Pumpe mit Wasser versorgt wird; die Pumpe ist mit einem Relais verbunden. Sowohl das Relais als auch ein Bodenfeuchtigkeitssensor in der Pflanze sind mit einem Raspberry Pi verbunden](../../../../../translated_images/de/strawberry-with-pump.b410fc72ac6aabad.webp)

Zum Beispiel habe ich eine Erdbeerpflanze mit einem Bodenfeuchtigkeitssensor und einer über ein Relais gesteuerten Pumpe. Ich habe beobachtet, dass es nach dem Hinzufügen von Wasser etwa 20 Sekunden dauert, bis sich der Messwert der Bodenfeuchtigkeit stabilisiert. Das bedeutet, dass ich das Relais ausschalten und 20 Sekunden warten muss, bevor ich den Feuchtigkeitsgehalt prüfe. Lieber ist mir zu wenig Wasser als zu viel – ich kann die Pumpe jederzeit wieder einschalten, aber der Pflanze kein Wasser entziehen.

![Schritt 1: Messwert erfassen. Schritt 2: Wasser hinzufügen. Schritt 3: Warten, bis das Wasser durch die Erde gesickert ist. Schritt 4: Messwert erneut erfassen](../../../../../translated_images/de/soil-moisture-delay.865f3fae206db01d.webp)

Das bedeutet, der beste Ablauf wäre ein Bewässerungszyklus etwa folgender Art:

* Die Pumpe 5 Sekunden lang einschalten
* 20 Sekunden warten
* Die Bodenfeuchtigkeit prüfen
* Wenn der Wert immer noch über dem benötigten Wert liegt, die obigen Schritte wiederholen

5 Sekunden könnten für die Pumpe zu lang sein, insbesondere wenn die Bodenfeuchtigkeit nur geringfügig über dem erforderlichen Wert liegt. Am besten findest du heraus, welche Zeitdauer geeignet ist, indem du es ausprobierst und sie dann anhand der Sensordaten in einer kontinuierlichen Rückkopplungsschleife anpasst. Das kann sogar zu einer feineren Zeitsteuerung führen, zum Beispiel indem die Pumpe für jede 100 Einheiten über dem erforderlichen Bodenfeuchtigkeitswert 1 s lang eingeschaltet wird, statt immer für eine feste Dauer von 5 Sekunden.

✅ Recherchiere: Gibt es weitere zeitliche Aspekte zu beachten? Kann die Pflanze immer dann bewässert werden, wenn die Bodenfeuchtigkeit zu niedrig ist, oder gibt es bestimmte Tageszeiten, zu denen das Bewässern von Pflanzen sinnvoll oder ungünstig ist?

> 💁 Bei der Steuerung automatisierter Bewässerungssysteme für den Anbau im Freien können auch Wettervorhersagen berücksichtigt werden. Wenn Regen erwartet wird, kann die Bewässerung bis nach dem Regen ausgesetzt werden. Dann ist die Erde möglicherweise feucht genug, sodass sie nicht bewässert werden muss. Das ist deutlich effizienter, als Wasser zu verschwenden, indem man kurz vor dem Regen bewässert.

## Die Pflanzensteuerung auf dem Server um eine Zeitsteuerung erweitern

Der Servercode kann so geändert werden, dass die Bewässerungszyklen zeitlich gesteuert werden und auf eine Änderung der Bodenfeuchtigkeit gewartet wird. Die Serverlogik zur Steuerung der Relaiszeitpunkte sieht folgendermaßen aus:

1. Telemetrienachricht empfangen
1. Bodenfeuchtigkeit prüfen
1. Wenn sie in Ordnung ist, nichts tun. Wenn der Messwert zu hoch ist (das heißt, die Bodenfeuchtigkeit zu niedrig ist) dann:
    1. Einen Befehl zum Einschalten des Relais senden
    1. 5 Sekunden warten
    1. Einen Befehl zum Ausschalten des Relais senden
    1. 20 Sekunden warten, bis sich die Bodenfeuchtigkeit stabilisiert hat

Der Bewässerungszyklus – der Zeitraum vom Empfang der Telemetrienachricht bis zur Bereitschaft, die Bodenfeuchtigkeit erneut zu verarbeiten – dauert etwa 25 Sekunden. Wir senden alle 10 Sekunden Bodenfeuchtigkeitswerte. Dadurch kommt es zu einer Überschneidung: Eine Nachricht kann eintreffen, während der Server darauf wartet, dass sich die Bodenfeuchtigkeit stabilisiert. Dadurch könnte ein weiterer Bewässerungszyklus gestartet werden.

Es gibt zwei Möglichkeiten, dies zu umgehen:

* Den Code des IoT-Geräts so ändern, dass nur noch jede Minute Telemetrie gesendet wird. Auf diese Weise ist der Bewässerungszyklus abgeschlossen, bevor die nächste Nachricht gesendet wird
* Während des Bewässerungszyklus die Telemetrie-Abonnierung beenden

Die erste Möglichkeit ist für große landwirtschaftliche Betriebe nicht immer eine gute Lösung. Der Landwirt möchte möglicherweise die Bodenfeuchtigkeit während der Bewässerung erfassen, um sie später zu analysieren, zum Beispiel um sich über den Wasserfluss in verschiedenen Bereichen des Betriebs zu informieren und die Bewässerung gezielter zu steuern. Die zweite Möglichkeit ist besser: Der Code ignoriert einfach Telemetriedaten, wenn er sie nicht verwenden kann. Die Telemetriedaten stehen jedoch weiterhin anderen Diensten zur Verfügung, die sie abonnieren möchten.

> 💁 IoT-Daten werden nicht nur von einem Gerät an einen einzelnen Dienst gesendet. Stattdessen können viele Geräte Daten an einen Broker senden, und viele Dienste können die Daten vom Broker abrufen. Ein Dienst könnte beispielsweise Bodenfeuchtigkeitsdaten abrufen und in einer Datenbank speichern, um sie später zu analysieren. Ein anderer Dienst kann dieselben Telemetriedaten abrufen, um ein Bewässerungssystem zu steuern.

### Aufgabe – die Pflanzensteuerung auf dem Server um eine Zeitsteuerung erweitern

Ändere deinen Servercode so, dass das Relais 5 Sekunden lang eingeschaltet und anschließend 20 Sekunden gewartet wird.

1. Öffne den `soil-moisture-sensor-server` Ordner in VS Code, falls er nicht bereits geöffnet ist. Stelle sicher, dass die virtuelle Umgebung aktiviert ist.

1. Öffne die `app.py` Datei

1. Füge den folgenden Code in die `app.py` Datei unterhalb der vorhandenen Imports ein:

    ```python
    import threading
    ```

    Diese Anweisung importiert `threading` aus den Python-Bibliotheken. threading ermöglicht es Python, während des Wartens anderen Code auszuführen.

1. Füge den folgenden Code vor der `handle_telemetry` Funktion ein, die die vom Servercode empfangenen Telemetrienachrichten verarbeitet:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Damit wird festgelegt, wie lange das Relais eingeschaltet bleibt (`water_time`), und wie lange anschließend gewartet wird, bis die Bodenfeuchtigkeit erneut geprüft wird (`wait_time`).

1. Füge unterhalb dieses Codes Folgendes hinzu:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Dieser Code definiert eine Funktion namens `send_relay_command` , die einen Befehl über MQTT sendet, um das Relais zu steuern. Die Telemetrie wird als Wörterbuch erstellt und anschließend in eine JSON-Zeichenfolge umgewandelt. Der an `state` übergebene Wert bestimmt, ob das Relais ein- oder ausgeschaltet sein soll.

1. Füge nach der `send_relay_code` Funktion den folgenden Code ein:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Damit wird eine Funktion definiert, die das Relais anhand der erforderlichen Zeitsteuerung bedient. Zunächst wird die Telemetrie-Abonnierung beendet, damit während der Bewässerung keine Bodenfeuchtigkeitsnachrichten verarbeitet werden. Anschließend wird ein Befehl zum Einschalten des Relais gesendet. Danach wartet der Code die Dauer von `water_time` ab, bevor er einen Befehl zum Ausschalten des Relais sendet. Zum Schluss wartet er, bis sich die Bodenfeuchtigkeit stabilisiert hat – also `wait_time` Sekunden. Anschließend abonniert er die Telemetrie erneut.

1. Ändere die `handle_telemetry` Funktion wie folgt:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Dieser Code prüft die Bodenfeuchtigkeit. Wenn sie über 450 liegt, muss die Erde bewässert werden, und der Code ruft die `control_relay` Funktion auf. Diese Funktion wird in einem separaten Thread im Hintergrund ausgeführt.

1. Stelle sicher, dass dein IoT-Gerät läuft, und führe dann diesen Code aus. Ändere die Bodenfeuchtigkeit und beobachte, was mit dem Relais passiert – es sollte sich 5 Sekunden lang einschalten und dann mindestens 20 Sekunden ausgeschaltet bleiben. Es sollte sich nur dann wieder einschalten, wenn die Bodenfeuchtigkeit nicht ausreicht.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Eine gute Möglichkeit, dies in einem simulierten Bewässerungssystem zu testen, ist, trockene Erde zu verwenden und dann manuell Wasser hineinzuschütten, solange das Relais eingeschaltet ist. Höre auf zu gießen, sobald sich das Relais ausschaltet.

> 💁 Diesen Code findest du im [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) Ordner.

> 💁 Wenn du mit einer Pumpe ein echtes Bewässerungssystem bauen möchtest, kannst du eine [6-V-Wasserpumpe](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) mit einem [USB-Netzteil mit Schraubklemmen](https://www.adafruit.com/product/3628)verwenden. Achte darauf, dass die Stromversorgung zur oder von der Pumpe über das Relais angeschlossen ist.

---

## 🚀 Herausforderung

Fallen dir andere IoT- oder Elektrogeräte ein, bei denen ein ähnliches Problem auftritt und es eine Weile dauert, bis die Wirkung des Aktors den Sensor erreicht? Wahrscheinlich gibt es ein paar davon bei dir zu Hause oder in der Schule.

* Welche Eigenschaften messen sie?
* Wie lange dauert es nach der Verwendung eines Aktors, bis sich die Eigenschaft ändert?
* Ist es in Ordnung, wenn sich die Eigenschaft über den erforderlichen Wert hinaus ändert?
* Wie kann sie bei Bedarf wieder auf den erforderlichen Wert gebracht werden?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Wiederholung und Selbststudium

* Lies mehr über Relais, einschließlich ihrer historischen Verwendung in Telefonvermittlungen, auf der [Wikipedia-Seite über Relais](https://wikipedia.org/wiki/Relay).

## Aufgabe

[Entwickle einen effizienteren Bewässerungszyklus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
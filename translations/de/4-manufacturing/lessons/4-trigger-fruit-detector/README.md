# Fruchterkennung zur Qualitätsprüfung durch einen Sensor auslösen

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzuzeigen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Einführung

Eine IoT-Anwendung besteht nicht nur aus einem einzelnen Gerät, das Daten erfasst und an die Cloud sendet. Häufiger arbeiten mehrere Geräte zusammen, um mithilfe von Sensoren Daten aus der physischen Welt zu erfassen, auf Grundlage dieser Daten Entscheidungen zu treffen und über Aktoren oder Visualisierungen auf die physische Welt einzuwirken.

In dieser Lektion erfährst du mehr über die Architektur komplexer IoT-Anwendungen, die mehrere Sensoren und Cloud-Dienste zur Analyse und Speicherung von Daten einbeziehen und über einen Aktor eine Reaktion auslösen. Du lernst, wie du einen Prototyp für ein System zur Qualitätskontrolle von Früchten entwirfst. Dazu gehört auch, wie Näherungssensoren die IoT-Anwendung auslösen und wie die Architektur dieses Prototyps aussehen könnte.

In dieser Lektion behandeln wir:

* [Architektur komplexer IoT-Anwendungen](#architect-complex-iot-applications)
* [Entwurf eines Systems zur Qualitätskontrolle von Früchten](#design-a-fruit-quality-control-system)
* [Fruchtqualitätsprüfung durch einen Sensor auslösen](#trigger-fruit-quality-checking-from-a-sensor)
* [Daten für einen Fruchtqualitätssensor](#data-used-for-a-fruit-quality-detector)
* [Entwicklergeräte zur Simulation mehrerer IoT-Geräte verwenden](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Übergang zur Produktion](#moving-to-production)

> 🗑 Dies ist die letzte Lektion in diesem Projekt. Vergiss also nicht, nach Abschluss dieser Lektion und der Aufgabe deine Cloud-Dienste aufzuräumen. Du benötigst die Dienste, um die Aufgabe abzuschließen. Erledige sie also zuerst.
>
> Sieh dir bei Bedarf die Anleitung [zum Aufräumen deines Projekts](../../../clean-up.md) an, um zu erfahren, wie das geht.

## Architektur komplexer IoT-Anwendungen

IoT-Anwendungen bestehen aus vielen Komponenten. Dazu gehören vielfältige Dinge und verschiedene Internetdienste.

IoT-Anwendungen lassen sich als *Dinge* (Geräte) beschreiben, die Daten senden, aus denen *Erkenntnisse*. gewonnen werden. Diese *Erkenntnisse* führen zu *Maßnahmen* , die ein Unternehmen oder einen Prozess verbessern. Ein Beispiel ist ein Motor (– das Ding –) , der Temperaturdaten sendet. Anhand dieser Daten wird beurteilt, ob der Motor erwartungsgemäß funktioniert (– die Erkenntnis). Mithilfe dieser Erkenntnis wird der Wartungsplan für den Motor proaktiv priorisiert (– die Maßnahme).

* Verschiedene Dinge erfassen unterschiedliche Daten.
* IoT-Dienste liefern Erkenntnisse aus diesen Daten und ergänzen sie manchmal durch Daten aus zusätzlichen Quellen.
* Diese Erkenntnisse führen zu Maßnahmen, etwa zur Steuerung von Aktoren in Geräten oder zur Visualisierung von Daten.

### Referenzarchitektur für IoT

![Eine Referenzarchitektur für IoT](../../../../../translated_images/de/iot-reference-architecture.2278b98b55c6d4e8.webp)

Das obige Diagramm zeigt eine Referenzarchitektur für IoT.

> 🎓 Eine *Referenzarchitektur* ist eine beispielhafte Architektur, an der du dich beim Entwurf neuer Systeme orientieren kannst. Wenn du in diesem Fall ein neues IoT-System entwickelst, kannst du der Referenzarchitektur folgen und die Geräte und Dienste dort durch eigene ersetzen, wo es sinnvoll ist.

* **Dinge** sind Geräte, die Daten von Sensoren erfassen und möglicherweise mit Edge-Diensten zusammenarbeiten, um diese Daten zu interpretieren, etwa mit Bildklassifikatoren zur Interpretation von Bilddaten. Die Daten der Geräte werden an einen IoT-Dienst gesendet.
* **Erkenntnisse** stammen aus serverlosen Anwendungen oder aus Analysen gespeicherter Daten.
* **Maßnahmen** können Befehle an Geräte oder die Visualisierung von Daten sein, damit Menschen Entscheidungen treffen können.

![Eine Referenzarchitektur für IoT](../../../../../translated_images/de/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Das obige Diagramm zeigt einige der Komponenten und Dienste, die in diesen Lektionen behandelt wurden, und wie sie in einer Referenzarchitektur für IoT miteinander verbunden sind.

* **Dinge** – Du hast Gerätecode geschrieben, um Daten von Sensoren zu erfassen und Bilder mit Custom Vision zu analysieren, das sowohl in der Cloud als auch auf einem Edge-Gerät ausgeführt wird. Diese Daten wurden an IoT Hub gesendet.
* **Erkenntnisse** – Du hast Azure Functions verwendet, um auf Nachrichten zu reagieren, die an einen IoT Hub gesendet wurden, und Daten zur späteren Analyse in Azure Storage gespeichert.
* **Maßnahmen** – Du hast Aktoren auf Grundlage von Entscheidungen aus der Cloud und an die Geräte gesendeten Befehlen gesteuert und Daten mit Azure Maps visualisiert.


✅ Denk an andere IoT-Geräte, die du verwendet hast, zum Beispiel Haushaltsgeräte im Smart Home. Welche Dinge, Erkenntnisse und Maßnahmen spielen bei diesen Geräten und ihrer Software eine Rolle?

Dieses Muster lässt sich je nach Bedarf beliebig skalieren, indem weitere Geräte und Dienste hinzugefügt werden.

### Daten und Sicherheit

Bei der Festlegung der Architektur deines Systems musst du Daten und Sicherheit stets berücksichtigen.

* Welche Daten sendet und empfängt dein Gerät?
* Wie sollten diese Daten gesichert und geschützt werden?
* Wie sollte der Zugriff auf das Gerät und den Cloud-Dienst kontrolliert werden?

✅ Denk an die Datensicherheit deiner IoT-Geräte. Wie viele dieser Daten sind personenbezogen und sollten sowohl bei der Übertragung als auch bei der Speicherung vertraulich bleiben? Welche Daten sollten nicht gespeichert werden?

## Entwurf eines Systems zur Qualitätskontrolle von Früchten

Wenden wir nun die Idee der Dinge, Erkenntnisse und Maßnahmen auf unseren Fruchtqualitätssensor an, um eine umfassendere End-to-End-Anwendung zu entwerfen.

Stell dir vor, du sollst einen Fruchtqualitätssensor für eine Verarbeitungsanlage entwickeln. Die Früchte laufen über ein Förderbandsystem. Derzeit verbringen Mitarbeitende ihre Zeit damit, die Früchte von Hand zu prüfen und unreife Früchte beim Eintreffen auszusortieren. Um Kosten zu senken, möchte der Anlagenbesitzer ein automatisiertes System.

✅ Einer der Trends, die mit dem Aufstieg des IoT (und der Technologie allgemein) einhergehen, ist, dass Maschinen manuelle Tätigkeiten ersetzen. Recherchiere: Wie viele Arbeitsplätze gehen Schätzungen zufolge durch das IoT verloren? Wie viele neue Arbeitsplätze entstehen durch die Entwicklung von IoT-Geräten?

Du musst ein System entwickeln, das Früchte erkennt, sobald sie auf dem Förderband eintreffen, sie fotografiert und mithilfe eines auf dem Edge-Gerät ausgeführten KI-Modells prüft. Die Ergebnisse werden dann zur Speicherung an die Cloud gesendet. Ist die Frucht unreif, wird eine Benachrichtigung ausgegeben, damit sie aussortiert werden kann.

|   |   |
| - | - |
| **Dinge** | Detektor für Früchte, die auf dem Förderband eintreffen<br>Kamera zum Fotografieren und Klassifizieren der Früchte<br>Edge-Gerät, auf dem der Klassifikator ausgeführt wird<br>Gerät, das vor unreifen Früchten warnt |
| **Erkenntnisse** | Entscheiden, ob die Frucht auf ihre Reife geprüft werden soll<br>Ergebnisse der Reifeklassifizierung speichern<br>Feststellen, ob vor unreifen Früchten gewarnt werden muss |
| **Maßnahmen** | Einen Befehl an ein Gerät senden, um die Frucht zu fotografieren und mit einem Bildklassifikator zu prüfen<br>Einen Befehl an ein Gerät senden, damit es vor der unreifen Frucht warnt |

### Prototyp deiner Anwendung erstellen

![Eine Referenzarchitektur für die Qualitätsprüfung von Früchten](../../../../../translated_images/de/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Das obige Diagramm zeigt eine Referenzarchitektur für diese Prototypanwendung.

* Ein IoT-Gerät mit einem Näherungssensor erkennt, wenn eine Frucht eintrifft. Es sendet eine Nachricht an die Cloud, um mitzuteilen, dass eine Frucht erkannt wurde.
* Eine serverlose Anwendung in der Cloud sendet einen Befehl an ein anderes Gerät, ein Foto aufzunehmen und das Bild zu klassifizieren.
* Ein IoT-Gerät mit Kamera nimmt ein Bild auf und sendet es an einen auf dem Edge-Gerät ausgeführten Bildklassifikator. Die Ergebnisse werden anschließend an die Cloud gesendet.
* Eine serverlose Anwendung in der Cloud speichert diese Informationen zur späteren Analyse, damit der Anteil unreifer Früchte ermittelt werden kann. Ist die Frucht unreif, sendet sie einen Befehl an ein anderes IoT-Gerät, das die Fabrikmitarbeitenden über eine LED vor der unreifen Frucht warnt.

> 💁 Diese gesamte IoT-Anwendung ließe sich auf einem einzigen Gerät implementieren, in das die gesamte Logik zum Starten der Bildklassifizierung und zur Steuerung der LED integriert ist. Ein IoT Hub könnte lediglich dazu dienen, die Anzahl der erkannten unreifen Früchte zu erfassen und das Gerät zu konfigurieren. In dieser Lektion wird die Anwendung erweitert, um die Konzepte für umfangreiche IoT-Anwendungen zu veranschaulichen.

Für den Prototyp implementierst du all dies auf einem einzigen Gerät. Wenn du einen Mikrocontroller verwendest, brauchst du ein separates Edge-Gerät, auf dem der Bildklassifikator ausgeführt wird. Du hast bereits die meisten Kenntnisse erworben, die du für die Entwicklung benötigst.

## Fruchtqualitätsprüfung durch einen Sensor auslösen

Das IoT-Gerät benötigt einen Auslöser, der signalisiert, wann eine Frucht zur Klassifizierung bereit ist. Ein möglicher Auslöser wäre, zu messen, wann sich die Frucht an der richtigen Stelle auf dem Förderband befindet, indem der Abstand zu einem Sensor ermittelt wird.

![Näherungssensoren senden Laserstrahlen zu Objekten wie Bananen und messen, wie lange es dauert, bis der Strahl zurückgeworfen wird](../../../../../translated_images/de/proximity-sensor.f5cd752c77fb62fe.webp)

Mit Näherungssensoren lässt sich der Abstand zwischen dem Sensor und einem Objekt messen. Sie senden üblicherweise einen Strahl elektromagnetischer Strahlung aus, etwa einen Laserstrahl oder Infrarotlicht, und erkennen dann die von einem Objekt zurückgeworfene Strahlung. Anhand der Zeit zwischen dem Aussenden des Laserstrahls und dem Eintreffen des zurückgeworfenen Signals lässt sich der Abstand zum Sensor berechnen.

> 💁 Wahrscheinlich hast du schon Näherungssensoren verwendet, ohne es zu wissen. Bei den meisten Smartphones schaltet sich der Bildschirm aus, wenn du das Gerät ans Ohr hältst, damit du nicht versehentlich mit deinem Ohrläppchen einen Anruf beendest. Möglich macht das ein Näherungssensor: Während eines Anrufs erkennt er ein Objekt in der Nähe des Bildschirms und deaktiviert die Touch-Funktion, bis das Telefon wieder einen bestimmten Abstand entfernt ist.

### Aufgabe – Fruchtqualitätserkennung mithilfe eines Abstandssensors auslösen

Arbeite die passende Anleitung durch, um mit einem Näherungssensor und deinem IoT-Gerät ein Objekt zu erkennen:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Einplatinencomputer – Raspberry Pi](pi-proximity.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-proximity.md)

## Daten für einen Fruchtqualitätssensor

Der Prototyp des Fruchtsensors besteht aus mehreren Komponenten, die miteinander kommunizieren.

![Die Komponenten kommunizieren miteinander](../../../../../translated_images/de/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Ein Näherungssensor misst den Abstand zu einer Frucht und sendet diesen Wert an IoT Hub
* Der Befehl zur Steuerung der Kamera wird von IoT Hub an das Kameragerät gesendet
* Die Ergebnisse der Bildklassifizierung werden an IoT Hub gesendet
* Der Befehl zur Steuerung einer LED, die bei unreifen Früchten warnt, wird von IoT Hub an das Gerät mit der LED gesendet

Es ist sinnvoll, die Struktur dieser Nachrichten vorab festzulegen, bevor du mit der Entwicklung der Anwendung beginnst.

> 💁 Fast alle erfahrenen Entwicklerinnen und Entwickler haben irgendwann im Laufe ihrer Karriere Stunden, Tage oder sogar Wochen damit verbracht, Fehler zu suchen, die durch Abweichungen zwischen den gesendeten und den erwarteten Daten verursacht wurden.

Wenn du beispielsweise Temperaturdaten sendest, wie würdest du das JSON definieren? Du könntest ein Feld mit dem Namen `temperature`verwenden oder die übliche Abkürzung `temp`.

```json
{
    "temperature": 20.7
}
```

im Vergleich zu:

```json
{
    "temp": 20.7
}
```

Du musst auch die Einheiten berücksichtigen: Wird die Temperatur in °C oder °F angegeben? Wenn du die Temperatur mit einem Verbrauchergerät misst und dort die Anzeigeeinheiten geändert werden, musst du sicherstellen, dass die an die Cloud gesendeten Einheiten einheitlich bleiben.

✅ Recherchiere: Wie führten Einheitenprobleme zum Absturz des $125 Millionen Dollar teuren Mars Climate Orbiters?

Überlege, welche Daten für den Fruchtqualitätssensor gesendet werden. Wie würdest du die einzelnen Nachrichten definieren? Wo würdest du die Daten analysieren und entscheiden, welche Daten gesendet werden sollen?

Zum Beispiel: Auslösen der Bildklassifizierung mithilfe des Näherungssensors. Das IoT-Gerät misst den Abstand. Aber wo wird die Entscheidung getroffen? Entscheidet das Gerät, dass die Frucht nah genug ist, und sendet eine Nachricht, die IoT Hub zur Auslösung der Klassifizierung auffordert? Oder sendet es Abstandsmessungen, und IoT Hub trifft die Entscheidung?

Die Antwort auf solche Fragen lautet: Es kommt darauf an. Jeder Anwendungsfall ist anders. Deshalb musst du als IoT-Entwickler das System verstehen, das du entwickelst, wissen, wie es verwendet wird, und die erfassten Daten kennen.

* Wenn die Entscheidung von IoT Hub getroffen wird, musst du mehrere Abstandsmessungen senden.
* Wenn du zu viele Nachrichten sendest, steigen die Kosten für IoT Hub und der Bandbreitenbedarf deiner IoT-Geräte (insbesondere in einer Fabrik mit Millionen von Geräten). Außerdem kann sich dadurch dein Gerät verlangsamen.
* Wenn du die Entscheidung auf dem Gerät triffst, musst du eine Möglichkeit bereitstellen, das Gerät zu konfigurieren und die Maschine fein abzustimmen.

## Entwicklergeräte zur Simulation mehrerer IoT-Geräte verwenden

Für die Entwicklung deines Prototyps muss dein IoT-Entwicklungskit mehrere Geräte simulieren, Telemetriedaten senden und auf Befehle reagieren.

### Mehrere IoT-Geräte auf einem Raspberry Pi oder einer virtuellen IoT-Hardware simulieren

Wenn du einen Einplatinencomputer wie einen Raspberry Pi verwendest, kannst du mehrere Anwendungen gleichzeitig ausführen. So kannst du mehrere IoT-Geräte simulieren, indem du mehrere Anwendungen erstellst, eine pro „IoT-Gerät“. Du kannst beispielsweise jedes Gerät als separate Python-Datei implementieren und die Dateien in verschiedenen Terminalsitzungen ausführen.

> 💁 Beachte, dass manche Hardware nicht funktioniert, wenn mehrere Anwendungen gleichzeitig darauf zugreifen.

### Mehrere Geräte auf einem Mikrocontroller simulieren

Mehrere Geräte auf Mikrocontrollern zu simulieren ist komplizierter. Anders als bei Einplatinencomputern kannst du nicht mehrere Anwendungen gleichzeitig ausführen. Stattdessen musst du die gesamte Logik für alle einzelnen IoT-Geräte in einer einzigen Anwendung unterbringen.

Einige Vorschläge, um diesen Prozess zu vereinfachen:

* Erstellen Sie eine oder mehrere Klassen pro IoT-Gerät – zum Beispiel Klassen mit den Namen `DistanceSensor`, `ClassifierCamera`, `LEDController`. Jede kann eigene `setup` und `loop` -Methoden haben, die von der Haupt- `setup` und `loop` -Funktionen aufgerufen werden.
* Verarbeiten Sie Befehle an einer zentralen Stelle und leiten Sie sie bei Bedarf an die entsprechende Geräteklasse weiter.
* In der Haupt- `loop` Funktion müssen Sie die Zeitsteuerung für jedes einzelne Gerät berücksichtigen. Wenn Sie beispielsweise eine Geräteklasse haben, die alle 10 Sekunden etwas verarbeiten muss, und eine andere, die alle 1 Sekunde etwas verarbeiten muss, verwenden Sie in Ihrer Haupt- `loop` Funktion eine Verzögerung von 1 Sekunde. Jeder `loop` -Aufruf löst den entsprechenden Code für das Gerät aus, das jede Sekunde etwas verarbeiten muss. Verwenden Sie einen Zähler, um jede Schleife mitzuzählen, und verarbeiten Sie das andere Gerät, sobald der Zähler 10 erreicht (und setzen Sie den Zähler anschließend zurück).

## Übergang zum Produktivbetrieb

Der Prototyp bildet die Grundlage für ein fertiges Produktionssystem. Zu den möglichen Änderungen beim Übergang zum Produktivbetrieb gehören:

* Robuste Komponenten – Verwendung von Hardware, die dafür ausgelegt ist, Lärm, Hitze, Vibrationen und Belastungen in einer Fabrik standzuhalten.
* Interne Kommunikation – Einige Komponenten würden direkt miteinander kommunizieren und so den Umweg über die Cloud vermeiden. Daten würden nur zur Speicherung an die Cloud gesendet. Wie dies umgesetzt wird, hängt von der Einrichtung der Fabrik ab: entweder durch direkte Kommunikation oder indem ein Teil des IoT-Dienstes mithilfe eines Gateway-Geräts am Netzwerkrand ausgeführt wird.
* Konfigurationsoptionen – Jede Fabrik und jeder Anwendungsfall ist anders, daher müsste die Hardware konfigurierbar sein. Beispielsweise muss der Näherungssensor möglicherweise verschiedene Früchte in unterschiedlichen Entfernungen erkennen. Anstatt die Entfernung, bei der die Klassifizierung ausgelöst wird, fest im Code zu hinterlegen, sollte sie beispielsweise über die Cloud konfigurierbar sein, etwa mithilfe eines Gerätezwillings.
* Automatisierte Entfernung von Früchten – Anstatt mit einer LED anzuzeigen, dass eine Frucht unreif ist, würden automatisierte Geräte sie entfernen.

✅ Recherchieren Sie: Worin unterscheiden sich Produktionsgeräte sonst noch von Entwicklerkits?

---

## 🚀 Herausforderung

In dieser Lektion haben Sie einige Konzepte kennengelernt, die Sie für die Architektur eines IoT-Systems benötigen. Denken Sie an die vorherigen Projekte zurück. Wie würden sie in die oben gezeigte Referenzarchitektur passen?

Wählen Sie eines der bisherigen Projekte aus und überlegen Sie, wie eine komplexere Lösung aussehen könnte, die mehrere Funktionen vereint, die über die in den Projekten behandelten hinausgehen. Zeichnen Sie die Architektur und überlegen Sie, welche Geräte und Dienste Sie benötigen würden.

Zum Beispiel ein Fahrzeugortungsgerät, das GPS mit Sensoren kombiniert, um Dinge wie die Temperatur in einem Kühlfahrzeug, die Betriebszeiten des Motors und die Identität des Fahrers zu überwachen. Welche Geräte und Dienste sind beteiligt, welche Daten werden übertragen und welche Sicherheits- und Datenschutzaspekte sind zu berücksichtigen?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Wiederholung und Selbststudium

* Lesen Sie mehr über IoT-Architektur in der [Dokumentation zur Azure-IoT-Referenzarchitektur auf Microsoft Learn](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Lesen Sie mehr über Gerätezwillinge in der Dokumentation [„Gerätezwillinge in IoT Hub verstehen und verwenden“ auf Microsoft Learn](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Lesen Sie auf der folgenden Seite mehr über OPC-UA, ein Maschinenkommunikationsprotokoll für die industrielle Automatisierung: [OPC-UA-Seite auf Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Aufgabe

[Erstellen Sie einen Qualitätsdetektor für Früchte](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
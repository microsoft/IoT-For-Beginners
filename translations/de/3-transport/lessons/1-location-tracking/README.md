# Standortverfolgung

![Ein Sketchnote-Überblick über diese Lektion](../../../../../translated_images/de/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzusehen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Einführung

Beim Transport von Lebensmitteln vom Bauernhof zum Verbraucher werden Erzeugnisse in der Regel auf Lastwagen, Schiffe, Flugzeuge oder andere gewerbliche Transportmittel verladen und an einen Ort geliefert – entweder direkt an einen Kunden oder an einen zentralen Umschlagplatz oder ein Lager zur Weiterverarbeitung. Der gesamte End-to-End-Prozess vom Bauernhof bis zum Verbraucher ist Teil eines Prozesses, der als *Lieferkette*. bezeichnet wird. Im folgenden Video der W. P. Carey School of Business der Arizona State University geht es ausführlicher um das Konzept der Lieferkette und ihre Verwaltung.

[![Was ist Lieferkettenmanagement? Ein Video der W. P. Carey School of Business der Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klicke auf das Bild oben, um ein Video anzusehen

IoT-Geräte können deine Lieferkette erheblich verbessern. So kannst du den Standort von Waren verfolgen, den Transport und die Handhabung besser planen und schneller auf Probleme reagieren.

Bei der Verwaltung einer Fahrzeugflotte, beispielsweise von Lastwagen, ist es hilfreich, jederzeit den Standort jedes Fahrzeugs zu kennen. Fahrzeuge können mit GPS-Sensoren ausgestattet werden, die ihren Standort an IoT-Systeme übermitteln. So können die Besitzer den Standort genau bestimmen, die zurückgelegte Route anzeigen und wissen, wann die Fahrzeuge ihr Ziel erreichen. Die meisten Fahrzeuge befinden sich außerhalb der WLAN-Abdeckung und nutzen daher Mobilfunknetze, um diese Art von Daten zu übermitteln. Manchmal ist der GPS-Sensor in komplexere IoT-Geräte wie elektronische Fahrtenbücher integriert. Diese Geräte erfassen, wie lange ein Lastwagen unterwegs war, um sicherzustellen, dass die Fahrer die örtlichen Arbeitszeitgesetze einhalten.

In dieser Lektion lernst du, den Standort eines Fahrzeugs mithilfe eines Global Positioning System zu verfolgen (GPS) Sensors.

In dieser Lektion behandeln wir:

* [Vernetzte Fahrzeuge](#connected-vehicles)
* [Geodätische Koordinaten](#geospatial-coordinates)
* [Global Positioning Systems (GPS)](#global-positioning-systems-gps)
* [GPS-Sensordaten lesen](#read-gps-sensor-data)
* [NMEA-GPS-Daten](#nmea-gps-data)
* [GPS-Sensordaten dekodieren](#decode-gps-sensor-data)

## Vernetzte Fahrzeuge

Das IoT verändert den Warentransport durch den Aufbau von Flotten aus *vernetzten Fahrzeugen*. Diese Fahrzeuge sind mit zentralen IT-Systemen verbunden und übermitteln Informationen zu ihrem Standort sowie weitere Sensordaten. Eine Flotte vernetzter Fahrzeuge bietet zahlreiche Vorteile:

* Standortverfolgung – du kannst jederzeit genau feststellen, wo sich ein Fahrzeug befindet. So kannst du:

  * Benachrichtigungen erhalten, wenn ein Fahrzeug bald am Ziel eintrifft, und ein Team zum Entladen bereitstellen
  * Gestohlene Fahrzeuge lokalisieren
  * Standort- und Routendaten mit Verkehrsstörungen kombinieren, damit Fahrzeuge während der Fahrt umgeleitet werden können
  * Steuervorschriften einhalten. In einigen Ländern wird für Fahrzeuge eine Abgabe entsprechend der auf öffentlichen Straßen zurückgelegten Strecke erhoben, (zum Beispiel [die RUC in Neuseeland](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)). Wenn bekannt ist, wann ein Fahrzeug auf öffentlichen und wann auf privaten Straßen unterwegs ist, lässt sich die fällige Steuer leichter berechnen.
  * Wissen, wohin im Falle einer Panne Wartungsteams geschickt werden müssen

* Telemetrie des Fahrers – damit lässt sich sicherstellen, dass Fahrer Geschwindigkeitsbegrenzungen einhalten, angemessen schnell durch Kurven fahren, frühzeitig und effizient bremsen und sicher fahren. Vernetzte Fahrzeuge können außerdem mit Kameras ausgestattet sein, die Vorfälle aufzeichnen. Diese Aufzeichnungen können mit der Versicherung verknüpft werden, sodass sichere Fahrer niedrigere Beiträge erhalten.

* Einhaltung der Lenkzeiten – damit wird sichergestellt, dass Fahrer entsprechend den Zeiten, zu denen sie den Motor ein- und ausschalten, nur innerhalb der gesetzlich erlaubten Arbeitszeiten fahren.

Diese Vorteile lassen sich kombinieren – zum Beispiel kann die Überwachung der Lenkzeiten mit der Standortverfolgung verbunden werden, um Fahrer umzuleiten, wenn sie ihr Ziel nicht innerhalb der erlaubten Lenkzeit erreichen können. Sie lassen sich außerdem mit weiterer fahrzeugspezifischer Telemetrie kombinieren, etwa mit Temperaturdaten von temperaturgeregelten Lastwagen. So können Fahrzeuge umgeleitet werden, wenn auf ihrer aktuellen Route die Waren nicht auf der vorgeschriebenen Temperatur gehalten werden können.

> 🎓 Logistik ist der Transport von Waren von einem Ort zu einem anderen, beispielsweise von einem Bauernhof zu einem Supermarkt über ein oder mehrere Lagerhäuser. Ein Bauer verpackt Kisten mit Tomaten, die auf einen Lastwagen geladen und zu einem zentralen Lager gebracht werden. Dort werden sie auf einen zweiten Lastwagen umgeladen, der möglicherweise verschiedene Arten von Erzeugnissen enthält. Anschließend werden diese zu einem Supermarkt geliefert.

Die zentrale Komponente der Fahrzeugverfolgung ist GPS – Sensoren, die ihren Standort überall auf der Erde genau bestimmen können. In dieser Lektion lernst du, einen GPS-Sensor zu verwenden. Zunächst erfährst du, wie man einen Ort auf der Erde definiert.

## Geodätische Koordinaten

Geodätische Koordinaten dienen dazu, Punkte auf der Erdoberfläche festzulegen. Das ist vergleichbar damit, wie Koordinaten verwendet werden, um einen Pixel auf einem Computerbildschirm zu zeichnen oder Stiche beim Kreuzstich zu positionieren. Ein einzelner Punkt wird durch ein Koordinatenpaar angegeben. So befindet sich beispielsweise der Microsoft-Campus in Redmond, Washington, USA, bei 47.6423109, -122.1390293.

### Breiten- und Längengrad

Die Erde ist eine Kugel – ein dreidimensionaler Kreis. Deshalb werden Punkte anhand einer Einteilung in 360 Grad festgelegt, wie bei der Geometrie von Kreisen. Der Breitengrad misst die Anzahl der Grad in Nord-Süd-Richtung, der Längengrad die Anzahl der Grad in Ost-West-Richtung.

> 💁 Niemand kennt wirklich den ursprünglichen Grund dafür, warum Kreise in 360 Grad eingeteilt werden. Die [Grad (Winkel) Seite auf Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) nennt einige der möglichen Gründe.

![Breitengradlinien: 90° am Nordpol, 45° auf halbem Weg zwischen Nordpol und Äquator, 0° am Äquator, -45° auf halbem Weg zwischen Äquator und Südpol und -90° am Südpol](../../../../../translated_images/de/latitude-lines.11d8d91dfb2014a5.webp)

Der Breitengrad wird anhand von Linien gemessen, die die Erde umkreisen und parallel zum Äquator verlaufen. Sie teilen die Nord- und Südhalbkugel jeweils in 90° ein. Der Äquator liegt bei 0°, der Nordpol bei 90°, auch 90° Nord genannt, und der Südpol bei -90° oder 90° Süd.

Der Längengrad wird als Anzahl der nach Osten oder Westen gemessenen Grad angegeben. Der Nullmeridian bei 0° wird als *Nullmeridian*, bezeichnet. Er wurde 1884 als eine Linie festgelegt, die vom Nordpol zum Südpol verläuft und durch das [Royal Observatory in Greenwich, England](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Längengradlinien, die westlich des Nullmeridians von -180° bis 0° auf dem Nullmeridian und östlich des Nullmeridians bis 180° verlaufen](../../../../../translated_images/de/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Ein Meridian ist eine gedachte gerade Linie, die vom Nordpol zum Südpol verläuft und einen Halbkreis bildet.

Um den Längengrad eines Punktes zu messen, misst man die Anzahl der Grad entlang des Äquators vom Nullmeridian bis zu einem Meridian, der durch diesen Punkt verläuft. Der Längengrad reicht von -180° oder 180° West über 0° am Nullmeridian bis 180° oder 180° Ost. 180° und -180° bezeichnen denselben Punkt: den Antimeridian oder 180. Meridian. Dieser Meridian liegt auf der dem Nullmeridian gegenüberliegenden Seite der Erde.

> 💁 Der Antimeridian ist nicht mit der Internationalen Datumsgrenze zu verwechseln. Sie verläuft ungefähr an derselben Stelle, ist jedoch keine gerade Linie und weicht aus, um geopolitische Grenzen zu berücksichtigen.

✅ Recherchiere: Finde den Breiten- und Längengrad deines aktuellen Standorts heraus.

### Grad, Minuten und Sekunden oder Dezimalgrad

Traditionell wurden Breiten- und Längengrade mit dem Sexagesimalsystem, also dem Zahlensystem zur Basis 60, gemessen. Es wurde von den alten Babyloniern verwendet, die die ersten Messungen und Aufzeichnungen von Zeit und Entfernung vornahmen. Wahrscheinlich verwendest du das Sexagesimalsystem jeden Tag, ohne es zu merken – indem du Stunden in 60 Minuten und Minuten in 60 Sekunden unterteilst.

Längen- und Breitengrade werden in Grad, Minuten und Sekunden gemessen. Eine Minute entspricht 1/60 eines Grades, und eine Sekunde entspricht 1/60 einer Minute.

Am Äquator gilt zum Beispiel:

* 1° Breitengrad entspricht **111,3 Kilometern**
* 1 Minute Breitengrad entspricht 111,3/60 = **1,855 Kilometern**
* 1 Sekunde Breitengrad entspricht 1,855/60 = **0,031 Kilometern**

Das Symbol für eine Minute ist ein einfaches Anführungszeichen, das für eine Sekunde ein doppeltes Anführungszeichen. 2 Grad, 17 Minuten und 43 Sekunden würden beispielsweise als 2°17'43" geschrieben. Sekundenbruchteile werden als Dezimalzahlen angegeben. Eine halbe Sekunde wäre zum Beispiel 0°0'0.5".

Computer arbeiten nicht mit dem Zahlensystem zur Basis 60. Daher werden diese Koordinaten bei der Verwendung von GPS-Daten in den meisten Computersystemen als Dezimalgrad angegeben. So entspricht 2°17'43" beispielsweise 2.295277. Das Gradzeichen wird normalerweise weggelassen.

Koordinaten eines Punktes werden immer angegeben als `latitude, longitude`, daher gilt für das zuvor genannte Beispiel des Microsoft-Campus bei 47.6423109,-122.117198:

* Ein Breitengrad von 47.6423109 (47.6423109 Grad nördlich des Äquators)
* Ein Längengrad von -122.1390293 (122.1390293 Grad westlich des Nullmeridians).

![Der Microsoft-Campus bei 47.6423109,-122.117198](../../../../../translated_images/de/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Global Positioning Systems (GPS)

GPS-Systeme verwenden mehrere Satelliten, die die Erde umkreisen, um deinen Standort zu bestimmen. Wahrscheinlich hast du GPS-Systeme schon verwendet, ohne es zu wissen – zum Beispiel, um deinen Standort in einer Karten-App wie Apple Maps oder Google Maps auf deinem Smartphone zu finden, um in einer Mitfahr-App wie Uber oder Lyft zu sehen, wo sich dein Fahrzeug befindet, oder bei der Satellitennavigation, auch (Satellitennavigation) in deinem Auto genannt.

> 🎓 Die Satelliten der „Satellitennavigation“ sind GPS-Satelliten!

GPS-Systeme funktionieren mit mehreren Satelliten, die jeweils ein Signal mit ihrer aktuellen Position und einem präzisen Zeitstempel senden. Diese Signale werden über Funkwellen übertragen und von einer Antenne im GPS-Sensor empfangen. Ein GPS-Sensor erfasst diese Signale und misst anhand der aktuellen Zeit, wie lange das Signal vom Satelliten bis zum Sensor unterwegs war. Da die Geschwindigkeit von Funkwellen konstant ist, kann der GPS-Sensor mithilfe des gesendeten Zeitstempels berechnen, wie weit der Sensor vom Satelliten entfernt ist. Indem er die Daten von mindestens drei Satelliten mit den übermittelten Positionen kombiniert, kann der GPS-Sensor seinen Standort auf der Erde genau bestimmen.

> 💁 GPS-Sensoren benötigen Antennen, um Funkwellen zu empfangen. Die in Lastwagen und Autos mit integriertem GPS eingebauten Antennen sind so positioniert, dass sie ein gutes Signal empfangen, meist an der Windschutzscheibe oder auf dem Dach. Wenn du ein separates GPS-System wie ein Smartphone oder ein IoT-Gerät verwendest, musst du sicherstellen, dass die im GPS-System oder Telefon eingebaute Antenne freie Sicht zum Himmel hat, beispielsweise wenn sie an der Windschutzscheibe befestigt ist.

![Wenn die Entfernung des Sensors zu mehreren Satelliten bekannt ist, lässt sich der Standort berechnen](../../../../../translated_images/de/gps-satellites.04acf1148fe25fbf.webp)

GPS-Satelliten umkreisen die Erde und befinden sich nicht an einem festen Punkt über dem Sensor. Daher umfassen Standortdaten neben Breiten- und Längengrad auch die Höhe über dem Meeresspiegel.

Früher beschränkte das US-Militär die Genauigkeit von GPS auf etwa 5 Meter. Diese Einschränkung wurde im Jahr 2000 aufgehoben, wodurch eine Genauigkeit von 30 Zentimetern möglich wurde. Aufgrund von Signalstörungen lässt sich diese Genauigkeit nicht immer erreichen.

✅ Wenn du ein Smartphone hast, öffne die Karten-App und prüfe, wie genau dein Standort bestimmt wird. Es kann etwas dauern, bis dein Telefon mehrere Satelliten erfasst hat und den Standort genauer bestimmen kann.

> 💁 Die Satelliten enthalten Atomuhren, die unglaublich genau sind. Im Vergleich zu Atomuhren auf der Erde gehen sie jedoch täglich um 38 Mikrosekunden (0,0000038 Sekunden) nach. Das liegt daran, dass die Zeit gemäß Einsteins spezieller und allgemeiner Relativitätstheorie mit zunehmender Geschwindigkeit langsamer vergeht – die Satelliten bewegen sich schneller als die Erdrotation. Diese Abweichung diente als Beweis für die Vorhersagen der speziellen und allgemeinen Relativitätstheorie und muss bei der Entwicklung von GPS-Systemen berücksichtigt werden. Auf einem GPS-Satelliten vergeht die Zeit tatsächlich langsamer.

GPS-Systeme wurden von verschiedenen Ländern und Staatenverbünden entwickelt und in Betrieb genommen, darunter die USA, Russland, Japan, Indien, die EU und China. Moderne GPS-Sensoren können sich mit den meisten dieser Systeme verbinden, um schneller und genauer eine Positionsbestimmung durchzuführen.

> 🎓 Die Satellitengruppen der jeweiligen Systeme werden als Konstellationen bezeichnet.

## GPS-Sensordaten lesen

Die meisten GPS-Sensoren übertragen GPS-Daten über UART.

> ⚠️ UART wurde in [Projekt 2, Lektion 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart)behandelt. Schau bei Bedarf noch einmal in diese Lektion.

Du kannst einen GPS-Sensor an deinem IoT-Gerät verwenden, um GPS-Daten abzurufen.

### Aufgabe – GPS-Sensor anschließen und GPS-Daten auslesen

Befolge die passende Anleitung, um mit deinem IoT-Gerät GPS-Daten auszulesen:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Einplatinencomputer – Raspberry Pi](pi-gps-sensor.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-gps-sensor.md)

## NMEA-GPS-Daten

Beim Ausführen des Codes hast du möglicherweise etwas in der Ausgabe gesehen, das wie Kauderwelsch aussah. Tatsächlich handelt es sich um standardisierte GPS-Daten, und jedes Element hat eine Bedeutung.

GPS-Sensoren geben Daten mithilfe von NMEA-Nachrichten und nach dem Standard NMEA 0183 aus. NMEA ist ein Akronym für die [National Marine Electronics Association](https://www.nmea.org), ein in den USA ansässiger Branchenverband, der Standards für die Kommunikation zwischen Schiffselektronikgeräten festlegt.

> 💁 Dieser Standard ist proprietär und kostet mindestens US$2.000, aber genügend Informationen darüber sind öffentlich zugänglich, sodass der größte Teil des Standards zurückentwickelt wurde und in Open-Source- und anderem nicht kommerziellen Code einfließen kann.

Diese Nachrichten sind textbasiert. Jede Nachricht besteht aus einem *Satz* , der mit einem `$` Zeichen beginnt, gefolgt von 2 Zeichen, die die Quelle der Nachricht angeben (z. B. GP für das US-amerikanische GPS-System, GN für GLONASS, das russische GPS-System)und 3 Zeichen, die den Nachrichtentyp angeben. Der Rest der Nachricht besteht aus durch Kommas getrennten Feldern und endet mit einem Zeilenumbruchzeichen.

Einige der Nachrichtentypen, die empfangen werden können, sind:

| Typ | Beschreibung |
| ---- | ----------- |
| GGA | GPS-Fixdaten, einschließlich Breitengrad, Längengrad und Höhe des GPS-Sensors sowie der Anzahl der Satelliten in Sichtweite, anhand derer dieser Fix berechnet wird. |
| ZDA | Das aktuelle Datum und die aktuelle Uhrzeit einschließlich der lokalen Zeitzone |
| GSV | Details zu den sichtbaren Satelliten – also den Satelliten, von denen der GPS-Sensor Signale empfangen kann |

> 💁 GPS-Daten enthalten Zeitstempel. Dein IoT-Gerät kann daher bei Bedarf die Uhrzeit von einem GPS-Sensor beziehen, statt sich auf einen NTP-Server oder eine interne Echtzeituhr zu verlassen.

Die GGA-Nachricht enthält den aktuellen Standort im `(dd)dmm.mmmm` Format sowie ein einzelnes Zeichen zur Angabe der Richtung. Das `d` im Format sind Grad, die `m` Minuten, wobei Sekunden als Dezimalstellen der Minuten angegeben werden. Beispielsweise entspräche 2°17'43" dem Wert 217,716666667 – 2 Grad und 17,716666667 Minuten.

Das Richtungszeichen kann `N` oder `S` für den Breitengrad stehen, um Nord oder Süd anzugeben, und `E` oder `W` für den Längengrad stehen, um Ost oder West anzugeben. Beispielsweise hätte ein Breitengrad von 2°17'43" das Richtungszeichen `N`, bei -2°17'43" wäre das Richtungszeichen `S`.

Zum Beispiel der NMEA-Satz `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Der Breitengrad beträgt `4738.538654,N`, was in Dezimalgrad umgerechnet 47,6423109 ergibt. `4738.538654` ist 47,6423109, und das Richtungszeichen ist `N` (Nord), also ist der Breitengrad positiv.

* Der Längengrad beträgt `12208.341758,W`, was in Dezimalgrad umgerechnet -122,1390293 ergibt. `12208.341758` ist 122,1390293°, und das Richtungszeichen ist `W` (West), also ist der Längengrad negativ.

## GPS-Sensordaten dekodieren

Anstatt die unverarbeiteten NMEA-Daten zu verwenden, ist es besser, sie in ein nützlicheres Format zu dekodieren. Es gibt mehrere Open-Source-Bibliotheken, die dir dabei helfen, nützliche Daten aus den unverarbeiteten NMEA-Nachrichten zu extrahieren.

### Aufgabe – GPS-Sensordaten dekodieren

Arbeite die passende Anleitung durch, um GPS-Sensordaten mit deinem IoT-Gerät zu dekodieren:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-gps-decode.md)

---

## 🚀 Herausforderung

Schreibe deinen eigenen NMEA-Decoder! Anstatt dich beim Dekodieren von NMEA-Sätzen auf Bibliotheken von Drittanbietern zu verlassen: Kannst du einen eigenen Decoder schreiben, um Breitengrad und Längengrad aus NMEA-Sätzen zu extrahieren?

## Abschlussquiz

[Abschlussquiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Wiederholung und Selbststudium

* Lies mehr über Geokoordinaten auf der [Wikipedia-Seite zum geografischen Koordinatensystem](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Informiere dich auf der [Wikipedia-Seite zum Nullmeridian](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Recherchiere die verschiedenen GPS-Systeme, die von Regierungen und politischen Bündnissen weltweit betrieben werden, zum Beispiel in der EU, Japan, Russland, Indien und den USA.

## Aufgabe

[Untersuche weitere GPS-Daten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
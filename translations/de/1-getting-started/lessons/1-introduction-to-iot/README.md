# Einführung in das IoT

![Ein sketchnoteartiger Überblick über diese Lektion](../../../../../translated_images/de/lesson-1.2606670fa61ee904.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzuzeigen.

Diese Lektion wurde im Rahmen der [Hello-IoT-Reihe](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) des [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)unterrichtet. Die Lektion wurde in zwei Videos aufgeteilt – eine einstündige Lektion und eine einstündige Sprechstunde, in der Teile der Lektion vertieft und Fragen beantwortet wurden.

[![Lektion 1: Einführung in das IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lektion 1: Einführung in das IoT – Sprechstunde](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Klicke auf die Bilder oben, um die Videos anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Einführung

In dieser Lektion behandeln wir einige Einführungsthemen rund um das Internet der Dinge und richten deine Hardware ein.

In dieser Lektion behandeln wir:

* [Was ist das „Internet der Dinge“?](#what-is-the-internet-of-things)
* [IoT-Geräte](#iot-devices)
* [Richte dein Gerät ein](#set-up-your-device)
* [Anwendungsbereiche des IoT](#applications-of-iot)
* [Beispiele für IoT-Geräte, die du vielleicht in deiner Umgebung hast](#examples-of-iot-devices-you-may-have-around-you)

## Was ist das „Internet der Dinge“?

Der Begriff „Internet der Dinge“ wurde geprägt von [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) im Jahr 1999, um die Verbindung des Internets mit der physischen Welt über Sensoren zu beschreiben. Seitdem wird der Begriff für alle Geräte verwendet, die mit der physischen Welt um sie herum interagieren, indem sie entweder Daten über Sensoren erfassen oder über Aktoren Interaktionen mit der realen Welt ermöglichen (Geräte, die beispielsweise einen Schalter oder eine LED einschalten), und die in der Regel mit anderen Geräten oder dem Internet verbunden sind.

> **Sensoren** erfassen Informationen aus der Umgebung, beispielsweise Geschwindigkeit, Temperatur oder Standort.
>
> **Aktoren** wandeln elektrische Signale in Interaktionen mit der realen Welt um, etwa indem sie einen Schalter betätigen, Lichter einschalten, Geräusche erzeugen oder Steuersignale an andere Hardware senden, zum Beispiel zum Einschalten einer Steckdose.

Das IoT als Technologiebereich umfasst mehr als nur Geräte – dazu gehören auch cloudbasierte Dienste, die Sensordaten verarbeiten oder Anfragen an Aktoren senden können, die mit IoT-Geräten verbunden sind. Dazu zählen auch Geräte, die keine Internetverbindung haben oder benötigen und oft als Edge-Geräte bezeichnet werden. Diese Geräte können Sensordaten selbst verarbeiten und darauf reagieren, meist mithilfe von KI-Modellen, die in der Cloud trainiert wurden.

Das IoT ist ein schnell wachsendes Technologiefeld. Schätzungen zufolge waren Ende 2020 30 Milliarden IoT-Geräte im Einsatz und mit dem Internet verbunden. Für 2025 wird geschätzt, dass IoT-Geräte fast 80 Zettabyte an Daten erfassen werden, also 80 Billionen Gigabyte. Das ist eine ganze Menge Daten!

![Ein Diagramm zeigt die Zahl aktiver IoT-Geräte im Zeitverlauf mit einem Aufwärtstrend von weniger als 5 Milliarden im Jahr 2015 auf über 30 Milliarden im Jahr 2025](../../../../../images/connected-iot-devices.svg)

✅ Recherchiere ein wenig: Wie viele der von IoT-Geräten erzeugten Daten werden tatsächlich genutzt und wie viele sind verschwendet? Warum werden so viele Daten ignoriert?

Diese Daten sind der Schlüssel zum Erfolg des IoT. Um als IoT-Entwickler erfolgreich zu sein, musst du verstehen, welche Daten du erfassen musst, wie du sie erfasst, wie du auf ihrer Grundlage Entscheidungen triffst und wie du diese Entscheidungen bei Bedarf nutzt, um mit der physischen Welt zu interagieren.

## IoT-Geräte

Das **T** in IoT steht für **Things** – also Dinge bzw. Geräte, die mit der physischen Welt um sie herum interagieren, indem sie entweder Daten über Sensoren erfassen oder über Aktoren Interaktionen mit der realen Welt ermöglichen.

Geräte für den privaten oder gewerblichen Gebrauch, etwa Fitness-Tracker für Verbraucher oder industrielle Maschinensteuerungen, werden in der Regel speziell angefertigt. Sie verwenden maßgeschneiderte Leiterplatten und möglicherweise sogar maßgeschneiderte Prozessoren, die auf die Anforderungen einer bestimmten Aufgabe zugeschnitten sind – sei es, klein genug für ein Handgelenk zu sein oder robust genug für den Einsatz in einer Fabrikumgebung mit hohen Temperaturen, starker Belastung oder starken Vibrationen.

Wenn du als Entwickler IoT kennenlernst oder einen Geräteprototyp erstellst, solltest du mit einem Entwicklerkit beginnen. Dabei handelt es sich um vielseitig einsetzbare IoT-Geräte für Entwickler, die oft Funktionen bieten, die ein Produktionsgerät nicht hätte, beispielsweise eine Reihe externer Pins zum Anschließen von Sensoren oder Aktoren, Hardware zur Unterstützung des Debuggings oder zusätzliche Komponenten, die bei einer großen Produktionsserie unnötige Kosten verursachen würden.

Diese Entwicklerkits gehören in der Regel zu einer von zwei Kategorien: Mikrocontroller und Einplatinencomputer. Sie werden hier vorgestellt, und in der nächsten Lektion gehen wir näher auf sie ein.

> 💁 Auch dein Smartphone kann als vielseitig einsetzbares IoT-Gerät betrachtet werden, mit integrierten Sensoren und Aktoren. Verschiedene Apps nutzen diese Sensoren und Aktoren auf unterschiedliche Weise und greifen dabei auf verschiedene Clouddienste zurück. Es gibt sogar IoT-Tutorials, in denen eine Smartphone-App als IoT-Gerät verwendet wird.

### Mikrocontroller

Ein Mikrocontroller (auch MCU genannt, kurz für microcontroller unit) ist ein kleiner Computer, der aus Folgendem besteht:

🧠 Eine oder mehrere zentrale Verarbeitungseinheiten (CPUs) – das „Gehirn“ des Mikrocontrollers, das dein Programm ausführt

💾 Speicher (RAM und Programmspeicher) – hier werden dein Programm, deine Daten und Variablen gespeichert

🔌 Programmierbare Eingabe/Ausgabe (I/O) Anschlüsse – zur Kommunikation mit externen Peripheriegeräten (angeschlossene Geräte) wie Sensoren und Aktoren

Mikrocontroller sind in der Regel kostengünstige Computer. Der durchschnittliche Preis der in kundenspezifischer Hardware verwendeten Modelle ist auf etwa US$0.50 gesunken, manche Geräte kosten sogar nur US$0.03. Entwicklerkits sind bereits ab US$4 erhältlich, wobei die Kosten mit zusätzlichen Funktionen steigen. Das [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), ein Mikrocontroller-Entwicklerkit von [Seeed studios](https://www.seeedstudio.com) mit Sensoren, Aktoren, WLAN und einem Bildschirm kostet etwa US$30.

![Ein Wio Terminal](../../../../../translated_images/de/wio-terminal.b8299ee16587db9a.webp)

> 💁 Wenn du im Internet nach Mikrocontrollern suchst, solltest du vorsichtig sein, wenn du nach dem Begriff **MCU** suchst, da du damit viele Ergebnisse zum Marvel Cinematic Universe statt zu Mikrocontrollern erhältst.

Mikrocontroller sind dafür konzipiert, für eine begrenzte Anzahl sehr spezifischer Aufgaben programmiert zu werden, und nicht als vielseitige Computer wie PCs oder Macs. Abgesehen von sehr speziellen Szenarien kannst du keinen Monitor, keine Tastatur und keine Maus anschließen und sie für allgemeine Aufgaben verwenden.

Mikrocontroller-Entwicklerkits enthalten häufig zusätzliche integrierte Sensoren und Aktoren. Die meisten Platinen haben eine oder mehrere programmierbare LEDs sowie weitere Geräte, beispielsweise Standardanschlüsse zum Hinzufügen weiterer Sensoren oder Aktoren aus verschiedenen Hersteller-Ökosystemen oder integrierte Sensoren (in der Regel die gängigsten, etwa Temperatursensoren). Einige Mikrocontroller haben eine integrierte drahtlose Verbindung wie Bluetooth oder WLAN oder zusätzliche Mikrocontroller auf der Platine, die diese Verbindung ermöglichen.

> 💁 Mikrocontroller werden normalerweise in C/C++ programmiert.

### Einplatinencomputer

Ein Einplatinencomputer ist ein kleines Computergerät, bei dem alle Komponenten eines vollständigen Computers auf einer einzigen kleinen Platine untergebracht sind. Diese Geräte haben ähnliche technische Daten wie Desktop- oder Laptop-PCs oder Macs und führen ein vollständiges Betriebssystem aus. Sie sind jedoch kleiner, verbrauchen weniger Strom und sind deutlich günstiger.

![Ein Raspberry Pi 4](../../../../../translated_images/de/raspberry-pi-4.fd4590d308c3d456.webp)

Der Raspberry Pi ist einer der beliebtesten Einplatinencomputer.

Wie ein Mikrocontroller haben Einplatinencomputer eine CPU, Speicher und Eingabe/Ausgabepins. Sie verfügen jedoch über zusätzliche Funktionen wie einen Grafikchip zum Anschließen von Monitoren, Audioausgänge und USB-Anschlüsse zum Verbinden von Tastaturen, Mäusen und anderen gängigen USB-Geräten wie Webcams oder externen Speichergeräten. Programme und Betriebssystem werden auf SD-Karten oder Festplatten gespeichert und nicht auf einem in die Platine integrierten Speicherchip.

> 🎓 Du kannst dir einen Einplatinencomputer als kleinere und günstigere Version des PCs oder Macs vorstellen, auf dem du gerade dies liest, ergänzt um GPIO (Allzweck-Eingabe/Ausgabe) Pins zur Interaktion mit Sensoren und Aktoren.

Einplatinencomputer sind vollwertige Computer und können daher in jeder Programmiersprache programmiert werden. IoT-Geräte werden typischerweise in Python programmiert.

### Hardwareoptionen für die restlichen Lektionen

Alle folgenden Lektionen enthalten Aufgaben, bei denen ein IoT-Gerät mit der physischen Welt interagiert und mit der Cloud kommuniziert. Jede Lektion unterstützt drei Geräteoptionen: Arduino (mit einem Wio Terminal von Seeed Studios), oder einen Einplatinencomputer, entweder ein physisches Gerät (einen Raspberry Pi 4) oder einen virtuellen Einplatinencomputer, der auf deinem PC oder Mac läuft.

In der [Hardwareanleitung](../../../hardware.md).

> 💁 Du musst keine IoT-Hardware kaufen, um die Aufgaben zu erledigen. Du kannst alles mit einem virtuellen Einplatinencomputer machen.

Welche Hardware du auswählst, bleibt dir überlassen. Es hängt davon ab, was du zu Hause oder in deiner Schule zur Verfügung hast und welche Programmiersprache du kennst oder lernen möchtest. Beide Hardwarevarianten verwenden dasselbe Sensor-Ökosystem. Wenn du also mit einer Option beginnst, kannst du zur anderen wechseln, ohne den größten Teil des Kits ersetzen zu müssen. Mit dem virtuellen Einplatinencomputer lernst du so, als würdest du einen Raspberry Pi verwenden. Der Großteil des Codes lässt sich auf den Pi übertragen, falls du dir später ein Gerät und Sensoren anschaffst.

### Arduino-Entwicklerkit

Wenn du lernen möchtest, Mikrocontroller zu entwickeln, kannst du die Aufgaben mit einem Arduino-Gerät erledigen. Du benötigst grundlegende Kenntnisse der Programmierung in C/C++. In den Lektionen wird nur Code behandelt, der für das Arduino-Framework, die verwendeten Sensoren und Aktoren sowie die Bibliotheken zur Kommunikation mit der Cloud relevant ist.

Für die Aufgaben verwenden wir [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) mit der [PlatformIO-Erweiterung für die Mikrocontrollerentwicklung](https://platformio.org). Wenn du mit diesem Tool vertraut bist, kannst du auch die Arduino IDE verwenden. Dafür werden jedoch keine Anweisungen bereitgestellt.

### Entwicklerkit mit Einplatinencomputer

Wenn du IoT-Entwicklung mit Einplatinencomputern lernen möchtest, kannst du die Aufgaben mit einem Raspberry Pi oder einem virtuellen Gerät erledigen, das auf deinem PC oder Mac läuft.

Du benötigst grundlegende Kenntnisse der Python-Programmierung, da in den Lektionen nur Code behandelt wird, der für die verwendeten Sensoren und Aktoren sowie die Bibliotheken zur Kommunikation mit der Cloud relevant ist.

> 💁 Wenn du Python programmieren lernen möchtest, sieh dir diese beiden Videoserien an:
>
> * [Python für Anfänger](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Mehr Python für Anfänger](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Für die Aufgaben verwenden wir [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Wenn du einen Raspberry Pi verwendest, kannst du ihn mit der vollständigen Desktopversion von Raspberry Pi OS betreiben und den gesamten Code direkt auf dem Pi mit [der Raspberry-Pi-OS-Version von VS Code](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn)schreiben. Alternativ kannst du deinen Pi als Headless-Gerät betreiben und den Code von deinem PC oder Mac aus mit VS Code und der [Remote-SSH-Erweiterung](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) schreiben. Damit kannst du eine Verbindung zu deinem Pi herstellen und Code bearbeiten, debuggen und ausführen, als würdest du direkt darauf programmieren.

Wenn du die virtuelle Geräteoption verwendest, programmierst du direkt auf deinem Computer. Anstatt auf Sensoren und Aktoren zuzugreifen, verwendest du ein Tool, das diese Hardware simuliert, von dir festgelegte Sensorwerte bereitstellt und die Ergebnisse der Aktoren auf dem Bildschirm anzeigt.

## Richte dein Gerät ein

Bevor du mit der Programmierung deines IoT-Geräts beginnen kannst, musst du es zunächst ein wenig einrichten. Folge den passenden Anweisungen unten, je nachdem, welches Gerät du verwendest.

> 💁 Wenn du noch kein Gerät hast, lies die [Hardwareanleitung](../../../hardware.md) darin erfährst du, welches Gerät du verwenden möchtest und welche zusätzliche Hardware du kaufen musst. Du musst keine Hardware kaufen, da alle Projekte mit virtueller Hardware ausgeführt werden können.

Diese Anleitungen enthalten auch Links zu Websites von Drittanbietern, die von den Herstellern der verwendeten Hardware oder Tools bereitgestellt werden. So kannst du sicher sein, stets die aktuellsten Anweisungen für die verschiedenen Tools und Hardwarekomponenten zu verwenden.

Arbeite die passende Anleitung durch, um dein Gerät einzurichten und ein „Hello World“-Projekt abzuschließen. Dies ist der erste Schritt zur Entwicklung eines IoT-Nachtlichts im Laufe der vier Lektionen dieses Einstiegsteils.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Einplatinencomputer – Raspberry Pi](pi.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device.md)

✅ Sowohl für Arduino als auch für Einplatinencomputer verwendest du VS Code. Wenn du es noch nicht kennst, erfährst du mehr auf der [VS-Code-Website](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Anwendungsbereiche des IoT

Das IoT umfasst eine Vielzahl von Anwendungsfällen, die sich in einige große Gruppen einteilen lassen:

* Consumer-IoT
* Gewerbliches IoT
* Industrielles IoT
* Infrastruktur-IoT

✅ Recherchiere ein wenig: Finde für jeden der unten beschriebenen Bereiche ein konkretes Beispiel, das nicht im Text genannt wird.

### Consumer-IoT

Consumer-IoT bezeichnet IoT-Geräte, die Verbraucher kaufen und zu Hause nutzen. Einige dieser Geräte sind unglaublich nützlich, etwa intelligente Lautsprecher, intelligente Heizungen und Saugroboter. Andere sind hinsichtlich ihres Nutzens fragwürdig, etwa sprachgesteuerte Wasserhähne, die sich nicht mehr abstellen lassen, weil die Sprachsteuerung dich wegen des rauschenden Wassers nicht hören kann.

Consumer-IoT-Geräte ermöglichen es Menschen, in ihrem Umfeld mehr zu erreichen, insbesondere den 1 Milliarde Menschen mit Behinderung. Saugroboter können Menschen mit Mobilitätseinschränkungen, die nicht selbst staubsaugen können, saubere Böden ermöglichen. Sprachgesteuerte Backöfen erlauben es Menschen mit eingeschränktem Sehvermögen oder eingeschränkter Motorik, den Ofen allein mit ihrer Stimme aufzuheizen. Gesundheitsmonitore ermöglichen es Patientinnen und Patienten, chronische Erkrankungen selbst zu überwachen und regelmäßigere sowie detailliertere Informationen über ihren Zustand zu erhalten. Diese Geräte sind inzwischen so allgegenwärtig, dass selbst kleine Kinder sie im Alltag verwenden. So stellten etwa Schülerinnen und Schüler, die während der COVID-Pandemie virtuell unterrichtet wurden, Timer auf Smart-Home-Geräten ein, um ihre Schularbeiten zu organisieren, oder nutzten Alarme, um sich an bevorstehende Unterrichtstermine zu erinnern.

✅ Welche Consumer-IoT-Geräte hast du bei dir oder zu Hause?

### Kommerzielles IoT

Kommerzielles IoT umfasst den Einsatz von IoT am Arbeitsplatz. In einem Büro können Belegungs- und Bewegungsmelder die Beleuchtung und Heizung so steuern, dass Licht und Heizung nur dann eingeschaltet sind, wenn sie benötigt werden. Das senkt Kosten und CO₂-Emissionen. In einer Fabrik können IoT-Geräte Sicherheitsrisiken überwachen, zum Beispiel wenn Beschäftigte keine Schutzhelme tragen oder der Lärm gefährliche Pegel erreicht. Im Einzelhandel können IoT-Geräte die Temperatur von Kühlräumen überwachen und den Ladeninhaber benachrichtigen, wenn ein Kühl- oder Gefrierschrank außerhalb des vorgeschriebenen Temperaturbereichs liegt. Sie können auch die Waren in den Regalen überwachen und Mitarbeitenden anzeigen, welche ausverkauften Produkte nachgefüllt werden müssen. Die Transportbranche setzt immer stärker auf IoT, um Fahrzeugstandorte zu überwachen, die gefahrenen Kilometer für Straßenbenutzungsgebühren zu erfassen, Lenkzeiten und Pausenregelungen zu verfolgen oder Mitarbeitende zu benachrichtigen, wenn sich ein Fahrzeug einem Depot nähert, damit das Be- oder Entladen vorbereitet werden kann.

✅ Welche kommerziellen IoT-Geräte gibt es in deiner Schule oder an deinem Arbeitsplatz?

### Industrielles IoT (IIoT)

Industrielles IoT, kurz IIoT, bezeichnet den Einsatz von IoT-Geräten zur Steuerung und Verwaltung von Maschinen in großem Maßstab. Dazu gehören zahlreiche Anwendungsfälle, von Fabriken bis zur digitalen Landwirtschaft.

Fabriken setzen IoT-Geräte auf viele verschiedene Arten ein. Maschinen können mit mehreren Sensoren überwacht werden, um beispielsweise Temperatur, Vibration und Drehzahl zu erfassen. Diese Daten können überwacht werden, damit die Maschine abgeschaltet wird, wenn sie bestimmte Toleranzgrenzen überschreitet – etwa wenn sie zu heiß läuft. Die Daten können außerdem im Zeitverlauf gesammelt und analysiert werden, um vorausschauende Wartung zu ermöglichen. Dabei untersuchen KI-Modelle die Daten, die einem Ausfall vorausgehen, und nutzen sie, um weitere Ausfälle vorherzusagen, bevor sie eintreten.

Digitale Landwirtschaft ist wichtig, wenn der Planet die wachsende Bevölkerung ernähren soll, insbesondere die 2 Milliarden Menschen in 500 Millionen Haushalten, die von [Subsistenzlandwirtschaft](https://wikipedia.org/wiki/Subsistence_agriculture). Digitale Landwirtschaft kann von einigen wenigen Sensoren, die nur ein paar Dollar kosten, bis hin zu riesigen kommerziellen Anlagen reichen. Ein Landwirt kann damit beginnen, Temperaturen zu überwachen und [Wachstumsgradtage](https://wikipedia.org/wiki/Growing_degree-day) zu nutzen, um vorherzusagen, wann eine Kulturpflanze erntereif ist. Landwirte können die Überwachung der Bodenfeuchtigkeit mit automatischen Bewässerungssystemen verbinden, damit ihre Pflanzen genau so viel Wasser wie nötig erhalten – aber nicht mehr. So wird verhindert, dass die Pflanzen vertrocknen, ohne Wasser zu verschwenden. Manche Landwirte gehen noch weiter und nutzen Drohnen, Satellitendaten und KI, um das Pflanzenwachstum, Krankheiten und die Bodenqualität auf riesigen landwirtschaftlichen Flächen zu überwachen.

✅ Welche anderen IoT-Geräte könnten Landwirten helfen?

### Infrastruktur-IoT

Infrastruktur-IoT bedeutet, die lokale und globale Infrastruktur zu überwachen und zu steuern, die Menschen täglich nutzen.

[Intelligente Städte](https://wikipedia.org/wiki/Smart_city) sind städtische Gebiete, die IoT-Geräte nutzen, um Daten über die Stadt zu sammeln und damit ihren Betrieb zu verbessern. Diese Städte werden üblicherweise durch Zusammenarbeit zwischen Kommunalverwaltungen, Hochschulen und lokalen Unternehmen betrieben. Dabei werden ganz unterschiedliche Bereiche erfasst und verwaltet – vom Verkehr bis hin zu Parkplätzen und Umweltverschmutzung. In Kopenhagen in Dänemark ist zum Beispiel die Luftverschmutzung für die Einwohnerinnen und Einwohner ein wichtiges Thema. Sie wird daher gemessen, und die Daten dienen dazu, die saubersten Routen zum Radfahren und Joggen anzuzeigen.

[Intelligente Stromnetze](https://wikipedia.org/wiki/Smart_grid) ermöglichen eine bessere Analyse des Strombedarfs, indem sie Verbrauchsdaten auf Ebene einzelner Haushalte erfassen. Diese Daten können Entscheidungen auf nationaler Ebene unterstützen, etwa darüber, wo neue Kraftwerke gebaut werden sollen. Auf persönlicher Ebene erhalten Nutzerinnen und Nutzer Einblicke darin, wie viel Strom sie verbrauchen, wann sie ihn nutzen, und sogar Vorschläge zur Kostensenkung, etwa Elektroautos nachts aufzuladen.

✅ Wenn du IoT-Geräte zur Messung beliebiger Dinge an deinem Wohnort aufstellen könntest, was würdest du messen?

## Beispiele für IoT-Geräte in deiner Umgebung

Du wärst überrascht, wie viele IoT-Geräte es in deiner Umgebung gibt. Ich schreibe gerade von zu Hause aus und habe folgende Geräte mit intelligenten Funktionen wie App-Steuerung, Sprachsteuerung oder der Möglichkeit, mir Daten über mein Telefon zu senden, mit dem Internet verbunden:

* Mehrere intelligente Lautsprecher
* Kühlschrank, Geschirrspüler, Backofen und Mikrowelle
* Strommonitor für Solarmodule
* Intelligente Steckdosen
* Video-Türklingel und Überwachungskameras
* Intelligentes Thermostat mit mehreren intelligenten Raumsensoren
* Garagentoröffner
* Unterhaltungselektronik und sprachgesteuerte Fernseher
* Lichter
* Fitness- und Gesundheitstracker

Alle diese Gerätetypen haben Sensoren und/oder Aktoren und kommunizieren mit dem Internet. Ich kann auf meinem Telefon sehen, ob mein Garagentor offen ist, und meinen intelligenten Lautsprecher bitten, es zu schließen. Ich kann sogar einen Timer einstellen, sodass es sich nachts automatisch schließt, wenn es noch offen ist. Wenn es an der Tür klingelt, kann ich von überall auf der Welt auf meinem Telefon sehen, wer da ist, und über den in die Türklingel eingebauten Lautsprecher und das Mikrofon mit der Person sprechen. Ich kann meinen Blutzucker, meine Herzfrequenz und meine Schlafmuster überwachen und nach Mustern in den Daten suchen, um meine Gesundheit zu verbessern. Ich kann meine Beleuchtung über die Cloud steuern und im Dunkeln sitzen, wenn meine Internetverbindung ausfällt.

---

## 🚀 Herausforderung

Liste so viele IoT-Geräte wie möglich auf, die es bei dir zu Hause, in deiner Schule oder an deinem Arbeitsplatz gibt – es könnten mehr sein, als du denkst!

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Wiederholung und Selbststudium

Informiere dich über die Vorteile und Fehlschläge von Consumer-IoT-Projekten. Suche auf Nachrichtenseiten nach Artikeln über Fälle, in denen etwas schiefgelaufen ist, etwa wegen Datenschutzproblemen, Hardwareproblemen oder fehlender Konnektivität.

Einige Beispiele:

* Sieh dir das Twitter-Konto **[Internet of Sh*t](https://twitter.com/internetofshit)** *(Warnung: vulgäre Sprache)* an, dort findest du einige gute Beispiele für Fehlschläge im Bereich Consumer-IoT.
* [c|net – Meine Apple Watch hat mir das Leben gerettet: 5 Menschen erzählen ihre Geschichten](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net – ADT-Techniker bekennt sich schuldig, jahrelang Kundenkameras ausgespäht zu haben](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(Triggerwarnung: nicht einvernehmlicher Voyeurismus)*

## Aufgabe

[Untersuche ein IoT-Projekt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
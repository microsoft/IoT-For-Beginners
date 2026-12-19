# Ein genauerer Blick auf das IoT

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-2.324b0580d620c25e.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzusehen.

Diese Lektion wurde im Rahmen der [Hello-IoT-Reihe](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) von [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)unterrichtet. Die Lektion bestand aus zwei Videos – einer einstündigen Lektion und einer einstündigen Fragestunde, in der einzelne Teile der Lektion vertieft und Fragen beantwortet wurden.

[![Lektion 2: Ein genauerer Blick auf das IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lektion 2: Ein genauerer Blick auf das IoT – Fragestunde](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Klicke auf die Bilder oben, um die Videos anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Einführung

In dieser Lektion gehen wir näher auf einige der Konzepte ein, die in der letzten Lektion behandelt wurden.

In dieser Lektion behandeln wir:

* [Komponenten einer IoT-Anwendung](#components-of-an-iot-application)
* [Ein genauerer Blick auf Mikrocontroller](#deeper-dive-into-microcontrollers)
* [Ein genauerer Blick auf Einplatinencomputer](#deeper-dive-into-single-board-computers)

## Komponenten einer IoT-Anwendung

Die beiden Komponenten einer IoT-Anwendung sind das *Internet* und das *Ding*. Sehen wir uns diese beiden Komponenten etwas genauer an.

### Das Ding

![Ein Raspberry Pi 4](../../../../../translated_images/de/raspberry-pi-4.fd4590d308c3d456.webp)

Der **Ding-Teil** des IoT bezieht sich auf ein Gerät, das mit der physischen Welt interagieren kann. Diese Geräte sind normalerweise kleine, preisgünstige Computer, die mit niedriger Geschwindigkeit und geringem Stromverbrauch arbeiten – zum Beispiel einfache Mikrocontroller mit Kilobytes an RAM (im Gegensatz zu Gigabytes bei einem PC) mit nur wenigen hundert Megahertz Taktfrequenz (im Gegensatz zu Gigahertz bei einem PC), aber manchmal mit so geringem Stromverbrauch, dass sie wochen-, monate- oder sogar jahrelang mit Batterien betrieben werden können.

Diese Geräte interagieren mit der physischen Welt, indem sie entweder mithilfe von Sensoren Daten aus ihrer Umgebung erfassen oder Ausgänge bzw. Aktoren steuern, um physische Veränderungen herbeizuführen. Ein typisches Beispiel dafür ist ein intelligenter Thermostat – ein Gerät mit einem Temperatursensor, einer Möglichkeit, die gewünschte Temperatur einzustellen, etwa über einen Drehregler oder Touchscreen, und einer Verbindung zu einem Heiz- oder Kühlsystem, das eingeschaltet werden kann, wenn die erfasste Temperatur außerhalb des gewünschten Bereichs liegt. Der Temperatursensor erkennt, dass der Raum zu kalt ist, und ein Aktor schaltet die Heizung ein.

![Ein Diagramm, das Temperatur und einen Drehregler als Eingaben für ein IoT-Gerät sowie die Steuerung einer Heizung als Ausgabe zeigt](../../../../../translated_images/de/basic-thermostat.a923217fd1f37e5a.webp)

Es gibt eine riesige Vielfalt an Geräten, die als IoT-Geräte fungieren können – von speziellen Geräten, die nur eine Sache erfassen, bis hin zu universell einsetzbaren Geräten, sogar deinem Smartphone! Ein Smartphone kann Sensoren verwenden, um seine Umgebung zu erfassen, und Aktoren, um mit der Welt zu interagieren – zum Beispiel einen GPS-Sensor, um deinen Standort zu ermitteln, und einen Lautsprecher, um dir Wegbeschreibungen zu einem Ziel zu geben.

✅ Denke an andere Systeme in deiner Umgebung, die Daten von einem Sensor lesen und diese für Entscheidungen verwenden. Ein Beispiel wäre der Thermostat eines Backofens. Fallen dir weitere ein?

### Das Internet

Die **Internet** Seite einer IoT-Anwendung besteht aus Anwendungen, mit denen sich das IoT-Gerät verbinden kann, um Daten zu senden und zu empfangen, sowie aus weiteren Anwendungen, die die Daten des IoT-Geräts verarbeiten und dabei helfen können, Entscheidungen darüber zu treffen, welche Befehle an die Aktoren der IoT-Geräte gesendet werden sollen.

Ein typischer Aufbau wäre ein Cloud-Dienst, mit dem sich das IoT-Gerät verbindet. Dieser Cloud-Dienst kümmert sich um Dinge wie Sicherheit, empfängt Nachrichten vom IoT-Gerät und sendet Nachrichten zurück an das Gerät. Anschließend verbindet sich der Cloud-Dienst mit anderen Anwendungen, die Sensordaten verarbeiten oder speichern oder die Sensordaten zusammen mit Daten aus anderen Systemen verwenden können, um Entscheidungen zu treffen.

Geräte verbinden sich außerdem nicht immer selbst direkt über WLAN oder kabelgebundene Verbindungen mit dem Internet. Einige Geräte verwenden Mesh-Netzwerke, um über Technologien wie Bluetooth miteinander zu kommunizieren, und verbinden sich über ein Hub-Gerät, das über eine Internetverbindung verfügt.

Beim Beispiel eines intelligenten Thermostats würde sich der Thermostat über das WLAN zu Hause mit einem Cloud-Dienst verbinden. Er würde die Temperaturdaten an diesen Cloud-Dienst senden, von wo aus sie in eine Datenbank geschrieben würden. So könnte der Hausbesitzer mithilfe einer Smartphone-App die aktuellen und vergangenen Temperaturen überprüfen. Ein weiterer Dienst in der Cloud wüsste, welche Temperatur der Hausbesitzer wünscht, und würde über den Cloud-Dienst Nachrichten an das IoT-Gerät zurücksenden, um der Heizung mitzuteilen, ob sie ein- oder ausgeschaltet werden soll.

![Ein Diagramm mit Temperatur und einem Drehregler als Eingaben für ein IoT-Gerät, das über eine Zweiwegekommunikation mit der Cloud verbunden ist; die Cloud kommuniziert ihrerseits in beide Richtungen mit einem Smartphone, und das IoT-Gerät steuert als Ausgabe eine Heizung](../../../../../translated_images/de/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Eine noch intelligentere Variante könnte KI in der Cloud mit Daten anderer Sensoren verwenden, die mit weiteren IoT-Geräten verbunden sind, etwa mit Anwesenheitssensoren, die erkennen, welche Räume genutzt werden. Auch Daten wie das Wetter und sogar dein Kalender könnten einbezogen werden, um auf intelligente Weise zu entscheiden, wie die Temperatur eingestellt werden soll. Beispielsweise könnte die Heizung ausgeschaltet werden, wenn dein Kalender anzeigt, dass du im Urlaub bist. Oder sie könnte je nach den von dir genutzten Räumen raumweise ausgeschaltet werden und anhand der Daten mit der Zeit immer genauere Entscheidungen treffen.

![Ein Diagramm mit mehreren Temperatursensoren und einem Drehregler als Eingaben für ein IoT-Gerät, das über eine Zweiwegekommunikation mit der Cloud verbunden ist; die Cloud kommuniziert ihrerseits in beide Richtungen mit einem Smartphone, einem Kalender und einem Wetterdienst, und das IoT-Gerät steuert als Ausgabe eine Heizung](../../../../../translated_images/de/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Welche anderen Daten könnten einen mit dem Internet verbundenen Thermostat intelligenter machen?

### IoT am Edge

Obwohl das I in IoT für Internet steht, müssen diese Geräte nicht mit dem Internet verbunden sein. In einigen Fällen können Geräte eine Verbindung zu Edge-Geräten herstellen – Gateway-Geräten, die in deinem lokalen Netzwerk laufen. So kannst du Daten verarbeiten, ohne über das Internet auf einen Dienst zuzugreifen. Das kann schneller sein, wenn du viele Daten oder eine langsame Internetverbindung hast. Außerdem kannst du offline arbeiten, wenn keine Internetverbindung möglich ist, zum Beispiel auf einem Schiff oder in einem Katastrophengebiet bei der Reaktion auf eine humanitäre Krise, und deine Daten bleiben privat. Manche Geräte enthalten Verarbeitungscode, der mithilfe von Cloud-Tools erstellt wurde und lokal ausgeführt wird, um Daten ohne Internetverbindung zu erfassen und darauf zu reagieren.

Ein Beispiel dafür ist ein Smart-Home-Gerät wie Apple HomePod, Amazon Alexa oder Google Home. Es hört mithilfe von KI-Modellen auf deine Stimme, die in der Cloud trainiert wurden, aber lokal auf dem Gerät laufen. Diese Geräte werden aktiviert, wenn ein bestimmtes Wort oder eine bestimmte Formulierung gesprochen wird, und senden erst dann deine Sprache zur Verarbeitung über das Internet. Das Gerät hört zu einem passenden Zeitpunkt auf, Sprache zu übertragen, zum Beispiel wenn es eine Sprechpause erkennt. Alles, was du sagst, bevor du das Gerät mit dem Aktivierungswort aufweckst, und alles, was du sagst, nachdem das Gerät nicht mehr zuhört, wird nicht über das Internet an den Geräteanbieter gesendet und bleibt deshalb privat.

✅ Denke an andere Situationen, in denen Datenschutz wichtig ist und die Datenverarbeitung daher besser am Edge als in der Cloud stattfinden sollte. Als Hinweis: Denke an IoT-Geräte mit Kameras oder anderen Bildgebungsgeräten.

### IoT-Sicherheit

Bei jeder Internetverbindung ist Sicherheit ein wichtiger Aspekt. Es gibt einen alten Witz, dass das S in IoT für Sicherheit (englisch „Security“) steht – dabei gibt es im Begriff IoT gar kein „S“, was andeuten soll, dass es nicht sicher ist.

IoT-Geräte verbinden sich mit einem Cloud-Dienst und sind daher nur so sicher wie dieser Cloud-Dienst. Wenn dein Cloud-Dienst jedem Gerät erlaubt, eine Verbindung herzustellen, können schädliche Daten gesendet oder Virenangriffe durchgeführt werden. Das kann sehr reale Folgen haben, da IoT-Geräte mit anderen Geräten interagieren und diese steuern. Zum Beispiel manipulierte der [Stuxnet-Wurm](https://wikipedia.org/wiki/Stuxnet) Ventile in Zentrifugen, um sie zu beschädigen. Hacker nutzten außerdem [schwache Sicherheitsvorkehrungen, um auf Babyfone zuzugreifen](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) und auf andere Überwachungsgeräte für den Haushalt.

> 💁 Manchmal laufen IoT-Geräte und Edge-Geräte in einem vollständig vom Internet isolierten Netzwerk, um die Daten privat und sicher zu halten. Das nennt man [Air-Gapping](https://wikipedia.org/wiki/Air_gap_(networking)).

## Ein genauerer Blick auf Mikrocontroller

In der letzten Lektion haben wir Mikrocontroller vorgestellt. Sehen wir uns diese nun genauer an.

### CPU

Die CPU ist das „Gehirn“ des Mikrocontrollers. Sie ist der Prozessor, der deinen Code ausführt und Daten an angeschlossene Geräte senden sowie von ihnen empfangen kann. CPUs können einen oder mehrere Kerne enthalten – im Grunde eine oder mehrere CPUs, die gemeinsam deinen Code ausführen können.

CPUs sind auf einen Taktgeber angewiesen, der viele Millionen oder Milliarden Mal pro Sekunde tickt. Jeder Takt bzw. Zyklus synchronisiert die Aktionen, die die CPU ausführen kann. Mit jedem Takt kann die CPU einen Befehl aus einem Programm ausführen, zum Beispiel Daten von einem externen Gerät abrufen oder eine mathematische Berechnung durchführen. Durch diesen regelmäßigen Zyklus können alle Aktionen abgeschlossen werden, bevor der nächste Befehl verarbeitet wird.

Je schneller der Taktzyklus, desto mehr Befehle können pro Sekunde verarbeitet werden und desto schneller ist daher die CPU. Die CPU-Geschwindigkeit wird in [Hertz (Hz)](https://wikipedia.org/wiki/Hertz)gemessen, einer Standardeinheit, bei der 1 Hz einem Zyklus bzw. Taktschlag pro Sekunde entspricht.

> 🎓 CPU-Geschwindigkeiten werden oft in MHz oder GHz angegeben. 1 MHz entspricht 1 Million Hz, 1 GHz entspricht 1 Milliarde Hz.

> 💁 CPUs führen Programme mithilfe des [Fetch-Decode-Execute-Zyklus](https://wikipedia.org/wiki/Instruction_cycle). Bei jedem Taktschlag ruft die CPU den nächsten Befehl aus dem Speicher ab, dekodiert ihn und führt ihn anschließend aus, zum Beispiel mithilfe einer arithmetisch-logischen Einheit (ALU) , um zwei Zahlen zu addieren. Manche Befehle benötigen mehrere Takte. Der nächste Zyklus beginnt dann erst mit dem Takt nach Abschluss des Befehls.

![Die Fetch-Decode-Execute-Zyklen: Beim Abrufen wird ein Befehl aus dem im RAM gespeicherten Programm geholt, anschließend wird er auf einer CPU dekodiert und ausgeführt](../../../../../translated_images/de/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrocontroller haben viel niedrigere Taktfrequenzen als Desktop- oder Laptopcomputer und sogar als die meisten Smartphones. Der Wio Terminal hat zum Beispiel eine CPU, die mit 120 MHz oder 120.000.000 Zyklen pro Sekunde arbeitet.

✅ Ein durchschnittlicher PC oder Mac hat eine CPU mit mehreren Kernen, die mit mehreren Gigahertz laufen. Das bedeutet, dass der Taktgeber Milliarden Mal pro Sekunde tickt. Recherchiere die Taktfrequenz deines Computers und vergleiche, wie viel schneller sie ist als die des Wio Terminal.

Jeder Taktzyklus verbraucht Energie und erzeugt Wärme. Je schneller die Takte, desto mehr Energie wird verbraucht und desto mehr Wärme entsteht. PCs haben Kühlkörper und Lüfter, um die Wärme abzuführen. Ohne sie würden sie innerhalb von Sekunden überhitzen und sich abschalten. Mikrocontroller haben oft weder Kühlkörper noch Lüfter, da sie viel weniger Wärme erzeugen und daher deutlich langsamer laufen. PCs werden über das Stromnetz oder einige Stunden lang über große Akkus mit Strom versorgt; Mikrocontroller können mit kleinen Batterien Tage, Monate oder sogar Jahre betrieben werden. Mikrocontroller können außerdem Kerne haben, die mit unterschiedlichen Geschwindigkeiten laufen. Wenn die CPU wenig ausgelastet ist, wechseln sie zu langsameren, energieeffizienten Kernen, um den Stromverbrauch zu senken.

> 💁 Einige PCs und Macs verwenden inzwischen ebenfalls eine Kombination aus schnellen, leistungsstarken und langsameren, energieeffizienten Kernen und wechseln zwischen ihnen, um den Akku zu schonen. So kann der M1-Chip in den neuesten Apple-Laptops zwischen 4 Leistungskernen und 4 Effizienzkernen wechseln, um je nach ausgeführter Aufgabe die Akkulaufzeit oder Geschwindigkeit zu optimieren.

✅ Recherchiere ein wenig: Lies den Wikipedia-Artikel über CPUs [Wikipedia-Artikel zur CPU](https://wikipedia.org/wiki/Central_processing_unit)

#### Aufgabe

Untersuche das Wio Terminal.

Wenn du für diese Lektionen ein Wio Terminal verwendest, versuche, die CPU zu finden. Suche den Abschnitt *Hardwareübersicht* auf der [Produktseite des Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) mit einer Abbildung des Innenlebens und versuche, die CPU durch das durchsichtige Kunststofffenster auf der Rückseite zu finden.

### Speicher

Mikrocontroller haben normalerweise zwei Arten von Speicher – Programmspeicher und Direktzugriffsspeicher (RAM).

Der Programmspeicher ist nichtflüchtig. Das bedeutet, dass die darin gespeicherten Daten auch dann erhalten bleiben, wenn das Gerät nicht mit Strom versorgt wird. In diesem Speicher wird der Programmcode gespeichert.

RAM ist der Speicher, den das Programm zur Ausführung verwendet. Er enthält die von deinem Programm angelegten Variablen und die von Peripheriegeräten erfassten Daten. RAM ist flüchtig: Wird die Stromversorgung unterbrochen, gehen die Inhalte verloren und dein Programm wird effektiv zurückgesetzt.

> 🎓 Im Programmspeicher wird dein Code gespeichert und bleibt auch ohne Stromversorgung erhalten.

> 🎓 RAM wird zur Ausführung deines Programms verwendet und bei einer Unterbrechung der Stromversorgung zurückgesetzt.

Wie bei der CPU ist der Speicher eines Mikrocontrollers um Größenordnungen kleiner als der eines PCs oder Macs. Ein typischer PC hat vielleicht 8 Gigabyte (GB) RAM oder 8.000.000.000 Bytes, wobei jedes Byte genug Platz bietet, um einen einzelnen Buchstaben oder eine Zahl von 0 bis 255 zu speichern. Ein Mikrocontroller hat nur Kilobyte (KB) RAM, wobei ein Kilobyte 1.000 Bytes entspricht. Das oben erwähnte Wio terminal verfügt über 192 KB RAM oder 192.000 Bytes – mehr als 40.000-mal weniger als ein durchschnittlicher PC!

Das Diagramm unten zeigt den Größenunterschied zwischen 192 KB und 8 GB – der kleine Punkt in der Mitte steht für 192 KB.

![Ein Größenvergleich zwischen 192 KB und 8 GB – Letzteres ist mehr als 40.000-mal größer](../../../../../translated_images/de/ram-comparison.6beb73541b42ac6f.webp)

Auch der Programmspeicher ist kleiner als bei einem PC. Ein typischer PC hat vielleicht eine 500-GB-Festplatte als Programmspeicher, während ein Mikrocontroller möglicherweise nur Kilobyte oder höchstens ein paar Megabyte (MB) Speicher (1 MB sind 1.000 KB oder 1.000.000 Bytes). Das Wio terminal verfügt über 4 MB Programmspeicher.

✅ Recherchiere ein wenig: Wie viel RAM und Speicherplatz hat der Computer, den du zum Lesen verwendest? Wie schneidet er im Vergleich zu einem Mikrocontroller ab?

### Eingabe/Ausgabe

Mikrocontroller benötigen Eingabe- und Ausgabe (E/A) Anschlüsse, um Daten von Sensoren zu lesen und Steuersignale an Aktoren zu senden. Sie verfügen üblicherweise über mehrere universell einsetzbare Eingabe/Ausgabe (GPIO) Pins. Diese Pins können in der Software als Eingabe (also zum Empfangen eines Signals), oder als Ausgabe (also zum Senden eines Signals).

🧠⬅️ Über Eingabepins werden Werte von Sensoren gelesen

🧠➡️ Ausgabepins senden Anweisungen an Aktoren

✅ Mehr darüber erfährst du in einer späteren Lektion.

#### Aufgabe

Untersuche das Wio Terminal.

Wenn du für diese Lektionen ein Wio Terminal verwendest, suche die GPIO-Pins. Suche den Abschnitt *Pinbelegungsdiagramm* auf der [Produktseite des Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) , um herauszufinden, welche Pins welche sind. Zum Wio Terminal gehört ein Aufkleber mit den Pinnummern, den du auf der Rückseite anbringen kannst. Klebe ihn jetzt auf, falls du das noch nicht getan hast.

### Physische Größe

Mikrocontroller sind typischerweise klein. Der kleinste, ein [Freescale Kinetis KL03 MCU, ist klein genug, um in die Vertiefung eines Golfballs zu passen](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Allein die CPU eines PCs kann 40 mm × 40 mm groß sein – Kühlkörper und Lüfter, die nötig sind, damit die CPU nicht nach wenigen Sekunden überhitzt, noch nicht mitgerechnet. Damit ist sie deutlich größer als ein vollständiger Mikrocontroller. Das Wio-Terminal-Entwicklerkit mit Mikrocontroller, Gehäuse, Bildschirm und verschiedenen Anschlüssen und Komponenten ist kaum größer als eine unverpackte Intel-i9-CPU und deutlich kleiner als eine CPU mit Kühlkörper und Lüfter!

| Gerät                          | Größe                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm × 2 mm × 1 mm     |
| Wio terminal                    | 72 mm × 57 mm × 12 mm    |
| Intel i9 CPU, Kühlkörper und Lüfter | 136 mm × 145 mm × 103 mm |

### Frameworks und Betriebssysteme

Aufgrund ihrer geringen Geschwindigkeit und ihres kleinen Speichers führen Mikrocontroller kein Betriebssystem (OS) im Sinne eines Desktop-Betriebssystems aus. Das Betriebssystem, mit dem dein Computer läuft (Windows, Linux oder macOS) benötigt viel Speicher und Rechenleistung für Aufgaben, die für einen Mikrocontroller völlig unnötig sind. Denk daran, dass Mikrocontroller normalerweise für eine oder mehrere ganz bestimmte Aufgaben programmiert werden. Ein Allzweckcomputer wie ein PC oder Mac hingegen muss eine Benutzeroberfläche unterstützen, Musik oder Filme abspielen, Werkzeuge zum Schreiben von Dokumenten oder Code bereitstellen, Spiele ausführen oder im Internet surfen können.

Um einen Mikrocontroller ohne Betriebssystem zu programmieren, benötigst du Werkzeuge, mit denen du deinen Code so erstellen kannst, dass der Mikrocontroller ihn ausführen kann und APIs verwenden kann, die mit beliebigen Peripheriegeräten kommunizieren. Jeder Mikrocontroller ist anders. Daher unterstützen Hersteller normalerweise Standard-Frameworks, mit denen du nach einem einheitlichen „Rezept“ Code erstellen kannst, der auf jedem Mikrocontroller läuft, der dieses Framework unterstützt.

Du kannst Mikrocontroller auch mit einem Betriebssystem programmieren – häufig als Echtzeitbetriebssystem bezeichnet (RTOS), da diese dafür ausgelegt sind, Daten in Echtzeit an Peripheriegeräte zu senden und von ihnen zu empfangen. Diese Betriebssysteme sind sehr schlank und bieten Funktionen wie:

* Multithreading, mit dem dein Code mehrere Codeblöcke gleichzeitig ausführen kann – entweder auf mehreren Kernen oder abwechselnd auf einem Kern
* Netzwerkfunktionen für eine sichere Kommunikation über das Internet
* Komponenten für grafische Benutzeroberflächen (GUI) zum Erstellen von Benutzeroberflächen (UI) auf Geräten mit Bildschirmen.

✅ Informiere dich über verschiedene RTOS: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Das Arduino-Logo](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) ist wahrscheinlich das beliebteste Mikrocontroller-Framework, insbesondere bei Schülern, Hobbyisten und Tüftlern. Arduino ist eine Open-Source-Elektronikplattform, die Software und Hardware verbindet. Du kannst Arduino-kompatible Platinen direkt bei Arduino oder bei anderen Herstellern kaufen und sie anschließend mit dem Arduino-Framework programmieren.

Arduino-Platinen werden in C oder C++ programmiert. Mit C/C++ lässt sich dein Code sehr klein kompilieren und schnell ausführen – genau das ist auf einem ressourcenbeschränkten Gerät wie einem Mikrocontroller nötig. Der Kern einer Arduino-Anwendung wird als Sketch bezeichnet und besteht aus C/C++-Code mit zwei Funktionen – `setup` und `loop`. Beim Start der Platine führt der Arduino-Framework-Code einmal die Funktion `setup` aus und ruft anschließend immer wieder die Funktion `loop` auf, sodass sie kontinuierlich ausgeführt wird, bis die Stromversorgung ausgeschaltet wird.

Du würdest deinen Einrichtungscode in die Funktion `setup` schreiben, beispielsweise zum Herstellen einer Verbindung zu WLAN- und Cloud-Diensten oder zum Initialisieren von Pins für Ein- und Ausgabe. Dein Schleifencode enthält dann Verarbeitungscode, etwa zum Auslesen eines Sensors und zum Senden des Werts an die Cloud. Normalerweise würdest du in jeder Schleife eine Verzögerung einbauen. Wenn beispielsweise Sensordaten nur alle 10 Sekunden gesendet werden sollen, würdest du am Ende der Schleife eine Verzögerung von 10 Sekunden hinzufügen. So kann der Mikrocontroller Energie sparen, indem er in den Ruhezustand wechselt, und die Schleife bei Bedarf 10 Sekunden später erneut ausführen.

![Ein Arduino-Sketch, der zuerst setup ausführt und anschließend wiederholt loop ausführt](../../../../../translated_images/de/arduino-sketch.79590cb837ff7a7c.webp)

✅ Diese Programmarchitektur wird als *Ereignisschleife* oder *Nachrichtenschleife*. bezeichnet. Viele Anwendungen verwenden dieses Prinzip im Hintergrund. Es ist der Standard für die meisten Desktop-Anwendungen, die auf Betriebssystemen wie Windows, macOS oder Linux laufen. Die `loop` lauscht auf Nachrichten von Komponenten der Benutzeroberfläche, etwa Schaltflächen, oder Geräten wie der Tastatur und reagiert darauf. Mehr dazu erfährst du in diesem [Artikel über die Ereignisschleife](https://wikipedia.org/wiki/Event_loop).

Arduino stellt Standardbibliotheken für die Interaktion mit Mikrocontrollern und den E/A-Pins bereit. Im Hintergrund gibt es verschiedene Implementierungen für unterschiedliche Mikrocontroller. Die Funktion [`delay` Funktion](https://www.arduino.cc/reference/en/language/functions/time/delay/) hält das Programm für einen bestimmten Zeitraum an, die [`digitalRead` Funktion](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) liest einen Wert von `HIGH` oder `LOW` vom angegebenen Pin, unabhängig davon, auf welcher Platine der Code ausgeführt wird. Dank dieser Standardbibliotheken kann für eine Platine geschriebener Arduino-Code für jede andere Arduino-Platine neu kompiliert werden und dort laufen – vorausgesetzt, die Pins stimmen überein und die Platinen unterstützen dieselben Funktionen.

Es gibt ein umfangreiches Ökosystem von Arduino-Bibliotheken anderer Anbieter, mit denen du deinen Arduino-Projekten zusätzliche Funktionen hinzufügen kannst, etwa zur Verwendung von Sensoren und Aktoren oder zur Verbindung mit Cloud-IoT-Diensten.

##### Aufgabe

Untersuche das Wio Terminal.

Wenn du für diese Lektionen ein Wio Terminal verwendest, lies den Code aus der letzten Lektion noch einmal durch. Suche die Funktion `setup` und `loop` Funktion. Beobachte die serielle Ausgabe, um zu sehen, wie die loop-Funktion wiederholt aufgerufen wird. Füge der Funktion `setup` Code hinzu, der Daten über die serielle Schnittstelle ausgibt, und beobachte, dass dieser Code bei jedem Neustart nur einmal aufgerufen wird. Starte dein Gerät über den seitlichen Netzschalter neu, um zu sehen, dass die Funktion bei jedem Neustart des Geräts aufgerufen wird.

## Ein genauerer Blick auf Einplatinencomputer

In der letzten Lektion haben wir Einplatinencomputer vorgestellt. Sehen wir sie uns nun genauer an.

### Raspberry Pi

![Das Raspberry-Pi-Logo](../../../../../translated_images/de/raspberry-pi-logo.4efaa16605cee054.webp)

Die [Raspberry Pi Foundation](https://www.raspberrypi.org) ist eine 2009 im Vereinigten Königreich gegründete Wohltätigkeitsorganisation, die sich für die Förderung der Informatik einsetzt, insbesondere an Schulen. Im Rahmen dieser Mission entwickelte sie einen Einplatinencomputer namens Raspberry Pi. Raspberry Pis sind derzeit in drei Varianten erhältlich: als Modell in voller Größe, als kleinerer Pi Zero und als Compute Module, das in dein fertiges IoT-Gerät eingebaut werden kann.

![Ein Raspberry Pi 4](../../../../../translated_images/de/raspberry-pi-4.fd4590d308c3d456.webp)

Die neueste Version des Raspberry Pi in voller Größe ist der Raspberry Pi 4B. Er verfügt über eine Quad-Core- (4-Kern-) CPU mit 1,5 GHz, 2, 4 oder 8 GB RAM, Gigabit-Ethernet, WLAN, zwei HDMI-Anschlüsse für 4K-Bildschirme, einen Audio- und Composite-Videoausgang sowie USB-Anschlüsse (2 USB 2.0, 2 USB 3.0), 40 GPIO-Pins, einen Kameraanschluss für ein Raspberry-Pi-Kameramodul und einen SD-Kartensteckplatz. All das befindet sich auf einer Platine mit den Maßen 88 mm × 58 mm × 19,5 mm, die über ein 3-A-USB-C-Netzteil mit Strom versorgt wird. Die Preise beginnen bei US$35 und sind damit deutlich niedriger als bei einem PC oder Mac.

> 💁 Es gibt auch den Pi400, einen All-in-one-Computer mit einem Pi4 in einer Tastatur.

![Ein Raspberry Pi Zero](../../../../../translated_images/de/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Der Pi Zero ist wesentlich kleiner und stromsparender. Er verfügt über eine Single-Core-CPU mit 1 GHz, 512 MB RAM und WLAN (beim Modell Zero W), einen einzelnen HDMI-Anschluss, einen Micro-USB-Anschluss, 40 GPIO-Pins, einen Kameraanschluss für ein Raspberry-Pi-Kameramodul und einen SD-Kartensteckplatz. Er ist 65 mm × 30 mm × 5 mm groß und verbraucht nur sehr wenig Strom. Der Zero kostet US$5; die WLAN-Version kostet US$10.

> 🎓 Die CPUs in beiden Geräten sind ARM-Prozessoren und keine Intel-/oder AMD-x86- oder x64-Prozessoren, wie man sie in den meisten PCs und Macs findet. Sie ähneln den CPUs in manchen Mikrocontrollern sowie in fast allen Mobiltelefonen, dem Microsoft Surface X und den neuen Apple-Macs mit Apple-Silicon-Chips.

Auf allen Varianten des Raspberry Pi läuft eine Version von Debian Linux namens Raspberry Pi OS. Es gibt eine Lite-Version ohne Desktop, die sich perfekt für „headless“ Projekte eignet, bei denen du keinen Bildschirm benötigst, sowie eine Vollversion mit vollständiger Desktop-Umgebung, Webbrowser, Office-Anwendungen, Programmierwerkzeugen und Spielen. Da das Betriebssystem eine Version von Debian Linux ist, kannst du jede Anwendung und jedes Werkzeug installieren, das unter Debian läuft und für den ARM-Prozessor im Pi entwickelt wurde.

#### Aufgabe

Untersuche den Raspberry Pi.

Wenn du für diese Lektionen einen Raspberry Pi verwendest, informiere dich über die verschiedenen Hardwarekomponenten auf der Platine.

* Einzelheiten zu den verwendeten Prozessoren findest du auf der [Dokumentationsseite zur Raspberry-Pi-Hardware](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Informiere dich über den Prozessor des Pi, den du verwendest.
* Suche die GPIO-Pins. Mehr darüber erfährst du in der [Raspberry-Pi-GPIO-Dokumentation](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Verwende die [Anleitung zur Verwendung der GPIO-Pins](https://www.raspberrypi.org/documentation/usage/gpio/README.md) , um die verschiedenen Pins auf deinem Pi zu bestimmen.

### Programmierung von Einplatinencomputern

Einplatinencomputer sind vollständige Computer, auf denen ein vollständiges Betriebssystem läuft. Das bedeutet, dass du eine große Auswahl an Programmiersprachen, Frameworks und Werkzeugen verwenden kannst, um sie zu programmieren – anders als bei Mikrocontrollern, die auf die Unterstützung von Frameworks wie Arduino angewiesen sind. Für die meisten Programmiersprachen gibt es Bibliotheken, über die sich die GPIO-Pins ansteuern lassen, um Daten von Sensoren und Aktoren zu senden und zu empfangen.

✅ Mit welchen Programmiersprachen bist du vertraut? Werden sie unter Linux unterstützt?

Die am häufigsten verwendete Programmiersprache zum Erstellen von IoT-Anwendungen auf einem Raspberry Pi ist Python. Für den Pi gibt es ein riesiges Angebot an Hardware, und fast alle Produkte enthalten den benötigten Code, um sie als Python-Bibliotheken zu verwenden. Einige dieser Ökosysteme basieren auf sogenannten „Hats“ – sie heißen so, weil sie wie ein Hut auf dem Pi sitzen und über einen großen Stecker mit den 40 GPIO-Pins verbunden werden. Diese Hats bieten zusätzliche Funktionen, etwa Bildschirme, Sensoren, ferngesteuerte Autos oder Adapter, mit denen du Sensoren über standardisierte Kabel anschließen kannst

### Einsatz von Einplatinencomputern in professionellen IoT-Bereitstellungen

Einplatinencomputer werden für professionelle IoT-Einsätze verwendet und nicht nur als Entwicklerkits. Sie bieten eine leistungsstarke Möglichkeit, Hardware zu steuern und komplexe Aufgaben wie das Ausführen von Machine-Learning-Modellen zu bewältigen. Ein Beispiel dafür ist ein [Raspberry-Pi-4-Compute-Modul](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) , das die gesamte Leistung eines Raspberry Pi 4 in einem kompakten und kostengünstigeren Formfaktor bietet. Es verfügt über die meisten Anschlüsse nicht und ist für den Einbau in kundenspezifische Hardware ausgelegt.

---

## 🚀 Herausforderung

Bei der Herausforderung in der letzten Lektion solltest du möglichst viele IoT-Geräte auflisten, die es bei dir zu Hause, in der Schule oder am Arbeitsplatz gibt. Glaubst du, dass jedes Gerät auf dieser Liste auf Mikrocontrollern oder Einplatinencomputern basiert oder vielleicht sogar auf einer Mischung aus beidem?

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Wiederholung und Selbststudium

* Lies den [Arduino-Einstiegsleitfaden](https://www.arduino.cc/en/Guide/Introduction) , um mehr über die Arduino-Plattform zu erfahren.
* Lies die [Einführung in den Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) , um mehr über Raspberry Pis zu erfahren.
* Erfahre mehr über einige der Konzepte und Akronyme im Artikel [„What the FAQ are CPUs, MPUs, MCUs, and GPUs“ im Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Verwende diese Leitfäden zusammen mit den Kosten, die du über die Links im [Hardware-Leitfaden](../../../hardware.md) findest, um zu entscheiden, welche Hardwareplattform du verwenden möchtest oder ob du lieber ein virtuelles Gerät einsetzen möchtest.

## Aufgabe

[Vergleiche Mikrocontroller und Einplatinencomputer und arbeite ihre Gemeinsamkeiten und Unterschiede heraus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
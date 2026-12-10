# Bodenfeuchtigkeit erfassen

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-6.3e493b60eee85adc.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

Diese Lektion wurde im Rahmen der Reihe [IoT for Beginners Projekt 2 – Digitale Landwirtschaft](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) von [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn) unterrichtet.

[![Bodenfeuchtigkeitssensoren und digitale Landwirtschaft](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz vor der Vorlesung

[Quiz vor der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Einführung

In der letzten Lektion haben wir uns damit beschäftigt, eine Umgebungsgröße zu messen und damit das Pflanzenwachstum vorherzusagen. Die Temperatur lässt sich kontrollieren, aber das ist teuer, da dafür kontrollierte Umgebungen erforderlich sind. Die am einfachsten zu kontrollierende Umgebungsgröße für Pflanzen ist Wasser – etwas, das täglich gesteuert wird, von großflächigen Bewässerungssystemen bis hin zu kleinen Kindern, die mit Gießkannen ihre Gärten bewässern.

![Ein Kind bewässert einen Garten](../../../../../translated_images/de/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

In dieser Lektion lernen Sie, die Bodenfeuchtigkeit zu messen, und in der nächsten Lektion erfahren Sie, wie Sie ein automatisiertes Bewässerungssystem steuern. Diese Lektion führt einen dritten Sensor ein. Sie haben bereits einen Lichtsensor und einen Temperatursensor verwendet. In dieser Lektion erfahren Sie außerdem mehr darüber, wie Sensoren und Aktoren mit IoT-Geräten kommunizieren, um besser zu verstehen, wie ein Bodenfeuchtigkeitssensor Daten an ein IoT-Gerät senden kann.

In dieser Lektion behandeln wir:

* [Bodenfeuchtigkeit](#soil-moisture)
* [Wie Sensoren mit IoT-Geräten kommunizieren](#how-sensors-communicate-with-iot-devices)
* [Feuchtigkeitsgehalt des Bodens messen](#measure-the-moisture-levels-in-soil)
* [Sensorkalibrierung](#sensor-calibration)

## Bodenfeuchtigkeit

Pflanzen benötigen Wasser zum Wachsen. Sie nehmen Wasser in der gesamten Pflanze auf, wobei der größte Teil über das Wurzelsystem aufgenommen wird. Wasser wird von der Pflanze für drei Dinge verwendet:

* [Photosynthese](https://wikipedia.org/wiki/Photosynthesis) – Pflanzen erzeugen mithilfe von Wasser, Kohlendioxid und Licht eine chemische Reaktion, bei der Kohlenhydrate und Sauerstoff entstehen.
* [Transpiration](https://wikipedia.org/wiki/Transpiration) – Pflanzen nutzen Wasser, damit Kohlendioxid aus der Luft über Poren in den Blättern in die Pflanze diffundiert. Dieser Prozess transportiert außerdem Nährstoffe durch die Pflanze und kühlt sie ab, ähnlich wie Menschen schwitzen.
* Struktur – Pflanzen benötigen Wasser auch, um ihre Struktur zu erhalten – sie bestehen zu 90 % aus Wasser (im Gegensatz zu Menschen, die nur zu 60 % aus Wasser bestehen), und dieses Wasser hält die Zellen stabil. Hat eine Pflanze nicht genug Wasser, welkt sie und stirbt schließlich.

![Wasser wird über die Pflanzenwurzeln aufgenommen und in der Pflanze verteilt; es wird für die Photosynthese und die Pflanzenstruktur verwendet](../../../../../translated_images/de/transpiration.b735aa34e4372e65.webp)

✅ Recherchieren Sie: Wie viel Wasser geht durch Transpiration verloren?

Das Wurzelsystem nimmt Wasser aus der Feuchtigkeit im Boden auf, in dem die Pflanze wächst. Ist zu wenig Wasser im Boden, kann die Pflanze nicht genug aufnehmen, um zu wachsen. Ist zu viel Wasser vorhanden, können die Wurzeln nicht genug Sauerstoff aufnehmen, den sie zum Funktionieren benötigen. Dadurch sterben die Wurzeln ab, und die Pflanze kann nicht genug Nährstoffe aufnehmen, um zu überleben.

Damit Pflanzen optimal wachsen, darf der Boden für Landwirte weder zu nass noch zu trocken sein. IoT-Geräte können dabei helfen, indem sie die Bodenfeuchtigkeit messen und es Landwirten ermöglichen, nur bei Bedarf zu bewässern.

### Möglichkeiten, die Bodenfeuchtigkeit zu messen

Es gibt verschiedene Sensortypen, mit denen sich die Bodenfeuchtigkeit messen lässt:

* Resistiv – ein resistiver Sensor besitzt 2 Sonden, die in den Boden gesteckt werden. Eine Sonde sendet elektrischen Strom, der von der anderen empfangen wird. Der Sensor misst dann den Widerstand des Bodens – also, wie stark der Strom an der zweiten Sonde abnimmt. Wasser ist ein guter Stromleiter. Je höher der Wassergehalt des Bodens ist, desto geringer ist daher der Widerstand.

    ![Ein resistiver Bodenfeuchtigkeitssensor](../../../../../translated_images/de/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Sie können einen resistiven Bodenfeuchtigkeitssensor aus zwei Metallstücken, zum Beispiel Nägeln, bauen, die einige Zentimeter voneinander entfernt sind. Messen Sie mit einem Multimeter den Widerstand zwischen ihnen.

* Kapazitiv – ein kapazitiver Feuchtigkeitssensor misst die elektrische Ladungsmenge, die zwischen einer positiven und einer negativen elektrischen Platte gespeichert werden kann, also die [Kapazität](https://wikipedia.org/wiki/Capacitance). Die Kapazität des Bodens verändert sich mit dem Feuchtigkeitsgehalt. Dieser Wert kann in eine Spannung umgewandelt werden, die von einem IoT-Gerät gemessen werden kann. Je feuchter der Boden ist, desto niedriger ist die ausgegebene Spannung.

    ![Ein kapazitiver Bodenfeuchtigkeitssensor](../../../../../translated_images/de/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Dies sind beides analoge Sensoren, die eine Spannung als Maß für die Bodenfeuchtigkeit ausgeben. Wie gelangt diese Spannung also in Ihren Code? Bevor wir uns weiter mit diesen Sensoren befassen, sehen wir uns an, wie Sensoren und Aktoren mit IoT-Geräten kommunizieren.

## Wie Sensoren mit IoT-Geräten kommunizieren

Bisher haben Sie in diesen Lektionen verschiedene Sensoren und Aktoren kennengelernt. Wenn Sie die praktischen Hardware-Labore absolviert haben, haben diese mit Ihrem IoT-Entwicklungskit kommuniziert. Doch wie funktioniert diese Kommunikation? Wie wird aus einer Widerstandsmessung eines Bodenfeuchtigkeitssensors eine Zahl, die Sie im Code verwenden können?

Um mit den meisten Sensoren und Aktoren zu kommunizieren, benötigen Sie Hardware und ein Kommunikationsprotokoll – also eine klar definierte Methode zum Senden und Empfangen von Daten. Betrachten wir zum Beispiel einen kapazitiven Bodenfeuchtigkeitssensor:

* Wie wird dieser Sensor mit dem IoT-Gerät verbunden?
* Wenn er eine Spannung misst, die ein analoges Signal ist, benötigt er einen ADC, um eine digitale Darstellung des Werts zu erzeugen. Dieser Wert wird als wechselnde Spannung gesendet, um 0 und 1 zu übertragen – aber wie lange wird jedes Bit gesendet?
* Wenn der Sensor einen digitalen Wert zurückgibt, ist das ein Datenstrom aus 0 und 1. Auch hier stellt sich die Frage, wie lange jedes Bit gesendet wird.
* Wenn die Spannung 0,1 s lang hoch ist, entspricht das einem einzelnen Bit mit dem Wert 1, zwei aufeinanderfolgenden Bits mit dem Wert 1 oder zehn?
* An welchem Punkt beginnt die Zahl? Ist `00001101` 25, oder sind die ersten 5 Bits das Ende des vorherigen Werts?

Die Hardware stellt die physische Verbindung bereit, über die Daten gesendet werden. Die verschiedenen Kommunikationsprotokolle stellen sicher, dass Daten korrekt gesendet oder empfangen werden, sodass sie interpretiert werden können.

### General Purpose Input Output (GPIO)-Pins

GPIO ist eine Gruppe von Pins, mit denen Sie Hardware an Ihr IoT-Gerät anschließen können. Sie sind häufig auf IoT-Entwicklungskits wie dem Raspberry Pi oder dem Wio Terminal verfügbar. Über die GPIO-Pins können Sie die verschiedenen Kommunikationsprotokolle aus diesem Abschnitt verwenden. Einige GPIO-Pins liefern eine Spannung, in der Regel 3.3V oder 5V, andere sind Masse-Pins, und wieder andere lassen sich programmatisch so einstellen, dass sie entweder eine Spannung senden (Ausgang) oder eine Spannung empfangen (Eingang).

> 💁 Ein elektrischer Stromkreis muss eine Spannung über die verwendete Schaltung mit Masse verbinden. Sie können sich die Spannung als den positiven (+ve) Pol einer Batterie und die Masse als den negativen (-ve) Pol vorstellen.

Sie können GPIO-Pins direkt mit einigen digitalen Sensoren und Aktoren verwenden, wenn Sie sich nur für Ein- oder Aus-Werte interessieren – Ein wird als HIGH, Aus als LOW bezeichnet. Einige Beispiele:

* Taster. Sie können einen Taster zwischen einem 5V-Pin und einem als Eingang konfigurierten Pin anschließen. Wenn Sie den Taster drücken, schließt er einen Stromkreis zwischen dem 5V-Pin, dem Taster und dem Eingangspin. Im Code können Sie die Spannung am Eingangspin auslesen. Ist sie HIGH (5V), ist der Taster gedrückt; ist sie LOW (0v), ist er nicht gedrückt. Beachten Sie, dass nicht die tatsächliche Spannung selbst ausgelesen wird. Stattdessen erhalten Sie ein digitales Signal mit dem Wert 1 oder 0, je nachdem, ob die Spannung über einem Schwellenwert liegt.

    ![An einen Taster werden 5 Volt angelegt. Wenn er nicht gedrückt ist, gibt er 0 Volt oder 0 zurück; wenn er gedrückt ist, gibt er 5 Volt oder 1 zurück](../../../../../translated_images/de/button-with-digital.3749edea8eb885af.webp)

* LED. Sie können eine LED zwischen einem Ausgangspin und einem Masse-Pin anschließen (verwenden Sie einen Widerstand, sonst brennt die LED durch). Im Code können Sie den Ausgangspin auf HIGH setzen. Dadurch werden 3.3V gesendet und ein Stromkreis vom 3.3V-Pin über die LED zum Masse-Pin geschlossen. Dadurch leuchtet die LED.

    ![Eine LED erhält ein Signal mit dem Wert 0 (3.3V), wodurch sie leuchtet. Erhält sie 0 (0v), leuchtet sie nicht.](../../../../../translated_images/de/led-digital-control.13b9be14077ea49f.webp)

Für fortgeschrittenere Sensoren können Sie GPIO-Pins verwenden, um digitale Daten direkt mit digitalen Sensoren und Aktoren auszutauschen oder über Controllerplatinen mit ADCs und DACs mit analogen Sensoren und Aktoren zu kommunizieren.

> 💁 Wenn Sie für diese Labore einen Raspberry Pi verwenden, verfügt das Grove Base Hat über Hardware, die analoge Sensorsignale in digitale Signale umwandelt, um sie über GPIO zu senden.

✅ Wenn Sie ein IoT-Gerät mit GPIO-Pins besitzen, suchen Sie diese Pins und eine Abbildung, die angibt, welche Pins Spannung, Masse oder programmierbar sind.

### Analoge Pins

Einige Geräte, zum Beispiel Arduino-Geräte, bieten analoge Pins. Diese sind wie GPIO-Pins, unterstützen aber nicht nur digitale Signale, sondern verfügen auch über einen ADC, der Spannungsbereiche in Zahlenwerte umwandelt. Normalerweise hat der ADC eine Auflösung von 10 Bit, das heißt, er wandelt Spannungen in einen Wert zwischen 0 und 1,023 um.

Zum Beispiel würde auf einer 3.3V-Platine bei einer vom Sensor ausgegebenen Spannung von 3.3V der zurückgegebene Wert 1,023 betragen. Bei einer ausgegebenen Spannung von 1.65v wäre der zurückgegebene Wert 511.

![Ein Bodenfeuchtigkeitssensor gibt 3.3V aus und liefert 1.65v zurück, also einen Messwert von 511](../../../../../translated_images/de/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Im Nachtlicht – Lektion 3 gab der Lichtsensor einen Wert zwischen 0 und 1,023 zurück. Wenn Sie ein Wio Terminal verwenden, war der Sensor an einen analogen Pin angeschlossen. Wenn Sie einen Raspberry Pi verwenden, war der Sensor an einen analogen Pin des Base Hats angeschlossen, der über einen integrierten ADC verfügt, um über die GPIO-Pins zu kommunizieren. Das virtuelle Gerät war so konfiguriert, dass es einen Wert zwischen 0 und 1,023 sendet, um einen analogen Pin zu simulieren.

Bodenfeuchtigkeitssensoren arbeiten mit Spannungen. Daher verwenden sie analoge Pins und liefern Werte zwischen 0 und 1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, ausgesprochen *I-Quadrat-C*, ist ein Protokoll mit mehreren Controllern und mehreren Peripheriegeräten. Jedes angeschlossene Gerät kann als Controller oder Peripheriegerät fungieren und über den I<sup>2</sup>C-Bus kommunizieren (so wird ein Kommunikationssystem genannt, das Daten überträgt). Daten werden als adressierte Pakete gesendet, wobei jedes Paket die Adresse des angeschlossenen Geräts enthält, für das es bestimmt ist.

> 💁 Dieses Modell wurde früher als Master/Slave bezeichnet. Diese Terminologie wird jedoch aufgrund ihrer Verbindung mit Sklaverei nicht mehr verwendet. Die [Open Source Hardware Association verwendet die Begriffe Controller/Peripheriegerät](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), aber Sie werden möglicherweise noch auf die alte Terminologie stoßen.

Geräte haben eine Adresse, die beim Verbinden mit dem I<sup>2</sup>C-Bus verwendet wird und normalerweise fest im Gerät codiert ist. Zum Beispiel hat jeder Grove-Sensortyp von Seeed dieselbe Adresse. Daher haben alle Lichtsensoren dieselbe Adresse, und alle Taster haben dieselbe Adresse, die sich von der Adresse der Lichtsensoren unterscheidet. Bei manchen Geräten lässt sich die Adresse ändern, indem man die Jumper-Einstellungen anpasst oder Pins zusammenlötet.

Der I<sup>2</sup>C-Bus besteht aus 2 Hauptleitungen sowie 2 Stromversorgungsleitungen:

| Leitung | Name | Beschreibung |
| ---- | --------- | ----------- |
| SDA | Serielle Daten | Diese Leitung überträgt Daten zwischen Geräten. |
| SCL | Serieller Takt | Diese Leitung sendet ein Taktsignal mit einer vom Controller festgelegten Frequenz. |
| VCC | Spannungskollektor | Die Stromversorgung der Geräte. Diese ist mit den SDA- und SCL-Leitungen verbunden, um sie über einen Pull-up-Widerstand mit Strom zu versorgen, der das Signal abschaltet, wenn kein Gerät als Controller fungiert. |
| GND | Masse | Diese Leitung stellt eine gemeinsame Masse für den Stromkreis bereit. |

![I2C-Bus mit 3 Geräten, die an die SDA- und SCL-Leitungen angeschlossen sind und eine gemeinsame Masseleitung nutzen](../../../../../translated_images/de/i2c.83da845dde02256b.webp)

Um Daten zu senden, gibt ein Gerät eine Startbedingung aus, um anzuzeigen, dass es zum Senden von Daten bereit ist. Es übernimmt dann die Controller-Rolle. Der Controller sendet anschließend die Adresse des Geräts, mit dem er kommunizieren möchte, und gibt an, ob er Daten lesen oder schreiben möchte. Nachdem die Daten übertragen wurden, sendet der Controller eine Stoppbedingung, um anzuzeigen, dass die Übertragung abgeschlossen ist. Danach kann ein anderes Gerät Controller werden und Daten senden oder empfangen.

Für den I<sup>2</sup>C-Bus gelten Geschwindigkeitsgrenzen; es gibt 3 verschiedene Modi mit festgelegten Geschwindigkeiten. Der schnellste ist der High-Speed-Modus mit einer Höchstgeschwindigkeit von 3.4Mbps (Megabit pro Sekunde), allerdings unterstützen nur sehr wenige Geräte diese Geschwindigkeit. Der Raspberry Pi ist beispielsweise auf den Fast-Modus mit 400Kbps (Kilobit pro Sekunde) beschränkt. Der Standardmodus arbeitet mit 100Kbps.

> 💁 Wenn du einen Raspberry Pi mit einem Grove Base Hat als IoT-Hardware verwendest, siehst du auf der Platine mehrere I<sup>2</sup>C-Buchsen, über die du mit I<sup>2</sup>C-Sensoren kommunizieren kannst. Analoge Grove-Sensoren verwenden ebenfalls I<sup>2</sup>C mit einem ADC, um analoge Werte als digitale Daten zu senden. Der von dir verwendete Lichtsensor simulierte also einen analogen Pin, wobei der Wert über I<sup>2</sup>C gesendet wurde, da der Raspberry Pi nur digitale Pins unterstützt.

### Universeller asynchroner Empfänger und Sender (UART)

UART umfasst physische Schaltkreise, die es zwei Geräten ermöglichen, miteinander zu kommunizieren. Jedes Gerät hat 2 Kommunikationspins – Senden (Tx) und Empfangen (Rx). Der Tx-Pin des ersten Geräts ist mit dem Rx-Pin des zweiten Geräts verbunden und der Tx-Pin des zweiten Geräts mit dem Rx-Pin des ersten. Dadurch können Daten in beide Richtungen gesendet werden.

* Gerät 1 sendet Daten über seinen Tx-Pin, die Gerät 2 über seinen Rx-Pin empfängt
* Gerät 1 empfängt Daten über seinen Rx-Pin, die Gerät 2 über seinen Tx-Pin sendet

![UART mit dem Tx-Pin eines Chips, der mit dem Rx-Pin eines anderen verbunden ist, und umgekehrt](../../../../../translated_images/de/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Die Daten werden bitweise gesendet; dies wird als *serielle* Kommunikation bezeichnet. Die meisten Betriebssysteme und Mikrocontroller verfügen über *serielle Schnittstellen*, also Verbindungen, über die serielle Daten gesendet und empfangen werden können und die deinem Code zur Verfügung stehen.

UART-Geräte haben eine [Baudrate](https://wikipedia.org/wiki/Symbol_rate) (auch Symbolrate genannt). Sie gibt die Geschwindigkeit an, mit der Daten in Bits pro Sekunde gesendet und empfangen werden. Eine übliche Baudrate ist 9.600, das bedeutet, dass jede Sekunde 9.600 Datenbits (0en und 1en) gesendet werden.

UART verwendet Start- und Stoppbits – es sendet also ein Startbit, um anzuzeigen, dass es gleich ein Datenbyte (8 Bits) sendet, und nach dem Senden der 8 Bits ein Stoppbit.

Die UART-Geschwindigkeit hängt von der Hardware ab, aber selbst die schnellsten Implementierungen erreichen höchstens 6,5 Mbit/s (Megabit pro Sekunde, also Millionen Bits, 0 oder 1, pro Sekunde).

Du kannst UART über GPIO-Pins verwenden – du kannst einen Pin als Tx und einen anderen als Rx festlegen und diese dann mit einem anderen Gerät verbinden.

> 💁 Wenn du einen Raspberry Pi mit einem Grove Base Hat als IoT-Hardware verwendest, siehst du auf der Platine eine UART-Buchse, über die du mit Sensoren kommunizieren kannst, die das UART-Protokoll verwenden.

### Serielle Peripherieschnittstelle (SPI)

SPI ist für die Kommunikation über kurze Entfernungen ausgelegt, zum Beispiel wenn ein Mikrocontroller mit einem Speichergerät wie einem Flash-Speicher kommuniziert. Es basiert auf einem Controller/Peripheriegerät-Modell, bei dem ein einzelner Controller (in der Regel der Prozessor des IoT-Geräts) mit mehreren Peripheriegeräten interagiert. Der Controller steuert alles, indem er ein Peripheriegerät auswählt und Daten sendet oder anfordert.

> 💁 Wie bei I<sup>2</sup>C wurden die Begriffe Controller und Peripheriegerät erst vor Kurzem geändert. Daher kann es sein, dass du noch die älteren Begriffe siehst.

SPI-Controller verwenden 3 Leitungen sowie eine zusätzliche Leitung pro Peripheriegerät. Peripheriegeräte verwenden 4 Leitungen. Diese Leitungen sind:

| Leitung | Name | Beschreibung |
| ---- | --------- | ----------- |
| COPI | Controller-Ausgang, Peripherie-Eingang | Über diese Leitung werden Daten vom Controller zum Peripheriegerät gesendet. |
| CIPO | Controller-Eingang, Peripherie-Ausgang | Über diese Leitung werden Daten vom Peripheriegerät zum Controller gesendet. |
| SCLK | Serieller Takt | Über diese Leitung wird ein Taktsignal mit einer vom Controller festgelegten Frequenz gesendet. |
| CS   | Chip-Auswahl | Der Controller hat mehrere Leitungen, eine pro Peripheriegerät. Jede Leitung ist mit der CS-Leitung des entsprechenden Peripheriegeräts verbunden. |

![SPI mit einem Controller und zwei Peripheriegeräten](../../../../../translated_images/de/spi.297431d6f98b386b.webp)

Über die CS-Leitung wird jeweils ein Peripheriegerät aktiviert, das über die COPI- und CIPO-Leitungen kommuniziert. Wenn der Controller das Peripheriegerät wechseln muss, deaktiviert er die CS-Leitung, die mit dem derzeit aktiven Peripheriegerät verbunden ist, und aktiviert dann die Leitung, die mit dem Peripheriegerät verbunden ist, mit dem er als Nächstes kommunizieren möchte.

SPI arbeitet *vollduplex*, das bedeutet, dass der Controller gleichzeitig Daten über die COPI- und CIPO-Leitungen an dasselbe Peripheriegerät senden und von ihm empfangen kann. SPI verwendet ein Taktsignal auf der SCLK-Leitung, um die Geräte zu synchronisieren. Anders als beim direkten Senden über UART werden daher keine Start- und Stoppbits benötigt.

Für SPI gibt es keine festgelegten Geschwindigkeitsgrenzen. Implementierungen können oft mehrere Megabyte Daten pro Sekunde übertragen.

IoT-Entwicklungsboards unterstützen SPI häufig über einige der GPIO-Pins. Bei einem Raspberry Pi kannst du zum Beispiel die GPIO-Pins 19, 21, 23, 24 und 26 für SPI verwenden.

### Drahtlos

Einige Sensoren können über standardisierte drahtlose Protokolle kommunizieren, zum Beispiel Bluetooth (hauptsächlich Bluetooth Low Energy oder BLE), LoRaWAN (ein Netzwerkprotokoll mit großer Reichweite und geringem Energieverbrauch) oder WLAN. Damit lassen sich entfernte Sensoren verwenden, die nicht physisch mit einem IoT-Gerät verbunden sind.

Ein Beispiel dafür sind kommerzielle Bodenfeuchtesensoren. Sie messen die Bodenfeuchte auf einem Feld und senden die Daten dann über LoRaWan an ein Hub-Gerät, das die Daten verarbeitet oder über das Internet weiterleitet. So kann der Sensor weit entfernt vom IoT-Gerät sein, das die Daten verwaltet. Dadurch sinkt der Energieverbrauch und der Bedarf an großen WLAN-Netzwerken oder langen Kabeln.

BLE ist bei fortschrittlichen Sensoren wie Fitness-Trackern beliebt, die am Handgelenk getragen werden. Diese kombinieren mehrere Sensoren und senden die Sensordaten über BLE an ein IoT-Gerät, zum Beispiel dein Smartphone.

✅ Hast du Bluetooth-Sensoren bei dir, zu Hause oder in deiner Schule? Dazu könnten Temperatursensoren, Anwesenheitssensoren, Geräte-Tracker und Fitnessgeräte gehören.

Eine beliebte Möglichkeit für kommerzielle Geräte, sich zu verbinden, ist Zigbee. Zigbee verwendet WLAN, um Mesh-Netzwerke zwischen Geräten aufzubauen, wobei jedes Gerät eine Verbindung zu möglichst vielen Geräten in der Nähe herstellt. So entsteht eine große Zahl von Verbindungen wie in einem Spinnennetz. Wenn ein Gerät eine Nachricht ins Internet senden möchte, kann es sie an die nächstgelegenen Geräte senden. Diese leiten sie dann an andere Geräte in der Nähe weiter und so fort, bis sie einen Koordinator erreicht und ins Internet gesendet werden kann.

> 🐝 Der Name Zigbee bezieht sich auf den Schwänzeltanz der Honigbienen nach ihrer Rückkehr zum Bienenstock.

## Bodenfeuchte messen

Du kannst die Bodenfeuchte mit einem Bodenfeuchtesensor, einem IoT-Gerät und einer Zimmerpflanze oder einem nahe gelegenen Stück Erde messen.

### Aufgabe – Bodenfeuchte messen

Arbeite die passende Anleitung durch, um mit deinem IoT-Gerät die Bodenfeuchte zu messen:

* [Arduino – Wio Terminal](wio-terminal-soil-moisture.md)
* [Einplatinencomputer – Raspberry Pi](pi-soil-moisture.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-soil-moisture.md)

## Sensorkalibrierung

Sensoren beruhen auf der Messung elektrischer Eigenschaften wie Widerstand oder Kapazität.

> 🎓 Der in Ohm (Ω) gemessene Widerstand gibt an, wie stark der elektrische Stromfluss durch etwas behindert wird. Wenn eine Spannung an ein Material angelegt wird, hängt die Stromstärke, die hindurchfließt, vom Widerstand des Materials ab. Mehr dazu erfährst du auf der [Wikipedia-Seite zum elektrischen Widerstand](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Die in Farad (F) gemessene Kapazität beschreibt die Fähigkeit eines Bauteils oder Stromkreises, elektrische Energie aufzunehmen und zu speichern. Mehr dazu erfährst du auf der [Wikipedia-Seite zur Kapazität](https://wikipedia.org/wiki/Capacitance).

Diese Messwerte sind nicht immer nützlich – stell dir einen Temperatursensor vor, der einen Messwert von 22,5 kΩ liefert! Stattdessen muss der gemessene Wert durch Kalibrierung in eine nützliche Einheit umgerechnet werden. Das bedeutet, die gemessenen Werte der gemessenen Größe zuzuordnen, damit neue Messungen in die richtige Einheit umgerechnet werden können.

Einige Sensoren sind vorkalibriert. Beispielsweise war der Temperatursensor, den du in der letzten Lektion verwendet hast, bereits kalibriert, sodass er eine Temperatur in °C zurückgeben kann. Im Werk würde der erste hergestellte Sensor einer Reihe bekannter Temperaturen ausgesetzt und sein Widerstand gemessen. Dies würde dann verwendet, um eine Berechnung zu erstellen, mit der der in Ω gemessene Wert (die Einheit des Widerstands) in °C umgerechnet werden kann.

> 💁 Die Formel zur Berechnung des Widerstands aus der Temperatur heißt [Steinhart-Hart-Gleichung](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibrierung von Bodenfeuchtesensoren

Die Bodenfeuchte wird anhand des gravimetrischen oder volumetrischen Wassergehalts gemessen.

* Gravimetrisch ist das Gewicht des Wassers in einer bestimmten Bodenmenge, gemessen als Anzahl Kilogramm Wasser pro Kilogramm trockener Erde
* Volumetrisch ist das Volumen des Wassers in einem bestimmten Bodenvolumen, gemessen als Anzahl Kubikmeter Wasser pro Kubikmeter trockener Erde

> 🇺🇸 Für Amerikaner: Aufgrund der einheitlichen Maßeinheiten können diese Werte statt in Kilogramm auch in Pfund oder statt in Kubikmetern in Kubikfuß gemessen werden.

Bodenfeuchtesensoren messen den elektrischen Widerstand oder die Kapazität. Diese Werte verändern sich nicht nur mit der Bodenfeuchte, sondern auch mit der Bodenart, da die Bestandteile des Bodens seine elektrischen Eigenschaften beeinflussen können. Idealerweise sollten Sensoren kalibriert werden – das heißt, die Sensorwerte werden erfasst und mit Messungen verglichen, die mit einem wissenschaftlicheren Verfahren ermittelt wurden. Ein Labor kann beispielsweise anhand von Proben aus einem bestimmten Feld, die mehrmals im Jahr entnommen werden, die gravimetrische Bodenfeuchte berechnen. Diese Werte können dann zur Kalibrierung des Sensors verwendet werden, indem die Sensorwerte der gravimetrischen Bodenfeuchte zugeordnet werden.

![Ein Diagramm mit Spannung und Bodenfeuchtegehalt](../../../../../translated_images/de/soil-moisture-to-voltage.df86d80cda158700.webp)

Das obige Diagramm zeigt, wie ein Sensor kalibriert wird. Die Spannung wird für eine Bodenprobe erfasst, die anschließend in einem Labor gemessen wird, indem das Feuchtgewicht mit dem Trockengewicht verglichen wird (zuerst wird das Gewicht der feuchten Probe gemessen, dann wird sie im Ofen getrocknet und erneut gewogen). Nachdem einige Messwerte erfasst wurden, können sie in ein Diagramm eingetragen und eine Linie durch die Punkte gelegt werden. Mithilfe dieser Linie lassen sich die von einem IoT-Gerät erfassten Messwerte des Bodenfeuchtesensors in tatsächliche Bodenfeuchtemessungen umrechnen.

💁 Bei resistiven Bodenfeuchtesensoren steigt die Spannung mit zunehmender Bodenfeuchte. Bei kapazitiven Bodenfeuchtesensoren sinkt die Spannung mit zunehmender Bodenfeuchte. Daher würden die Diagrammlinien dieser Sensoren nach unten statt nach oben verlaufen.

![Ein aus dem Diagramm interpolierter Bodenfeuchtewert](../../../../../translated_images/de/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Das obige Diagramm zeigt einen Spannungsmesswert eines Bodenfeuchtesensors. Wenn du diesem Wert im Diagramm bis zur Linie folgst, kannst du die tatsächliche Bodenfeuchte ermitteln.

Bei diesem Ansatz muss der Landwirt nur einige wenige Labormessungen für ein Feld durchführen. Anschließend kann er IoT-Geräte verwenden, um die Bodenfeuchte zu messen. Dadurch wird die Zeit für die Messungen erheblich verkürzt.

---

## 🚀 Herausforderung

Resistive und kapazitive Bodenfeuchtesensoren unterscheiden sich in mehreren Punkten. Welche Unterschiede gibt es, und welcher Typ eignet sich (wenn überhaupt einer) am besten für Landwirte? Ändert sich die Antwort zwischen Entwicklungs- und Industrieländern?

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Wiederholung und Selbststudium

Lies mehr über die von Sensoren und Aktoren verwendete Hardware und die verwendeten Protokolle:

* [Wikipedia-Seite zu GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Wikipedia-Seite zu UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Wikipedia-Seite zu SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Wikipedia-Seite zu I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Wikipedia-Seite zu Zigbee](https://wikipedia.org/wiki/Zigbee)

## Aufgabe

[Kalibriere deinen Sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
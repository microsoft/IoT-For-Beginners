# Mit Sensoren und Aktoren mit der physischen Welt interagieren

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzuzeigen.

Diese Lektion wurde im Rahmen der Reihe [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) des [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)unterrichtet. Die Lektion wurde in zwei Videos vermittelt – einer einstündigen Lektion und einer einstündigen Fragestunde, in der einzelne Teile der Lektion vertieft und Fragen beantwortet wurden.

[![Lektion 3: Mit Sensoren und Aktoren mit der physischen Welt interagieren](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lektion 3: Mit Sensoren und Aktoren mit der physischen Welt interagieren – Fragestunde](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klicke auf die Bilder oben, um die Videos anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Einführung

In dieser Lektion lernst du zwei wichtige Konzepte für dein IoT-Gerät kennen: Sensoren und Aktoren. Du probierst beide praktisch aus, indem du deinem IoT-Projekt zunächst einen Lichtsensor hinzufügst und anschließend eine LED, die abhängig von der Lichtstärke gesteuert wird. So baust du ein Nachtlicht.

In dieser Lektion behandeln wir:

* [Was sind Sensoren?](#what-are-sensors)
* [Einen Sensor verwenden](#use-a-sensor)
* [Sensortypen](#sensor-types)
* [Was sind Aktoren?](#what-are-actuators)
* [Einen Aktor verwenden](#use-an-actuator)
* [Aktortypen](#actuator-types)

## Was sind Sensoren?

Sensoren sind Hardwaregeräte, die die physische Welt erfassen – das heißt, sie messen eine oder mehrere Eigenschaften ihrer Umgebung und senden die Informationen an ein IoT-Gerät. Es gibt eine riesige Vielfalt an Sensoren, denn es lassen sich viele Dinge messen: von natürlichen Eigenschaften wie der Lufttemperatur bis hin zu physischen Interaktionen wie Bewegung.

Zu den gängigen Sensoren gehören:

* Temperatursensoren – sie erfassen die Lufttemperatur oder die Temperatur des Mediums, in das sie eingetaucht sind. Für Hobbyisten und Entwickler werden sie oft zusammen mit Luftdruck- und Feuchtigkeitssensoren in einem einzigen Sensor kombiniert.
* Tasten – sie erkennen, wenn sie gedrückt werden.
* Lichtsensoren – sie erkennen die Lichtstärke und können auf bestimmte Farben, UV-Licht, IR-Licht oder allgemein sichtbares Licht ausgelegt sein.
* Kameras – sie erfassen eine visuelle Darstellung der Welt, indem sie ein Foto aufnehmen oder ein Video streamen.
* Beschleunigungssensoren – sie erfassen Bewegungen in mehreren Richtungen.
* Mikrofone – sie erfassen Schall, entweder den allgemeinen Geräuschpegel oder die Richtung des Schalls.

✅ Recherchiere ein wenig. Welche Sensoren hat dein Smartphone?

Alle Sensoren haben eines gemeinsam: Sie wandeln das, was sie erfassen, in ein elektrisches Signal um, das von einem IoT-Gerät interpretiert werden kann. Wie dieses elektrische Signal interpretiert wird, hängt vom Sensor und vom Kommunikationsprotokoll ab, über das die Kommunikation mit dem IoT-Gerät erfolgt.

## Einen Sensor verwenden

Folge der passenden Anleitung unten, um deinem IoT-Gerät einen Sensor hinzuzufügen:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Einplatinencomputer – Raspberry Pi](pi-sensor.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-sensor.md)

## Sensortypen

Sensoren sind entweder analog oder digital.

### Analoge Sensoren

Zu den einfachsten Sensoren gehören analoge Sensoren. Das IoT-Gerät liefert diesen Sensoren eine Spannung. Die Sensorkomponenten verändern diese Spannung, und die vom Sensor zurückgegebene Spannung wird gemessen, um den Sensorwert zu ermitteln.

> 🎓 Spannung ist ein Maß dafür, wie stark die elektrische Ladung dazu angetrieben wird, von einem Ort zum anderen zu fließen, zum Beispiel vom Pluspol einer Batterie zum Minuspol. Eine handelsübliche AA-Batterie hat beispielsweise eine Spannung von 1,5 V (V ist das Symbol für Volt) und kann Strom mit einer Spannung von 1,5 V vom Pluspol zum Minuspol treiben. Verschiedene elektrische Geräte benötigen unterschiedliche Spannungen, um zu funktionieren. Eine LED leuchtet beispielsweise bei 2–3 V, während eine 100-W-Glühlampe 240 V benötigt. Mehr über Spannung erfährst du auf der [Wikipedia-Seite zur Spannung](https://wikipedia.org/wiki/Voltage).

Ein Beispiel dafür ist ein Potentiometer. Das ist ein Drehregler, den du zwischen zwei Positionen drehen kannst, wobei der Sensor die Drehung misst.

![Ein Potentiometer ist auf eine mittlere Position eingestellt: Es erhält 5 Volt und gibt 3,8 Volt zurück](../../../../../translated_images/de/potentiometer.35a348b9ce22f6ec.webp)

Das IoT-Gerät sendet ein elektrisches Signal mit einer bestimmten Spannung, zum Beispiel 5 Volt, an das Potentiometer (5 V). Wenn du das Potentiometer verstellst, ändert sich die Spannung, die auf der anderen Seite herauskommt. Stell dir vor, du hast ein Potentiometer mit einem Drehregler, dessen Skala von 0 bis [11](https://wikipedia.org/wiki/Up_to_eleven), wie etwa bei einem Lautstärkeregler an einem Verstärker. Wenn das Potentiometer vollständig ausgeschaltet ist (0) dann kommen 0 V (0 Volt) heraus. Wenn es vollständig eingeschaltet ist (11), kommen 5 V (5 Volt) heraus.

> 🎓 Das ist eine starke Vereinfachung. Mehr über Potentiometer und variable Widerstände erfährst du auf der [Wikipedia-Seite zum Potentiometer](https://wikipedia.org/wiki/Potentiometer).

Die vom Sensor ausgegebene Spannung wird anschließend vom IoT-Gerät ausgelesen, das darauf reagieren kann. Je nach Sensor kann diese Spannung einen beliebigen Wert haben oder einer standardisierten Einheit entsprechen. Ein analoger Temperatursensor auf Basis eines [Thermistors](https://wikipedia.org/wiki/Thermistor) ändert beispielsweise abhängig von der Temperatur seinen Widerstand. Die Ausgangsspannung kann dann mithilfe von Berechnungen im Code in eine Temperatur in Kelvin und entsprechend in °C oder °F umgerechnet werden.

✅ Was glaubst du, passiert, wenn der Sensor eine höhere Spannung zurückgibt, als an ihn gesendet wurde (zum Beispiel von einer externen Stromversorgung)? ⛔️ Probiere das NICHT aus.

#### Analog-Digital-Wandlung

IoT-Geräte sind digital – sie können nicht mit analogen Werten arbeiten, sondern nur mit Nullen und Einsen. Daher müssen analoge Sensorwerte erst in ein digitales Signal umgewandelt werden, bevor sie verarbeitet werden können. Viele IoT-Geräte verfügen über Analog-Digital-Wandler (ADCs) um analoge Eingangssignale in digitale Darstellungen ihrer Werte umzuwandeln. Sensoren können auch über eine Anschlussplatine mit ADCs verbunden werden. Im Seeed-Grove-Ökosystem mit einem Raspberry Pi werden analoge Sensoren beispielsweise an bestimmte Anschlüsse eines „Hats“ angeschlossen, der auf dem Pi sitzt und mit den GPIO-Pins des Pi verbunden ist. Dieser Hat verfügt über einen ADC, der die Spannung in ein digitales Signal umwandelt, das über die GPIO-Pins des Pi ausgegeben werden kann.

Stell dir vor, ein analoger Lichtsensor ist mit einem IoT-Gerät verbunden, das 3,3 V verwendet, und gibt einen Wert von 1 V zurück. Dieser Wert von 1 V hat in der digitalen Welt keine Bedeutung und muss daher umgewandelt werden. Die Spannung wird anhand einer Skala, die vom Gerät und Sensor abhängt, in einen analogen Wert umgerechnet. Ein Beispiel ist der Seeed-Grove-Lichtsensor, der Werte von 0 bis 1.023 ausgibt. Bei diesem Sensor, der mit 3,3 V betrieben wird, entspricht eine Ausgangsspannung von 1 V einem Wert von 300. Ein IoT-Gerät kann 300 nicht als analogen Wert verarbeiten, daher würde der Wert umgewandelt in `0000000100101100`, die Binärdarstellung von 300, durch den Grove Hat. Anschließend würde das IoT-Gerät diesen Wert verarbeiten.

✅ Wenn du das Binärsystem nicht kennst, recherchiere kurz, um zu erfahren, wie Zahlen mit Nullen und Einsen dargestellt werden. Die [Einführung in das Binärsystem von BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) ist ein guter Ausgangspunkt.

Aus Sicht der Programmierung wird all dies normalerweise von den mit den Sensoren gelieferten Bibliotheken übernommen, sodass du dich nicht selbst um diese Umwandlung kümmern musst. Für den Grove-Lichtsensor würdest du die Python-Bibliothek verwenden und die `light` Eigenschaft `analogRead` aufrufen, um den Wert 300 zu erhalten.

### Digitale Sensoren

Digitale Sensoren erfassen wie analoge Sensoren ihre Umgebung mithilfe von Änderungen der elektrischen Spannung. Der Unterschied besteht darin, dass sie ein digitales Signal ausgeben – entweder indem sie nur zwei Zustände messen oder indem sie einen integrierten ADC verwenden. Digitale Sensoren werden immer häufiger eingesetzt, damit kein ADC auf einer Anschlussplatine oder im IoT-Gerät selbst benötigt wird.

Der einfachste digitale Sensor ist eine Taste oder ein Schalter. Dieser Sensor hat zwei Zustände: ein oder aus.

![An eine Taste werden 5 Volt angelegt. Ist sie nicht gedrückt, gibt sie 0 Volt zurück; ist sie gedrückt, gibt sie 5 Volt zurück](../../../../../translated_images/de/button.eadb560b77ac45e5.webp)

Pins an IoT-Geräten, etwa GPIO-Pins, können dieses Signal direkt als 0 oder 1 messen. Ist die angelegte Spannung gleich der zurückgegebenen Spannung, wird der Wert 1 ausgelesen, andernfalls der Wert 0. Das Signal muss nicht umgewandelt werden; es kann nur 1 oder 0 sein.

> 💁 Spannungen sind nie exakt, insbesondere weil die Komponenten in einem Sensor einen gewissen Widerstand haben. Daher gibt es normalerweise eine Toleranz. Die GPIO-Pins eines Raspberry Pi arbeiten beispielsweise mit 3,3 V und lesen ein Rücksignal über 1,8 V als 1 und unter 1,8 V als 0 aus.

* An die Taste werden 3,3 V angelegt. Die Taste ist ausgeschaltet, daher kommen 0 V heraus; der Wert ist somit 0
* An die Taste werden 3,3 V angelegt. Die Taste ist eingeschaltet, daher kommen 3,3 V heraus; der Wert ist somit 1

Komplexere digitale Sensoren erfassen analoge Werte und wandeln sie anschließend mithilfe integrierter ADCs in digitale Signale um. Ein digitaler Temperatursensor verwendet beispielsweise wie ein analoger Sensor weiterhin ein Thermoelement und misst nach wie vor die durch den Widerstand des Thermoelements bei der aktuellen Temperatur verursachte Spannungsänderung. Statt einen analogen Wert auszugeben und sich darauf zu verlassen, dass das Gerät oder die Anschlussplatine ihn in ein digitales Signal umwandelt, wandelt ein im Sensor integrierter ADC den Wert um und sendet ihn als Folge von Nullen und Einsen an das IoT-Gerät. Diese Nullen und Einsen werden genauso wie das digitale Signal einer Taste gesendet: 1 entspricht der vollen Spannung, 0 entspricht 0 V.

![Ein digitaler Temperatursensor wandelt einen analogen Messwert in Binärdaten um, wobei 0 für 0 Volt und 1 für 5 Volt steht, bevor er sie an ein IoT-Gerät sendet](../../../../../translated_images/de/temperature-as-digital.85004491b977bae1.webp)

Durch das Senden digitaler Daten können Sensoren komplexer werden und detailliertere Daten übertragen, bei sicheren Sensoren sogar verschlüsselte Daten. Ein Beispiel ist eine Kamera. Sie erfasst ein Bild und sendet es als digitale Daten, die dieses Bild enthalten, in der Regel in einem komprimierten Format wie JPEG, das vom IoT-Gerät ausgelesen werden kann. Sie kann sogar Videos streamen, indem sie Bilder aufnimmt und entweder jedes Bild vollständig oder einen komprimierten Videostream sendet.

## Was sind Aktoren?

Aktoren sind das Gegenteil von Sensoren: Sie wandeln ein elektrisches Signal von deinem IoT-Gerät in eine Interaktion mit der physischen Welt um, zum Beispiel indem sie Licht oder Ton erzeugen oder einen Motor bewegen.

Zu den gängigen Aktoren gehören:

* LED – sie leuchten, wenn sie eingeschaltet werden
* Lautsprecher – sie erzeugen entsprechend dem an sie gesendeten Signal einen Ton. Das reicht von einem einfachen Summer bis hin zu einem Lautsprecher, der Musik abspielen kann
* Schrittmotor – er wandelt ein Signal in eine genau festgelegte Drehung um, zum Beispiel in eine 90°-Drehung eines Reglers
* Relais – das sind Schalter, die durch ein elektrisches Signal ein- oder ausgeschaltet werden können. Sie ermöglichen es, mit einer niedrigen Spannung von einem IoT-Gerät höhere Spannungen zu schalten.
* Bildschirme – das sind komplexere Aktoren, die Informationen auf einer mehrstelligen Anzeige darstellen. Die Bandbreite reicht von einfachen LED-Anzeigen bis hin zu hochauflösenden Videomonitoren.

✅ Recherchiere ein wenig. Welche Aktoren hat dein Smartphone?

## Einen Aktor verwenden

Folge der passenden Anleitung unten, um deinem IoT-Gerät einen Aktor hinzuzufügen, der vom Sensor gesteuert wird, und so ein IoT-Nachtlicht zu bauen. Es erfasst die Lichtstärke mit dem Lichtsensor und verwendet eine LED als Aktor, um Licht abzugeben, wenn die erkannte Lichtstärke zu niedrig ist.

![Ein Flussdiagramm der Aufgabe, das zeigt, wie die Lichtstärke erfasst und überprüft wird und wie die LED gesteuert wird](../../../../../translated_images/de/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Einplatinencomputer – Raspberry Pi](pi-actuator.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-actuator.md)

## Aktortypen

Wie Sensoren sind auch Aktoren entweder analog oder digital.

### Analoge Aktoren

Analoge Aktoren nehmen ein analoges Signal entgegen und wandeln es in eine bestimmte Art von Interaktion um, wobei sich die Interaktion abhängig von der angelegten Spannung verändert.

Ein Beispiel ist eine dimmbare Lampe, wie die, die du vielleicht zu Hause hast. Die an die Lampe angelegte Spannung bestimmt, wie hell sie leuchtet.

![Eine Lampe leuchtet bei niedriger Spannung gedimmt und bei höherer Spannung heller](../../../../../translated_images/de/dimmable-light.9ceffeb195dec1a8.webp)

Wie bei Sensoren arbeitet auch das IoT-Gerät selbst mit digitalen und nicht mit analogen Signalen. Das bedeutet: Um ein analoges Signal zu senden, benötigt das IoT-Gerät einen Digital-Analog-Wandler (DAC), entweder direkt auf dem IoT-Gerät oder auf einer Anschlussplatine. Dieser wandelt die Nullen und Einsen des IoT-Geräts in eine analoge Spannung um, die der Aktor verwenden kann.

✅ Was glaubst du, passiert, wenn das IoT-Gerät eine höhere Spannung sendet, als der Aktor verträgt?
⛔️ PROBIERE DAS NICHT AUS.

#### Pulsweitenmodulation

Eine weitere Möglichkeit, digitale Signale eines IoT-Geräts in ein analoges Signal umzuwandeln, ist die Pulsweitenmodulation. Dabei werden viele kurze digitale Impulse gesendet, die sich wie ein analoges Signal verhalten.

Du kannst PWM beispielsweise verwenden, um die Drehzahl eines Motors zu steuern.

Stell dir vor, du steuerst einen Motor mit einer 5-V-Versorgung. Du sendest einen kurzen Impuls an deinen Motor und schaltest die Spannung auf den hohen Pegel (5V) für zwei Hundertstelsekunden (0.02s). Während dieser Zeit kann sich dein Motor um ein Zehntel einer Umdrehung oder um 36° drehen. Anschließend pausiert das Signal für zwei Hundertstelsekunden (0.02s), wobei ein niedriges Signal gesendet wird (0V). Jeder Ein-Aus-Zyklus dauert 0,04 s. Dann wiederholt sich der Zyklus.

![Drehung eines Motors bei 150 U/min durch Pulsweitenmodulation](../../../../../translated_images/de/pwm-motor-150rpm.83347ac04ca38482.webp)

Das bedeutet, dass du in einer Sekunde 25 Impulse mit 5 V und einer Dauer von 0,02 s hast, die den Motor drehen. Auf jeden Impuls folgt eine Pause von 0,02 s bei 0 V, während der sich der Motor nicht dreht. Jeder Impuls dreht den Motor um ein Zehntel einer Umdrehung. Somit vollführt der Motor 2,5 Umdrehungen pro Sekunde. Du hast ein digitales Signal verwendet, um den Motor mit 2,5 Umdrehungen pro Sekunde oder 150 [Umdrehungen pro Minute](https://wikipedia.org/wiki/Revolutions_per_minute) (einem nicht standardisierten Maß für die Drehgeschwindigkeit).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Wenn ein PWM-Signal die Hälfte der Zeit eingeschaltet und die andere Hälfte ausgeschaltet ist, spricht man von einem [Tastverhältnis von 50 %](https://wikipedia.org/wiki/Duty_cycle). Tastverhältnisse werden als Prozentsatz der Zeit gemessen, in der das Signal im eingeschalteten Zustand ist, bezogen auf die Zeit im ausgeschalteten Zustand.

![Drehung eines Motors bei 75 U/min durch Pulsweitenmodulation](../../../../../translated_images/de/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Du kannst die Motordrehzahl ändern, indem du die Impulsdauer veränderst. Beim selben Motor kannst du beispielsweise die Zyklusdauer von 0,04 s beibehalten, den Einschaltimpuls auf 0,01 s halbieren und den Ausschaltimpuls auf 0,03 s verlängern. Die Anzahl der Impulse pro Sekunde bleibt gleich (25), aber jeder Einschaltimpuls ist nur halb so lang. Ein halb so langer Impuls dreht den Motor nur um ein Zwanzigstel einer Umdrehung. Bei 25 Impulsen pro Sekunde vollführt er 1,25 Umdrehungen pro Sekunde oder 75 U/min. Indem du die Impulsdauer eines digitalen Signals änderst, hast du die Drehzahl eines analogen Motors halbiert.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Wie würdest du dafür sorgen, dass sich der Motor gleichmäßig dreht, insbesondere bei niedrigen Drehzahlen? Würdest du eine kleine Anzahl langer Impulse mit langen Pausen oder viele sehr kurze Impulse mit sehr kurzen Pausen verwenden?

> 💁 Auch bei einigen Sensoren wird PWM verwendet, um analoge Signale in digitale Signale umzuwandeln.

> 🎓 Mehr über Pulsweitenmodulation erfährst du auf der [Wikipedia-Seite zur Pulsweitenmodulation](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitale Aktoren

Digitale Aktoren haben wie digitale Sensoren entweder zwei Zustände, die durch eine hohe oder niedrige Spannung gesteuert werden, oder einen integrierten DAC, der ein digitales Signal in ein analoges umwandeln kann.

Ein einfacher digitaler Aktor ist eine LED. Wenn ein Gerät ein digitales Signal mit dem Wert 1 sendet, wird eine hohe Spannung angelegt und die LED leuchtet. Wird ein digitales Signal mit dem Wert 0 gesendet, sinkt die Spannung auf 0 V und die LED erlischt.

![Eine LED ist bei 0 Volt aus und bei 5 V an](../../../../../translated_images/de/led.ec6d94f66676a174.webp)

✅ Welche anderen einfachen Aktoren mit zwei Zuständen fallen dir ein? Ein Beispiel ist ein Solenoid, also ein Elektromagnet, der aktiviert werden kann, um beispielsweise einen Türbolzen zu bewegen und eine Tür zu verriegeln/oder zu entriegeln.

Komplexere digitale Aktoren, etwa Bildschirme, benötigen digitale Daten in bestimmten Formaten. Sie werden üblicherweise mit Bibliotheken geliefert, die das Senden der richtigen Daten zu ihrer Steuerung erleichtern.

---

## 🚀 Herausforderung

Bei der Herausforderung der letzten beiden Lektionen solltest du möglichst viele IoT-Geräte auflisten, die sich bei dir zu Hause, in der Schule oder am Arbeitsplatz befinden, und entscheiden, ob sie auf Mikrocontrollern oder Einplatinencomputern oder sogar auf einer Kombination aus beidem basieren.

Mit welchen Sensoren und Aktoren ist jedes Gerät auf deiner Liste verbunden? Welchen Zweck erfüllt jeder der mit diesen Geräten verbundenen Sensoren und Aktoren?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Wiederholung und Selbststudium

* Lies mehr über Elektrizität und Schaltkreise auf [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Lies mehr über die verschiedenen Arten von Temperatursensoren im [Leitfaden zu Temperatursensoren von Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Lies mehr über LEDs auf der [Wikipedia-Seite zu LEDs](https://wikipedia.org/wiki/Light-emitting_diode)

## Aufgabe

[Recherchiere Sensoren und Aktoren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
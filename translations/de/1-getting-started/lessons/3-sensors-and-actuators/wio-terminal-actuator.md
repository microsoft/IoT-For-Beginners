# Eine Nachtleuchte bauen – Wio Terminal

In diesem Teil der Lektion fügst du deinem Wio Terminal eine LED hinzu und verwendest sie, um eine Nachtleuchte zu bauen.

## Hardware

Die Nachtleuchte benötigt jetzt einen Aktor.

Der Aktor ist eine **LED**, , eine [Leuchtdiode](https://wikipedia.org/wiki/Light-emitting_diode) , die Licht abgibt, wenn Strom durch sie fließt. Dies ist ein digitaler Aktor mit zwei Zuständen: ein und aus. Beim Senden des Werts 1 wird die LED eingeschaltet, bei 0 wird sie ausgeschaltet. Dies ist ein externer Grove-Aktor, der an das Wio Terminal angeschlossen werden muss.

Die Logik der Nachtleuchte in Pseudocode lautet:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Die LED anschließen

Die Grove-LED wird als Modul mit einer Auswahl an LEDs geliefert, sodass du die Farbe auswählen kannst.

#### Aufgabe – die LED anschließen

Schließe die LED an.

![Eine Grove-LED](../../../../../translated_images/de/grove-led.6c853be93f473cf2.webp)

1. Wähle deine Lieblings-LED aus und stecke ihre Beinchen in die beiden Löcher des LED-Moduls.

    LEDs sind Leuchtdioden, und Dioden sind elektronische Bauteile, durch die Strom nur in eine Richtung fließen kann. Das bedeutet, dass die LED richtig herum angeschlossen werden muss, sonst funktioniert sie nicht.

    Eines der Beinchen der LED ist der Pluspol, das andere der Minuspol. Die LED ist nicht ganz rund und auf einer Seite etwas abgeflacht. Die leicht abgeflachte Seite ist der Minuspol. Wenn du die LED an das Modul anschließt, achte darauf, dass das Beinchen auf der abgerundeten Seite mit der Buchse verbunden wird, die außen am Modul mit **+** gekennzeichnet ist, und dass die abgeflachte Seite mit der Buchse verbunden wird, die näher an der Mitte des Moduls liegt.

1. Das LED-Modul verfügt über einen Drehknopf, mit dem du die Helligkeit einstellen kannst. Drehe ihn zunächst ganz auf, indem du ihn mit einem kleinen Kreuzschlitzschraubendreher so weit wie möglich gegen den Uhrzeigersinn drehst.

1. Stecke ein Ende eines Grove-Kabels in die Buchse am LED-Modul. Es lässt sich nur in einer Richtung einstecken.

1. Wenn das Wio Terminal nicht mit deinem Computer oder einer anderen Stromversorgung verbunden ist, stecke das andere Ende des Grove-Kabels in die rechte Grove-Buchse des Wio Terminals, wenn du auf den Bildschirm schaust. Dies ist die Buchse, die am weitesten vom Ein-/Ausschalter entfernt ist.

    > 💁 Die rechte Grove-Buchse kann mit analogen oder digitalen Sensoren und Aktoren verwendet werden. Die linke Buchse ist nur für I<sup>2</sup>C- und digitale Sensoren und Aktoren vorgesehen. I<sup>2</sup>C wird in einer späteren Lektion behandelt.

![Die Grove-LED, angeschlossen an die rechte Buchse](../../../../../translated_images/de/wio-led.265a1897e72d7f21.webp)

## Die Nachtleuchte programmieren

Die Nachtleuchte kann jetzt mit dem integrierten Lichtsensor und der Grove-LED programmiert werden.

### Aufgabe – die Nachtleuchte programmieren

Programmiere die Nachtleuchte.

1. Öffne in VS Code das Nachtleuchtenprojekt, das du im vorherigen Teil dieser Aufgabe erstellt hast

1. Füge die folgende Zeile am Ende der `setup` Funktion hinzu:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Diese Zeile konfiguriert den Pin, der zur Kommunikation mit der LED über den Grove-Anschluss verwendet wird.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Füge den folgenden Code direkt vor dem `delay` in der Schleifenfunktion ein:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Dieser Code überprüft den `light` Wert. Wenn er kleiner als 300 ist, sendet er einen `HIGH` Wert an den `D0` digitalen Pin. Dies `HIGH` ist ein Wert von 1, der die LED einschaltet. Wenn der Lichtwert mindestens 300 beträgt, wird ein `LOW` Wert von 0 an den Pin gesendet, wodurch die LED ausgeschaltet wird.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Schließe das Wio Terminal wieder an deinen Computer an und lade den neuen Code wie zuvor hoch.

1. Verbinde den seriellen Monitor. Die Lichtwerte werden im Terminal ausgegeben.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Bedecke den Lichtsensor und decke ihn wieder auf. Beachte, dass die LED leuchtet, wenn der Lichtwert höchstens 300 beträgt, und sich ausschaltet, wenn der Lichtwert größer als 300 ist.

![Die LED, die mit dem WIO verbunden ist, schaltet sich je nach Lichtstärke ein und aus](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Diesen Code findest du im Ordner [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Dein Nachtleuchtenprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
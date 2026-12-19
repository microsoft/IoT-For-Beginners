# Ein Nachtlicht bauen – Raspberry Pi

In diesem Teil der Lektion fügst du deinem Raspberry Pi eine LED hinzu und verwendest sie, um ein Nachtlicht zu bauen.

## Hardware

Das Nachtlicht benötigt jetzt einen Aktor.

Der Aktor ist eine **LED**, eine [Leuchtdiode](https://wikipedia.org/wiki/Light-emitting_diode) die Licht abgibt, wenn Strom durch sie fließt. Dies ist ein digitaler Aktor mit zwei Zuständen: ein und aus. Wird der Wert 1 gesendet, schaltet sich die LED ein, bei 0 schaltet sie sich aus. Die LED ist ein externer Grove-Aktor und muss mit dem Grove Base Hat auf dem Raspberry Pi verbunden werden.

Die Logik des Nachtlichts in Pseudocode lautet:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED anschließen

Die Grove-LED ist ein Modul mit einer Auswahl an LEDs, sodass du die Farbe auswählen kannst.

#### Aufgabe – LED anschließen

Schließe die LED an.

![Eine Grove-LED](../../../../../translated_images/de/grove-led.6c853be93f473cf2.webp)

1. Wähle deine Lieblings-LED aus und stecke ihre Beinchen in die beiden Löcher am LED-Modul.

    LEDs sind Leuchtdioden, und Dioden sind elektronische Bauteile, durch die Strom nur in eine Richtung fließen kann. Das bedeutet, dass die LED richtig herum angeschlossen werden muss, sonst funktioniert sie nicht.

    Eines der Beinchen der LED ist der positive, das andere der negative Anschluss. Die LED ist nicht ganz rund und auf einer Seite etwas abgeflacht. Die etwas abgeflachte Seite ist der negative Anschluss. Wenn du die LED mit dem Modul verbindest, achte darauf, dass der Anschluss auf der abgerundeten Seite mit der Buchse verbunden ist, die mit **+** gekennzeichnet ist und sich an der Außenseite des Moduls befindet, und die abgeflachte Seite mit der Buchse näher zur Mitte des Moduls verbunden ist.

1. Das LED-Modul hat einen Drehregler, mit dem du die Helligkeit steuern kannst. Drehe ihn zunächst ganz auf, indem du ihn mit einem kleinen Kreuzschlitzschraubendreher so weit wie möglich gegen den Uhrzeigersinn drehst.

1. Stecke ein Ende eines Grove-Kabels in die Buchse am LED-Modul. Es passt nur in einer Richtung hinein.

1. Verbinde bei ausgeschaltetem Raspberry Pi das andere Ende des Grove-Kabels mit der digitalen Buchse mit der Markierung **D5** auf dem am Pi befestigten Grove Base Hat. Diese Buchse ist die zweite von links in der Buchsenreihe neben den GPIO-Pins.

![Die mit Buchse D5 verbundene Grove-LED](../../../../../translated_images/de/pi-led.97f1d474981dc35d.webp)

## Nachtlicht programmieren

Das Nachtlicht kann jetzt mit dem Grove-Lichtsensor und der Grove-LED programmiert werden.

### Aufgabe – Nachtlicht programmieren

Programmiere das Nachtlicht.

1. Schalte den Pi ein und warte, bis er hochgefahren ist.

1. Öffne das Nachtlichtprojekt in VS Code, das du im vorherigen Teil dieser Aufgabe erstellt hast. Du kannst VS Code direkt auf dem Pi ausführen oder über die Erweiterung Remote SSH verbinden.

1. Füge den folgenden Code zur `app.py` Datei hinzu, um eine erforderliche Bibliothek zu importieren. Dies sollte oben, unter den anderen `import` Zeilen hinzugefügt werden.

    ```python
    from grove.grove_led import GroveLed
    ```

    Die `from grove.grove_led import GroveLed` Anweisung importiert die `GroveLed` aus den Grove-Python-Bibliotheken. Diese Bibliothek enthält Code zur Interaktion mit einer Grove-LED.

1. Füge den folgenden Code nach der `light_sensor` Deklaration hinzu, um eine Instanz der Klasse zu erstellen, die die LED steuert:

    ```python
    led = GroveLed(5)
    ```

    Die Zeile `led = GroveLed(5)` erstellt eine Instanz der `GroveLed` Klasse, die mit Pin **D5** verbunden ist – dem digitalen Grove-Pin, mit dem die LED verbunden ist.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Füge innerhalb der `while` Schleife und vor dem `time.sleep` eine Abfrage hinzu, um die Lichtstärke zu prüfen und die LED ein- oder auszuschalten:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Dieser Code prüft den `light` Wert. Wenn er unter 300 liegt, ruft er die `on` Methode der `GroveLed` Klasse auf, die den digitalen Wert 1 an die LED sendet und sie damit einschaltet. Wenn der Lichtwert größer oder gleich 300 ist, ruft er die `off` Methode auf und sendet den digitalen Wert 0 an die LED, wodurch sie ausgeschaltet wird.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Führe im VS-Code-Terminal den folgenden Befehl aus, um deine Python-Anwendung zu starten:

    ```sh
    python3 app.py
    ```

    Die Lichtwerte werden in der Konsole ausgegeben.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Verdecke den Lichtsensor und nimm die Abdeckung wieder weg. Beachte, dass die LED leuchtet, wenn die Lichtstärke höchstens 300 beträgt, und sich ausschaltet, wenn die Lichtstärke größer als 300 ist.

    > 💁 Wenn sich die LED nicht einschaltet, achte darauf, dass sie richtig herum angeschlossen und der Drehregler ganz aufgedreht ist.

![Die mit dem Pi verbundene LED schaltet sich ein und aus, wenn sich die Lichtstärke ändert](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Diesen Code findest du im [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) -Ordner.

😀 Dein Nachtlichtprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
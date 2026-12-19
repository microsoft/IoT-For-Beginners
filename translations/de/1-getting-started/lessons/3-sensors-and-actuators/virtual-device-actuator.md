# Ein Nachtlicht bauen – virtuelle IoT-Hardware

In diesem Teil der Lektion fügen Sie Ihrem virtuellen IoT-Gerät eine LED hinzu und verwenden sie, um ein Nachtlicht zu erstellen.

## Virtuelle Hardware

Das Nachtlicht benötigt einen Aktor, der in der CounterFit-App erstellt wird.

Der Aktor ist eine **LED**. Bei einem physischen IoT-Gerät wäre es eine [Leuchtdiode](https://wikipedia.org/wiki/Light-emitting_diode) die Licht abgibt, wenn Strom durch sie fließt. Dies ist ein digitaler Aktor mit zwei Zuständen: ein und aus. Wird der Wert 1 gesendet, schaltet sich die LED ein; bei 0 schaltet sie sich aus.

Die Logik des Nachtlichts in Pseudocode lautet:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Den Aktor zu CounterFit hinzufügen

Um eine virtuelle LED zu verwenden, müssen Sie sie zur CounterFit-App hinzufügen.

#### Aufgabe – den Aktor zu CounterFit hinzufügen

Fügen Sie die LED zur CounterFit-App hinzu.

1. Vergewissern Sie sich, dass die CounterFit-Web-App aus dem vorherigen Teil dieser Aufgabe noch ausgeführt wird. Falls nicht, starten Sie sie und fügen Sie den Lichtsensor erneut hinzu.

1. Erstellen Sie eine LED:

    1. Wählen Sie im *Aktor erstellen* Feld im *Aktorenbereich* das *Feld „Aktor-Typ“* und wählen Sie *LED*.

    1. Stellen Sie den *Pin* auf *5*

    1. Wählen Sie die **Hinzufügen** Schaltfläche, um die LED an Pin 5 zu erstellen

    ![Die LED-Einstellungen](../../../../../translated_images/de/counterfit-create-led.ba9db1c9b8c622a6.webp)

    Die LED wird erstellt und in der Aktorenliste angezeigt.

    ![Die erstellte LED](../../../../../translated_images/de/counterfit-led.c0ab02de6d256ad8.webp)

    Nachdem die LED erstellt wurde, können Sie ihre Farbe mit dem *Farbauswahlfeld* ändern. Wählen Sie die **Festlegen** Schaltfläche, um die Farbe nach der Auswahl zu ändern.

### Das Nachtlicht programmieren

Nun kann das Nachtlicht mit dem CounterFit-Lichtsensor und der LED programmiert werden.

#### Aufgabe – das Nachtlicht programmieren

Programmieren Sie das Nachtlicht.

1. Öffnen Sie in VS Code das Nachtlichtprojekt, das Sie im vorherigen Teil dieser Aufgabe erstellt haben. Beenden Sie das Terminal und erstellen Sie es neu, damit es bei Bedarf in der virtuellen Umgebung ausgeführt wird.

1. Öffnen Sie die `app.py` -Datei

1. Fügen Sie den folgenden Code zur `app.py` Datei hinzu, um eine erforderliche Bibliothek zu importieren. Dies sollte oben unter den anderen `import` Zeilen hinzugefügt werden.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Die `from counterfit_shims_grove.grove_led import GroveLed` Anweisung importiert die `GroveLed` aus den Python-Bibliotheken des CounterFit-Grove-Shims. Diese Bibliothek enthält Code für die Interaktion mit einer in der CounterFit-App erstellten LED.

1. Fügen Sie den folgenden Code nach der `light_sensor` Deklaration ein, um eine Instanz der Klasse zu erstellen, die die LED steuert:

    ```python
    led = GroveLed(5)
    ```

    Die Zeile `led = GroveLed(5)` erstellt eine Instanz der `GroveLed` Klasse, die mit Pin **5** verbunden wird – dem CounterFit-Grove-Pin, an den die LED angeschlossen ist.

1. Fügen Sie innerhalb der `while` Schleife und vor der `time.sleep` eine Prüfung ein, die die Lichtwerte überprüft und die LED ein- oder ausschaltet:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Dieser Code prüft den `light` Wert. Wenn dieser kleiner als 300 ist, ruft er die `on` Methode der `GroveLed` Klasse auf, die einen digitalen Wert von 1 an die LED sendet und sie dadurch einschaltet. Wenn der Lichtwert größer oder gleich 300 ist, ruft er die `off` Methode auf und sendet einen digitalen Wert von 0 an die LED, wodurch sie ausgeschaltet wird.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Führen Sie im VS-Code-Terminal den folgenden Befehl aus, um Ihre Python-App zu starten:

    ```sh
    python3 app.py
    ```

    Die Lichtwerte werden in der Konsole ausgegeben.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Ändern Sie den *Wert* oder die *Zufalls* einstellungen, um den Lichtwert über und unter 300 zu variieren. Die LED schaltet sich ein und aus.

![Die LED in der CounterFit-App schaltet sich ein und aus, wenn sich der Lichtwert ändert](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Diesen Code finden Sie im [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) Ordner.

😀 Ihr Nachtlichtprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
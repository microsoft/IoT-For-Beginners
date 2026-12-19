# Bodenfeuchtigkeit messen – Virtuelle IoT-Hardware

In diesem Teil der Lektion fügst du deinem virtuellen IoT-Gerät einen kapazitiven Bodenfeuchtesensor hinzu und liest Werte von ihm aus.

## Virtuelle Hardware

Das virtuelle IoT-Gerät verwendet einen simulierten kapazitiven Grove-Bodenfeuchtesensor. Dadurch entspricht dieses Labor dem Einsatz eines Raspberry Pi mit einem physischen kapazitiven Grove-Bodenfeuchtesensor.

Bei einem physischen IoT-Gerät wäre der Bodenfeuchtesensor ein kapazitiver Sensor, der die Bodenfeuchtigkeit misst, indem er die Kapazität des Bodens erfasst – eine Eigenschaft, die sich mit der Bodenfeuchtigkeit verändert. Wenn die Bodenfeuchtigkeit steigt, sinkt die Spannung.

Dies ist ein analoger Sensor, der einen simulierten 10-Bit-ADC verwendet, um einen Wert zwischen 1 und 1.023 auszugeben.

### Den Bodenfeuchtesensor zu CounterFit hinzufügen

Um einen virtuellen Bodenfeuchtesensor zu verwenden, musst du ihn zur CounterFit-App hinzufügen.

#### Aufgabe – Den Bodenfeuchtesensor zu CounterFit hinzufügen

Füge den Bodenfeuchtesensor zur CounterFit-App hinzu.

1. Erstelle auf deinem Computer in einem Ordner namens `soil-moisture-sensor` eine neue Python-App mit einer einzelnen Datei namens `app.py` und einer virtuellen Python-Umgebung und füge die CounterFit-Pip-Pakete hinzu.

    > ⚠️ Du kannst dich bei Bedarf auf [die Anleitung zum Erstellen und Einrichten eines CounterFit-Python-Projekts in Lektion 1 beziehen](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Stelle sicher, dass die CounterFit-Web-App läuft.

1. Erstelle einen Bodenfeuchtesensor:

    1. Wähle im Feld *Sensor erstellen* im Bereich *Sensoren* das Dropdown-Menü des Feldes *Sensortyp* aus und wähle *Bodenfeuchtigkeit*.

    1. Lass die *Einheiten* auf *NoUnits*

    1. Stelle sicher, dass der *Pin* auf *0*

    1. Wähle die **Hinzufügen** Schaltfläche, um den *Bodenfeuchtigkeit* Sensor an Pin 0 zu erstellen

    ![Einstellungen des Bodenfeuchtesensors](../../../../../translated_images/de/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Der Bodenfeuchtesensor wird erstellt und in der Sensorliste angezeigt.

    ![Der erstellte Bodenfeuchtesensor](../../../../../translated_images/de/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Die Bodenfeuchtesensor-App programmieren

Die Bodenfeuchtesensor-App kann jetzt mithilfe der CounterFit-Sensoren programmiert werden.

### Aufgabe – Die Bodenfeuchtesensor-App programmieren

Programmiere die Bodenfeuchtesensor-App.

1. Stelle sicher, dass die `soil-moisture-sensor` App in VS Code geöffnet ist.

1. Öffne die `app.py` Datei

1. Füge den folgenden Code am Anfang von `app.py` ein, um die App mit CounterFit zu verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Füge den folgenden Code zur `app.py` Datei hinzu, um einige erforderliche Bibliotheken zu importieren:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Die `import time` Anweisung importiert das `time` Modul, das später in dieser Aufgabe verwendet wird.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Füge den folgenden Code darunter ein, um eine Instanz der `ADC` Klasse zu erstellen:

    ```python
    adc = ADC()
    ```

1. Füge eine Endlosschleife hinzu, die Werte von diesem ADC an Pin 0 ausliest und das Ergebnis in der Konsole ausgibt. Zwischen den Messungen kann die Schleife jeweils 10 Sekunden warten.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Ändere in der CounterFit-App den Wert des Bodenfeuchtesensors, den die App ausliest. Dafür gibt es zwei Möglichkeiten:

    * Gib eine Zahl in das Feld *Wert* des Bodenfeuchtesensors ein und wähle dann die **Festlegen** Schaltfläche. Die eingegebene Zahl ist der vom Sensor zurückgegebene Wert.

    * Aktiviere das Kontrollkästchen *Zufällig* und gib einen *Mindestwert* und einen *Höchstwert* ein. Wähle dann die **Festlegen** Schaltfläche. Bei jeder Messung gibt der Sensor eine zufällige Zahl zwischen *Mindestwert* und *Höchstwert*.

1. Führe die Python-App aus. Die Bodenfeuchtigkeitsmesswerte werden in der Konsole angezeigt. Ändere die *Wert* oder die *Zufällig* Einstellungen, um zu sehen, wie sich der Wert ändert.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Diesen Code findest du im Ordner [Code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Dein Bodenfeuchtesensor-Programm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
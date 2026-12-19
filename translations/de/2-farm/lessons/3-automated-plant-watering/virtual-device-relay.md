# Ein Relais steuern – Virtuelle IoT-Hardware

In diesem Teil der Lektion fügen Sie Ihrem virtuellen IoT-Gerät zusätzlich zum Bodenfeuchtigkeitssensor ein Relais hinzu und steuern es anhand des Bodenfeuchtigkeitswerts.

## Virtuelle Hardware

Das virtuelle IoT-Gerät verwendet ein simuliertes Grove-Relais. Dadurch entspricht dieses Labor der Verwendung eines Raspberry Pi mit einem physischen Grove-Relais.

Bei einem physischen IoT-Gerät wäre das Relais ein Schließer (Das bedeutet, dass der Ausgangsstromkreis geöffnet, also getrennt ist, wenn kein Signal an das Relais gesendet wird). Ein solches Relais kann Ausgangsstromkreise mit bis zu 250 V und 10 A schalten.

### Das Relais zu CounterFit hinzufügen

Um ein virtuelles Relais zu verwenden, müssen Sie es zur CounterFit-App hinzufügen

#### Aufgabe

Fügen Sie das Relais zur CounterFit-App hinzu.

1. Öffnen Sie das `soil-moisture-sensor` Projekt aus der vorherigen Lektion in VS Code, falls es nicht bereits geöffnet ist. Sie werden dieses Projekt erweitern.

1. Stellen Sie sicher, dass die CounterFit-Web-App ausgeführt wird

1. Erstellen Sie ein Relais:

    1. Wählen Sie im Feld *Create actuator* im Bereich *Actuators* das Dropdown-Menü *Actuator type* aus und wählen Sie *Relay*.

    1. Legen Sie den *Pin* auf *5*

    1. Wählen Sie die Schaltfläche **Add** aus, um das Relais an Pin 5 zu erstellen

    ![Die Relais-Einstellungen](../../../../../translated_images/de/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Das Relais wird erstellt und in der Aktorenliste angezeigt.

    ![Das erstellte Relais](../../../../../translated_images/de/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Das Relais programmieren

Die App für den Bodenfeuchtigkeitssensor kann nun so programmiert werden, dass sie das virtuelle Relais verwendet.

### Aufgabe

Programmieren Sie das virtuelle Gerät.

1. Öffnen Sie das `soil-moisture-sensor` Projekt aus der vorherigen Lektion in VS Code, falls es nicht bereits geöffnet ist. Sie werden dieses Projekt erweitern.

1. Fügen Sie den folgenden Code in die `app.py` Datei unterhalb der vorhandenen Imports ein:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Diese Anweisung importiert das `GroveRelay` aus den Grove-Python-Shim-Bibliotheken, um mit dem virtuellen Grove-Relais zu interagieren.

1. Fügen Sie den folgenden Code unterhalb der Deklaration der `ADC` Klasse ein, um eine `GroveRelay` Instanz zu erstellen:

    ```python
    relay = GroveRelay(5)
    ```

    Damit wird ein Relais an Pin **5**, erstellt, also an dem Pin, an den Sie das Relais angeschlossen haben.

1. Um zu testen, ob das Relais funktioniert, fügen Sie den folgenden Code zur `while True:` Schleife hinzu:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Der Code schaltet das Relais ein, wartet 0,5 Sekunden und schaltet es dann wieder aus.

1. Führen Sie die Python-App aus. Das Relais wird alle 10 Sekunden ein- und ausgeschaltet, mit einer halben Sekunde Verzögerung zwischen dem Ein- und Ausschalten. In der CounterFit-App sehen Sie, wie das virtuelle Relais schließt und öffnet, wenn es ein- und ausgeschaltet wird.

    ![Das virtuelle Relais wird ein- und ausgeschaltet](../../../../../images/virtual-relay-turn-on-off.gif)

## Das Relais anhand der Bodenfeuchtigkeit steuern

Nachdem das Relais nun funktioniert, kann es abhängig von den Messwerten der Bodenfeuchtigkeit gesteuert werden.

### Aufgabe

Steuern Sie das Relais.

1. Löschen Sie die drei Codezeilen, die Sie zum Testen des Relais hinzugefügt haben. Ersetzen Sie sie durch den folgenden Code:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Dieser Code prüft den Bodenfeuchtigkeitswert des Bodenfeuchtigkeitssensors. Liegt er über 450, schaltet der Code das Relais ein; fällt er unter 450, schaltet er es aus.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Führen Sie die Python-App aus. Je nach Bodenfeuchtigkeitswert wird das Relais ein- oder ausgeschaltet. Ändern Sie den *Wert* oder die *Zufalls* einstellungen des Bodenfeuchtigkeitssensors, um zu sehen, wie sich der Wert ändert.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Diesen Code finden Sie im Ordner [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Ihr Programm, in dem der virtuelle Bodenfeuchtigkeitssensor ein Relais steuert, funktioniert!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Ein Relais steuern – Raspberry Pi

In diesem Teil der Lektion fügst du zusätzlich zum Bodenfeuchtigkeitssensor ein Relais zu deinem Raspberry Pi hinzu und steuerst es abhängig von der Bodenfeuchtigkeit.

## Hardware

Der Raspberry Pi benötigt ein Relais.

Das Relais, das du verwenden wirst, ist ein [Grove-Relais](https://www.seeedstudio.com/Grove-Relay.html), ein Schließer-Relais (Das bedeutet, dass der Ausgangsstromkreis offen bzw. unterbrochen ist, wenn kein Signal an das Relais gesendet wird) und das Ausgangsstromkreise mit bis zu 250 V und 10 A schalten kann.

Dies ist ein digitaler Aktor und wird daher an einen digitalen Pin des Grove Base Hat angeschlossen.

### Das Relais anschließen

Das Grove-Relais kann an den Raspberry Pi angeschlossen werden.

#### Aufgabe

Schließe das Relais an.

![Ein Grove-Relais](../../../../../translated_images/de/grove-relay.d426958ca210fbd0.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse am Relais. Es passt nur in einer Ausrichtung hinein.

1. Schließe bei ausgeschaltetem Raspberry Pi das andere Ende des Grove-Kabels an die digitale Buchse mit der Beschriftung **D5** am Grove Base Hat an, der am Pi befestigt ist. Diese Buchse ist die zweite von links in der Reihe neben den GPIO-Pins. Lass den Bodenfeuchtigkeitssensor an der Buchse **A0** angeschlossen.

![Das Grove-Relais ist an die Buchse D5 und der Bodenfeuchtigkeitssensor an die Buchse A0 angeschlossen](../../../../../translated_images/de/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Stecke den Bodenfeuchtigkeitssensor in die Erde, falls du das nicht bereits in der vorherigen Lektion getan hast.

## Das Relais programmieren

Der Raspberry Pi kann jetzt so programmiert werden, dass er das angeschlossene Relais verwendet.

### Aufgabe

Programmiere das Gerät.

1. Schalte den Pi ein und warte, bis er gestartet ist

1. Öffne das `soil-moisture-sensor` Projekt aus der letzten Lektion in VS Code, falls es noch nicht geöffnet ist. Du wirst dieses Projekt erweitern.

1. Füge den folgenden Code unterhalb der vorhandenen Imports in die `app.py` Datei ein:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Diese Anweisung importiert `GroveRelay` aus den Grove-Python-Bibliotheken, um mit dem Grove-Relais zu interagieren.

1. Füge den folgenden Code unterhalb der Deklaration der `ADC` Klasse ein, um eine `GroveRelay` Instanz zu erstellen:

    ```python
    relay = GroveRelay(5)
    ```

    Damit wird ein Relais über Pin **D5**, erstellt, den digitalen Pin, an den du das Relais angeschlossen hast.

1. Um zu testen, ob das Relais funktioniert, füge Folgendes zur `while True:` Schleife hinzu:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Der Code schaltet das Relais ein, wartet 0,5 Sekunden und schaltet es dann wieder aus.

1. Führe die Python-App aus. Das Relais wird alle 10 Sekunden ein- und ausgeschaltet, mit einer halben Sekunde Verzögerung zwischen dem Ein- und Ausschalten. Du hörst, wie das Relais ein- und anschließend wieder ausschaltet. Eine LED auf der Grove-Platine leuchtet, wenn das Relais eingeschaltet ist, und erlischt, wenn es ausgeschaltet ist.

    ![Das Relais schaltet sich ein und aus](../../../../../images/relay-turn-on-off.gif)

## Das Relais anhand der Bodenfeuchtigkeit steuern

Nachdem das Relais nun funktioniert, kann es abhängig von den Messwerten der Bodenfeuchtigkeit gesteuert werden.

### Aufgabe

Steuere das Relais.

1. Lösche die drei Codezeilen, die du zum Testen des Relais hinzugefügt hast. Ersetze sie durch den folgenden Code:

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

1. Führe die Python-App aus. Je nach Bodenfeuchtigkeit wird das Relais ein- oder ausgeschaltet. Probiere es mit trockener Erde aus und gib anschließend Wasser hinzu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du findest diesen Code im Ordner [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Dein Programm, in dem der Bodenfeuchtigkeitssensor ein Relais steuert, funktioniert erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
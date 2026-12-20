# Ein Relais steuern – Wio Terminal

In diesem Teil der Lektion fügst du deinem Wio Terminal zusätzlich zum Bodenfeuchtesensor ein Relais hinzu und steuerst es anhand des Bodenfeuchtewerts.

## Hardware

Für das Wio Terminal wird ein Relais benötigt.

Das Relais, das du verwenden wirst, ist ein [Grove-Relais](https://www.seeedstudio.com/Grove-Relay.html), ein Schließerrelais ((das heißt, der Ausgangsstromkreis ist offen oder getrennt, wenn kein Signal an das Relais gesendet wird)) das Ausgangsstromkreise bis zu 250 V und 10 A schalten kann.

Dies ist ein digitaler Aktor und wird daher an digitale Pins des Wio Terminal angeschlossen. Der kombinierte Analog/Digital-Port wird bereits mit dem Bodenfeuchtesensor verwendet, daher wird dieser an den anderen Port angeschlossen, einen kombinierten I<sub>2</sub>C- und Digital-Port.

### Das Relais anschließen

Das Grove-Relais kann an den digitalen Port des Wio Terminal angeschlossen werden.

#### Aufgabe

Schließe das Relais an.

![Ein Grove-Relais](../../../../../translated_images/de/grove-relay.d426958ca210fbd0.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse am Relais. Es passt nur in einer Richtung hinein.

1. Trenne das Wio Terminal von deinem Computer oder einer anderen Stromversorgung und verbinde dann das andere Ende des Grove-Kabels mit der linken Grove-Buchse am Wio Terminal, wenn du auf den Bildschirm schaust. Lass den Bodenfeuchtesensor an der rechten Buchse angeschlossen.

![Das Grove-Relais ist an der linken Buchse angeschlossen, der Bodenfeuchtesensor an der rechten Buchse](../../../../../translated_images/de/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Stecke den Bodenfeuchtesensor in die Erde, falls du das nicht bereits in der vorherigen Lektion getan hast.

## Das Relais programmieren

Das Wio Terminal kann nun so programmiert werden, dass es das angeschlossene Relais verwendet.

### Aufgabe

Programmiere das Gerät.

1. Öffne das `soil-moisture-sensor` Projekt aus der letzten Lektion in VS Code, falls es nicht bereits geöffnet ist. Du wirst dieses Projekt erweitern.

2. Für diesen Aktor gibt es keine Bibliothek – es handelt sich um einen digitalen Aktor, der mit einem HIGH- oder LOW-Signal gesteuert wird. Um ihn einzuschalten, sendest du ein HIGH-Signal an den Pin (3,3 V), zum Ausschalten sendest du ein LOW-Signal (0 V). Das kannst du mit der integrierten Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) Funktion tun. Füge zunächst Folgendes am Ende der `setup` Funktion hinzu, um den kombinierten I<sub>2</sub>C/Digital-Port als Ausgangspin zu konfigurieren, damit eine Spannung an das Relais gesendet wird:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` ist die Portnummer des kombinierten I<sub>2</sub>C/Digital-Ports.

1. Um zu testen, ob das Relais funktioniert, füge Folgendes zur `loop` Funktion unterhalb der letzten `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Der Code schreibt ein HIGH-Signal an den Pin, mit dem das Relais verbunden ist, um es einzuschalten, und wartet 500 ms ((eine halbe Sekunde)), schreibt dann ein LOW-Signal, um das Relais auszuschalten.

1. Erstelle den Code und lade ihn auf das Wio Terminal hoch.

1. Nach dem Hochladen schaltet sich das Relais alle 10 Sekunden ein und aus, mit einer Verzögerung von einer halben Sekunde zwischen dem Ein- und Ausschalten. Du hörst, wie das Relais ein- und dann wieder ausschaltet. Eine LED auf der Grove-Platine leuchtet, wenn das Relais eingeschaltet ist, und erlischt, wenn es ausgeschaltet ist.

    ![Das Relais schaltet sich ein und aus](../../../../../images/relay-turn-on-off.gif)

## Das Relais anhand der Bodenfeuchte steuern

Nachdem das Relais nun funktioniert, kann es anhand der Messwerte zur Bodenfeuchte gesteuert werden.

### Aufgabe

Steuere das Relais.

1. Lösche die drei Codezeilen, die du zum Testen des Relais hinzugefügt hast. Ersetze sie durch den folgenden Code:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Dieser Code prüft den Bodenfeuchtewert des Bodenfeuchtesensors. Liegt er über 450, schaltet er das Relais ein und schaltet es wieder aus, wenn der Wert unter 450 fällt.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Erstelle den Code und lade ihn auf das Wio Terminal hoch.

1. Überwache das Gerät mit dem seriellen Monitor. Je nach Bodenfeuchtewert siehst du, wie sich das Relais ein- oder ausschaltet. Probiere es mit trockener Erde aus und gib dann Wasser hinzu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Diesen Code findest du im [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) Ordner.

😀 Dein Programm zur Steuerung eines Relais mit dem Bodenfeuchtesensor war ein Erfolg!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
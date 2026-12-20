# Bodenfeuchtigkeit messen – Wio Terminal

In diesem Teil der Lektion fügst du deinem Wio Terminal einen kapazitiven Bodenfeuchtigkeitssensor hinzu und liest dessen Werte aus.

## Hardware

Für das Wio Terminal wird ein kapazitiver Bodenfeuchtigkeitssensor benötigt.

Der Sensor, den du verwendest, ist ein [kapazitiver Bodenfeuchtigkeitssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), der die Bodenfeuchtigkeit misst, indem er die Kapazität des Bodens erfasst – eine Eigenschaft, die sich mit der Bodenfeuchtigkeit ändert. Je höher die Bodenfeuchtigkeit ist, desto niedriger ist die Spannung.

Dies ist ein analoger Sensor. Er wird also an analoge Pins des Wio Terminal angeschlossen und verwendet einen integrierten ADC, um einen Wert von 0 bis 1.023 zu erzeugen.

### Den Bodenfeuchtigkeitssensor anschließen

Der Grove-Bodenfeuchtigkeitssensor kann an den konfigurierbaren analogen/digitalen Anschluss des Wio Terminal angeschlossen werden.

#### Aufgabe – den Bodenfeuchtigkeitssensor anschließen

Schließe den Bodenfeuchtigkeitssensor an.

![Ein Grove-Bodenfeuchtigkeitssensor](../../../../../translated_images/de/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse am Bodenfeuchtigkeitssensor. Es lässt sich nur in einer Richtung einstecken.

1. Während das Wio Terminal nicht mit deinem Computer oder einer anderen Stromquelle verbunden ist, stecke das andere Ende des Grove-Kabels in die rechte Grove-Buchse am Wio Terminal, wenn du auf den Bildschirm schaust. Dies ist die Buchse, die am weitesten vom Einschaltknopf entfernt ist.

![Der Grove-Bodenfeuchtigkeitssensor ist an die rechte Buchse angeschlossen](../../../../../translated_images/de/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Stecke den Bodenfeuchtigkeitssensor in die Erde. Er hat eine „höchste Einsteckposition“-Markierung – eine weiße Linie quer über den Sensor. Stecke den Sensor bis zu dieser Linie, aber nicht darüber hinaus, in die Erde.

![Der Grove-Bodenfeuchtigkeitssensor in der Erde](../../../../../translated_images/de/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Nun kannst du das Wio Terminal mit deinem Computer verbinden.

## Den Bodenfeuchtigkeitssensor programmieren

Nun kann das Wio Terminal so programmiert werden, dass es den angeschlossenen Bodenfeuchtigkeitssensor verwendet.

### Aufgabe – den Bodenfeuchtigkeitssensor programmieren

Programmiere das Gerät.

1. Erstelle mit PlatformIO ein ganz neues Wio-Terminal-Projekt. Nenne dieses Projekt `soil-moisture-sensor`. Füge Code in die `setup` Funktion ein, um den seriellen Anschluss zu konfigurieren.

    > ⚠️ Bei Bedarf kannst du die [Anleitung zum Erstellen eines PlatformIO-Projekts in Projekt 1, Lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Für diesen Sensor gibt es keine Bibliothek. Stattdessen kannst du den analogen Pin mit der integrierten Arduino- [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) Funktion auslesen. Konfiguriere zunächst den analogen Pin als Eingang, damit Werte von ihm gelesen werden können, indem du Folgendes zur `setup` Funktion hinzufügst.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Damit wird der `A0` Pin, der kombinierte analoge/digitale Pin, als Eingangspin festgelegt, an dem die Spannung ausgelesen werden kann.

1. Füge Folgendes zur `loop` Funktion hinzu, um die Spannung an diesem Pin auszulesen:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Füge unter diesem Code den folgenden Code hinzu, um den Wert über den seriellen Anschluss auszugeben:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Füge schließlich am Ende eine Verzögerung von 10 Sekunden hinzu:

    ```cpp
    delay(10000);
    ```

1. Kompiliere den Code und lade ihn auf das Wio Terminal hoch.

    > ⚠️ Bei Bedarf kannst du die [Anleitung zum Erstellen eines PlatformIO-Projekts in Projekt 1, Lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Nach dem Hochladen kannst du die Bodenfeuchtigkeit mit dem seriellen Monitor überwachen. Gib etwas Wasser zur Erde hinzu oder nimm den Sensor aus der Erde und beobachte, wie sich der Wert ändert.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    In der obigen Beispielausgabe ist zu sehen, wie die Spannung sinkt, wenn Wasser hinzugegeben wird.

> 💁 Diesen Code findest du im [Code-/wio-terminal-](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) Ordner.

😀 Dein Programm für den Bodenfeuchtigkeitssensor war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
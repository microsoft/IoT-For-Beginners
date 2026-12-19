# Nähe erkennen – Wio Terminal

In diesem Teil der Lektion fügst du deinem Wio Terminal einen Näherungssensor hinzu und liest damit Entfernungen aus.

## Hardware

Das Wio Terminal benötigt einen Näherungssensor.

Der Sensor, den du verwendest, ist ein [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Dieser Sensor verwendet ein Laser-Entfernungsmodul, um Entfernungen zu messen. Er hat eine Reichweite von 10 mm bis 2000 mm (1 cm bis 2 m)und gibt Werte innerhalb dieser Reichweite ziemlich genau aus. Entfernungen über 1000 mm werden dabei als 8109 mm gemeldet.

Der Laser-Entfernungsmesser befindet sich auf der Rückseite des Sensors, also auf der dem Grove-Anschluss gegenüberliegenden Seite.

Dies ist ein I<sup>2</sup>C-Sensor.

### Den Time-of-Flight-Sensor anschließen

Der Grove-Time-of-Flight-Sensor kann an das Wio Terminal angeschlossen werden.

#### Aufgabe – den Time-of-Flight-Sensor anschließen

Schließe den Time-of-Flight-Sensor an.

![Ein Grove-Time-of-Flight-Sensor](../../../../../translated_images/de/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse des Time-of-Flight-Sensors. Es lässt sich nur in einer Ausrichtung einstecken.

1. Trenne das Wio Terminal von deinem Computer oder einer anderen Stromversorgung und verbinde dann das andere Ende des Grove-Kabels mit der linken Grove-Buchse des Wio Terminal, wenn du auf den Bildschirm schaust. Dies ist die Buchse, die sich am nächsten an der Ein-/Aus-Taste befindet. Es handelt sich um eine kombinierte digitale und I<sup>2</sup>C-Buchse.

![Der Grove-Time-of-Flight-Sensor ist mit der linken Buchse verbunden](../../../../../translated_images/de/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Jetzt kannst du das Wio Terminal mit deinem Computer verbinden.

## Den Time-of-Flight-Sensor programmieren

Das Wio Terminal kann jetzt so programmiert werden, dass es den angeschlossenen Time-of-Flight-Sensor verwendet.

### Aufgabe – den Time-of-Flight-Sensor programmieren

1. Erstelle mit PlatformIO ein völlig neues Wio-Terminal-Projekt. Nenne dieses Projekt `distance-sensor`. Füge Code in die `setup` Funktion ein, um den seriellen Port zu konfigurieren.

1. Füge dem Projekt eine Bibliotheksabhängigkeit für die Seeed-Grove-Bibliothek für den Time-of-Flight-Abstandssensor hinzu. Trage sie in die `platformio.ini` Datei ein:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Füge in `main.cpp`unterhalb der vorhandenen Include-Anweisungen Folgendes hinzu, um eine Instanz der `Seeed_vl53l0x` Klasse zu deklarieren, mit der du mit dem Time-of-Flight-Sensor interagierst:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Füge am Ende der `setup` Funktion Folgendes hinzu, um den Sensor zu initialisieren:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Lies in der `loop` Funktion einen Wert vom Sensor aus:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Dieser Code initialisiert eine Datenstruktur, in die Daten eingelesen werden, und übergibt sie dann an die `PerformSingleRangingMeasurement` Methode, die mit der Entfernungsmessung befüllt wird.

1. Gib anschließend die Entfernungsmessung aus und warte dann 1 Sekunde:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Erstelle, lade und starte diesen Code. Mit dem seriellen Monitor kannst du die Entfernungsmessungen anzeigen. Platziere Objekte in der Nähe des Sensors, dann wird die Entfernungsmessung angezeigt:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Der Entfernungsmesser befindet sich auf der Rückseite des Sensors. Achte daher darauf, beim Messen von Entfernungen die richtige Seite zu verwenden.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/de/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Diesen Code findest du im Ordner [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) Ordner.

😀 Dein Näherungssensor-Programm funktioniert!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
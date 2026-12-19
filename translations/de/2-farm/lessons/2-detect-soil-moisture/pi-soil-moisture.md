# Bodenfeuchtigkeit messen – Raspberry Pi

In diesem Teil der Lektion fügst du deinem Raspberry Pi einen kapazitiven Bodenfeuchtesensor hinzu und liest Messwerte von ihm aus.

## Hardware

Der Raspberry Pi benötigt einen kapazitiven Bodenfeuchtesensor.

Der Sensor, den du verwenden wirst, ist ein [Kapazitiver Bodenfeuchtesensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), der die Bodenfeuchtigkeit misst, indem er die Kapazität des Bodens erfasst – eine Eigenschaft, die sich mit der Bodenfeuchtigkeit verändert. Je höher die Bodenfeuchtigkeit, desto niedriger die Spannung.

Dies ist ein analoger Sensor und benötigt daher einen analogen Pin. Der 10-Bit-ADC auf dem Grove Base Hat des Pi wandelt die Spannung in ein digitales Signal von 1 bis 1.023 um. Dieses wird anschließend über I<sup>2</sup>C über die GPIO-Pins des Pi übertragen.

### Den Bodenfeuchtesensor anschließen

Der Grove-Bodenfeuchtesensor kann an den Raspberry Pi angeschlossen werden.

#### Aufgabe – den Bodenfeuchtesensor anschließen

Schließe den Bodenfeuchtesensor an.

![Ein Grove-Bodenfeuchtesensor](../../../../../translated_images/de/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse des Bodenfeuchtesensors. Es lässt sich nur in einer Richtung einstecken.

1. Schalte den Raspberry Pi aus und verbinde das andere Ende des Grove-Kabels mit der analogen Buchse mit der Beschriftung **A0** auf dem am Pi angeschlossenen Grove Base Hat. Diese Buchse ist die zweite von rechts in der Buchsenreihe neben den GPIO-Pins.

![Der Grove-Bodenfeuchtesensor ist mit der Buchse A0 verbunden](../../../../../translated_images/de/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Stecke den Bodenfeuchtesensor in die Erde. Er hat eine „Markierung für die maximale Einstecktiefe“ – eine weiße Linie quer über den Sensor. Stecke den Sensor bis zu dieser Linie, aber nicht darüber hinaus, in die Erde.

![Der Grove-Bodenfeuchtesensor in der Erde](../../../../../translated_images/de/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Den Bodenfeuchtesensor programmieren

Nun kann der Raspberry Pi so programmiert werden, dass er den angeschlossenen Bodenfeuchtesensor verwendet.

### Aufgabe – den Bodenfeuchtesensor programmieren

Programmiere das Gerät.

1. Schalte den Pi ein und warte, bis er hochgefahren ist.

1. Starte VS Code direkt auf dem Pi oder verbinde dich über die Erweiterung Remote SSH.

    > ⚠️ Bei Bedarf kannst du auf [die Anweisungen zum Einrichten und Starten von VS Code in nightlight – Lektion 1 zurückgreifen](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Erstelle im Terminal einen neuen Ordner im `pi` Benutzer-Homeverzeichnis mit dem Namen `soil-moisture-sensor`. Erstelle in diesem Ordner eine Datei namens `app.py`.

1. Öffne diesen Ordner in VS Code.

1. Füge den folgenden Code zur `app.py` Datei hinzu, um einige benötigte Bibliotheken zu importieren:

    ```python
    import time
    from grove.adc import ADC
    ```

    Die `import time` Anweisung importiert das `time` Modul, das später in dieser Aufgabe verwendet wird.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Füge darunter den folgenden Code hinzu, um eine Instanz der `ADC` Klasse zu erstellen:

    ```python
    adc = ADC()
    ```

1. Füge eine Endlosschleife hinzu, die Daten von diesem ADC am Pin A0 ausliest und das Ergebnis in der Konsole ausgibt. Zwischen den Lesevorgängen kann die Schleife jeweils 10 Sekunden warten.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Führe die Python-App aus. Die Messwerte der Bodenfeuchtigkeit werden in der Konsole ausgegeben. Gib etwas Wasser zur Erde oder nimm den Sensor aus der Erde und beobachte, wie sich der Wert verändert.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    In der obigen Beispielausgabe siehst du, wie die Spannung sinkt, wenn Wasser hinzugefügt wird.

> 💁 Diesen Code findest du im [Code/Pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) Ordner.

😀 Dein Programm für den Bodenfeuchtesensor war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
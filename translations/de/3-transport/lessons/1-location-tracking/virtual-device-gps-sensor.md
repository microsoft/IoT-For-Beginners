# GPS-Daten lesen – Virtuelle IoT-Hardware

In diesem Teil der Lektion fügst du deinem virtuellen IoT-Gerät einen GPS-Sensor hinzu und liest Werte von ihm aus.

## Virtuelle Hardware

Das virtuelle IoT-Gerät verwendet einen simulierten GPS-Sensor, auf den über UART über einen seriellen Anschluss zugegriffen werden kann.

Ein physischer GPS-Sensor verfügt über eine Antenne, die Funkwellen von GPS-Satelliten empfängt und die GPS-Signale in GPS-Daten umwandelt. Die virtuelle Version simuliert dies, indem du entweder einen Breiten- und Längengrad festlegen, rohe NMEA-Sätze senden oder eine GPX-Datei mit mehreren Orten hochladen kannst, die nacheinander zurückgegeben werden können.

> 🎓 NMEA-Sätze werden später in dieser Lektion behandelt

### Den Sensor zu CounterFit hinzufügen

Um einen virtuellen GPS-Sensor zu verwenden, musst du einen zur CounterFit-App hinzufügen

#### Aufgabe – den Sensor zu CounterFit hinzufügen

Füge den GPS-Sensor zur CounterFit-App hinzu.

1. Erstelle auf deinem Computer in einem Ordner namens `gps-sensor` eine neue Python-App mit einer einzelnen Datei namens `app.py` und einer virtuellen Python-Umgebung und füge die CounterFit-Pip-Pakete hinzu.

    > ⚠️ Bei Bedarf kannst du auf [die Anleitung zum Erstellen und Einrichten eines CounterFit-Python-Projekts in Lektion 1 zurückgreifen](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installiere ein zusätzliches Pip-Paket, um einen CounterFit-Shim zu installieren, der über eine serielle Verbindung mit UART-basierten Sensoren kommunizieren kann. Achte darauf, dass du die Installation in einem Terminal mit aktivierter virtueller Umgebung ausführst.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Stelle sicher, dass die CounterFit-Web-App ausgeführt wird

1. Erstelle einen GPS-Sensor:

    1. Wähle im Feld *Sensor erstellen* im Bereich *Sensoren* das Dropdown-Menü des Felds *Sensortyp* und wähle *UART GPS*.

    1. Lass den *Anschluss* auf */dev/ttyAMA0*

    1. Wähle die **Hinzufügen** Schaltfläche, um den GPS-Sensor am Anschluss `/dev/ttyAMA0`

    ![Einstellungen des GPS-Sensors](../../../../../translated_images/de/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Der GPS-Sensor wird erstellt und in der Sensorliste angezeigt.

    ![Der erstellte GPS-Sensor](../../../../../translated_images/de/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Den GPS-Sensor programmieren

Das virtuelle IoT-Gerät kann jetzt so programmiert werden, dass es den virtuellen GPS-Sensor verwendet.

### Aufgabe – den GPS-Sensor programmieren

Programmiere die GPS-Sensor-App.

1. Stelle sicher, dass die `gps-sensor` App in VS Code geöffnet ist

1. Öffne die `app.py` Datei

1. Füge den folgenden Code oben in `app.py` ein, um die App mit CounterFit zu verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Füge den folgenden Code darunter ein, um einige benötigte Bibliotheken zu importieren, darunter die Bibliothek für den CounterFit-Serial-Port:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Dieser Code importiert das Modul `serial` aus dem `counterfit_shims_serial` Pip-Paket. Anschließend stellt er eine Verbindung zum seriellen Anschluss her `/dev/ttyAMA0` – dies ist die Adresse des seriellen Anschlusses, den der virtuelle GPS-Sensor für seinen UART-Anschluss verwendet.

1. Füge den folgenden Code darunter ein, um Daten vom seriellen Anschluss zu lesen und die Werte auf der Konsole auszugeben:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Eine Funktion namens `print_gps_data` wird definiert, die die übergebene Zeile auf der Konsole ausgibt.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Führe diesen Code aus. Achte dabei darauf, ein anderes Terminal als das zu verwenden, in dem die CounterFit-App ausgeführt wird, damit die CounterFit-App weiterläuft.

1. Ändere in der CounterFit-App den Wert des GPS-Sensors. Dazu kannst du eine der folgenden Möglichkeiten verwenden:

    * Stelle die **Quelle** auf `Lat/Lon`ein und gib einen konkreten Breiten- und Längengrad sowie die Anzahl der Satelliten an, die zur GPS-Ortung verwendet werden. Dieser Wert wird nur einmal gesendet. Aktiviere daher das Kontrollkästchen **Wiederholen** , damit die Daten jede Sekunde erneut gesendet werden.

      ![GPS-Sensor mit ausgewählter Option für Breiten- und Längengrad](../../../../../translated_images/de/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Stelle die **Quelle** auf `NMEA` ein und füge einige NMEA-Sätze in das Textfeld ein. Alle diese Werte werden gesendet, wobei vor jedem neuen GGA-Satz eine Verzögerung von einer Sekunde liegt (Positionsbestimmung) der gelesen werden kann.

      ![GPS-Sensor mit festgelegten NMEA-Sätzen](../../../../../translated_images/de/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Du kannst ein Tool wie [nmeagen.org](https://www.nmeagen.org) verwenden, um diese Sätze durch Zeichnen auf einer Karte zu erzeugen. Diese Werte werden nur einmal gesendet. Aktiviere daher das Kontrollkästchen **Wiederholen** , damit die Daten eine Sekunde nach dem vollständigen Senden erneut gesendet werden.

    * Stelle die **Quelle** auf GPX-Datei ein und lade eine GPX-Datei mit Track-Positionen hoch. Du kannst GPX-Dateien von zahlreichen beliebten Karten- und Wander-Websites herunterladen, zum Beispiel von [AllTrails](https://www.alltrails.com/). Diese Dateien enthalten mehrere GPS-Positionen entlang einer Route, und der GPS-Sensor gibt alle 1 Sekunde die jeweils nächste Position zurück.

      ![GPS-Sensor mit festgelegter GPX-Datei](../../../../../translated_images/de/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Diese Werte werden nur einmal gesendet. Aktiviere daher das Kontrollkästchen **Wiederholen** , damit die Daten eine Sekunde nach dem vollständigen Senden erneut gesendet werden.

    Nachdem du die GPS-Einstellungen konfiguriert hast, wähle die **Festlegen** Schaltfläche, um diese Werte für den Sensor zu übernehmen.

1. Du siehst die Rohdaten des GPS-Sensors, ungefähr wie im folgenden Beispiel:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Du findest diesen Code im Ordner [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Dein GPS-Sensorprogramm funktioniert!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
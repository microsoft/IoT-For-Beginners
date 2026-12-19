# GPS-Daten lesen – Raspberry Pi

In diesem Teil der Lektion fügen Sie Ihrem Raspberry Pi einen GPS-Sensor hinzu und lesen Werte von ihm aus.

## Hardware

Der Raspberry Pi benötigt einen GPS-Sensor.

Der Sensor, den Sie verwenden werden, ist ein [Grove-GPS-Air530-Sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Dieser Sensor kann eine Verbindung zu mehreren GPS-Systemen herstellen und dadurch schnell eine genaue Positionsbestimmung erreichen. Der Sensor besteht aus zwei Teilen: der Elektronik des Sensors und einer externen Antenne, die über ein dünnes Kabel angeschlossen ist, um die Funkwellen der Satelliten zu empfangen.

Dieser Sensor verwendet UART und sendet GPS-Daten über UART.

## GPS-Sensor anschließen

Der Grove-GPS-Sensor kann an den Raspberry Pi angeschlossen werden.

### Aufgabe – GPS-Sensor anschließen

Schließen Sie den GPS-Sensor an.

![Ein Grove-GPS-Sensor](../../../../../translated_images/de/grove-gps-sensor.247943bf69b03f0d.webp)

1. Stecken Sie ein Ende eines Grove-Kabels in die Buchse am GPS-Sensor. Es lässt sich nur in einer Ausrichtung einstecken.

1. Verbinden Sie bei ausgeschaltetem Raspberry Pi das andere Ende des Grove-Kabels mit der UART-Buchse, die mit **UART** beschriftet ist, auf dem am Pi angeschlossenen Grove Base Hat. Diese Buchse befindet sich in der mittleren Reihe auf der Seite, die dem SD-Kartensteckplatz am nächsten liegt, am anderen Ende als die USB-Anschlüsse und die Ethernet-Buchse.

    ![Der Grove-GPS-Sensor ist an die UART-Buchse angeschlossen](../../../../../translated_images/de/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Richten Sie den GPS-Sensor so aus, dass die angeschlossene Antenne freie Sicht zum Himmel hat – idealerweise neben einem offenen Fenster oder im Freien. Ein klareres Signal lässt sich leichter empfangen, wenn sich nichts zwischen der Antenne und dem Himmel befindet.

## GPS-Sensor programmieren

Der Raspberry Pi kann jetzt so programmiert werden, dass er den angeschlossenen GPS-Sensor verwendet.

### Aufgabe – GPS-Sensor programmieren

Programmieren Sie das Gerät.

1. Schalten Sie den Pi ein und warten Sie, bis er hochgefahren ist

1. Der GPS-Sensor hat zwei LEDs: eine blaue LED, die bei der Datenübertragung blinkt, und eine grüne LED, die jede Sekunde blinkt, wenn Daten von Satelliten empfangen werden. Vergewissern Sie sich, dass die blaue LED blinkt, wenn Sie den Pi einschalten. Nach einigen Minuten blinkt die grüne LED. Falls nicht, müssen Sie möglicherweise die Antenne neu ausrichten.

1. Starten Sie VS Code entweder direkt auf dem Pi oder stellen Sie über die Erweiterung Remote SSH eine Verbindung her.

    > ⚠️ Bei Bedarf können Sie die [Anleitung zum Einrichten und Starten von VS Code in Lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bei neueren Raspberry-Pi-Versionen, die Bluetooth unterstützen, kommt es zu einem Konflikt zwischen dem seriellen Port für Bluetooth und dem für den Grove-UART-Anschluss. Gehen Sie wie folgt vor, um das Problem zu beheben:

    1. Bearbeiten Sie im VS Code-Terminal die `/boot/config.txt` Datei mit `nano`, einem integrierten Terminal-Texteditor, mit folgendem Befehl:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Diese Datei kann nicht mit VS Code bearbeitet werden, da Sie sie mit `sudo` Berechtigungen bearbeiten müssen, also mit erhöhten Berechtigungen. VS Code wird nicht mit diesen Berechtigungen ausgeführt.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Zum Einfügen können Sie die üblichen Tastenkombinationen für Ihr Gerät verwenden (`Ctrl+v` unter Windows, Linux oder Raspberry Pi OS, `Cmd+v` unter macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Diese Datei enthält eine Reihe von Schlüssel/-Wert-Paaren, die durch Leerzeichen getrennt sind. Entfernen Sie alle Schlüssel/-Wert-Paare für den Schlüssel `console`. Sie sehen wahrscheinlich ungefähr so aus:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Mit den Pfeiltasten können Sie zu diesen Einträgen navigieren und sie dann mit den üblichen Tasten `del` oder `backspace` löschen.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Die neue Version sieht so aus:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Führen Sie die obigen Schritte aus, um die Datei zu speichern und nano zu beenden

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Erstellen Sie im Home-Verzeichnis des Benutzers im Terminal einen neuen Ordner namens `pi` Erstellen Sie in diesem Ordner eine Datei namens `gps-sensor`. `app.py`.

1. Öffnen Sie diesen Ordner in VS Code

1. Das GPS-Modul sendet UART-Daten über einen seriellen Port. Installieren Sie das `pyserial` Pip-Paket, um über Ihren Python-Code mit dem seriellen Port zu kommunizieren:

    ```sh
    pip3 install pyserial
    ```

1. Fügen Sie den folgenden Code zu Ihrer `app.py` Datei hinzu:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Dieser Code importiert das `serial` Modul aus dem `pyserial` Pip-Paket. Anschließend stellt er eine Verbindung zum `/dev/ttyAMA0` seriellen Port her. Dies ist die Adresse des seriellen Ports, den der Grove Pi Base Hat für seinen UART-Anschluss verwendet. Danach werden alle bereits vorhandenen Daten aus dieser seriellen Verbindung gelöscht.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Führen Sie diesen Code aus. Sie sehen die unbearbeitete Ausgabe des GPS-Sensors, etwa wie folgt:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Wenn beim Stoppen und erneuten Starten Ihres Codes einer der folgenden Fehler auftritt, fügen Sie Ihrer While-Schleife einen `try - except` Block hinzu.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Diesen Code finden Sie im Ordner [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Ihr GPS-Sensorprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
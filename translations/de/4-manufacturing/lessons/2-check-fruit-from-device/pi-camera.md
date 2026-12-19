# Bild aufnehmen – Raspberry Pi

In diesem Teil der Lektion fügst du deinem Raspberry Pi einen Kamerasensor hinzu und liest Bilder von ihm aus.

## Hardware

Der Raspberry Pi benötigt eine Kamera.

Die Kamera, die du verwenden wirst, ist ein [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Diese Kamera wurde für den Raspberry Pi entwickelt und wird über einen speziellen Anschluss am Pi verbunden.

> 💁 Diese Kamera verwendet die [Camera Serial Interface, ein Protokoll der Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), bekannt als MIPI-CSI. Dies ist ein spezielles Protokoll zum Übertragen von Bildern

## Kamera anschließen

Die Kamera kann mit einem Flachbandkabel an den Raspberry Pi angeschlossen werden.

### Aufgabe – Kamera anschließen

![Eine Raspberry Pi-Kamera](../../../../../translated_images/de/pi-camera-module.4278753c31bd6e75.webp)

1. Schalte den Pi aus.

1. Verbinde das mit der Kamera gelieferte Flachbandkabel mit der Kamera. Ziehe dazu vorsichtig an der schwarzen Kunststofflasche in der Halterung, sodass sie ein wenig herauskommt, und schiebe dann das Kabel in die Buchse. Dabei muss die blaue Seite vom Objektiv weg und die Metallkontaktstreifen zum Objektiv zeigen. Sobald das Kabel vollständig eingeschoben ist, drücke die schwarze Kunststofflasche wieder hinein.

    Eine Animation, die zeigt, wie man die Lasche öffnet und das Kabel einsetzt, findest du in der [Raspberry Pi Getting Started with the Camera module-Dokumentation](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Das in das Kameramodul eingesteckte Flachbandkabel](../../../../../translated_images/de/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Entferne den Grove Base Hat vom Pi.

1. Führe das Flachbandkabel durch den Kameraanschluss im Grove Base Hat. Achte darauf, dass die blaue Seite des Kabels zu den analogen Anschlüssen zeigt, die mit **A0**, **A1** usw.

    ![Das Flachbandkabel wird durch den Grove Base Hat geführt](../../../../../translated_images/de/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Stecke das Flachbandkabel in den Kameraanschluss am Pi. Ziehe erneut die schwarze Kunststofflasche hoch, stecke das Kabel ein und drücke die Lasche dann wieder hinein. Die blaue Seite des Kabels sollte zu den USB- und Ethernet-Anschlüssen zeigen.

    ![Das Flachbandkabel ist mit dem Kameraanschluss am Pi verbunden](../../../../../translated_images/de/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Bringe den Grove Base Hat wieder an.

## Kamera programmieren

Der Raspberry Pi kann nun mithilfe der [PiCamera](https://pypi.org/project/picamera/) Python-Bibliothek programmiert werden, um die Kamera zu verwenden.

### Aufgabe – Legacy-Kameramodus aktivieren

Leider hat sich mit der Veröffentlichung von Raspberry Pi OS Bullseye die mit dem Betriebssystem gelieferte Kamerasoftware geändert. Daher funktioniert PiCamera standardmäßig nicht mehr. Ein Ersatz namens PiCamera2 ist in Arbeit, kann aber noch nicht verwendet werden.

Vorerst kannst du deinen Pi in den Legacy-Kameramodus versetzen, damit PiCamera funktioniert. Außerdem ist der Kameraanschluss standardmäßig deaktiviert, aber durch Einschalten der Legacy-Kamerasoftware wird der Anschluss automatisch aktiviert.

1. Schalte den Pi ein und warte, bis er gestartet ist.

1. Starte VS Code direkt auf dem Pi oder stelle über die Erweiterung Remote SSH eine Verbindung her.

1. Führe die folgenden Befehle im Terminal aus:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Dadurch wird eine Einstellung umgeschaltet, um die Legacy-Kamerasoftware zu aktivieren. Anschließend wird der Pi neu gestartet, damit die Einstellung wirksam wird.

1. Warte, bis der Pi neu gestartet ist, und starte VS Code dann erneut.

### Aufgabe – Kamera programmieren

Programmiere das Gerät.

1. Erstelle im Terminal einen neuen Ordner im `pi` Benutzerverzeichnis mit dem Namen `fruit-quality-detector`. Erstelle in diesem Ordner eine Datei mit dem Namen `app.py`.

1. Öffne diesen Ordner in VS Code.

1. Für die Kommunikation mit der Kamera kannst du die Python-Bibliothek PiCamera verwenden. Installiere das Pip-Paket dafür mit folgendem Befehl:

    ```sh
    pip3 install picamera
    ```

1. Füge den folgenden Code zu deiner `app.py` Datei hinzu:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Dieser Code importiert einige benötigte Bibliotheken, darunter die `PiCamera` Bibliothek.

1. Füge darunter den folgenden Code hinzu, um die Kamera zu initialisieren:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Dieser Code erstellt ein PiCamera-Objekt und legt die Auflösung auf 640x480 fest. Obwohl höhere Auflösungen unterstützt werden (bis zu 3280x2464), arbeitet der Bildklassifikator mit viel kleineren Bildern (227x227) , daher müssen keine größeren Bilder aufgenommen und gesendet werden.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/de/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Die Kamera benötigt einige Sekunden zum Starten, daher der Aufruf `time.sleep(2)`

1. Füge darunter den folgenden Code hinzu, um das Bild als Binärdaten aufzunehmen:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Dieser Code erstellt ein `BytesIO` -Objekt zum Speichern von Binärdaten. Das Bild wird von der Kamera als JPEG-Datei gelesen und in diesem Objekt gespeichert. Dieses Objekt verfügt über einen Positionsanzeiger, der angibt, an welcher Stelle der Daten es sich befindet, sodass bei Bedarf weitere Daten angehängt werden können. Daher setzt die `image.seek(0)` -Zeile diese Position zurück an den Anfang, damit später alle Daten gelesen werden können.

1. Füge darunter den folgenden Code hinzu, um das Bild in einer Datei zu speichern:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Dieser Code öffnet eine Datei namens `image.jpg` zum Schreiben und liest dann alle Daten aus dem `BytesIO` -Objekt und schreibt sie in die Datei.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Richte die Kamera auf etwas und führe diesen Code aus.

1. Ein Bild wird aufgenommen und im aktuellen Ordner als `image.jpg` gespeichert. Diese Datei wird im VS Code-Explorer angezeigt. Wähle die Datei aus, um das Bild anzusehen. Falls es gedreht werden muss, passe die `camera.rotation = 0` -Zeile entsprechend an und nimm ein weiteres Bild auf.

> 💁 Diesen Code findest du im Ordner [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) -Ordner.

😀 Dein Kameraprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Ein Bild aufnehmen – Virtual IoT Hardware

In diesem Teil der Lektion fügen Sie Ihrem virtuellen IoT-Gerät einen Kamerasensor hinzu und lesen Bilder von ihm aus.

## Hardware

Das virtuelle IoT-Gerät verwendet eine simulierte Kamera, die entweder Bilder aus Dateien oder von Ihrer Webcam sendet.

### Kamera zu CounterFit hinzufügen

Um eine virtuelle Kamera zu verwenden, müssen Sie der CounterFit-App eine hinzufügen

#### Aufgabe – Kamera zu CounterFit hinzufügen

Fügen Sie die Kamera zur CounterFit-App hinzu.

1. Erstellen Sie auf Ihrem Computer in einem Ordner namens `fruit-quality-detector` mit einer einzelnen Datei namens `app.py` eine neue Python-App und eine virtuelle Python-Umgebung und fügen Sie die CounterFit-Pip-Pakete hinzu.

    > ⚠️ Bei Bedarf finden Sie [die Anleitung zum Erstellen und Einrichten eines CounterFit-Python-Projekts in Lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installieren Sie ein zusätzliches Pip-Paket, um einen CounterFit-Shim zu installieren, der mit Kamerasensoren kommunizieren kann, indem er einige Funktionen des [Picamera-Pip-Pakets](https://pypi.org/project/picamera/)simuliert. Stellen Sie sicher, dass Sie es über ein Terminal installieren, in dem die virtuelle Umgebung aktiviert ist.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Stellen Sie sicher, dass die CounterFit-Web-App ausgeführt wird

1. Erstellen Sie eine Kamera:

    1. Im *Feld „Sensor erstellen“* im Bereich *„Sensoren“,* klappen Sie das *Feld „Sensortyp“* auf und wählen Sie *„Kamera“*.

    1. Legen Sie den *Namen* fest auf `Picamera`

    1. Wählen Sie die **Schaltfläche „Hinzufügen“** aus, um die Kamera zu erstellen

    ![Die Kameraeinstellungen](../../../../../translated_images/de/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Die Kamera wird erstellt und in der Sensorenliste angezeigt.

    ![Die erstellte Kamera](../../../../../translated_images/de/counterfit-camera.001ec52194c8ee5d.webp)

## Kamera programmieren

Das virtuelle IoT-Gerät kann nun so programmiert werden, dass es die virtuelle Kamera verwendet.

### Aufgabe – Kamera programmieren

Programmieren Sie das Gerät.

1. Stellen Sie sicher, dass die `fruit-quality-detector` App in VS Code geöffnet ist

1. Öffnen Sie die `app.py` Datei

1. Fügen Sie den folgenden Code am Anfang von `app.py` hinzu, um die App mit CounterFit zu verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Fügen Sie den folgenden Code zu Ihrer `app.py` Datei hinzu:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Dieser Code importiert einige benötigte Bibliotheken, darunter die `PiCamera` Klasse aus der counterfit_shims_picamera Bibliothek.

1. Fügen Sie den folgenden Code darunter hinzu, um die Kamera zu initialisieren:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Dieser Code erstellt ein PiCamera-Objekt und legt die Auflösung auf 640x480 fest. Obwohl höhere Auflösungen unterstützt werden, arbeitet der Bildklassifikator mit viel kleineren Bildern (227x227) daher müssen keine größeren Bilder aufgenommen und gesendet werden.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Fügen Sie den folgenden Code darunter hinzu, um das Bild als Binärdaten aufzunehmen:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Dieser Code erstellt ein `BytesIO` Objekt zum Speichern von Binärdaten. Das Bild wird von der Kamera als JPEG-Datei gelesen und in diesem Objekt gespeichert. Dieses Objekt verfügt über einen Positionsanzeiger, der angibt, wo es sich in den Daten befindet, sodass bei Bedarf weitere Daten ans Ende geschrieben werden können. Daher setzt die `image.seek(0)` Zeile diese Position zurück an den Anfang, damit später alle Daten gelesen werden können.

1. Fügen Sie darunter Folgendes hinzu, um das Bild in einer Datei zu speichern:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Dieser Code öffnet eine Datei namens `image.jpg` zum Schreiben und liest dann alle Daten aus dem `BytesIO` Objekt und schreibt sie in die Datei.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Konfigurieren Sie das Bild, das die Kamera in CounterFit aufnimmt. Sie können entweder die *Quelle* auf *Datei*, setzen und dann eine Bilddatei hochladen, oder die *Quelle* auf *Webcam*, setzen; dann werden die Bilder von Ihrer Webcam aufgenommen. Stellen Sie sicher, dass Sie die Schaltfläche **Festlegen** auswählen, nachdem Sie ein Bild oder Ihre Webcam ausgewählt haben.

    ![CounterFit mit einer Datei als Bildquelle und einer Webcam, auf der in einer Vorschau eine Person mit einer Banane zu sehen ist](../../../../../translated_images/de/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Ein Bild wird aufgenommen und gespeichert als `image.jpg` im aktuellen Ordner. Sie sehen diese Datei im VS-Code-Explorer. Wählen Sie die Datei aus, um das Bild anzuzeigen. Falls es gedreht werden muss, aktualisieren Sie die `camera.rotation = 0` Zeile entsprechend und nehmen Sie ein weiteres Bild auf.

> 💁 Sie finden diesen Code im Ordner [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) Ordner.

😀 Ihr Kameraprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Vorrat mit deinem IoT-Gerät zählen – Virtuelle IoT-Hardware und Raspberry Pi

Mit einer Kombination aus Vorhersagen und ihren Begrenzungsrahmen lässt sich der Vorrat auf einem Bild zählen

## Begrenzungsrahmen anzeigen

Als hilfreichen Schritt zur Fehlerbehebung kannst du nicht nur die Begrenzungsrahmen ausgeben, sondern sie auch auf das Bild zeichnen, das beim Aufnehmen eines Bildes auf der Festplatte gespeichert wurde.

### Aufgabe – Begrenzungsrahmen ausgeben

1. Stelle sicher, dass das `stock-counter` Projekt in VS Code geöffnet ist und die virtuelle Umgebung aktiviert ist, wenn du ein virtuelles IoT-Gerät verwendest.

1. Ändere die `print` Anweisung in der `for` Schleife wie folgt, um die Begrenzungsrahmen in der Konsole auszugeben:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Führe die App aus, während die Kamera auf Vorrat in einem Regal gerichtet ist. Die Begrenzungsrahmen werden mit Werten für links, oben, Breite und Höhe zwischen 0 und 1 in der Konsole ausgegeben.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Aufgabe – Begrenzungsrahmen auf das Bild zeichnen

1. Das Pip-Paket [Pillow](https://pypi.org/project/Pillow/) kann zum Zeichnen auf Bildern verwendet werden. Installiere es mit dem folgenden Befehl:

    ```sh
    pip3 install pillow
    ```

    Wenn du ein virtuelles IoT-Gerät verwendest, führe diesen Befehl unbedingt in der aktivierten virtuellen Umgebung aus.

1. Füge die folgende Importanweisung am Anfang der `app.py` Datei hinzu:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Damit wird der Code importiert, der zum Bearbeiten des Bildes benötigt wird.

1. Füge den folgenden Code am Ende der `app.py` Datei hinzu:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Dieser Code öffnet das zuvor gespeicherte Bild zur Bearbeitung. Anschließend durchläuft er die Vorhersagen, ermittelt die Begrenzungsrahmen und berechnet anhand ihrer Werte zwischen 0 und 1 die Koordinate unten rechts. Diese Werte werden dann durch Multiplikation mit der jeweiligen Bilddimension in Bildkoordinaten umgerechnet. Wenn der Wert für links auf einem 600 Pixel breiten Bild beispielsweise 0,5 beträgt, ergibt die Umrechnung 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Führe die App aus, während die Kamera auf Vorrat in einem Regal gerichtet ist. Im VS Code-Explorer wird die `image.jpg` Datei angezeigt. Du kannst sie auswählen, um die Begrenzungsrahmen zu sehen.

    ![4 Dosen Tomatenmark mit Begrenzungsrahmen um jede Dose](../../../../../translated_images/de/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Vorrat zählen

Im oben gezeigten Bild überschneiden sich die Begrenzungsrahmen leicht. Wäre diese Überschneidung deutlich größer, könnten die Begrenzungsrahmen dasselbe Objekt anzeigen. Um die Objekte korrekt zu zählen, musst du Rahmen mit einer erheblichen Überschneidung ignorieren.

### Aufgabe – Vorrat zählen und Überschneidungen ignorieren

1. Das Pip-Paket [Shapely](https://pypi.org/project/Shapely/) kann zur Berechnung der Schnittfläche verwendet werden. Wenn du einen Raspberry Pi verwendest, musst du zuerst eine Bibliotheksabhängigkeit installieren:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Installiere das Pip-Paket Shapely:

    ```sh
    pip3 install shapely
    ```

    Wenn du ein virtuelles IoT-Gerät verwendest, führe diesen Befehl unbedingt in der aktivierten virtuellen Umgebung aus.

1. Füge die folgende Importanweisung am Anfang der `app.py` Datei hinzu:

    ```python
    from shapely.geometry import Polygon
    ```

    Damit wird der Code importiert, der zum Erstellen von Polygonen für die Berechnung der Überschneidung benötigt wird.

1. Füge den folgenden Code oberhalb des Codes hinzu, der die Begrenzungsrahmen zeichnet:

    ```python
    overlap_threshold = 0.20
    ```

    Damit wird der zulässige Überschneidungsanteil festgelegt, ab dem die Begrenzungsrahmen als dasselbe Objekt gelten. 0.20 entspricht einer Überschneidung von 20 %.

1. Um die Überschneidung mit Shapely zu berechnen, müssen die Begrenzungsrahmen in Shapely-Polygone umgewandelt werden. Füge die folgende Funktion hinzu:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Damit wird anhand des Begrenzungsrahmens einer Vorhersage ein Polygon erstellt.

1. Zum Entfernen sich überschneidender Objekte werden alle Begrenzungsrahmen miteinander verglichen. Wenn sich die Begrenzungsrahmen eines Vorhersagenpaars stärker als bis zum Schwellenwert überschneiden, wird eine der Vorhersagen gelöscht. Um alle Vorhersagen miteinander zu vergleichen, vergleichst du Vorhersage 1 mit 2, 3, 4 usw., dann 2 mit 3, 4 usw. Der folgende Code erledigt dies:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Die Überschneidung wird mit der Shapely `Polygon.intersection` Methode berechnet, die ein Polygon zurückgibt, das die Überschneidung darstellt. Anschließend wird die Fläche dieses Polygons berechnet. Dieser Überschneidungsschwellenwert ist kein absoluter Wert, sondern muss als Prozentsatz des Begrenzungsrahmens angegeben werden. Daher wird der kleinste Begrenzungsrahmen ermittelt und anhand des Überschneidungsschwellenwerts die Fläche berechnet, die die Überschneidung nicht überschreiten darf, damit der prozentuale Schwellenwert für den kleinsten Begrenzungsrahmen eingehalten wird. Wird dieser Wert überschritten, wird die Vorhersage zum Löschen markiert.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Führe die App aus, während die Kamera auf Vorrat in einem Regal gerichtet ist. Die Ausgabe zeigt die Anzahl der Begrenzungsrahmen an, deren Überschneidungen den Schwellenwert nicht überschreiten. Ändere den Wert `overlap_threshold` aus, um zu sehen, welche Vorhersagen ignoriert werden.

> 💁 Diesen Code findest du im Ordner [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) oder [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Dein Programm zum Zählen des Vorrats war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
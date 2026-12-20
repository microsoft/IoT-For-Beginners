# Rufen Sie Ihren Objektdetektor von Ihrem IoT-Gerät aus auf – virtuelle IoT-Hardware und Raspberry Pi

Sobald Ihr Objektdetektor veröffentlicht wurde, können Sie ihn von Ihrem IoT-Gerät aus verwenden.

## Bildklassifizierungsprojekt kopieren

Der Großteil Ihres Bestandsdetektors ist identisch mit dem Bildklassifizierer, den Sie in einer früheren Lektion erstellt haben.

### Aufgabe – Bildklassifizierungsprojekt kopieren

1. Erstellen Sie einen Ordner namens `stock-counter` entweder auf Ihrem Computer, wenn Sie ein virtuelles IoT-Gerät verwenden, oder auf Ihrem Raspberry Pi. Wenn Sie ein virtuelles IoT-Gerät verwenden, müssen Sie eine virtuelle Umgebung einrichten.

1. Richten Sie die Kamera-Hardware ein.

    * Wenn Sie einen Raspberry Pi verwenden, müssen Sie die PiCamera einbauen. Vielleicht möchten Sie die Kamera auch an einer festen Position befestigen, zum Beispiel, indem Sie das Kabel über eine Schachtel oder Dose hängen oder die Kamera mit doppelseitigem Klebeband an einer Schachtel befestigen.
    * Wenn Sie ein virtuelles IoT-Gerät verwenden, müssen Sie CounterFit und den CounterFit-PyCamera-Shim installieren. Wenn Sie Standbilder verwenden möchten, nehmen Sie einige Bilder auf, die Ihr Objektdetektor noch nicht kennt. Wenn Sie Ihre Webcam verwenden möchten, richten Sie sie so aus, dass sie den zu erkennenden Bestand erfasst.

1. Wiederholen Sie die Schritte aus [Lektion 2 des Fertigungsprojekts](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) um Bilder mit der Kamera aufzunehmen.

1. Wiederholen Sie die Schritte aus [Lektion 2 des Fertigungsprojekts](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) um den Bildklassifizierer aufzurufen. Der Großteil dieses Codes wird wiederverwendet, um Objekte zu erkennen.

## Ändern Sie den Code von einem Klassifizierer zu einem Objektdetektor

Der Code, den Sie zur Klassifizierung von Bildern verwendet haben, ähnelt dem Code zur Erkennung von Objekten sehr. Der Hauptunterschied besteht in der Methode, die im Custom Vision SDK aufgerufen wird, und in den Ergebnissen des Aufrufs.

### Aufgabe – Code von einem Klassifizierer zu einem Objektdetektor ändern

1. Löschen Sie die drei Codezeilen, die das Bild klassifizieren und die Vorhersagen verarbeiten:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Entfernen Sie diese drei Zeilen.

1. Fügen Sie den folgenden Code hinzu, um Objekte im Bild zu erkennen:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Dieser Code ruft die `detect_image` Methode des Predictors auf, um den Objektdetektor auszuführen. Anschließend sammelt er alle Vorhersagen mit einer Wahrscheinlichkeit oberhalb eines Schwellenwerts und gibt sie in der Konsole aus.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Führen Sie diesen Code aus. Er nimmt ein Bild auf, sendet es an den Objektdetektor und gibt die erkannten Objekte aus. Wenn Sie ein virtuelles IoT-Gerät verwenden, stellen Sie sicher, dass in CounterFit ein geeignetes Bild festgelegt ist oder dass Ihre Webcam ausgewählt ist. Wenn Sie einen Raspberry Pi verwenden, richten Sie Ihre Kamera auf Objekte in einem Regal.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Möglicherweise müssen Sie `threshold` auf einen für Ihre Bilder geeigneten Wert einstellen.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/de/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Diesen Code finden Sie im [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) oder im [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) Ordner.

😀 Ihr Programm zur Bestandszählung war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
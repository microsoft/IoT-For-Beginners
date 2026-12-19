# Rufen Sie Ihren Objektdetektor von Ihrem IoT-Gerät aus auf – Wio Terminal

Sobald Ihr Objektdetektor veröffentlicht wurde, kann er von Ihrem IoT-Gerät aus verwendet werden.

## Das Bildklassifizierungsprojekt kopieren

Der Großteil Ihres Bestandsdetektors ist identisch mit dem Bildklassifizierer, den Sie in einer früheren Lektion erstellt haben.

### Aufgabe – das Bildklassifizierungsprojekt kopieren

1. Verbinden Sie Ihre ArduCam mit Ihrem Wio Terminal und befolgen Sie dabei die Schritte aus [Lektion 2 des Fertigungsprojekts](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Vielleicht möchten Sie die Kamera auch an einer festen Position befestigen, zum Beispiel indem Sie das Kabel über eine Schachtel oder Dose hängen oder die Kamera mit doppelseitigem Klebeband an einer Schachtel befestigen.

1. Erstellen Sie mit PlatformIO ein völlig neues Wio-Terminal-Projekt. Nennen Sie dieses Projekt `stock-counter`.

1. Führen Sie die Schritte aus [Lektion 2 des Fertigungsprojekts](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) erneut aus, um Bilder mit der Kamera aufzunehmen.

1. Führen Sie die Schritte aus [Lektion 2 des Fertigungsprojekts](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) erneut aus, um den Bildklassifizierer aufzurufen. Der Großteil dieses Codes wird wiederverwendet, um Objekte zu erkennen.

## Den Code von einem Klassifizierer zu einem Bilddetektor ändern

Der Code, den Sie zur Klassifizierung von Bildern verwendet haben, ist dem Code zur Erkennung von Objekten sehr ähnlich. Der Hauptunterschied liegt in der URL, die aufgerufen wird und die Sie von Custom Vision erhalten haben, sowie in den Ergebnissen des Aufrufs.

### Aufgabe – den Code von einem Klassifizierer zu einem Bilddetektor ändern

1. Fügen Sie die folgende Include-Direktive am Anfang der `main.cpp` Datei hinzu:

    ```cpp
    #include <vector>
    ```

1. Benennen Sie die `classifyImage` Funktion um in `detectStock`, sowohl den Namen der Funktion als auch den Aufruf in der `buttonPressed` Funktion.

1. Deklarieren Sie oberhalb der `detectStock` Funktion einen Schwellenwert, um Erkennungen mit einer niedrigen Wahrscheinlichkeit herauszufiltern:

    ```cpp
    const float threshold = 0.3f;
    ```

    Anders als ein Bildklassifizierer, der nur ein Ergebnis pro Tag zurückgibt, liefert der Objektdetektor mehrere Ergebnisse. Daher müssen alle Ergebnisse mit einer niedrigen Wahrscheinlichkeit herausgefiltert werden.

1. Deklarieren Sie oberhalb der `detectStock` Funktion eine Funktion zur Verarbeitung der Vorhersagen:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Diese Funktion übernimmt eine Liste mit Vorhersagen und gibt sie auf dem seriellen Monitor aus.

1. Ersetzen Sie in der `detectStock` Funktion den Inhalt der `for` Schleife, die die Vorhersagen durchläuft, durch Folgendes:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Diese Schleife durchläuft die Vorhersagen und vergleicht die Wahrscheinlichkeit mit dem Schwellenwert. Alle Vorhersagen mit einer Wahrscheinlichkeit über dem Schwellenwert werden einer `list` hinzugefügt und an die `processPredictions` Funktion übergeben.

1. Laden Sie den Code hoch und führen Sie ihn aus. Richten Sie die Kamera auf Objekte in einem Regal und drücken Sie die C-Taste. Die Ausgabe wird auf dem seriellen Monitor angezeigt:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Möglicherweise müssen Sie den `threshold` auf einen für Ihre Bilder geeigneten Wert einstellen.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/de/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Sie finden diesen Code im [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) Ordner.

😀 Ihr Programm zum Zählen des Lagerbestands war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
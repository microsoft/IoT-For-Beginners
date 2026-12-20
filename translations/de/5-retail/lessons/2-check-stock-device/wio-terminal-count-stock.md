# Bestand mit deinem IoT-Gerät zählen – Wio Terminal

Eine Kombination aus den Vorhersagen und ihren Begrenzungsrahmen kann verwendet werden, um den Bestand in einem Bild zu zählen.

## Bestand zählen

![4 Dosen Tomatenmark mit Begrenzungsrahmen um jede Dose](../../../../../translated_images/de/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Im oben gezeigten Bild überlappen sich die Begrenzungsrahmen geringfügig. Wäre diese Überlappung deutlich größer, könnten die Begrenzungsrahmen dasselbe Objekt anzeigen. Um die Objekte korrekt zu zählen, musst du Rahmen mit einer erheblichen Überlappung ignorieren.

### Aufgabe – Bestand zählen und Überlappungen ignorieren

1. Öffne dein `stock-counter` Projekt, falls es noch nicht geöffnet ist.

1. Füge oberhalb der `processPredictions` Funktion den folgenden Code ein:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Damit wird der zulässige prozentuale Überlappungsbereich festgelegt, bevor die Begrenzungsrahmen als dasselbe Objekt betrachtet werden. 0.20 entspricht einer Überlappung von 20 %.

1. Füge darunter und oberhalb der `processPredictions` Funktion den folgenden Code ein, um die Überlappung zwischen zwei Rechtecken zu berechnen:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    Dieser Code definiert eine `Point` Struktur zum Speichern von Punkten im Bild sowie eine `Rect` Struktur, die ein Rechteck anhand einer oberen linken und einer unteren rechten Koordinate definiert. Anschließend wird eine `area` Funktion definiert, die die Fläche eines Rechtecks anhand einer oberen linken und einer unteren rechten Koordinate berechnet.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Deklariere unterhalb der `overlappingArea` Funktion eine Funktion, die einen Begrenzungsrahmen in ein `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    Dabei wird eine Vorhersage des Objektdetektors übernommen, der Begrenzungsrahmen extrahiert und anhand seiner Werte ein Rechteck definiert. Die rechte Seite wird berechnet, indem die Breite zur linken Seite addiert wird. Der untere Rand wird berechnet, indem die Höhe zum oberen Rand addiert wird.

1. Die Vorhersagen müssen miteinander verglichen werden. Wenn sich zwei Vorhersagen stärker als bis zum Schwellenwert überlappen, muss eine davon gelöscht werden. Der Überlappungsschwellenwert ist ein Prozentsatz und muss daher mit der Größe des kleinsten Begrenzungsrahmens multipliziert werden. So wird geprüft, ob die Überlappung den vorgegebenen Prozentsatz des Begrenzungsrahmens überschreitet und nicht den vorgegebenen Prozentsatz des gesamten Bildes. Lösche zunächst den Inhalt der `processPredictions` Funktion.

1. Füge Folgendes in die leere `processPredictions` Funktion ein:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    Dieser Code deklariert einen Vektor zum Speichern der Vorhersagen, die sich nicht überlappen. Anschließend durchläuft er alle Vorhersagen und erstellt aus dem Begrenzungsrahmen eine `Rect` .

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Füge anschließend den folgenden Code hinzu, um Details zu den bestandenen Vorhersagen an den seriellen Monitor zu senden:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    Dieser Code durchläuft die bestandenen Vorhersagen und gibt ihre Details im seriellen Monitor aus.

1. Füge darunter Code hinzu, um die Anzahl der gezählten Objekte im seriellen Monitor auszugeben:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Diese Daten könnten dann an einen IoT-Dienst gesendet werden, der bei niedrigem Bestand eine Warnung ausgibt.

1. Lade deinen Code hoch und führe ihn aus. Richte die Kamera auf Objekte in einem Regal und drücke die C-Taste. Ändere probeweise den `overlap_threshold` Wert, um zu sehen, wie Vorhersagen ignoriert werden.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 Du findest diesen Code im Ordner [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Dein Programm zum Zählen des Bestands funktioniert!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
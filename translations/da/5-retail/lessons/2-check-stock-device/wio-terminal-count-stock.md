# Tæl lagerbeholdningen fra din IoT-enhed – Wio Terminal

En kombination af forudsigelserne og deres afgrænsningsbokse kan bruges til at tælle varer på et billede.

## Tæl lagerbeholdningen

![4 dåser tomatpuré med afgrænsningsbokse omkring hver dåse](../../../../../translated_images/da/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

På billedet ovenfor overlapper afgrænsningsboksene en smule. Hvis overlapningen var meget større, kunne afgrænsningsboksene angive det samme objekt. For at tælle objekterne korrekt skal du ignorere bokse med betydelig overlapning.

### Opgave – tæl varer uden at medregne overlapning

1. Åbn dit `stock-counter` projekt, hvis det ikke allerede er åbent.

1. Oven over `processPredictions` skal du tilføje følgende kode:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Dette definerer den tilladte procentvise overlapning, før afgrænsningsboksene betragtes som det samme objekt. 0.20 angiver en overlapning på 20 %.

1. Under dette og over `processPredictions` funktionen skal du tilføje følgende kode for at beregne overlapningen mellem to rektangler:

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

    Denne kode definerer en `Point` struct til at gemme punkter på billedet samt en `Rect` struct til at definere et rektangel ved hjælp af koordinaterne for øverste venstre og nederste højre hjørne. Derefter definerer den en `area` funktion, der beregner arealet af et rektangel ud fra koordinaterne for øverste venstre og nederste højre hjørne.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Under `overlappingArea` funktionen skal du erklære en funktion, der konverterer en afgrænsningsboks til en `Rect`:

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

    Dette tager en forudsigelse fra objektdetektoren, udtrækker afgrænsningsboksen og bruger værdierne fra afgrænsningsboksen til at definere et rektangel. Højre side beregnes som venstre side plus bredden. Bunden beregnes som toppen plus højden.

1. Forudsigelserne skal sammenlignes med hinanden, og hvis 2 forudsigelser overlapper mere end tærskelværdien, skal den ene slettes. Overlapningstærsklen er en procentdel, så den skal ganges med størrelsen af den mindste afgrænsningsboks for at kontrollere, at overlapningen overstiger den angivne procentdel af afgrænsningsboksen og ikke den angivne procentdel af hele billedet. Start med at slette indholdet af `processPredictions` funktionen.

1. Tilføj følgende til den tomme `processPredictions` funktion:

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

    Denne kode erklærer en vektor til at gemme de forudsigelser, der ikke overlapper. Derefter gennemløber den alle forudsigelserne og opretter en `Rect` ud fra afgrænsningsboksen.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Tilføj derefter følgende kode for at sende oplysninger om de forudsigelser, der har bestået kontrollen, til den serielle monitor:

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

    Denne kode gennemløber de forudsigelser, der har bestået kontrollen, og udskriver deres oplysninger til den serielle monitor.

1. Tilføj under dette kode, der udskriver antallet af optalte genstande til den serielle monitor:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Dette kan derefter sendes til en IoT-tjeneste for at advare, hvis lagerbeholdningen er lav.

1. Upload og kør koden. Ret kameraet mod genstande på en hylde, og tryk på C-knappen. Prøv at justere `overlap_threshold` værdien for at se forudsigelser blive ignoreret.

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

> 💁 Du kan finde denne kode i [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) mappen.

😀 Dit program til optælling af lagerbeholdningen blev en succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
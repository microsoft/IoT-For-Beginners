# Voorraad tellen vanaf je IoT-apparaat - Wio Terminal

Een combinatie van de voorspellingen en hun begrenzingsvakken kan worden gebruikt om de voorraad in een afbeelding te tellen.

## Voorraad tellen

![4 blikken tomatenpuree met een begrenzingsvak rond elk blik](../../../../../translated_images/nl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

In de afbeelding hierboven overlappen de begrenzingsvakken elkaar een beetje. Als deze overlap veel groter was, zouden de begrenzingsvakken mogelijk hetzelfde object aangeven. Om de objecten correct te tellen, moet je vakken met een aanzienlijke overlap negeren.

### Taak - voorraad tellen zonder overlap

1. Open je `stock-counter` project als dit nog niet geopend is.

1. Voeg boven de `processPredictions` functie de volgende code toe:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Hiermee wordt het toegestane overlappercentage gedefinieerd voordat de begrenzingsvakken als hetzelfde object worden beschouwd. 0.20 staat voor een overlap van 20%.

1. Voeg hieronder en boven de `processPredictions` functie de volgende code toe om de overlap tussen twee rechthoeken te berekenen:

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

    Deze code definieert een `Point` struct om punten op de afbeelding op te slaan, en een `Rect` struct om een rechthoek te definiëren met een coördinaat linksboven en een coördinaat rechtsonder. Vervolgens definieert de code een `area` functie die de oppervlakte van een rechthoek berekent aan de hand van de coördinaten linksboven en rechtsonder.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Declareer onder de `overlappingArea` functie een functie om een begrenzingsvak om te zetten naar een `Rect`:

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

    Hiermee wordt een voorspelling van de objectdetector genomen, het begrenzingsvak eruit gehaald en worden de waarden van het begrenzingsvak gebruikt om een rechthoek te definiëren. De rechterkant wordt berekend door de breedte bij de linkerkant op te tellen. De onderkant wordt berekend door de hoogte bij de bovenkant op te tellen.

1. De voorspellingen moeten met elkaar worden vergeleken. Als twee voorspellingen meer overlap hebben dan de drempelwaarde, moet een van beide worden verwijderd. De overlappingsdrempel is een percentage en moet daarom worden vermenigvuldigd met de grootte van het kleinste begrenzingsvak. Zo controleer je of de overlap groter is dan het opgegeven percentage van het begrenzingsvak, en niet dan het opgegeven percentage van de hele afbeelding. Begin met het verwijderen van de inhoud van de `processPredictions` functie.

1. Voeg het volgende toe aan de lege `processPredictions` functie:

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

    Deze code declareert een vector om de voorspellingen zonder overlap in op te slaan. Vervolgens loopt de code door alle voorspellingen en maakt een `Rect` op basis van het begrenzingsvak.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Voeg hierna de volgende code toe om details van de geslaagde voorspellingen naar de seriële monitor te sturen:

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

    Deze code loopt door de geslaagde voorspellingen en drukt hun details af op de seriële monitor.

1. Voeg hieronder code toe om het aantal getelde items af te drukken op de seriële monitor:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Dit kan vervolgens naar een IoT-service worden gestuurd om een melding te geven als de voorraad laag is.

1. Upload en voer je code uit. Richt de camera op objecten op een plank en druk op de C-knop. Probeer de `overlap_threshold` waarde aan te passen om te zien hoe voorspellingen worden genegeerd.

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

> 💁 Je vindt deze code in de map [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Je programma om de voorraad te tellen is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
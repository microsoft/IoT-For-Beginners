# Tell lagerbeholdningen fra IoT-enheten din – Wio Terminal

En kombinasjon av prediksjonene og avgrensningsboksene deres kan brukes til å telle lagerbeholdning i et bilde.

## Tell lagerbeholdning

![4 bokser med tomatpuré med avgrensningsbokser rundt hver boks](../../../../../translated_images/no/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

I bildet ovenfor overlapper avgrensningsboksene litt. Hvis dette overlappet var mye større, kunne avgrensningsboksene ha indikert det samme objektet. For å telle objektene riktig må du ignorere bokser som overlapper betydelig.

### Oppgave – tell lagerbeholdningen uten å ta hensyn til overlapp

1. Åpne `stock-counter` prosjektet ditt hvis det ikke allerede er åpent.

1. Over `processPredictions` funksjonen legger du til følgende kode:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Dette definerer hvor stort prosentvis overlapp som tillates før avgrensningsboksene regnes som det samme objektet. 0.20 angir et overlapp på 20 %.

1. Under dette, og over `processPredictions` funksjonen, legger du til følgende kode for å beregne overlappet mellom to rektangler:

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

    Denne koden definerer en `Point` struct for å lagre punkter i bildet, og en `Rect` struct for å definere et rektangel ved hjelp av koordinatene for øvre venstre og nedre høyre hjørne. Deretter definerer den en `area` funksjon som beregner arealet til et rektangel ut fra koordinatene for øvre venstre og nedre høyre hjørne.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Under `overlappingArea` funksjonen erklærer du en funksjon som konverterer en avgrensningsboks til en `Rect`:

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

    Dette henter en prediksjon fra objektdetektoren, trekker ut avgrensningsboksen og bruker verdiene i avgrensningsboksen til å definere et rektangel. Høyre side beregnes ved å legge bredden til venstre side. Bunnen beregnes ved å legge høyden til toppen.

1. Prediksjonene må sammenlignes med hverandre. Hvis to prediksjoner overlapper mer enn terskelverdien, må én av dem slettes. Overlappsterskelen er en prosentandel, så den må multipliseres med størrelsen på den minste avgrensningsboksen for å kontrollere at overlappet overstiger den angitte prosentandelen av avgrensningsboksen, og ikke den angitte prosentandelen av hele bildet. Begynn med å slette innholdet i `processPredictions` funksjonen.

1. Legg til følgende i den tomme `processPredictions` funksjonen:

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

    Denne koden erklærer en vektor for å lagre prediksjonene som ikke overlapper. Deretter går den gjennom alle prediksjonene og oppretter en `Rect` fra avgrensningsboksen.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Legg deretter til følgende kode for å sende informasjon om prediksjonene som besto kontrollen, til den serielle monitoren:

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

    Denne koden går gjennom prediksjonene som besto kontrollen, og skriver ut informasjon om dem i den serielle monitoren.

1. Under dette legger du til kode for å skrive ut antallet opptalte varer i den serielle monitoren:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Dette kan deretter sendes til en IoT-tjeneste for å varsle hvis lagerbeholdningen er lav.

1. Last opp og kjør koden. Rett kameraet mot varer på en hylle, og trykk på C-knappen. Prøv å justere `overlap_threshold` verdien for å se hvilke prediksjoner som ignoreres.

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

> 💁 Du finner denne koden i mappen [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) under.

😀 Programmet for å telle lagerbeholdning fungerte som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
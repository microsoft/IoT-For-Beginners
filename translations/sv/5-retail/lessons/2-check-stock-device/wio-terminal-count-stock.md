# Räkna lager från din IoT-enhet – Wio Terminal

En kombination av förutsägelserna och deras begränsningsrutor kan användas för att räkna lager i en bild.

## Räkna lager

![4 burkar tomatpuré med begränsningsrutor runt varje burk](../../../../../translated_images/sv/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

I bilden ovan överlappar begränsningsrutorna en aning. Om överlappningen vore mycket större skulle begränsningsrutorna kunna ange samma objekt. För att räkna objekten korrekt måste du ignorera rutor med betydande överlappning.

### Uppgift – räkna lager utan att ta hänsyn till överlappning

1. Öppna ditt `stock-counter` projekt om det inte redan är öppet.

1. Ovanför `processPredictions` funktionen lägger du till följande kod:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Detta definierar den tillåtna procentuella överlappningen innan begränsningsrutorna betraktas som samma objekt. 0.20 anger en överlappning på 20 %.

1. Nedanför detta och ovanför `processPredictions` funktionen lägger du till följande kod för att beräkna överlappningen mellan två rektanglar:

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

    Den här koden definierar en `Point` struktur för att lagra punkter i bilden och en `Rect` struktur för att definiera en rektangel med hjälp av en övre vänsterkoordinat och en nedre högerkoordinat. Därefter definierar den en `area` funktion som beräknar arean av en rektangel utifrån en övre vänsterkoordinat och en nedre högerkoordinat.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Under `overlappingArea` funktionen deklarerar du en funktion för att konvertera en begränsningsruta till en `Rect`:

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

    Den tar en förutsägelse från objektdetektorn, extraherar begränsningsrutan och använder värdena i begränsningsrutan för att definiera en rektangel. Den högra sidan beräknas som vänster plus bredd. Nederkanten beräknas som toppen plus höjden.

1. Förutsägelserna måste jämföras med varandra, och om två förutsägelser överlappar mer än tröskelvärdet måste en av dem tas bort. Överlappningströskeln är en procentandel, så den måste multipliceras med den minsta begränsningsrutans storlek för att kontrollera att överlappningen överstiger den angivna procentandelen av begränsningsrutan, inte den angivna procentandelen av hela bilden. Börja med att ta bort innehållet i `processPredictions` funktionen.

1. Lägg till följande i den tomma `processPredictions` funktionen:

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

    Den här koden deklarerar en vektor för att lagra förutsägelserna som inte överlappar. Därefter går den igenom alla förutsägelser och skapar en `Rect` utifrån begränsningsrutan.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Lägg därefter till följande kod för att skicka information om godkända förutsägelser till den seriella monitorn:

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

    Den här koden går igenom de godkända förutsägelserna och skriver ut informationen om dem till den seriella monitorn.

1. Nedanför detta lägger du till kod för att skriva ut antalet räknade objekt till den seriella monitorn:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Detta kan sedan skickas till en IoT-tjänst för att varna om lagernivåerna är låga.

1. Ladda upp och kör koden. Rikta kameran mot objekt på en hylla och tryck på C-knappen. Prova att justera `overlap_threshold` värdet för att se förutsägelser ignoreras.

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

> 💁 Du hittar den här koden i [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) -mappen.

😀 Ditt program för lagerräkning lyckades!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
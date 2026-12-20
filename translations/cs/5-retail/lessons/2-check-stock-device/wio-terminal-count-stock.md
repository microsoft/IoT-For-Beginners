# Počítání zásob pomocí zařízení IoT – Wio Terminal

K počítání zásob na obrázku lze použít kombinaci predikcí a jejich ohraničujících rámečků.

## Počítání zásob

![4 plechovky rajčatového protlaku, každá ohraničená rámečkem](../../../../../translated_images/cs/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Na obrázku výše se ohraničující rámečky mírně překrývají. Pokud by se překrývaly mnohem více, mohlo by to znamenat, že rámečky označují stejný objekt. Aby bylo možné objekty správně spočítat, je třeba ignorovat rámečky, které se výrazně překrývají.

### Úloha – počítání zásob bez překryvů

1. Otevřete svůj `stock-counter` projekt, pokud ještě není otevřený.

1. Nad `processPredictions` funkci přidejte následující kód:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Tím se definuje povolená procentuální míra překryvu, při které se ohraničující rámečky považují za stejný objekt. Hodnota 0.20 představuje překryv 20 %.

1. Pod něj a nad `processPredictions` funkci přidejte následující kód pro výpočet překryvu mezi dvěma obdélníky:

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

    Tento kód definuje strukturu `Point` pro uložení bodů na obrázku a strukturu `Rect` pro definování obdélníku pomocí souřadnic levého horního a pravého dolního rohu. Poté definuje `area` funkci, která vypočítá plochu obdélníku podle souřadnic levého horního a pravého dolního rohu.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Pod `overlappingArea` funkcí deklarujte funkci, která převede ohraničující rámeček na `Rect`:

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

    Tato funkce převezme predikci z detektoru objektů, získá z ní ohraničující rámeček a pomocí jeho hodnot definuje obdélník. Pravou stranu vypočítá jako součet levé strany a šířky. Dolní stranu vypočítá jako součet horní strany a výšky.

1. Predikce je třeba vzájemně porovnat. Pokud se dvě predikce překrývají více, než je stanovený limit, je třeba jednu z nich odstranit. Limit překryvu je procentuální hodnota, proto je nutné ji vynásobit plochou nejmenšího ohraničujícího rámečku. Tím se ověří, zda překryv přesahuje dané procento plochy rámečku, a nikoli dané procento celého obrázku. Začněte odstraněním obsahu `processPredictions` funkce.

1. Do prázdné funkce `processPredictions` přidejte následující kód:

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

    Tento kód deklaruje vektor pro ukládání predikcí, které se nepřekrývají. Poté prochází všechny predikce a pro každou vytvoří strukturu `Rect` z ohraničujícího rámečku.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Poté přidejte následující kód, který odešle podrobnosti o predikcích, které prošly kontrolou, na sériový monitor:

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

    Tento kód prochází predikce, které prošly kontrolou, a vypisuje jejich podrobnosti na sériový monitor.

1. Pod něj přidejte kód, který na sériový monitor vypíše počet spočítaných položek:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Tyto údaje by pak bylo možné odeslat do služby IoT, která upozorní na nízký stav zásob.

1. Nahrajte a spusťte kód. Namiřte kameru na předměty na polici a stiskněte tlačítko C. Zkuste upravit hodnotu `overlap_threshold` a sledujte, jak se predikce ignorují.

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

> 💁 Tento kód najdete ve složce [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Váš program pro počítání zásob úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
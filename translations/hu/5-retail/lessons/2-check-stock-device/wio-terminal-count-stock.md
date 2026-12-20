# Készlet számlálása az IoT-eszközödről – Wio Terminal

Az előrejelzések és a hozzájuk tartozó befoglaló dobozok együtt használhatók a képen látható készlet megszámlálására.

## Készlet számlálása

![4 doboz paradicsompüré, mindegyik körül befoglaló dobozzal](../../../../../translated_images/hu/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

A fenti képen a befoglaló dobozok kis mértékben átfedik egymást. Ha ez az átfedés sokkal nagyobb lenne, a dobozok akár ugyanazt az objektumot is jelezhetnék. Az objektumok helyes megszámlálásához figyelmen kívül kell hagyni a jelentős mértékben átfedő dobozokat.

### Feladat – készlet számlálása az átfedések figyelmen kívül hagyásával

1. Nyisd meg a `stock-counter` projektedet, ha még nincs megnyitva.

1. A `processPredictions` függvény fölé illeszd be a következő kódot:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Ez határozza meg a megengedett átfedés százalékos mértékét, amely felett a befoglaló dobozokat ugyanannak az objektumnak tekintjük. A 0.20 érték 20%-os átfedést jelent.

1. Ez alá, de a `processPredictions` függvény fölé illeszd be a következő kódot, amely kiszámítja két téglalap átfedését:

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

    Ez a kód egy `Point` struct típust határoz meg a képen lévő pontok tárolására, valamint egy `Rect` struct típust, amely egy téglalapot a bal felső és a jobb alsó koordinátájával határoz meg. Ezután definiál egy `area` függvényt, amely kiszámítja egy téglalap területét a bal felső és a jobb alsó koordinátája alapján.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. A `overlappingArea` függvény alatt deklarálj egy függvényt, amely a befoglaló dobozt `Rect`:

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

    Ez az objektumdetektortól kapott előrejelzésből kinyeri a befoglaló dobozt, majd annak értékei alapján meghatároz egy téglalapot. A jobb oldalt a bal oldal és a szélesség összege adja. Az alsó oldalt a felső oldal és a magasság összege adja.

1. Az előrejelzéseket össze kell hasonlítani egymással, és ha két előrejelzés átfedése meghaladja a küszöbértéket, az egyiket törölni kell. Az átfedési küszöb százalékos érték, ezért meg kell szorozni a kisebb befoglaló doboz méretével, hogy ellenőrizzük, az átfedés a befoglaló doboz megadott százalékát haladja-e meg, nem pedig a teljes kép megadott százalékát. Először töröld a `processPredictions` függvény tartalmát.

1. Az üres `processPredictions` függvényhez add hozzá a következőket:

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

    Ez a kód deklarál egy vektort az átfedés nélküli előrejelzések tárolására. Ezután végigmegy az összes előrejelzésen, és létrehoz egy `Rect` objektumot a befoglaló dobozból.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Ezután add hozzá a következő kódot, amely a megfelelt előrejelzések adatait elküldi a soros monitorra:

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

    Ez a kód végigmegy a megfelelt előrejelzéseken, és kiírja az adataikat a soros monitorra.

1. Ez alá illeszd be a kódot, amely kiírja a megszámolt elemek számát a soros monitorra:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Ezt ezután elküldheted egy IoT-szolgáltatásnak, amely riasztást küld, ha alacsony a készletszint.

1. Töltsd fel és futtasd a kódot. Irányítsd a kamerát egy polcon lévő tárgyakra, majd nyomd meg a C gombot. Próbáld módosítani a `overlap_threshold` értéket, hogy lásd, mely előrejelzéseket hagyja figyelmen kívül a program.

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

> 💁 Ezt a kódot a [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) mappában találod.

😀 Sikerült elkészítened a készletszámláló programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
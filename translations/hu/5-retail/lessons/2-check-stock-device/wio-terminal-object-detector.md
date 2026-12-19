# Az objektumdetektor meghívása IoT-eszközről – Wio Terminal

Miután közzétetted az objektumdetektorodat, használhatod az IoT-eszközödről.

## A képosztályozó-projekt másolása

A készletdetektorod nagy része megegyezik azzal a képosztályozóval, amelyet egy korábbi leckében készítettél.

### Feladat – a képosztályozó-projekt másolása

1. Csatlakoztasd az ArduCamet a Wio Terminalhoz a következő lépéseit követve: [a gyártási projekt 2. leckéje](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    A kamerát egyetlen pozícióban is rögzítheted, például úgy, hogy a kábelt egy dobozra vagy konzervdobozra akasztod, vagy kétoldalas ragasztószalaggal a dobozhoz rögzíted.

1. Készíts egy teljesen új Wio Terminal-projektet a PlatformIO használatával. Nevezd el a projektet `stock-counter`.

1. Ismételd meg a következő lépéseit: [a gyártási projekt 2. leckéje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) a kamera képeinek rögzítéséhez.

1. Ismételd meg a következő lépéseit: [a gyártási projekt 2. leckéje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) a képosztályozó meghívásához. Ennek a kódnak a nagy része újra felhasználható az objektumok észleléséhez.

## A kód átalakítása osztályozóból objektumdetektorrá

A képek osztályozásához használt kód nagyon hasonlít az objektumok észleléséhez szükséges kódhoz. A fő különbség a Custom Vision szolgáltatásból kapott, meghívandó URL-ben és a hívás eredményében van.

### Feladat – a kód átalakítása osztályozóból objektumdetektorrá

1. Add hozzá a következő include direktívát a `main.cpp` fájl elejéhez:

    ```cpp
    #include <vector>
    ```

1. Nevezd át a `classifyImage` függvényt erre: `detectStock`, és módosítsd mind a függvény nevét, mind a hívását a `buttonPressed` függvényben.

1. A `detectStock` függvény fölött deklarálj egy küszöbértéket, amellyel kiszűrheted az alacsony valószínűségű észleléseket:

    ```cpp
    const float threshold = 0.3f;
    ```

    A képosztályozóval ellentétben, amely címkénként csak egy eredményt ad vissza, az objektumdetektor több eredményt is visszaad, ezért ki kell szűrni az alacsony valószínűségűeket.

1. A `detectStock` függvény fölött deklarálj egy függvényt az előrejelzések feldolgozásához:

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

    Ez egy előrejelzésekből álló listát fogad, és kiírja az elemeit a soros monitorra.

1. A `detectStock` függvényben cseréld le a `for` előrejelzéseken végigmenő ciklus tartalmát a következőre:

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

    Ez végigmegy az előrejelzéseken, és összehasonlítja a valószínűséget a küszöbértékkel. Minden olyan előrejelzést hozzáad egy `list` elemhez, amelynek valószínűsége meghaladja a küszöbértéket, majd átadja a `processPredictions` függvénynek.

1. Töltsd fel és futtasd a kódot. Irányítsd a kamerát egy polcon lévő tárgyakra, majd nyomd meg a C gombot. A kimenet megjelenik a soros monitoron:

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

    > 💁 Előfordulhat, hogy módosítanod kell a `threshold` értékét, hogy megfeleljen a képeidnek.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/hu/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Ezt a kódot a [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) mappában találod.

😀 Sikeresen elkészült a készletszámláló programod!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
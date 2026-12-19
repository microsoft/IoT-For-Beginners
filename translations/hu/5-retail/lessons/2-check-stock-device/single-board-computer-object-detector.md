# Az objektumdetektor meghívása az IoT-eszközödről – virtuális IoT-hardver és Raspberry Pi

Miután közzétetted az objektumdetektort, használhatod az IoT-eszközödről.

## A képosztályozó projekt másolása

A készletdetektorod nagy része megegyezik azzal a képosztályozóval, amelyet egy korábbi leckében készítettél.

### Feladat – a képosztályozó projekt másolása

1. Hozz létre egy mappát `stock-counter` néven a számítógépeden, ha virtuális IoT-eszközt használsz, vagy a Raspberry Pi-eszközödön. Ha virtuális IoT-eszközt használsz, állíts be egy virtuális környezetet.

1. Állítsd be a kamera hardverét.

    * Ha Raspberry Pi-eszközt használsz, csatlakoztatnod kell a PiCamera modult. A kamerát egy helyben is rögzítheted, például úgy, hogy a kábelét átdobod egy dobozon vagy konzervdobozon, vagy kétoldalas ragasztószalaggal egy dobozhoz rögzíted.
    * Ha virtuális IoT-eszközt használsz, telepítened kell a CounterFit alkalmazást és a CounterFit PyCamera shimet. Ha állóképeket használsz, készíts néhány olyan képet, amelyet az objektumdetektorod még nem látott. Ha webkamerát használsz, helyezd el úgy, hogy lássa az észlelni kívánt készletet.

1. Ismételd meg a [gyártási projekt 2. leckéjének](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) lépéseit, hogy képeket rögzíts a kamerával.

1. Ismételd meg a [gyártási projekt 2. leckéjének](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) lépéseit a képosztályozó meghívásához. A kód nagy részét újra felhasználhatod az objektumok észleléséhez.

## A kód átalakítása osztályozóból képfelismerővé

A képek osztályozására használt kód nagyon hasonlít az objektumok észlelésére szolgáló kódhoz. A fő különbség a Custom Vision SDK-n meghívott metódusban és a hívás eredményében van.

### Feladat – a kód átalakítása osztályozóból képfelismerővé

1. Töröld a képet osztályozó és a becsléseket feldolgozó három kódsort:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Távolítsd el ezt a három sort.

1. Add hozzá a következő kódot a képen látható objektumok észleléséhez:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ez a kód meghívja a `detect_image` metódust az előrejelzőn az objektumdetektor futtatásához. Ezután összegyűjti az összes olyan becslést, amelynek valószínűsége meghalad egy küszöbértéket, majd kiírja őket a konzolra.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Futtasd ezt a kódot: rögzít egy képet, elküldi az objektumdetektornak, majd kiírja az észlelt objektumokat. Ha virtuális IoT-eszközt használsz, győződj meg arról, hogy a CounterFitben megfelelő kép van beállítva, vagy hogy a webkamerád van kiválasztva. Ha Raspberry Pi-eszközt használsz, irányítsd a kamerát a polcon lévő tárgyakra.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Lehet, hogy módosítanod kell a `threshold` értéket, hogy megfeleljen a képeidnek.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/hu/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Ezt a kódot a [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) vagy a [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) mappában találod.

😀 Sikeresen elkészítetted a készletszámláló programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
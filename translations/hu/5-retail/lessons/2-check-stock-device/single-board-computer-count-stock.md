# Készletszámlálás az IoT-eszközödről – Virtuális IoT-hardver és Raspberry Pi

Az előrejelzések és a hozzájuk tartozó határolókeretek kombinációjával megszámolható a képen látható készlet

## Határolókeretek megjelenítése

Hasznos hibakeresési lépésként nemcsak kiírhatod a határolókereteket, hanem rá is rajzolhatod őket a lemezre mentett képre, amely a kép rögzítésekor készült.

### Feladat – a határolókeretek kiíratása

1. Győződjön meg róla, hogy a `stock-counter` projekt meg van nyitva a VS Code-ban, és a virtuális környezet aktiválva van, ha virtuális IoT-eszközt használ.

1. Módosítsa a `print` utasítást a `for` ciklusban az alábbira, hogy a határolókeretek kiíródjanak a konzolra:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Futtassa az alkalmazást úgy, hogy a kamera egy polcon lévő készletre mutasson. A határolókeretek kiíródnak a konzolra, a bal, felső, szélesség- és magasságértékek pedig 0 és 1 közé esnek.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Feladat – határolókeretek rajzolása a képre

1. A Pip [Pillow](https://pypi.org/project/Pillow/) csomag használható képek rajzolására. Telepítse a következő paranccsal:

    ```sh
    pip3 install pillow
    ```

    Ha virtuális IoT-eszközt használ, ne felejtse el ezt az aktivált virtuális környezeten belül futtatni.

1. Adja hozzá a következő importutasítást a `app.py` fájl elejéhez:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Ez importálja a kép szerkesztéséhez szükséges kódot.

1. Adja hozzá a következő kódot a `app.py` fájl végéhez:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Ez a kód megnyitja szerkesztésre a korábban elmentett képet. Ezután végigmegy az előrejelzéseken, lekéri a határolókereteket, és a 0 és 1 közötti határolókeret-értékekkel kiszámítja a jobb alsó koordinátát. Ezeket ezután a kép megfelelő méretével megszorozva képpont-koordinátákká alakítja. Például, ha a bal oldali érték 0,5 egy 600 képpont széles képen, akkor ez 300-ra alakul (0,5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Futtassa az alkalmazást úgy, hogy a kamera egy polcon lévő készletre mutasson. A VS Code Intézőjében megjelenik a `image.jpg` fájl, és kijelölve megtekintheti rajta a határolókereteket.

    ![4 paradicsompürés konzerv, mindegyik körül határolókerettel](../../../../../translated_images/hu/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Készletszámlálás

A fent látható képen a határolókeretek kissé átfedik egymást. Ha ez az átfedés sokkal nagyobb lenne, akkor a határolókeretek ugyanazt az objektumot jelezhetnék. Az objektumok helyes megszámlálásához figyelmen kívül kell hagynia a jelentősen átfedő kereteket.

### Feladat – készletszámlálás az átfedések figyelmen kívül hagyásával

1. A Pip [Shapely](https://pypi.org/project/Shapely/) csomag használható a metszet kiszámítására. Raspberry Pi használata esetén először telepítenie kell egy függőségi könyvtárat:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Telepítse a Shapely Pip-csomagot:

    ```sh
    pip3 install shapely
    ```

    Ha virtuális IoT-eszközt használ, ne felejtse el ezt az aktivált virtuális környezeten belül futtatni.

1. Adja hozzá a következő importutasítást a `app.py` fájl elejéhez:

    ```python
    from shapely.geometry import Polygon
    ```

    Ez importálja az átfedés kiszámításához szükséges sokszögek létrehozásához szükséges kódot.

1. A határolókereteket rajzoló kód elé illessze be a következő kódot:

    ```python
    overlap_threshold = 0.20
    ```

    Ez határozza meg az engedélyezett átfedés mértékét százalékban, amely felett a határolókereteket ugyanannak az objektumnak tekintjük. A 0.20 érték 20%-os átfedést jelent.

1. Az átfedés Shapely segítségével történő kiszámításához a határolókereteket Shapely-sokszögekké kell alakítani. Adja hozzá a következő függvényt:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Ez az előrejelzés határolókeretéből sokszöget hoz létre.

1. Az egymást átfedő objektumok eltávolításának logikája összehasonlítja az összes határolókeretet, és ha valamelyik előrejelzéspár határolókerete az előre meghatározott értéknél jobban átfedi egymást, törli az egyik előrejelzést. Az összes előrejelzés összehasonlításához az 1. előrejelzést összehasonlítja a 2.-kal, a 3.-kal, a 4.-kel és így tovább, majd a 2.-at a 3.-kal, a 4.-kel és így tovább. Ezt a következő kód végzi:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Az átfedést a Shapely `Polygon.intersection` metódusával számítjuk ki, amely egy, az átfedést lefedő sokszöget ad vissza. Ezután ennek a sokszögnek a területét számítjuk ki. Ez az átfedési küszöb nem abszolút érték, hanem a határolókeret százalékában kell megadni, ezért megkeressük a legkisebb határolókeretet, és az átfedési küszöb alapján kiszámítjuk, mekkora lehet az átfedő terület úgy, hogy ne lépje túl a legkisebb határolókeretre vonatkozó átfedési százalékot. Ha az átfedés ezt meghaladja, az előrejelzést törlésre jelöljük.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Futtassa az alkalmazást úgy, hogy a kamera egy polcon lévő készletre mutasson. A kimenet jelzi, hány olyan határolókeret van, amely nem fedi át a másikat a küszöbértéknél nagyobb mértékben. Próbálja módosítani a `overlap_threshold` értéket, hogy lássa, mely előrejelzéseket hagyja figyelmen kívül a rendszer.

> 💁 Ezt a kódot megtalálja a [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) vagy a [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) mappában.

😀 Sikeresen elkészítette a készletszámláló programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
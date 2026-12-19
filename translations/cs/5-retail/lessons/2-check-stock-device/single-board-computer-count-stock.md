# Počítání zásob ze zařízení IoT – virtuální hardware IoT a Raspberry Pi

K počítání zásob na obrázku lze použít kombinaci predikcí a jejich ohraničujících rámečků

## Zobrazení ohraničujících rámečků

Jako užitečný krok při ladění můžete ohraničující rámečky nejen vypsat, ale také je vykreslit na obrázek uložený na disk při pořízení snímku.

### Úkol – vypsání ohraničujících rámečků

1. Ujistěte se, že je `stock-counter` projekt otevřený ve VS Code a že je aktivované virtuální prostředí, pokud používáte virtuální zařízení IoT.

1. Změňte `print` příkaz v `for` cyklu na následující, abyste vypsali ohraničující rámečky do konzole:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Spusťte aplikaci a namiřte kameru na zboží na polici. Ohraničující rámečky se vypíšou do konzole. Hodnoty levé strany, horní strany, šířky a výšky budou v rozsahu 0–1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Úkol – vykreslení ohraničujících rámečků na obrázku

1. Balíček Pip [Pillow](https://pypi.org/project/Pillow/) lze použít ke kreslení do obrázků. Nainstalujte jej pomocí následujícího příkazu:

    ```sh
    pip3 install pillow
    ```

    Pokud používáte virtuální zařízení IoT, nezapomeňte tento příkaz spustit v aktivovaném virtuálním prostředí.

1. Na začátek souboru `app.py` přidejte následující příkaz import:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Tím se naimportuje kód potřebný k úpravě obrázku.

1. Na konec souboru `app.py` přidejte následující kód:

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

    Tento kód otevře dříve uložený obrázek k úpravám. Poté prochází predikce, získává ohraničující rámečky a pomocí hodnot rámečku v rozsahu 0–1 vypočítává souřadnice pravého dolního rohu. Ty se pak převedou na souřadnice obrázku vynásobením příslušným rozměrem obrázku. Například pokud by hodnota levé strany byla 0.5 a obrázek měl šířku 600 pixelů, převedla by se na 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Spusťte aplikaci a namiřte kameru na zboží na polici. V průzkumníku VS Code uvidíte soubor `image.jpg` a budete ho moct vybrat a zobrazit si ohraničující rámečky.

    ![4 plechovky rajčatového protlaku, každá s ohraničujícím rámečkem](../../../../../translated_images/cs/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Počítání zásob

Na obrázku výše se ohraničující rámečky mírně překrývají. Pokud by se překrývaly mnohem více, mohly by označovat tentýž objekt. Aby se objekty spočítaly správně, je třeba ignorovat rámečky, které se výrazně překrývají.

### Úkol – počítání zásob bez překrývajících se rámečků

1. Balíček Pip [Shapely](https://pypi.org/project/Shapely/) lze použít k výpočtu průniku. Pokud používáte Raspberry Pi, nejprve budete muset nainstalovat závislou knihovnu:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Nainstalujte balíček Shapely pro Pip:

    ```sh
    pip3 install shapely
    ```

    Pokud používáte virtuální zařízení IoT, nezapomeňte tento příkaz spustit v aktivovaném virtuálním prostředí.

1. Na začátek souboru `app.py` přidejte následující příkaz import:

    ```python
    from shapely.geometry import Polygon
    ```

    Tím se naimportuje kód potřebný k vytváření polygonů pro výpočet překryvu.

1. Nad kód, který vykresluje ohraničující rámečky, přidejte následující kód:

    ```python
    overlap_threshold = 0.20
    ```

    Tím se určí povolená míra překryvu, při jejímž překročení se ohraničující rámečky považují za označení téhož objektu. Hodnota 0.20 odpovídá překryvu 20 %.

1. Aby bylo možné vypočítat překryv pomocí Shapely, je třeba převést ohraničující rámečky na polygony Shapely. Přidejte následující funkci:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Tím se vytvoří polygon z ohraničujícího rámečku predikce.

1. Logika odstraňování překrývajících se objektů spočívá v porovnání všech ohraničujících rámečků. Pokud se rámečky některé dvojice predikcí překrývají více, než dovoluje prahová hodnota, jedna z predikcí se odstraní. Při porovnávání všech predikcí porovnáte predikci 1 s predikcemi 2, 3, 4 atd., potom predikci 2 s predikcemi 3, 4 atd. Následující kód to provede:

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

    Překryv se vypočítá pomocí metody Shapely `Polygon.intersection` která vrací polygon představující překryv. Z tohoto polygonu se pak vypočítá plocha. Prahová hodnota překryvu není absolutní hodnota, ale musí představovat procento ohraničujícího rámečku. Proto se najde nejmenší ohraničující rámeček a pomocí prahové hodnoty překryvu se vypočítá plocha, kterou překryv nesmí překročit, aby nebyla překročena povolená procentní míra překryvu nejmenšího rámečku. Pokud je tato hodnota překročena, predikce se označí k odstranění.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Spusťte aplikaci a namiřte kameru na zboží na polici. Výstup zobrazí počet ohraničujících rámečků, které se nepřekrývají více, než dovoluje prahová hodnota. Zkuste upravit hodnotu `overlap_threshold` a sledujte, které predikce budou ignorovány.

> 💁 Tento kód najdete ve složce [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) nebo [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Váš program na počítání zásob funguje!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
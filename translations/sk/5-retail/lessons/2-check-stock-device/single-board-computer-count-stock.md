# Počítanie zásob zo zariadenia IoT – virtuálny hardvér IoT a Raspberry Pi

Kombináciu predikcií a ich ohraničujúcich rámčekov možno použiť na počítanie zásob na obrázku

## Zobrazenie ohraničujúcich rámčekov

Ako užitočný krok pri ladení môžete ohraničujúce rámčeky nielen vypísať, ale aj vykresliť na obrázok uložený na disk pri jeho zachytení.

### Úloha – vypíšte ohraničujúce rámčeky

1. Uistite sa, že je `stock-counter` projekt otvorený vo VS Code a že je aktivované virtuálne prostredie, ak používate virtuálne zariadenie IoT.

1. Zmeňte `print` príkaz v cykle `for` na nasledujúci, aby sa ohraničujúce rámčeky vypísali do konzoly:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Spustite aplikáciu s kamerou namierenou na zásoby na polici. Ohraničujúce rámčeky sa vypíšu do konzoly s hodnotami ľavého a horného okraja, šírky a výšky v rozsahu 0 až 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Úloha – vykreslite ohraničujúce rámčeky na obrázok

1. Balík Pip [Pillow](https://pypi.org/project/Pillow/) možno použiť na kreslenie do obrázkov. Nainštalujte ho pomocou nasledujúceho príkazu:

    ```sh
    pip3 install pillow
    ```

    Ak používate virtuálne zariadenie IoT, nezabudnite tento príkaz spustiť v aktivovanom virtuálnom prostredí.

1. Na začiatok súboru pridajte nasledujúci príkaz importu `app.py` :

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Týmto sa importuje kód potrebný na úpravu obrázka.

1. Na koniec súboru pridajte nasledujúci kód `app.py` :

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

    Tento kód otvorí na úpravy obrázok, ktorý bol uložený predtým. Potom prechádza predikcie, získava ohraničujúce rámčeky a pomocou ich hodnôt v rozsahu 0 až 1 vypočíta súradnicu pravého dolného rohu. Následne sa tieto hodnoty prevedú na súradnice obrázka vynásobením príslušným rozmerom obrázka. Napríklad, ak by hodnota ľavého okraja bola 0,5 a obrázok by mal šírku 600 pixelov, výsledkom by bolo 300 (0,5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Spustite aplikáciu s kamerou namierenou na zásoby na polici. V prieskumníkovi VS Code uvidíte súbor `image.jpg` a výberom si ho budete môcť zobraziť aj s ohraničujúcimi rámčekmi.

    ![4 konzervy paradajkového pretlaku, každá s vlastným ohraničujúcim rámčekom](../../../../../translated_images/sk/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Počítanie zásob

Na obrázku vyššie sa ohraničujúce rámčeky trochu prekrývajú. Ak by bolo toto prekrytie oveľa väčšie, rámčeky by mohli označovať ten istý objekt. Aby ste objekty spočítali správne, musíte ignorovať rámčeky s výrazným prekrytím.

### Úloha – počítajte zásoby a ignorujte prekrytie

1. Balík Pip [Shapely](https://pypi.org/project/Shapely/) možno použiť na výpočet prieniku. Ak používate Raspberry Pi, najskôr bude potrebné nainštalovať závislú knižnicu:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Nainštalujte balík Shapely pomocou Pip:

    ```sh
    pip3 install shapely
    ```

    Ak používate virtuálne zariadenie IoT, nezabudnite tento príkaz spustiť v aktivovanom virtuálnom prostredí.

1. Na začiatok súboru pridajte nasledujúci príkaz importu `app.py` :

    ```python
    from shapely.geometry import Polygon
    ```

    Týmto sa importuje kód potrebný na vytváranie polygónov na výpočet prekrytia.

1. Nad kód, ktorý vykresľuje ohraničujúce rámčeky, pridajte nasledujúci kód:

    ```python
    overlap_threshold = 0.20
    ```

    Týmto sa určuje povolená miera prekrytia, pri ktorej sa ohraničujúce rámčeky ešte nepovažujú za ten istý objekt. Hodnota 0,20 predstavuje 20 % prekrytie.

1. Ak chcete pomocou Shapely vypočítať prekrytie, ohraničujúce rámčeky treba previesť na polygóny Shapely. Pridajte nasledujúcu funkciu:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Táto funkcia vytvorí polygón podľa ohraničujúceho rámčeka predikcie.

1. Logika odstraňovania prekrývajúcich sa objektov porovnáva všetky ohraničujúce rámčeky. Ak sa rámčeky niektorej dvojice predikcií prekrývajú viac, než povoľuje prahová hodnota, jedna z predikcií sa odstráni. Pri porovnávaní všetkých predikcií porovnáte predikciu 1 s predikciami 2, 3, 4 atď., potom predikciu 2 s predikciami 3, 4 atď. Nasledujúci kód to vykoná:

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

    Prekrytie sa vypočíta pomocou metódy Shapely `Polygon.intersection` ktorá vráti polygón predstavujúci prekrytie. Z tohto polygónu sa následne vypočíta plocha. Prahová hodnota prekrytia nie je absolútna hodnota, ale musí predstavovať percento plochy ohraničujúceho rámčeka. Preto sa nájde najmenší ohraničujúci rámček a pomocou prahovej hodnoty prekrytia sa vypočíta maximálna plocha prekrytia, ktorá neprekročí povolený percentuálny podiel najmenšieho rámčeka. Ak prekrytie túto hodnotu prekročí, predikcia sa označí na odstránenie.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Spustite aplikáciu s kamerou namierenou na zásoby na polici. Výstup zobrazí počet ohraničujúcich rámčekov bez prekrytí, ktoré prekračujú prahovú hodnotu. Skúste upraviť hodnotu `overlap_threshold` a sledujte, ktoré predikcie sa ignorujú.

> 💁 Tento kód nájdete v priečinku [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) alebo [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Váš program na počítanie zásob úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
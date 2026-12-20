# Atsargų skaičiavimas iš jūsų IoT įrenginio – virtualioji IoT aparatinė įranga ir Raspberry Pi

Prognozes ir jų aprėžiamuosius langelius galima naudoti atsargoms paveikslėlyje suskaičiuoti

## Rodyti aprėžiamuosius langelius

Kaip naudingą derinimo veiksmą galite ne tik išspausdinti aprėžiamuosius langelius, bet ir nubrėžti juos diske išsaugotame paveikslėlyje, kuris buvo sukurtas užfiksavus vaizdą.

### Užduotis – išspausdinti aprėžiamuosius langelius

1. Įsitikinkite, kad `stock-counter` projektas atidarytas VS Code, o virtualioji aplinka aktyvinta, jei naudojate virtualų IoT įrenginį.

1. Pakeiskite `print` instrukciją cikle `for` taip, kad aprėžiamieji langeliai būtų išspausdinti į konsolę:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Paleiskite programą, nukreipę kamerą į lentynoje esančias atsargas. Aprėžiamieji langeliai bus išspausdinti į konsolę, o kairės, viršaus, pločio ir aukščio reikšmės bus nuo 0 iki 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Užduotis – nubrėžti aprėžiamuosius langelius paveikslėlyje

1. Pip paketą [Pillow](https://pypi.org/project/Pillow/) galima naudoti piešiant paveikslėliuose. Įdiekite jį šia komanda:

    ```sh
    pip3 install pillow
    ```

    Jei naudojate virtualų IoT įrenginį, būtinai vykdykite šią komandą aktyvintoje virtualiojoje aplinkoje.

1. Failo viršuje pridėkite šią importavimo instrukciją `app.py` :

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Taip importuojamas kodas, reikalingas paveikslėliui redaguoti.

1. Failo pabaigoje pridėkite šį kodą `app.py` :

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

    Šis kodas atidaro anksčiau išsaugotą paveikslėlį ir paruošia jį redaguoti. Tada jis pereina per prognozes, gauna aprėžiamuosius langelius ir pagal jų reikšmes nuo 0 iki 1 apskaičiuoja apatinio dešiniojo kampo koordinates. Tada jos paverčiamos paveikslėlio koordinatėmis, padauginus iš atitinkamo paveikslėlio matmens. Pavyzdžiui, jei kairės pusės reikšmė būtų 0,5, o paveikslėlio plotis – 600 pikselių, ji būtų paversta į 300 (0,5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Paleiskite programą, nukreipę kamerą į lentynoje esančias atsargas. Pamatysite `image.jpg` failą VS Code naršyklėje ir galėsite jį pasirinkti, kad pamatytumėte aprėžiamuosius langelius.

    ![4 pomidorų pastos skardinės su aplink kiekvieną nubrėžtais aprėžiamaisiais langeliais](../../../../../translated_images/lt/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Atsargų skaičiavimas

Aukščiau pateiktame paveikslėlyje aprėžiamieji langeliai šiek tiek persidengia. Jei šis persidengimas būtų gerokai didesnis, aprėžiamieji langeliai galėtų žymėti tą patį objektą. Norėdami teisingai suskaičiuoti objektus, turite nepaisyti langelių, kurie labai persidengia.

### Užduotis – skaičiuoti atsargas neįtraukiant persidengimų

1. Pip paketą [Shapely](https://pypi.org/project/Shapely/) galima naudoti sankirtai apskaičiuoti. Jei naudojate Raspberry Pi, pirmiausia turėsite įdiegti bibliotekos priklausomybę:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Įdiekite Pip paketą Shapely:

    ```sh
    pip3 install shapely
    ```

    Jei naudojate virtualų IoT įrenginį, būtinai vykdykite šią komandą aktyvintoje virtualiojoje aplinkoje.

1. Failo viršuje pridėkite šią importavimo instrukciją `app.py` :

    ```python
    from shapely.geometry import Polygon
    ```

    Taip importuojamas kodas, reikalingas persidengimui apskaičiuoti skirtų daugiakampių kūrimui.

1. Virš aprėžiamuosius langelius piešiančio kodo pridėkite šį kodą:

    ```python
    overlap_threshold = 0.20
    ```

    Taip apibrėžiama leidžiama persidengimo procentinė dalis, kurią viršijus aprėžiamieji langeliai laikomi žyminčiais tą patį objektą. 0.20 reiškia 20 % persidengimą.

1. Norint apskaičiuoti persidengimą naudojant Shapely, aprėžiamuosius langelius reikia paversti Shapely daugiakampiais. Pridėkite šią funkciją:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Taip sukuriamas daugiakampis pagal prognozės aprėžiamąjį langelį.

1. Persidengiančių objektų pašalinimo logika apima visų aprėžiamųjų langelių palyginimą. Jei kurios nors prognozių poros aprėžiamieji langeliai persidengia daugiau nei nustatyta riba, viena prognozė pašalinama. Norėdami palyginti visas prognozes, palyginkite 1-ąją prognozę su 2-ąja, 3-iąja, 4-ąja ir t. t., tada 2-ąją su 3-iąja, 4-ąja ir t. t. Šis kodas tai atlieka:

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

    Persidengimas apskaičiuojamas naudojant Shapely `Polygon.intersection` metodą, kuris grąžina persidengimą žymintį daugiakampį. Tada pagal šį daugiakampį apskaičiuojamas plotas. Ši persidengimo riba nėra absoliuti reikšmė – ji turi būti nurodyta kaip aprėžiamojo langelio procentinė dalis. Todėl randamas mažiausias aprėžiamasis langelis, o persidengimo riba naudojama apskaičiuoti, kokį plotą gali užimti persidengimas, kad nebūtų viršyta mažiausio aprėžiamojo langelio persidengimo procentinė riba. Jei persidengimas ją viršija, prognozė pažymima kaip šalintina.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Paleiskite programą, nukreipę kamerą į lentynoje esančias atsargas. Rezultatuose bus nurodytas aprėžiamųjų langelių, kurių persidengimas neviršija nustatytos ribos, skaičius. Pabandykite pakeisti `overlap_threshold` reikšmę ir pažiūrėkite, kurios prognozės ignoruojamos.

> 💁 Šį kodą rasite aplanke [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) arba [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Jūsų atsargų skaičiavimo programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
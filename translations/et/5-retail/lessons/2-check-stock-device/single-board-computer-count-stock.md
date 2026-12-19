# Loenda laoseisu oma asjade interneti seadme abil – virtuaalne asjade interneti riistvara ja Raspberry Pi

Ennustusi ja nende piirdekaste kombineerides saab pildil olevaid kaupu loendada

## Kuva piirdekastid

Kasuliku silumisvõttena saad piirdekastid mitte ainult välja printida, vaid ka joonistada need pildile, mis salvestati pildi jäädvustamisel kettale.

### Ülesanne – kuva piirdekastid

1. Veendu, et `stock-counter` projekt oleks VS Code’is avatud ja virtuaalne keskkond aktiveeritud, kui kasutad virtuaalset asjade interneti seadet.

1. Muuda `print` lauset `for` tsüklis nii, et see prindiks piirdekastid konsooli järgmiselt:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Käivita rakendus, suunates kaamera riiulil olevate kaupade poole. Piirdekastid prinditakse konsooli; vasaku ja ülemise serva väärtused ning laius ja kõrgus on vahemikus 0–1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Ülesanne – joonista pildile piirdekastid

1. Pipi paketti [Pillow](https://pypi.org/project/Pillow/) saab kasutada piltidele joonistamiseks. Paigalda see järgmise käsuga:

    ```sh
    pip3 install pillow
    ```

    Kui kasutad virtuaalset asjade interneti seadet, käivita see kindlasti aktiveeritud virtuaalsest keskkonnast.

1. Lisa järgmine import-lause faili `app.py` algusesse:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    See impordib pildi muutmiseks vajaliku koodi.

1. Lisa faili `app.py` lõppu järgmine kood:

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

    See kood avab varem salvestatud pildi muutmiseks. Seejärel käib kood ennustused läbi, hangib piirdekastid ja arvutab nende abil alumise parempoolse koordinaadi, kasutades väärtusi vahemikus 0–1. Seejärel teisendatakse need pildi koordinaatideks, korrutades vastava pildimõõtmega. Näiteks kui 600 piksli laiuse pildi vasaku serva väärtus oleks 0,5, teisendataks see väärtuseks 300 (0,5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Käivita rakendus, suunates kaamera riiulil olevate kaupade poole. Näed VS Code’i failihalduris `image.jpg` faili ja saad selle avada, et näha piirdekaste.

    ![4 tomatipüree purki, iga purgi ümber piirdekast](../../../../../translated_images/et/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Loenda laoseisu

Ülaltoodud pildil kattuvad piirdekastid veidi. Kui kattuvus oleks palju suurem, võiksid piirdekastid tähistada sama objekti. Objektide õigeks loendamiseks tuleb olulise kattuvusega kastid kõrvale jätta.

### Ülesanne – loenda laoseisu kattuvust arvestades

1. Pipi paketti [Shapely](https://pypi.org/project/Shapely/) saab kasutada lõikepindala arvutamiseks. Kui kasutad Raspberry Pi-d, pead esmalt paigaldama teegi sõltuvuse:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Paigalda Pipi pakett Shapely:

    ```sh
    pip3 install shapely
    ```

    Kui kasutad virtuaalset asjade interneti seadet, käivita see kindlasti aktiveeritud virtuaalsest keskkonnast.

1. Lisa järgmine import-lause faili `app.py` algusesse:

    ```python
    from shapely.geometry import Polygon
    ```

    See impordib kattuvuse arvutamiseks hulknurkade loomiseks vajaliku koodi.

1. Lisa piirdekaste joonistava koodi ette järgmine kood:

    ```python
    overlap_threshold = 0.20
    ```

    See määrab lubatud kattuvuse protsendi, millest suurema kattuvuse korral loetakse piirdekastid samaks objektiks. Väärtus 0,20 tähistab 20% kattuvust.

1. Shapely abil kattuvuse arvutamiseks tuleb piirdekastid teisendada Shapely hulknurkadeks. Lisa selleks järgmine funktsioon:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    See loob ennustuse piirdekasti põhjal hulknurga.

1. Kattuvate objektide eemaldamise loogika võrdleb kõiki piirdekaste ja kustutab ühe ennustustest, kui mõne ennustustepaari piirdekastide kattuvus ületab läviväärtuse. Kõigi ennustuste võrdlemiseks võrdle ennustust 1 ennustustega 2, 3, 4 jne, seejärel ennustust 2 ennustustega 3, 4 jne. Järgmine kood teeb seda:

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

    Kattuvus arvutatakse Shapely `Polygon.intersection` meetodiga, mis tagastab kattuvust tähistava hulknurga. Seejärel arvutatakse hulknurga pindala. Kattuvuse läviväärtus pole absoluutväärtus, vaid peab olema piirdekasti protsent. Selleks leitakse väikseim piirdekast ja läviväärtuse abil arvutatakse, kui suur võib kattuvuse pindala olla, et väikseima piirdekasti kattuvuse protsendiline läviväärtus ei ületataks. Kui kattuvus seda ületab, märgitakse ennustus kustutamiseks.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Käivita rakendus, suunates kaamera riiulil olevate kaupade poole. Väljund näitab piirdekastide arvu, jättes kõrvale need, mille kattuvus ületab läviväärtuse. Muuda `overlap_threshold` väärtust, et näha, kuidas ennustusi eiratakse.

> 💁 Selle koodi leiad kaustast [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) või [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) kaustast.

😀 Sinu laoseisu loendamise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
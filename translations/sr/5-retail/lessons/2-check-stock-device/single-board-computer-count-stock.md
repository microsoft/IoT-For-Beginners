# Бројање залиха помоћу вашег IoT уређаја — виртуелни IoT хардвер и Raspberry Pi

Комбинација предвиђања и њихових граничних оквира може да се користи за бројање залиха на слици

## Приказ граничних оквира

Као користан корак у отклањању грешака, не само да можете да испишете граничне оквире, већ можете и да их нацртате на слици која је сачувана на диску приликом снимања.

### Задатак — испишите граничне оквире

1. Уверите се да је `stock-counter` пројекат отворен у VS Code-у и да је виртуелно окружење активирано ако користите виртуелни IoT уређај.

1. Измените `print` наредбу у `for` петљи на следећи начин да бисте исписали граничне оквире у конзоли:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Покрените апликацију тако да камера буде усмерена ка залихама на полици. Гранични оквири ће бити исписани у конзоли, са вредностима за леву ивицу, горњу ивицу, ширину и висину у опсегу од 0 до 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Задатак — нацртајте граничне оквире на слици

1. Pip пакет [Pillow](https://pypi.org/project/Pillow/) може да се користи за цртање по сликама. Инсталирајте га следећом наредбом:

    ```sh
    pip3 install pillow
    ```

    Ако користите виртуелни IoT уређај, обавезно покрените ово из активираног виртуелног окружења.

1. Додајте следећу наредбу за увоз на почетак `app.py` датотеке:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Овим се увози код потребан за уређивање слике.

1. Додајте следећи код на крај `app.py` датотеке:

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

    Овај код отвара раније сачувану слику ради уређивања. Затим пролази кроз предвиђања, преузима граничне оквире и израчунава координате доњег десног угла користећи вредности граничног оквира у опсегу од 0 до 1. Те вредности се затим претварају у координате на слици множењем одговарајућом димензијом слике. На пример, ако је вредност леве ивице 0,5 на слици ширине 600 пиксела, добија се 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Покрените апликацију тако да камера буде усмерена ка залихама на полици. У истраживачу VS Code-а видећете `image.jpg` датотеку и моћи ћете да је изаберете да бисте видели граничне оквире.

    ![4 конзерве парадајз-пиреа са граничним оквирима око сваке конзерве](../../../../../translated_images/sr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Бројање залиха

На слици изнад гранични оквири се мало преклапају. Ако би то преклапање било знатно веће, гранични оквири би могли да указују на исти објекат. Да бисте правилно пребројали објекте, потребно је да занемарите оквире који се значајно преклапају.

### Задатак — бројање залиха уз занемаривање преклапања

1. Pip пакет [Shapely](https://pypi.org/project/Shapely/) може да се користи за израчунавање пресека. Ако користите Raspberry Pi, најпре ћете морати да инсталирате зависну библиотеку:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Инсталирајте Pip пакет Shapely:

    ```sh
    pip3 install shapely
    ```

    Ако користите виртуелни IoT уређај, обавезно покрените ово из активираног виртуелног окружења.

1. Додајте следећу наредбу за увоз на почетак `app.py` датотеке:

    ```python
    from shapely.geometry import Polygon
    ```

    Овим се увози код потребан за прављење полигона ради израчунавања преклапања.

1. Изнад кода који црта граничне оквире додајте следећи код:

    ```python
    overlap_threshold = 0.20
    ```

    Овим се дефинише дозвољени проценат преклапања пре него што се гранични оквири сматрају истим објектом. Вредност 0.20 означава преклапање од 20%.

1. Да би се помоћу Shapely-а израчунало преклапање, граничне оквире треба претворити у Shapely полигоне. Додајте следећу функцију да бисте то урадили:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Овим се прави полигон помоћу граничног оквира предвиђања.

1. Логика за уклањање објеката који се преклапају подразумева поређење свих граничних оквира и брисање једног од предвиђања ако се гранични оквири неког пара преклапају више од задате границе. Да бисте упоредили сва предвиђања, упоредите предвиђање 1 са предвиђањима 2, 3, 4 итд., затим предвиђање 2 са предвиђањима 3, 4 итд. Следећи код то ради:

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

    Преклапање се израчунава помоћу методе библиотеке Shapely `Polygon.intersection` која враћа полигон који представља преклапање. Затим се израчунава површина тог полигона. Ова граница преклапања није апсолутна вредност, већ треба да буде проценат граничног оквира. Зато се проналази најмањи гранични оквир, а затим се помоћу границе преклапања израчунава колика може да буде површина преклапања да не би премашила дозвољени проценат преклапања најмањег граничног оквира. Ако преклапање премаши ту вредност, предвиђање се означава за брисање.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Покрените апликацију тако да камера буде усмерена ка залихама на полици. Излаз ће показати број граничних оквира који се не преклапају више од задате границе. Покушајте да промените вредност `overlap_threshold` да бисте видели која се предвиђања занемарују.

> 💁 Овај код можете да пронађете у фасцикли [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) или [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Успешно сте направили програм за бројање залиха!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
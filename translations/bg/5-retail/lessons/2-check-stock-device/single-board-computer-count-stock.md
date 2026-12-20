# Преброяване на наличностите от вашето IoT устройство – виртуален IoT хардуер и Raspberry Pi

Комбинацията от предсказанията и техните ограничителни рамки може да се използва за преброяване на наличностите в изображение

## Показване на ограничителните рамки

Като полезна стъпка за отстраняване на грешки можете не само да изведете ограничителните рамки, но и да ги начертаете върху изображението, което е записано на диска при заснемането му.

### Задача – извеждане на ограничителните рамки

1. Уверете се, че `stock-counter` проектът е отворен във VS Code и че виртуалната среда е активирана, ако използвате виртуално IoT устройство.

1. Променете `print` оператора в `for` цикъла по следния начин, за да изведете ограничителните рамки в конзолата:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Стартирайте приложението, като насочите камерата към стока на рафт. Ограничителните рамки ще бъдат изведени в конзолата със стойности за лявата и горната координата, ширината и височината в диапазона 0–1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Задача – начертаване на ограничителните рамки върху изображението

1. Пакетът Pip [Pillow](https://pypi.org/project/Pillow/) може да се използва за рисуване върху изображения. Инсталирайте го със следната команда:

    ```sh
    pip3 install pillow
    ```

    Ако използвате виртуално IoT устройство, не забравяйте да изпълните командата в активираната виртуална среда.

1. Добавете следния оператор за импорт в началото на `app.py` файла:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Това импортира необходимия код за редактиране на изображението.

1. Добавете следния код в края на `app.py` файла:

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

    Този код отваря изображението, което е било записано по-рано, за да го редактира. След това обхожда предсказанията, извлича ограничителните рамки и изчислява долната дясна координата, като използва стойностите на рамката в диапазона 0–1. След това те се преобразуват в координати на изображението, като се умножат по съответния размер на изображението. Например, ако стойността за лявата координата е 0.5 в изображение с ширина 600 пиксела, тя ще се преобразува в 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Стартирайте приложението, като насочите камерата към стока на рафт. Ще видите файла `image.jpg` в прозореца на VS Code Explorer и ще можете да го изберете, за да видите ограничителните рамки.

    ![4 кутии доматено пюре с ограничителни рамки около всяка кутия](../../../../../translated_images/bg/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Преброяване на наличностите

В изображението по-горе ограничителните рамки се припокриват леко. Ако припокриването беше много по-голямо, рамките може да указват един и същ обект. За да преброите правилно обектите, трябва да пренебрегнете рамките със значително припокриване.

### Задача – преброяване на наличностите с пренебрегване на припокриването

1. Пакетът Pip [Shapely](https://pypi.org/project/Shapely/) може да се използва за изчисляване на пресечната област. Ако използвате Raspberry Pi, първо ще трябва да инсталирате зависимост на библиотека:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Инсталирайте пакета Shapely Pip:

    ```sh
    pip3 install shapely
    ```

    Ако използвате виртуално IoT устройство, не забравяйте да изпълните командата в активираната виртуална среда.

1. Добавете следния оператор за импорт в началото на `app.py` файла:

    ```python
    from shapely.geometry import Polygon
    ```

    Това импортира необходимия код за създаване на полигони, с които да се изчислява припокриването.

1. Добавете следния код над кода, който чертае ограничителните рамки:

    ```python
    overlap_threshold = 0.20
    ```

    Тук се задава допустимият процент на припокриване, преди ограничителните рамки да се смятат за един и същ обект. 0.20 означава 20% припокриване.

1. За да изчислите припокриването с помощта на Shapely, трябва да преобразувате ограничителните рамки в полигони на Shapely. Добавете следната функция:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Това създава полигон с помощта на ограничителната рамка на дадено предсказание.

1. Логиката за премахване на припокриващи се обекти включва сравняване на всички ограничителни рамки и изтриване на едно от предсказанията, ако някоя двойка рамки се припокрива над зададения праг. За да сравните всички предсказания, сравнявате предсказание 1 с 2, 3, 4 и т.н., след това 2 с 3, 4 и т.н. Следният код прави това:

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

    Припокриването се изчислява с помощта на метода на Shapely `Polygon.intersection` който връща полигон, представляващ припокриването. След това от този полигон се изчислява площта. Прагът на припокриване не е абсолютна стойност — той трябва да бъде процент от ограничителната рамка. Затова се намира най-малката ограничителна рамка и чрез прага на припокриване се изчислява каква може да бъде площта на припокриването, без да се надвиши процентният праг за тази рамка. Ако припокриването надвишава тази стойност, предсказанието се маркира за изтриване.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Стартирайте приложението, като насочите камерата към стока на рафт. Резултатът ще покаже броя на ограничителните рамки, чието припокриване не надвишава зададения праг. Опитайте да промените стойността `overlap_threshold` и вижте кои предсказания ще бъдат пренебрегнати.

> 💁 Можете да намерите този код в папката [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) или [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Успех! Програмата ви за преброяване на наличностите работи!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Подсчёт товаров с помощью устройства IoT — виртуальное оборудование IoT и Raspberry Pi

Предсказания и их ограничивающие рамки можно использовать вместе, чтобы подсчитывать товары на изображении

## Показать ограничивающие рамки

Для отладки можно не только выводить ограничивающие рамки, но и рисовать их на изображении, сохранённом на диск при съёмке.

### Задание — вывести ограничивающие рамки

1. Убедитесь, что `stock-counter` проект открыт в VS Code, а виртуальная среда активирована, если вы используете виртуальное устройство IoT.

1. Измените `print` инструкцию в `for` цикле следующим образом, чтобы выводить ограничивающие рамки в консоль:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Запустите приложение, направив камеру на товары на полке. Ограничивающие рамки будут выведены в консоль; значения left, top, width и height будут находиться в диапазоне от 0 до 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Задание — нарисовать ограничивающие рамки на изображении

1. Пакет Pip [Pillow](https://pypi.org/project/Pillow/) можно использовать для рисования на изображениях. Установите его следующей командой:

    ```sh
    pip3 install pillow
    ```

    Если вы используете виртуальное устройство IoT, обязательно выполните эту команду в активированной виртуальной среде.

1. Добавьте следующую инструкцию импорта в начало `app.py` файла:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Это импортирует код, необходимый для редактирования изображения.

1. Добавьте следующий код в конец `app.py` файла:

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

    Этот код открывает ранее сохранённое изображение для редактирования. Затем он проходит по предсказаниям, получает ограничивающие рамки и вычисляет координаты нижнего правого угла, используя значения ограничивающих рамок в диапазоне от 0 до 1. Затем они преобразуются в координаты изображения умножением на соответствующий размер изображения. Например, если значение left равно 0.5 на изображении шириной 600 пикселей, оно преобразуется в 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Запустите приложение, направив камеру на товары на полке. В проводнике VS Code вы увидите файл `image.jpg` и сможете выбрать его, чтобы просмотреть ограничивающие рамки.

    ![4 банки томатной пасты, каждая обведена ограничивающей рамкой](../../../../../translated_images/ru/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Подсчёт товаров

На изображении выше ограничивающие рамки немного перекрываются. Если бы перекрытие было значительно больше, рамки могли бы указывать на один и тот же объект. Чтобы правильно подсчитать объекты, нужно игнорировать рамки со значительным перекрытием.

### Задание — подсчитать товары, игнорируя перекрытия

1. Пакет Pip [Shapely](https://pypi.org/project/Shapely/) можно использовать для вычисления пересечения. Если вы используете Raspberry Pi, сначала необходимо установить библиотеку-зависимость:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Установите пакет Shapely Pip:

    ```sh
    pip3 install shapely
    ```

    Если вы используете виртуальное устройство IoT, обязательно выполните эту команду в активированной виртуальной среде.

1. Добавьте следующую инструкцию импорта в начало `app.py` файла:

    ```python
    from shapely.geometry import Polygon
    ```

    Это импортирует код, необходимый для создания полигонов и вычисления перекрытий.

1. Добавьте следующий код перед кодом, который рисует ограничивающие рамки:

    ```python
    overlap_threshold = 0.20
    ```

    Здесь задаётся процент перекрытия, при превышении которого ограничивающие рамки считаются относящимися к одному объекту. Значение 0.20 соответствует перекрытию в 20%.

1. Чтобы вычислить перекрытие с помощью Shapely, ограничивающие рамки нужно преобразовать в полигоны Shapely. Добавьте для этого следующую функцию:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Эта функция создаёт полигон на основе ограничивающей рамки предсказания.

1. Чтобы удалить перекрывающиеся объекты, нужно сравнить все ограничивающие рамки и удалить одно из предсказаний, если рамки какой-либо пары перекрываются сильнее порогового значения. Для сравнения всех предсказаний сопоставьте предсказание 1 с предсказаниями 2, 3, 4 и так далее, затем предсказание 2 с предсказаниями 3, 4 и так далее. Следующий код делает это:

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

    Перекрытие вычисляется с помощью метода Shapely `Polygon.intersection` который возвращает полигон области перекрытия. Затем по этому полигону вычисляется площадь. Порог перекрытия задаётся не абсолютным значением, а в процентах от ограничивающей рамки. Поэтому сначала находится самая маленькая ограничивающая рамка, а затем с помощью порогового значения перекрытия вычисляется допустимая площадь перекрытия, не превышающая пороговый процент для этой рамки. Если перекрытие больше этого значения, предсказание помечается для удаления.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Запустите приложение, направив камеру на товары на полке. В результате будет указано количество ограничивающих рамок без перекрытий, превышающих пороговое значение. Попробуйте изменить значение `overlap_threshold` и посмотрите, какие предсказания будут проигнорированы.

> 💁 Этот код можно найти в папке [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) или [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Программа подсчёта товаров успешно создана!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
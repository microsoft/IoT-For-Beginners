# Підрахунок запасів за допомогою пристрою IoT — віртуальне обладнання IoT і Raspberry Pi

Поєднання прогнозів і їхніх обмежувальних рамок можна використовувати для підрахунку запасів на зображенні

## Показ обмежувальних рамок

Для зручності налагодження можна не лише вивести обмежувальні рамки, а й намалювати їх на зображенні, яке було збережено на диску під час знімання.

### Завдання — вивести обмежувальні рамки

1. Переконайтеся, що `stock-counter` проєкт відкрито у VS Code, а віртуальне середовище активовано, якщо ви використовуєте віртуальний пристрій IoT.

1. Змініть `print` оператор `for` циклі на такий, щоб вивести обмежувальні рамки в консоль:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Запустіть застосунок, спрямувавши камеру на товари на полиці. Обмежувальні рамки буде виведено в консоль зі значеннями лівої координати, верхньої координати, ширини та висоти в діапазоні від 0 до 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Завдання — намалювати обмежувальні рамки на зображенні

1. Пакет Pip [Pillow](https://pypi.org/project/Pillow/) можна використовувати для малювання на зображеннях. Установіть його такою командою:

    ```sh
    pip3 install pillow
    ```

    Якщо ви використовуєте віртуальний пристрій IoT, виконайте цю команду в активованому віртуальному середовищі.

1. Додайте такий оператор імпорту на початку `app.py` файлу:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Це імпортує код, потрібний для редагування зображення.

1. Додайте такий код у кінець `app.py` файлу:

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

    Цей код відкриває раніше збережене зображення для редагування. Потім він перебирає прогнози, отримує обмежувальні рамки й обчислює координати нижнього правого кута на основі значень рамки в діапазоні від 0 до 1. Потім їх перетворюють на координати зображення, помноживши на відповідний розмір зображення. Наприклад, якщо значення лівої координати дорівнює 0,5, а ширина зображення становить 600 пікселів, після перетворення отримаємо 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Запустіть застосунок, спрямувавши камеру на товари на полиці. Ви побачите файл `image.jpg` у провіднику VS Code і зможете вибрати його, щоб побачити обмежувальні рамки.

    ![4 бляшанки томатної пасти з обмежувальними рамками навколо кожної](../../../../../translated_images/uk/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Підрахунок запасів

На зображенні вище обмежувальні рамки трохи перекриваються. Якщо перекриття було б набагато більшим, рамки могли б позначати той самий об’єкт. Щоб правильно підрахувати об’єкти, потрібно ігнорувати рамки зі значним перекриттям.

### Завдання — підрахувати запаси, ігноруючи перекриття

1. Пакет Pip [Shapely](https://pypi.org/project/Shapely/) можна використовувати для обчислення перетину. Якщо ви використовуєте Raspberry Pi, спочатку потрібно встановити залежність бібліотеки:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Установіть пакет Shapely для Pip:

    ```sh
    pip3 install shapely
    ```

    Якщо ви використовуєте віртуальний пристрій IoT, виконайте цю команду в активованому віртуальному середовищі.

1. Додайте такий оператор імпорту на початку `app.py` файлу:

    ```python
    from shapely.geometry import Polygon
    ```

    Це імпортує код, потрібний для створення багатокутників і обчислення перекриття.

1. Додайте такий код перед кодом, який малює обмежувальні рамки:

    ```python
    overlap_threshold = 0.20
    ```

    Тут визначається допустимий відсоток перекриття, після якого обмежувальні рамки вважаються позначенням того самого об’єкта. Значення 0.20 означає перекриття на 20%.

1. Щоб обчислити перекриття за допомогою Shapely, обмежувальні рамки потрібно перетворити на багатокутники Shapely. Додайте для цього таку функцію:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Ця функція створює багатокутник на основі обмежувальної рамки прогнозу.

1. Логіка видалення об’єктів, що перекриваються, полягає в порівнянні всіх обмежувальних рамок: якщо рамки будь-якої пари прогнозів перекриваються більше за порогове значення, один із прогнозів видаляється. Щоб порівняти всі прогнози, потрібно порівняти прогноз 1 із прогнозами 2, 3, 4 тощо, а потім прогноз 2 із прогнозами 3, 4 тощо. Це робить такий код:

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

    Перекриття обчислюється за допомогою `Polygon.intersection` методу Shapely, який повертає багатокутник області перекриття. Потім обчислюється площа цього багатокутника. Порогове значення перекриття є не абсолютною величиною, а відсотком від обмежувальної рамки. Тому знаходиться найменша обмежувальна рамка, а порогове значення використовується для обчислення допустимої площі перекриття, яка не перевищуватиме встановлений відсоток від найменшої рамки. Якщо перекриття перевищує це значення, прогноз позначається для видалення.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Запустіть застосунок, спрямувавши камеру на товари на полиці. У результаті буде вказано кількість обмежувальних рамок без перекриття, що перевищує порогове значення. Спробуйте змінити значення `overlap_threshold` і подивіться, які прогнози ігноруються.

> 💁 Цей код можна знайти в папці [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) або [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Програму для підрахунку запасів успішно створено!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
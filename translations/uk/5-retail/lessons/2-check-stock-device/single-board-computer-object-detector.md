# Викликайте детектор об’єктів із пристрою IoT — віртуального IoT-пристрою та Raspberry Pi

Після публікації детектора об’єктів його можна використовувати з пристрою IoT.

## Копіювання проєкту класифікатора зображень

Більша частина детектора запасів така сама, як у класифікатора зображень, створеного на попередньому уроці.

### Завдання — скопіюйте проєкт класифікатора зображень

1. Створіть папку з назвою `stock-counter` або на комп’ютері, якщо ви використовуєте віртуальний IoT-пристрій, або на Raspberry Pi. Якщо ви використовуєте віртуальний IoT-пристрій, обов’язково налаштуйте віртуальне середовище.

1. Налаштуйте апаратне забезпечення камери.

    * Якщо ви використовуєте Raspberry Pi, вам потрібно встановити PiCamera. Також можна закріпити камеру в одному положенні, наприклад, перекинувши кабель через коробку чи банку або прикріпивши камеру до коробки двосторонньою стрічкою.
    * Якщо ви використовуєте віртуальний IoT-пристрій, потрібно встановити CounterFit і CounterFit PyCamera shim. Якщо ви збираєтеся використовувати нерухомі зображення, зробіть кілька знімків, які ваш детектор об’єктів ще не бачив. Якщо ви збираєтеся використовувати вебкамеру, переконайтеся, що вона розташована так, щоб бачити запаси, які ви виявляєте.

1. Повторіть кроки з [уроку 2 проєкту з виробництва](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) щоб отримати зображення з камери.

1. Повторіть кроки з [уроку 2 проєкту з виробництва](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) щоб викликати класифікатор зображень. Більша частина цього коду буде повторно використана для виявлення об’єктів.

## Змініть код із класифікатора на детектор зображень

Код, який ви використовували для класифікації зображень, дуже схожий на код для виявлення об’єктів. Основна відмінність полягає в методі, який викликається в SDK Custom Vision, і результатах виклику.

### Завдання — змініть код із класифікатора на детектор зображень

1. Видаліть три рядки коду, які класифікують зображення та обробляють прогнози:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Видаліть ці три рядки.

1. Додайте такий код, щоб виявляти об’єкти на зображенні:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Цей код викликає `detect_image` метод у предикторі для запуску детектора об’єктів. Потім він збирає всі прогнози з імовірністю вище порогового значення та виводить їх у консоль.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Запустіть цей код: він зробить знімок, надішле його детектору об’єктів і виведе виявлені об’єкти. Якщо ви використовуєте віртуальний IoT-пристрій, переконайтеся, що в CounterFit вибрано відповідне зображення або вебкамера. Якщо ви використовуєте Raspberry Pi, переконайтеся, що камера спрямована на об’єкти на полиці.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Можливо, потрібно змінити `threshold` на відповідне значення для ваших зображень.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/uk/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Цей код можна знайти в папці [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) або в папці [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Ваша програма для підрахунку запасів успішно працює!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
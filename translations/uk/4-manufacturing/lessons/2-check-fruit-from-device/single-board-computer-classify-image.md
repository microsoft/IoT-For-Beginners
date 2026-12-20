# Класифікація зображення — віртуальне обладнання IoT і Raspberry Pi

У цій частині уроку ви надішлете зображення, зроблене камерою, до служби Custom Vision для класифікації.

## Надсилання зображень до Custom Vision

Служба Custom Vision має Python SDK, який можна використовувати для класифікації зображень.

### Завдання — надіслати зображення до Custom Vision

1. Відкрийте папку `fruit-quality-detector` у VS Code. Якщо ви використовуєте віртуальний пристрій IoT, переконайтеся, що в терміналі запущено віртуальне середовище.

1. Python SDK для надсилання зображень до Custom Vision доступний як пакет Pip. Установіть його за допомогою такої команди:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Додайте наведені нижче оператори імпорту на початку `app.py` файлу:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Це підключає кілька модулів із бібліотек Custom Vision: один для автентифікації за допомогою ключа прогнозування, а інший — клас клієнта прогнозування, який може викликати Custom Vision.

1. Додайте наведений нижче код у кінець файлу:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Замініть `<prediction_url>` на URL-адресу, яку ви скопіювали з діалогового вікна *URL-адреса прогнозування* раніше в цьому уроці. Замініть `<prediction key>` на ключ прогнозування, який ви скопіювали з того самого діалогового вікна.

1. URL-адреса прогнозування, надана діалоговим вікном *URL-адреса прогнозування* призначена для безпосереднього виклику кінцевої точки REST. Python SDK використовує частини URL-адреси в різних місцях. Додайте наведений нижче код, щоб розділити цю URL-адресу на потрібні частини:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Цей код розбирає URL-адресу, витягуючи кінцеву точку `https://<location>.api.cognitive.microsoft.com`, ідентифікатор проєкту та назву опублікованої ітерації.

1. Створіть об’єкт прогнозувальника для виконання прогнозування за допомогою такого коду:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Об’єкти `prediction_credentials` обгортають ключ прогнозування. Потім їх використовують для створення об’єкта клієнта прогнозування, прив’язаного до кінцевої точки.

1. Надішліть зображення до Custom Vision за допомогою такого коду:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Цей код повертає зображення на початок, а потім надсилає його клієнту прогнозування.

1. Нарешті, покажіть результати за допомогою такого коду:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Цей код перебере всі повернуті прогнози й покаже їх у терміналі. Повернуті ймовірності — це числа з рухомою комою від 0 до 1, де 0 означає 0% імовірності відповідності зображення тегу, а 1 — 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Запустіть код, спрямувавши камеру на фрукти або відповідний набір зображень; якщо ви використовуєте віртуальне обладнання IoT, фрукти мають бути видимі у вебкамері. Результат з’явиться в консолі:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Ви побачите зроблене зображення та ці значення на вкладці **Прогнози** у Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/uk/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Цей код можна знайти в папці [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) або [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Програму-класифікатор якості фруктів успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
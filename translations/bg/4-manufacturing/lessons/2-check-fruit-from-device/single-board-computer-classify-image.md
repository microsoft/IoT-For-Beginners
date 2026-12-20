# Класифициране на изображение — виртуален IoT хардуер и Raspberry Pi

В тази част от урока ще изпратите заснетото от камерата изображение до услугата Custom Vision, за да го класифицирате.

## Изпращане на изображения до Custom Vision

Услугата Custom Vision разполага с Python SDK, с който можете да класифицирате изображения.

### Задача — изпращане на изображения до Custom Vision

1. Отворете `fruit-quality-detector` папката във VS Code. Ако използвате виртуално IoT устройство, уверете се, че виртуалната среда работи в терминала.

1. Python SDK за изпращане на изображения до Custom Vision се предлага като Pip пакет. Инсталирайте го със следната команда:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Добавете следните инструкции за импортиране в началото на файла `app.py` файла:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Това зарежда няколко модула от библиотеките на Custom Vision: един за удостоверяване с ключа за прогнозиране и друг, който предоставя клас на клиент за прогнозиране, с който може да се извика Custom Vision.

1. Добавете следния код в края на файла:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Заменете `<prediction_url>` с URL адреса, който копирахте от диалоговия прозорец *URL адрес за прогнозиране* по-рано в този урок. Заменете `<prediction key>` с ключа за прогнозиране, който копирахте от същия диалогов прозорец.

1. URL адресът за прогнозиране, предоставен от диалоговия прозорец *URL адрес за прогнозиране* е предназначен за използване при директно извикване на REST крайната точка. Python SDK използва части от URL адреса на различни места. Добавете следния код, за да разделите URL адреса на необходимите части:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Това разделя URL адреса и извлича крайната точка на `https://<location>.api.cognitive.microsoft.com`, идентификатора на проекта и името на публикуваната итерация.

1. Създайте обект за прогнозиране, който да извърши прогнозата, със следния код:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Те `prediction_credentials` обгръщат ключа за прогнозиране. След това се използват за създаване на обект на клиент за прогнозиране, насочен към крайната точка.

1. Изпратете изображението до Custom Vision със следния код:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Това връща изображението в началото, след което го изпраща до клиента за прогнозиране.

1. Накрая покажете резултатите със следния код:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Това ще обходи всички върнати прогнози и ще ги покаже в терминала. Върнатите вероятности са числа с плаваща запетая от 0 до 1, където 0 означава 0% вероятност изображението да съответства на етикета, а 1 — 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Изпълнете кода, като насочите камерата към плодове, подходящ набор от изображения или плодове, които се виждат от уебкамерата, ако използвате виртуален IoT хардуер. Резултатът ще се покаже в конзолата:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Ще видите заснетото изображение и тези стойности в раздела **Прогнози** в Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/bg/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Можете да намерите този код в папката [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) или [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) папка.

😀 Програмата ви за класифициране на качеството на плодовете работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
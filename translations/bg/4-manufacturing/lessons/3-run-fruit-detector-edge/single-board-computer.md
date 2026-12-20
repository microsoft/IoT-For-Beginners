# Класифициране на изображение с помощта на класификатор за изображения, базиран на IoT Edge — виртуален хардуер за IoT и Raspberry Pi

В тази част от урока ще използвате класификатора за изображения, който работи на устройството с IoT Edge.

## Използване на класификатора за IoT Edge

Устройството за IoT може да бъде пренасочено да използва класификатора за изображения на IoT Edge. URL адресът на класификатора за изображения е `http://<IP address or name>/image`, като замените `<IP address or name>` с IP адреса или името на хоста на компютъра, на който работи IoT Edge.

Библиотеката на Python за Custom Vision работи само с модели, хоствани в облака, а не с модели, хоствани на IoT Edge. Това означава, че ще трябва да използвате REST API, за да извикате класификатора.

### Задача — използване на класификатора за IoT Edge

1. Отворете `fruit-quality-detector` проект във VS Code, ако още не е отворен. Ако използвате виртуално IoT устройство, уверете се, че виртуалната среда е активирана.

1. Отворете `app.py` файла и премахнете операторите за импортиране от `azure.cognitiveservices.vision.customvision.prediction` и `msrest.authentication`.

1. Добавете следния импорт в началото на файла:

    ```python
    import requests
    ```

1. Изтрийте целия код след запазването на изображението във файл — от `image_file.write(image.read())` до края на файла.

1. Добавете следния код в края на файла:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Заменете `<URL>` с URL адреса на вашия класификатор.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Стартирайте кода, като насочите камерата си към някакъв плод или подходящ набор от изображения, или към плод, видим в уебкамерата ви, ако използвате виртуален хардуер за IoT. Резултатът ще се покаже в конзолата:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Можете да намерите този код в папката [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) или в папката [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Програмата ви за класифициране на качеството на плодовете работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Классификация изображения с помощью классификатора изображений на основе IoT Edge — виртуальное оборудование IoT и Raspberry Pi

В этой части урока вы будете использовать классификатор изображений, работающий на устройстве IoT Edge.

## Использование классификатора IoT Edge

Устройство IoT можно перенаправить для использования классификатора изображений IoT Edge. URL-адрес классификатора изображений — это `http://<IP address or name>/image`, заменив `<IP address or name>` на IP-адрес или имя хоста компьютера, на котором работает IoT Edge.

Библиотека Python для Custom Vision работает только с моделями, размещёнными в облаке, но не с моделями, размещёнными на IoT Edge. Поэтому для вызова классификатора необходимо использовать REST API.

### Задание — использование классификатора IoT Edge

1. Откройте `fruit-quality-detector` проект в VS Code, если он ещё не открыт. Если вы используете виртуальное устройство IoT, убедитесь, что виртуальная среда активирована.

1. Откройте `app.py` файл и удалите инструкции импорта из `azure.cognitiveservices.vision.customvision.prediction` и `msrest.authentication`.

1. Добавьте следующий импорт в начало файла:

    ```python
    import requests
    ```

1. Удалите весь код после сохранения изображения в файл, начиная с `image_file.write(image.read())` и до конца файла.

1. Добавьте следующий код в конец файла:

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

    Замените `<URL>` на URL-адрес вашего классификатора.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Запустите код, направив камеру на фрукты или подходящий набор изображений либо на фрукты, видимые веб-камере, если вы используете виртуальное оборудование IoT. Результат появится в консоли:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Этот код можно найти в папке [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) или [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Программа классификации качества фруктов успешно работает!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
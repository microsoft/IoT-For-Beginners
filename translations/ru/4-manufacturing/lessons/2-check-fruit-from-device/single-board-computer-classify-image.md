# Классификация изображения — виртуальное оборудование IoT и Raspberry Pi

В этой части урока вы отправите изображение, снятое камерой, в службу Custom Vision для классификации.

## Отправка изображений в Custom Vision

Для классификации изображений в службе Custom Vision можно использовать SDK для Python.

### Задание — отправка изображений в Custom Vision

1. Откройте `fruit-quality-detector` папку в VS Code. Если вы используете виртуальное IoT-устройство, убедитесь, что виртуальная среда запущена в терминале.

1. SDK для Python, позволяющий отправлять изображения в Custom Vision, доступен в виде пакета Pip. Установите его следующей командой:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Добавьте следующие инструкции импорта в начало `app.py` файла:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Это подключает несколько модулей из библиотек Custom Vision: один для аутентификации с помощью ключа прогнозирования, а другой — для предоставления класса клиента прогнозирования, который может вызывать Custom Vision.

1. Добавьте следующий код в конец файла:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Замените `<prediction_url>` на URL, скопированный из диалогового окна *URL прогнозирования* ранее в этом уроке. Замените `<prediction key>` на ключ прогнозирования, скопированный из того же диалогового окна.

1. URL прогнозирования, предоставленный в диалоговом окне *URL прогнозирования* предназначен для прямого вызова конечной точки REST. SDK для Python использует разные части URL в разных местах. Добавьте следующий код, чтобы разделить этот URL на нужные части:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Этот код разделяет URL и извлекает конечную точку `https://<location>.api.cognitive.microsoft.com`, идентификатор проекта и имя опубликованной итерации.

1. Создайте объект для выполнения прогнозирования с помощью следующего кода:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Объекты `prediction_credentials` оборачивают ключ прогнозирования. Затем они используются для создания объекта клиента прогнозирования, указывающего на конечную точку.

1. Отправьте изображение в Custom Vision с помощью следующего кода:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Этот код перематывает изображение в начало, а затем отправляет его клиенту прогнозирования.

1. Наконец, выведите результаты с помощью следующего кода:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Этот код перебирает все возвращённые прогнозы и выводит их в терминал. Возвращаемые вероятности — это числа с плавающей точкой в диапазоне от 0 до 1: 0 означает вероятность совпадения с тегом 0%, а 1 — 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Запустите код, направив камеру на фрукты или подходящий набор изображений либо на фрукты, видимые веб-камере, если вы используете виртуальное IoT-оборудование. Результат появится в консоли:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Вы сможете увидеть снятое изображение и эти значения на вкладке **Прогнозы** в Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ru/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Этот код можно найти в папке [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) или [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) папке.

😀 Программа-классификатор качества фруктов успешно создана!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
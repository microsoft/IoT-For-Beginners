# Вызовите детектор объектов с устройства Интернета вещей — виртуальное устройство Интернета вещей и Raspberry Pi

После публикации детектора объектов его можно использовать с устройства Интернета вещей.

## Скопируйте проект классификатора изображений

Большая часть кода детектора запасов совпадает с кодом классификатора изображений, созданного на предыдущем уроке.

### Задача — скопировать проект классификатора изображений

1. Создайте папку с названием `stock-counter` на компьютере, если вы используете виртуальное устройство Интернета вещей, или на Raspberry Pi. При использовании виртуального устройства Интернета вещей не забудьте настроить виртуальное окружение.

1. Настройте оборудование камеры.

    * Если вы используете Raspberry Pi, установите PiCamera. Также можно закрепить камеру в одном положении — например, повесить кабель на коробку или банку либо прикрепить камеру к коробке двусторонним скотчем.
    * Если вы используете виртуальное устройство Интернета вещей, установите CounterFit и прослойку CounterFit PyCamera. Если вы собираетесь использовать неподвижные изображения, снимите несколько изображений, которые детектор объектов ещё не видел. Если вы собираетесь использовать веб-камеру, расположите её так, чтобы она видела запасы, которые нужно обнаружить.

1. Повторите шаги из [урока 2 проекта по производству](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) для захвата изображений с камеры.

1. Повторите шаги из [урока 2 проекта по производству](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) для вызова классификатора изображений. Большая часть этого кода будет повторно использоваться для обнаружения объектов.

## Измените код классификатора на код детектора изображений

Код для классификации изображений очень похож на код для обнаружения объектов. Основное различие — это метод, вызываемый в SDK Custom Vision, и результаты вызова.

### Задача — изменить код классификатора на код детектора изображений

1. Удалите три строки кода, которые классифицируют изображение и обрабатывают прогнозы:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Удалите эти три строки.

1. Добавьте следующий код для обнаружения объектов на изображении:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Этот код вызывает `detect_image` метод предиктора для запуска детектора объектов. Затем он собирает все прогнозы с вероятностью выше порогового значения и выводит их в консоль.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Запустите этот код: он сделает снимок, отправит его детектору объектов и выведет обнаруженные объекты. Если вы используете виртуальное устройство Интернета вещей, убедитесь, что в CounterFit выбрано подходящее изображение или выбрана веб-камера. Если вы используете Raspberry Pi, направьте камеру на предметы на полке.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Возможно, потребуется изменить значение `threshold` на подходящее для ваших изображений.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ru/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Этот код можно найти в каталоге [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) или [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Программа для подсчёта запасов успешно работает!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
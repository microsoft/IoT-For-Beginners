# Вызовите детектор объектов с устройства IoT — Wio Terminal

После публикации детектора объектов его можно использовать с устройства IoT.

## Копирование проекта классификатора изображений

Большая часть кода детектора товаров совпадает с кодом классификатора изображений, созданного на предыдущем уроке.

### Задание — скопируйте проект классификатора изображений

1. Подключите ArduCam к Wio Terminal, следуя инструкциям из [урока 2 проекта по производству](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Также можно закрепить камеру в одном положении, например, перекинув кабель через коробку или банку либо прикрепив камеру к коробке двусторонним скотчем.

1. Создайте совершенно новый проект для Wio Terminal с помощью PlatformIO. Назовите проект `stock-counter`.

1. Повторите шаги из [урока 2 проекта по производству](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) для получения изображений с камеры.

1. Повторите шаги из [урока 2 проекта по производству](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) для вызова классификатора изображений. Большая часть этого кода будет повторно использоваться для обнаружения объектов.

## Преобразование кода классификатора в код детектора изображений

Код для классификации изображений очень похож на код для обнаружения объектов. Основные различия — URL-адрес, полученный в Custom Vision и вызываемый программой, и результаты вызова.

### Задание — преобразуйте код классификатора в код детектора изображений

1. Добавьте следующую директиву include в начало файла `main.cpp` файл:

    ```cpp
    #include <vector>
    ```

1. Переименуйте `classifyImage` функцию в `detectStock`, изменив и имя функции, и вызов в `buttonPressed` функции.

1. Над `detectStock` функцией объявите пороговое значение, чтобы отфильтровывать обнаружения с низкой вероятностью:

    ```cpp
    const float threshold = 0.3f;
    ```

    В отличие от классификатора изображений, который возвращает только один результат для каждой метки, детектор объектов возвращает несколько результатов, поэтому результаты с низкой вероятностью необходимо отфильтровать.

1. Над `detectStock` функцией объявите функцию для обработки предсказаний:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Она принимает список предсказаний и выводит их в монитор последовательного порта.

1. В `detectStock` , замените содержимое `for` цикла, перебирающего предсказания, следующим кодом:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Этот код перебирает предсказания и сравнивает вероятность с пороговым значением. Все предсказания, вероятность которых выше порогового значения, добавляются в `list` и передаются в `processPredictions` функцию.

1. Загрузите и запустите код. Направьте камеру на товары на полке и нажмите кнопку C. Результат появится в мониторе последовательного порта:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Возможно, потребуется настроить `threshold` на подходящее значение для ваших изображений.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ru/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Этот код можно найти в папке [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Ваша программа подсчёта товаров успешно выполнена!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
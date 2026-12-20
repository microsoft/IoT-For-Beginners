# Викличте детектор об’єктів зі свого пристрою IoT — Wio Terminal

Після публікації детектора об’єктів його можна використовувати з пристрою IoT.

## Скопіюйте проєкт класифікатора зображень

Більша частина детектора запасів така сама, як у класифікатора зображень, який ви створили на попередньому уроці.

### Завдання — скопіюйте проєкт класифікатора зображень

1. Під’єднайте ArduCam до Wio Terminal, виконавши кроки з [уроку 2 проєкту з виробництва](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Також можна зафіксувати камеру в одному положенні, наприклад, перекинувши кабель через коробку чи бляшанку або прикріпивши камеру до коробки двосторонньою стрічкою.

1. Створіть новий проєкт Wio Terminal за допомогою PlatformIO. Назвіть цей проєкт `stock-counter`.

1. Повторіть кроки з [уроку 2 проєкту з виробництва](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) щоб знімати зображення камерою.

1. Повторіть кроки з [уроку 2 проєкту з виробництва](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) щоб викликати класифікатор зображень. Більшу частину цього коду буде повторно використано для виявлення об’єктів.

## Перетворіть код класифікатора на код детектора зображень

Код для класифікації зображень дуже схожий на код для виявлення об’єктів. Основна відмінність — URL-адреса, яку ви отримали в Custom Vision і до якої надсилається запит, а також результати цього запиту.

### Завдання — перетворіть код класифікатора на код детектора зображень

1. Додайте наведену нижче директиву include на початку `main.cpp` файлу:

    ```cpp
    #include <vector>
    ```

1. Перейменуйте `classifyImage` функцію на `detectStock`— і назву функції, і її виклик у `buttonPressed` функції.

1. Над `detectStock` функцією оголосіть порогове значення, щоб відфільтрувати виявлення з низькою ймовірністю:

    ```cpp
    const float threshold = 0.3f;
    ```

    На відміну від класифікатора зображень, який повертає лише один результат для кожного тегу, детектор об’єктів повертає кілька результатів, тому результати з низькою ймовірністю потрібно відфільтрувати.

1. Над `detectStock` функцією оголосіть функцію для обробки прогнозів:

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

    Вона отримує список прогнозів і виводить їх на монітор послідовного порту.

1. У `detectStock` функції замініть вміст `for` циклу, який перебирає прогнози, наведеним нижче кодом:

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

    Цей код перебирає прогнози, порівнюючи ймовірність із пороговим значенням. Усі прогнози з імовірністю, вищою за порогове значення, додаються до `list` і передаються до `processPredictions` функції.

1. Завантажте й запустіть код. Наведіть камеру на предмети на полиці та натисніть кнопку C. Результат з’явиться на моніторі послідовного порту:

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

    > 💁 Можливо, потрібно буде змінити `threshold` на відповідне значення для ваших зображень.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/uk/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Цей код можна знайти в [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) папці.

😀 Програму для підрахунку запасів успішно створено!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
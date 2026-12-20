# Извиквайте детектора на обекти от вашето IoT устройство – Wio Terminal

След като публикувате детектора на обекти, можете да го използвате от вашето IoT устройство.

## Копиране на проекта за класифициране на изображения

По-голямата част от вашия детектор на наличности е същата като класификатора на изображения, който създадохте в предишен урок.

### Задача – копирайте проекта за класифициране на изображения

1. Свържете ArduCam към Wio Terminal, като следвате стъпките от [урок 2 от проекта за производство](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Може също да искате да фиксирате камерата в едно положение, например като окачите кабела над кутия или консерва или като закрепите камерата към кутия с двустранно тиксо.

1. Създайте изцяло нов проект за Wio Terminal с помощта на PlatformIO. Наречете този проект `stock-counter`.

1. Повторете стъпките от [урок 2 от проекта за производство](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) за да заснемате изображения с камерата.

1. Повторете стъпките от [урок 2 от проекта за производство](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) за да извикате класификатора на изображения. По-голямата част от този код ще бъде използвана повторно за откриване на обекти.

## Промяна на кода от класификатор към детектор на изображения

Кодът, който използвахте за класифициране на изображения, много прилича на кода за откриване на обекти. Основната разлика е URL адресът, който извиквате и сте получили от Custom Vision, както и резултатите от извикването.

### Задача – променете кода от класификатор към детектор на изображения

1. Добавете следната директива include в началото на `main.cpp` файла:

    ```cpp
    #include <vector>
    ```

1. Преименувайте `classifyImage` функцията на `detectStock`, както самата функция, така и извикването ѝ във `buttonPressed` функцията.

1. Над `detectStock` функцията декларирайте праг, за да филтрирате откриванията с ниска вероятност:

    ```cpp
    const float threshold = 0.3f;
    ```

    За разлика от класификатора на изображения, който връща само един резултат за всеки етикет, детекторът на обекти връща множество резултати, затова трябва да филтрирате тези с ниска вероятност.

1. Над `detectStock` функцията декларирайте функция за обработка на прогнозите:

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

    Тя приема списък с прогнози и ги отпечатва на серийния монитор.

1. Във `detectStock` функцията заменете съдържанието на `for` цикъла, който обхожда прогнозите, със следното:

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

    Този код обхожда прогнозите, като сравнява вероятността с прага. Всички прогнози с вероятност над прага се добавят към `list` и се предават на `processPredictions` функцията.

1. Качете и стартирайте кода. Насочете камерата към предмети на рафт и натиснете бутона C. Резултатът ще се покаже на серийния монитор:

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

    > 💁 Може да се наложи да зададете подходяща стойност за `threshold` според вашите изображения.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/bg/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Можете да намерите този код в папката [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Програмата ви за броене на наличностите работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
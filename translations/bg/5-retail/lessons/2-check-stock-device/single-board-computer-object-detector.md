# Извикване на детектора за обекти от вашето IoT устройство – виртуален IoT хардуер и Raspberry Pi

След като публикувате детектора за обекти, можете да го използвате от своето IoT устройство.

## Копиране на проекта за класификатор на изображения

По-голямата част от детектора за наличности е същата като при класификатора на изображения, който създадохте в предишен урок.

### Задача – копирайте проекта за класификатор на изображения

1. Създайте папка с име `stock-counter` или на компютъра си, ако използвате виртуално IoT устройство, или на Raspberry Pi. Ако използвате виртуално IoT устройство, не забравяйте да настроите виртуална среда.

1. Настройте хардуера на камерата.

    * Ако използвате Raspberry Pi, ще трябва да монтирате PiCamera. Може също да закрепите камерата на едно място, например като окачите кабела върху кутия или консерва или закрепите камерата към кутия с двустранно тиксо.
    * Ако използвате виртуално IoT устройство, ще трябва да инсталирате CounterFit и CounterFit PyCamera shim. Ако ще използвате неподвижни изображения, заснемете няколко изображения, които детекторът ви за обекти още не е виждал. Ако ще използвате уеб камерата си, уверете се, че е разположена така, че да вижда наличностите, които откривате.

1. Повторете стъпките от [урок 2 от проекта за производство](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) за да заснемете изображения с камерата.

1. Повторете стъпките от [урок 2 от проекта за производство](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) за да извикате класификатора на изображения. По-голямата част от този код ще се използва отново за откриване на обекти.

## Промяна на кода от класификатор към детектор на изображения

Кодът, който използвахте за класифициране на изображения, много прилича на кода за откриване на обекти. Основната разлика е в метода, извикан от Custom Vision SDK, и в резултатите от извикването.

### Задача – променете кода от класификатор към детектор на изображения

1. Изтрийте трите реда код, които класифицират изображението и обработват прогнозите:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Премахнете тези три реда.

1. Добавете следния код, за да откривате обекти в изображението:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Този код извиква `detect_image` метода на предиктора, за да стартира детектора за обекти. След това събира всички прогнози с вероятност над праговата стойност и ги отпечатва в конзолата.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Изпълнете този код, за да заснемете изображение, да го изпратите към детектора за обекти и да отпечатате откритите обекти. Ако използвате виртуално IoT устройство, уверете се, че в CounterFit е избрано подходящо изображение или че е избрана уеб камерата ви. Ако използвате Raspberry Pi, насочете камерата към обекти на рафт.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Може да се наложи да коригирате `threshold` до подходяща стойност за вашите изображения.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/bg/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Можете да намерите този код в [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) или в [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) папката.

😀 Програмата ви за преброяване на наличностите беше успешна!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
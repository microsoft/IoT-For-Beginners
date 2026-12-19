# Позивање детектора објеката са IoT уређаја — виртуелни IoT хардвер и Raspberry Pi

Када објавите детектор објеката, можете да га користите са IoT уређаја.

## Копирање пројекта класификатора слика

Већи део детектора залиха исти је као класификатор слика који сте направили у претходној лекцији.

### Задатак — копирајте пројекат класификатора слика

1. Направите фасциклу под називом `stock-counter` или на рачунару ако користите виртуелни IoT уређај, или на Raspberry Pi рачунару. Ако користите виртуелни IoT уређај, обавезно подесите виртуелно окружење.

1. Подесите хардвер камере.

    * Ако користите Raspberry Pi, мораћете да прикључите PiCamera. Можда ћете желети и да поставите камеру на једно место, на пример, тако што ћете окачити кабл преко кутије или конзерве, или причврстити камеру за кутију двостраном лепљивом траком.
    * Ако користите виртуелни IoT уређај, мораћете да инсталирате CounterFit и CounterFit PyCamera shim. Ако ћете користити статичне слике, снимите неколико слика које ваш детектор објеката још није видео. Ако ћете користити веб-камеру, поставите је тако да види залихе које детектујете.

1. Поновите кораке из [2. лекције производног пројекта](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) да бисте снимили слике камером.

1. Поновите кораке из [2. лекције производног пројекта](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) да бисте позивали класификатор слика. Већи део овог кода поново ће се користити за детекцију објеката.

## Промена кода из класификатора у детектор слика

Код који сте користили за класификацију слика веома је сличан коду за детекцију објеката. Главна разлика је у методу који се позива у пакету Custom Vision SDK и у резултатима позива.

### Задатак — промените код из класификатора у детектор слика

1. Избришите три линије кода којима се класификује слика и обрађују предвиђања:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Уклоните ове три линије.

1. Додајте следећи код за детекцију објеката на слици:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Овај код позива `detect_image` метод над предиктором да би покренуо детектор објеката. Затим прикупља сва предвиђања чија је вероватноћа изнад прага и исписује их у конзолу.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Покрените овај код да бисте снимили слику, послали је детектору објеката и исписали детектоване објекте. Ако користите виртуелни IoT уређај, уверите се да је у CounterFit изабрана одговарајућа слика или да је изабрана ваша веб-камера. Ако користите Raspberry Pi, уверите се да је камера усмерена ка објектима на полици.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Можда ћете морати да подесите `threshold` на одговарајућу вредност за ваше слике.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Овај код можете да пронађете у фасцикли [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) или у фасцикли [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Ваш програм за бројање залиха успешно ради!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
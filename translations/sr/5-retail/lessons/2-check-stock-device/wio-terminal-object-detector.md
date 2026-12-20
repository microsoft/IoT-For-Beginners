# Позовите детектор объектов с IoT-уређаја — Wio Terminal

Када објавите детектор объектов, можете да га користите са свог IoT-уређаја.

## Копирање пројекта класификатора слика

Већи део детектора залиха исти је као класификатор слика који сте направили у претходној лекцији.

### Задатак — копирајте пројекат класификатора слика

1. Повежите ArduCam са својим Wio Terminal-ом, пратећи кораке из [2. лекције пројекта за производњу](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Можда ћете желети и да фиксирате камеру у једном положају, на пример, тако што ћете кабл пребацити преко кутије или лименке, или причврстити камеру за кутију двостраном лепљивом траком.

1. Направите потпуно нови пројекат за Wio Terminal помоћу PlatformIO-а. Назовите овај пројекат `stock-counter`.

1. Поновите кораке из [2. лекције пројекта за производњу](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) да бисте снимали слике камером.

1. Поновите кораке из [2. лекције пројекта за производњу](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) да бисте позвали класификатор слика. Већи део овог кода ће се поново користити за откривање објеката.

## Промените код из класификатора у детектор слика

Код који сте користили за класификацију слика веома је сличан коду за откривање објеката. Главна разлика је URL који се позива, а који сте добили из услуге Custom Vision, као и резултати позива.

### Задатак — промените код из класификатора у детектор слика

1. Додајте следећу директиву include на врх `main.cpp` датотеке:

    ```cpp
    #include <vector>
    ```

1. Преименујте `classifyImage` функцију у `detectStock`, како у декларацији функције, тако и у позиву у функцији `buttonPressed` .

1. Изнад `detectStock` декларишите праг за филтрирање детекција са ниском вероватноћом:

    ```cpp
    const float threshold = 0.3f;
    ```

    За разлику од класификатора слика који враћа само један резултат по ознаци, детектор објеката враћа више резултата, па оне са ниском вероватноћом треба филтрирати.

1. Изнад `detectStock` декларишите функцију за обраду предвиђања:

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

    Она узима листу предвиђања и исписује их у серијски монитор.

1. У `detectStock` функцији замените садржај `for` петље која пролази кроз предвиђања следећим:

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

    Ово пролази кроз предвиђања и пореди вероватноћу са прагом. Сва предвиђања чија је вероватноћа већа од прага додају се у `list` и прослеђују `processPredictions` функцији.

1. Отпремите и покрените код. Усмерите камеру ка објектима на полици и притисните дугме C. Излаз ћете видети у серијском монитору:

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

    > 💁 Можда ћете морати да прилагодите `threshold` одговарајућој вредности за своје слике.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Овај код можете пронаћи у фасцикли [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Програм за бројање залиха успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
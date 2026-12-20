# Класификација слике – виртуелни IoT хардвер и Raspberry Pi

У овом делу лекције послаћете слику коју је снимила камера услузи Custom Vision да бисте је класификовали.

## Слање слика у Custom Vision

Услуга Custom Vision има Python SDK који можете да користите за класификацију слика.

### Задатак – слање слика у Custom Vision

1. Отворите фасциклу `fruit-quality-detector` у VS Code-у. Ако користите виртуелни IoT уређај, проверите да ли је виртуелно окружење покренуто у терминалу.

1. Python SDK за слање слика у Custom Vision доступан је као Pip пакет. Инсталирајте га следећом командом:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Додајте следеће наредбе за увоз на почетак датотеке `app.py` :

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Овим се увозе неки модули из библиотека Custom Vision: један за аутентификацију помоћу кључа за предвиђање, а други за обезбеђивање класе клијента за предвиђање која може да позива Custom Vision.

1. Додајте следећи код на крај датотеке:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Замените `<prediction_url>` URL адресом коју сте копирали из дијалога *URL за предвиђање* раније у овој лекцији. Замените `<prediction key>` кључем за предвиђање који сте копирали из истог дијалога.

1. URL за предвиђање који је приказан у дијалогу *URL за предвиђање* предвиђен је за директно позивање REST крајње тачке. Python SDK користи делове URL адресе на различитим местима. Додајте следећи код да бисте издвојили потребне делове ове URL адресе:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Овим се URL дели на делове и издваја крајња тачка за `https://<location>.api.cognitive.microsoft.com`, ID пројекта и назив објављене итерације.

1. Направите објекат за предвиђање помоћу следећег кода:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Класа `prediction_credentials` обмотава кључ за предвиђање. Они се затим користе за креирање објекта клијента за предвиђање који показује на крајњу тачку.

1. Пошаљите слику у Custom Vision помоћу следећег кода:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Ово враћа позицију слике на почетак, а затим је шаље клијенту за предвиђање.

1. На крају, прикажите резултате помоћу следећег кода:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Овим ће се проћи кроз сва враћена предвиђања и приказати их у терминалу. Враћене вероватноће су децимални бројеви у опсегу 0–1, где 0 означава вероватноћу од 0% да се ознака подудара, а 1 вероватноћу од 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Покрените код тако да камера буде усмерена ка неком воћу, одговарајућем скупу слика или воћу видљивом на веб-камери ако користите виртуелни IoT хардвер. Излаз ће се приказати у конзоли:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Видећете снимљену слику и ове вредности на картици **Предвиђања** у услузи Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/sr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Овај код можете пронаћи у фасцикли [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) или [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Програм за класификацију квалитета воћа успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
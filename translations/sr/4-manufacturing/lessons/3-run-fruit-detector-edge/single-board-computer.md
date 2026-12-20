# Класификујте слику помоћу класификатора слика заснованог на IoT Edge-у — виртуелни IoT хардвер и Raspberry Pi

У овом делу лекције користићете класификатор слика који ради на IoT Edge уређају.

## Користите IoT Edge класификатор

IoT уређај може да се преусмери тако да користи IoT Edge класификатор слика. URL класификатора слика је `http://<IP address or name>/image`, замењујући `<IP address or name>` IP адресом или именом хоста рачунара на ком ради IoT Edge.

Python библиотека за Custom Vision ради само са моделима хостованим у облаку, а не са моделима хостованим на IoT Edge-у. То значи да ћете морати да користите REST API за позивање класификатора.

### Задатак — користите IoT Edge класификатор

1. Отворите `fruit-quality-detector` пројекат у VS Code-у ако већ није отворен. Ако користите виртуелни IoT уређај, проверите да ли је виртуелно окружење активирано.

1. Отворите `app.py` датотеку и уклоните изјаве за увоз из `azure.cognitiveservices.vision.customvision.prediction` и `msrest.authentication`.

1. Додајте следећи увоз на почетак датотеке:

    ```python
    import requests
    ```

1. Избришите сав код након што се слика сачува у датотеку, од `image_file.write(image.read())` до краја датотеке.

1. Додајте следећи код на крај датотеке:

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

    Замените `<URL>` URL-ом свог класификатора.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Покрените код тако да камера буде усмерена ка неком воћу или одговарајућем скупу слика, или тако да воће буде видљиво на веб-камери ако користите виртуелни IoT хардвер. Резултат ћете видети у конзоли:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Овај код можете пронаћи у директоријуму [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) или [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) директоријуму.

😀 Програм за класификовање квалитета воћа успешно је завршен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
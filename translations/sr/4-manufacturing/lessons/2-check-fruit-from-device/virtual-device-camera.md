# Снимите слику — виртуелни IoT хардвер

У овом делу лекције додаћете сензор камере свом виртуелном IoT уређају и читаћете слике са њега.

## Хардвер

Виртуелни IoT уређај користиће симулирану камеру која шаље слике из датотека или са ваше веб-камере.

### Додајте камеру у CounterFit

Да бисте користили виртуелну камеру, морате да је додате у апликацију CounterFit

#### Задатак — додајте камеру у CounterFit

Додајте камеру у апликацију CounterFit.

1. Направите нову Python апликацију на рачунару у фасцикли под називом `fruit-quality-detector` са једном датотеком под називом `app.py` и Python виртуелним окружењем, па додајте CounterFit pip пакете.

    > ⚠️ По потреби погледајте [упутства за прављење и подешавање CounterFit Python пројекта у лекцији 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Инсталирајте додатни Pip пакет да бисте инсталирали CounterFit слој који може да комуницира са сензорима камере симулирајући неке од функција пакета [Picamera Pip](https://pypi.org/project/picamera/). Обавезно га инсталирајте у терминалу у ком је активирано виртуелно окружење.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Уверите се да је веб-апликација CounterFit покренута

1. Направите камеру:

    1. У оквиру *Креирај сензор* у окну *Сензори* отворите падајући мени поља *Тип сензора* и изаберите *Камера*.

    1. Подесите *Назив* на `Picamera`

    1. Изаберите дугме **Додај** да бисте направили камеру

    ![Подешавања камере](../../../../../translated_images/sr/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Камера ће бити направљена и приказана на листи сензора.

    ![Направљена камера](../../../../../translated_images/sr/counterfit-camera.001ec52194c8ee5d.webp)

## Програмирајте камеру

Виртуелни IoT уређај сада може да се програмира за коришћење виртуелне камере.

### Задатак — програмирајте камеру

Програмирајте уређај.

1. Уверите се да је апликација `fruit-quality-detector` отворена у VS Code-у

1. Отворите датотеку `app.py` датотеку

1. Додајте следећи код на почетак датотеке `app.py` да бисте повезали апликацију са CounterFit-ом:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Додајте следећи код у датотеку `app.py` датотеку:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Овај код увози неке потребне библиотеке, укључујући `PiCamera` класу из библиотеке counterfit_shims_picamera библиотеке.

1. Додајте следећи код испод овога да бисте иницијализовали камеру:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Овај код прави PiCamera објекат и подешава резолуцију на 640x480. Иако су подржане и веће резолуције, класификатор слика ради са много мањим сликама (227x227) тако да нема потребе за снимањем и слањем већих слика.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Додајте следећи код испод овога да бисте снимили слику као бинарне податке:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Овај код прави објекат `BytesIO` за чување бинарних података. Слика се чита са камере као JPEG датотека и чува у овом објекту. Објекат има показивач позиције који означава тренутно место у подацима, тако да се, по потреби, нови подаци могу записати на крај. Зато ова линија `image.seek(0)` враћа показивач на почетак, како би сви подаци могли да се прочитају касније.

1. Испод овога додајте следећи код да бисте сачували слику у датотеку:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Овај код отвара датотеку под називом `image.jpg` за уписивање, а затим чита све податке из објекта `BytesIO` и уписује их у датотеку.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Подесите слику коју ће камера у CounterFit-у снимати. Можете да подесите *Извор* на *Датотека*, и затим отпремите датотеку слике, или да подесите *Извор* на *Веб-камера*, па ће се слике снимати вашом веб-камером. Обавезно изаберите дугме **Подеси** након што изаберете слику или веб-камеру.

    ![CounterFit са датотеком постављеном као извором слике и веб-камером која у прегледу приказује особу која држи банану](../../../../../translated_images/sr/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Слика ће бити снимљена и сачувана као `image.jpg` у тренутној фасцикли. Ову датотеку ћете видети у прегледачу VS Code-а. Изаберите датотеку да бисте погледали слику. Ако је потребно да је ротирате, измените линију `camera.rotation = 0` по потреби и снимите још једну слику.

> 💁 Овај код можете пронаћи у фасцикли [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Програм за камеру је успешно направљен!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
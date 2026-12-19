# Снимање слике – Raspberry Pi

У овом делу лекције додаћете сензор камере на Raspberry Pi и читаћете слике са њега.

## Хардвер

За Raspberry Pi је потребна камера.

Камера коју ћете користити је [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Ова камера је дизајнирана за рад са Raspberry Pi и повезује се преко наменског конектора на Pi-ју.

> 💁 Ова камера користи [Camera Serial Interface, протокол организације Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), познат као MIPI-CSI. То је наменски протокол за слање слика

## Повежите камеру

Камера се може повезати са Raspberry Pi-јем помоћу пљоснатог кабла.

### Задатак — повежите камеру

![Raspberry Pi камера](../../../../../translated_images/sr/pi-camera-module.4278753c31bd6e75.webp)

1. Искључите Pi.

1. Повежите пљоснати кабл који сте добили уз камеру са камером. Да бисте то урадили, нежно повуците црну пластичну копчу на држачу да се мало извуче, па уметните кабл у прикључак тако да плава страна буде окренута од сочива, а металне контактне траке ка сочиву. Када га уметнете до краја, вратите црну пластичну копчу на место.

    Анимацију која приказује како се отвара копча и убацује кабл можете пронаћи у документацији [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Пљоснати кабл уметнут у модул камере](../../../../../translated_images/sr/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Уклоните Grove Base Hat са Pi-ја.

1. Провуците пљоснати кабл кроз отвор за камеру на Grove Base Hat-у. Уверите се да је плава страна кабла окренута ка аналогним портовима означеним са **A0**, **A1** итд.

    ![Пљоснати кабл провучен кроз Grove Base Hat](../../../../../translated_images/sr/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Уметните пљоснати кабл у порт за камеру на Pi-ју. Поново подигните црну пластичну копчу, уметните кабл, па вратите копчу на место. Плава страна кабла треба да буде окренута ка USB и Ethernet портовима.

    ![Пљоснати кабл повезан са прикључком за камеру на Pi-ју](../../../../../translated_images/sr/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Поново поставите Grove Base Hat

## Програмирајте камеру

Сада се Raspberry Pi може програмирати тако да користи камеру помоћу библиотеке [PiCamera](https://pypi.org/project/picamera/) за Python.

### Задатак — омогућите режим застареле камере

Нажалост, са издањем Raspberry Pi OS Bullseye променио се софтвер за камеру који је долазио уз оперативни систем, што значи да PiCamera подразумевано више не ради. Припрема се замена под називом PiCamera2, али још увек није спремна за употребу.

За сада можете да поставите Pi у режим застареле камере како би PiCamera радила. Прикључак за камеру је такође подразумевано онемогућен, али укључивањем софтвера за застарелу камеру прикључак се аутоматски омогућава.

1. Укључите Pi и сачекајте да се покрене

1. Покрените VS Code директно на Pi-ју или се повежите помоћу проширења Remote SSH.

1. Покрените следеће команде у терминалу:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Овим ћете променити поставку да бисте омогућили софтвер за застарелу камеру, а затим поново покренути Pi да би промена ступила на снагу.

1. Сачекајте да се Pi поново покрене, па поново покрените VS Code.

### Задатак — програмирајте камеру

Програмирајте уређај.

1. У терминалу направите нову фасциклу у `pi` корисничком почетном директоријуму под називом `fruit-quality-detector`. Направите датотеку у овој фасцикли под називом `app.py`.

1. Отворите ову фасциклу у VS Code-у

1. За рад са камером можете да користите Python библиотеку PiCamera. Инсталирајте Pip пакет помоћу следеће команде:

    ```sh
    pip3 install picamera
    ```

1. Додајте следећи код у своју `app.py` датотеку:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Овај код увози неколико потребних библиотека, укључујући библиотеку `PiCamera` .

1. Испод тога додајте следећи код да бисте иницијализовали камеру:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Овај код прави PiCamera објекат и поставља резолуцију на 640x480. Подржане су и веће резолуције (до 3280x2464), али класификатор слика ради са много мањим сликама (227x227) тако да нема потребе за снимањем и слањем већих слика.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/sr/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Камери је потребно неколико секунди да се покрене, па зато `time.sleep(2)`

1. Испод тога додајте следећи код да бисте снимили слику као бинарне податке:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Овај код прави објекат `BytesIO` за чување бинарних података. Слика се чита са камере као JPEG датотека и чува у овом објекту. Објекат има показивач позиције који бележи где се налази у подацима, тако да се по потреби може уписивати још података на крај. Зато `image.seek(0)` линија враћа ову позицију на почетак како би се сви подаци касније могли прочитати.

1. Испод тога додајте следеће да бисте сачували слику у датотеку:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Овај код отвара датотеку под називом `image.jpg` за упис, затим чита све податке из `BytesIO` објекта и уписује их у датотеку.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Усмерите камеру ка нечему и покрените овај код.

1. Слика ће бити снимљена и сачувана као `image.jpg` у тренутној фасцикли. Ову датотеку ћете видети у прегледачу у VS Code-у. Изаберите датотеку да бисте видели слику. Ако је треба ротирати, по потреби измените `camera.rotation = 0` линију и снимите још једну слику.

> 💁 Овај код можете пронаћи у фасцикли [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Успешно сте направили програм за камеру!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
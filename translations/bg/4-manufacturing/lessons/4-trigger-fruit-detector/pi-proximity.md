# Откриване на близост — Raspberry Pi

В тази част на урока ще добавите сензор за близост към своя Raspberry Pi и ще измервате разстоянието с него.

## Хардуер

Raspberry Pi се нуждае от сензор за близост.

Сензорът, който ще използвате, е [сензор за разстояние Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Този сензор използва лазерен модул за измерване на разстоянието. Обхватът му е от 10 mm до 2000 mm (1 см – 2 м), като измерва доста точно в този диапазон, а разстоянията над 1000 mm се отчитат като 8109 mm.

Лазерният далекомер се намира на гърба на сензора, от страната, противоположна на конектора Grove.

Това е сензор I<sup>2</sup>C.

### Свързване на сензора Time of Flight

Сензорът Grove Time of Flight може да бъде свързан към Raspberry Pi.

#### Задача — свързване на сензора Time of Flight

Свържете сензора Time of Flight.

![Сензор Grove Time of Flight](../../../../../translated_images/bg/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Включете единия край на кабел Grove в гнездото на сензора Time of Flight. Той може да бъде включен само в едната посока.

1. Когато Raspberry Pi е изключен, свържете другия край на кабела Grove към едно от гнездата I<sup>2</sup>C, обозначени с **I<sup>2</sup>C** на Grove Base hat, прикрепен към Pi. Тези гнезда са на долния ред, в края, противоположен на пиновете GPI, и до слота за кабела на камерата.

![Сензорът Grove Time of Flight, свързан към гнездото I²C](../../../../../translated_images/bg/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Програмиране на сензора Time of Flight

Вече можете да програмирате Raspberry Pi да използва свързания сензор Time of Flight.

### Задача — програмиране на сензора Time of Flight

Програмирайте устройството.

1. Включете Pi и изчакайте да се стартира.

1. Отворете `fruit-quality-detector` във VS Code — директно на Pi или чрез разширението Remote SSH.

1. Инсталирайте Pip пакета rpi-vl53l0x — пакет за Python, който взаимодейства със сензор за разстояние Time-of-Flight VL53L0X. Инсталирайте го с тази команда pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Създайте нов файл в този проект, наречен `distance-sensor.py`.

    > 💁 Лесен начин да симулирате няколко IoT устройства е да поставите кода за всяко от тях в отделен Python файл и след това да ги стартирате едновременно.

1. Добавете следния код към този файл:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Това импортира библиотеката за шината Grove I<sup>2</sup>C и библиотека за сензора, който е основната част от хардуера, вграден в сензора Grove Time of Flight.

1. По-долу добавете следния код за достъп до сензора:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Този код декларира сензор за разстояние, използващ шината Grove I<sup>2</sup>C, след което стартира сензора.

1. Накрая добавете безкраен цикъл за отчитане на разстоянията:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Този код изчаква сензорът да подготви стойност за прочитане и след това я отпечатва в конзолата.

1. Стартирайте този код.

    > 💁 Не забравяйте, че този файл се казва `distance-sensor.py`! Не забравяйте да го стартирате чрез Python, а не `app.py`.

1. В конзолата ще се появят измерванията на разстоянието. Поставете предмети близо до сензора и ще видите измереното разстояние:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Далекомерът се намира на гърба на сензора, затова при измерване на разстоянието се уверете, че използвате правилната страна.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/bg/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Можете да намерите този код в папката [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Програмата за сензора за близост работи успешно!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
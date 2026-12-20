# Добавяне на сензор – Wio Terminal

В тази част на урока ще използвате светлинния сензор на Wio Terminal.

## Хардуер

Сензорът за този урок е **светлинен сензор** който използва [фотодиод](https://wikipedia.org/wiki/Photodiode) за преобразуване на светлината в електрически сигнал. Това е аналогов сензор, който изпраща целочислена стойност от 0 до 1 023, показваща относителното количество светлина, но несъответстваща на никоя стандартна мерна единица, като [лукс](https://wikipedia.org/wiki/Lux).

Светлинният сензор е вграден в Wio Terminal и се вижда през прозрачния пластмасов прозорец на гърба.

![Светлинният сензор на гърба на Wio Terminal](../../../../../translated_images/bg/wio-light-sensor.b1f529f3c95f5165.webp)

## Програмиране на светлинния сензор

Вече можете да програмирате устройството да използва вградения светлинен сензор.

### Задача

Програмирайте устройството.

1. Отворете проекта nightlight във VS Code, който създадохте в предишната част на това задание

1. Добавете следния ред в края на `setup` функцията:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Този ред конфигурира изводите, използвани за комуникация с хардуера на сензора.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Изтрийте съдържанието на `loop` функцията.

1. Добавете следния код в вече празната `loop` функция.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Този код чете аналогова стойност от `WIO_LIGHT` извод. Така се отчита стойност от 0 до 1 023 от вградения светлинен сензор. След това тази стойност се изпраща към серийния порт, за да можете да я видите в Serial Monitor, докато този код се изпълнява. `Serial.print` записва текста без нов ред в края, така че всеки ред ще започва с `Light value:` и ще завършва със самата стойност на светлината.

1. Добавете кратко забавяне от една секунда (1 000 ms) в края на `loop` тъй като няма нужда нивото на светлината да се проверява непрекъснато. Забавянето намалява консумацията на енергия от устройството.

    ```cpp
    delay(1000);
    ```

1. Свържете отново Wio Terminal към компютъра си и качете новия код, както направихте преди.

1. Отворете Serial Monitor. Стойностите на светлината ще се извеждат в терминала. Закрийте и открийте светлинния сензор на гърба на Wio Terminal и стойностите ще се променят.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Можете да намерите този код в папката [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) папка.

😀 Успешно добавихте сензор към програмата си за нощна лампа!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
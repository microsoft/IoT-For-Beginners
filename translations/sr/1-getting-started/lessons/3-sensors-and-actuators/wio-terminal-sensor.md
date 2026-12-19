# Додавање сензора — Wio Terminal

У овом делу лекције користићете светлосни сензор на свом уређају Wio Terminal.

## Хардвер

Сензор за ову лекцију је **светлосни сензор** који користи [фотодиоду](https://wikipedia.org/wiki/Photodiode) за претварање светлости у електрични сигнал. Ово је аналогни сензор који шаље целобројну вредност од 0 до 1.023, која означава релативну количину светлости и не одговара ниједној стандардној јединици мере, као што је [лукс](https://wikipedia.org/wiki/Lux).

Светлосни сензор је уграђен у Wio Terminal и видљив је кроз прозирни пластични прозор на задњој страни.

![Светлосни сензор на задњој страни уређаја Wio Terminal](../../../../../translated_images/sr/wio-light-sensor.b1f529f3c95f5165.webp)

## Програмирање светлосног сензора

Уређај се сада може програмирати да користи уграђени светлосни сензор.

### Задатак

Програмирајте уређај.

1. Отворите у VS Code пројекат ноћног светла који сте направили у претходном делу овог задатка

1. Додајте следећи ред на крај `setup` функције:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Овај ред конфигурише пинове који се користе за комуникацију са хардвером сензора.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Избришите садржај `loop` функције.

1. Додајте следећи код у сада празну `loop` функцију.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Овај код очитава аналогну вредност са `WIO_LIGHT` пина. Овим се очитава вредност од 0 до 1.023 са уграђеног светлосног сензора. Та вредност се затим шаље на серијски порт, тако да можете да је видите у серијском монитору док се овај код извршава. `Serial.print` исписује текст без прелома реда на крају, тако да ће сваки ред почињати са `Light value:` и завршавати се стварном вредношћу осветљености.

1. Додајте мало кашњење од једне секунде (1.000 ms) на крају `loop` јер нивое осветљености не треба непрекидно проверавати. Кашњење смањује потрошњу енергије уређаја.

    ```cpp
    delay(1000);
    ```

1. Поново повежите Wio Terminal са рачунаром и отпремите нови код као што сте урадили раније.

1. Повежите серијски монитор. Вредности осветљености биће исписане у терминалу. Покријте и откријте светлосни сензор на задњој страни уређаја Wio Terminal и вредности ће се мењати.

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

> 💁 Овај код можете пронаћи у фасцикли [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Успешно сте додали сензор у програм за ноћно светло!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
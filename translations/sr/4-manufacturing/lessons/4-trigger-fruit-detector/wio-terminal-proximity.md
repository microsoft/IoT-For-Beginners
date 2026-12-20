# Откривање близине — Wio Terminal

У овом делу лекције додаћете сензор близине на свој Wio Terminal и очитаваћете растојање помоћу њега.

## Хардвер

За Wio Terminal је потребан сензор близине.

Сензор који ћете користити је [Grove Time of Flight сензор растојања](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Овај сензор користи ласерски модул за мерење растојања. Има домет од 10 mm до 2000 mm (1 cm – 2 m), а вредности у том опсегу приказује прилично прецизно; за растојања већа од 1000 mm приказује вредност 8109 mm.

Ласерски даљиномер налази се на полеђини сензора, на супротној страни од Grove прикључка.

Ово је I<sup>2</sup>C сензор.

### Повежите time-of-flight сензор

Grove time-of-flight сензор може да се повеже са уређајем Wio Terminal.

#### Задатак — повежите time-of-flight сензор

Повежите time-of-flight сензор.

![Grove time-of-flight сензор](../../../../../translated_images/sr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Уметните један крај Grove кабла у прикључак на time-of-flight сензору. Може да се уметне само на један начин.

1. Док Wio Terminal није повезан са рачунаром или другим извором напајања, повежите други крај Grove кабла са левим Grove прикључком на уређају Wio Terminal, гледајући у екран. То је прикључак најближи дугмету за напајање. Ово је комбиновани дигитални и I<sup>2</sup>C прикључак.

![Grove time-of-flight сензор повезан са левим прикључком](../../../../../translated_images/sr/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Сада можете да повежете Wio Terminal са рачунаром.

## Програмирајте time-of-flight сензор

Сада можете да програмирате Wio Terminal тако да користи повезани time-of-flight сензор.

### Задатак — програмирајте time-of-flight сензор

1. Направите потпуно нови Wio Terminal пројекат помоћу алатке PlatformIO. Назовите овај пројекат `distance-sensor`. Додајте код у функцију `setup` да бисте подесили серијски порт.

1. Додајте зависност од библиотеке за Seeed Grove time-of-flight сензор растојања у пројектну `platformio.ini` датотеку:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. У датотеку `main.cpp`, додајте следеће испод постојећих директива include да бисте декларисали инстанцу класе `Seeed_vl53l0x` за рад са time-of-flight сензором:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Додајте следеће на крај функције `setup` да бисте иницијализовали сензор:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. У функцији `loop` очитајте вредност са сензора:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Овај код иницијализује структуру података у коју ће се очитати подаци, а затим је прослеђује у `PerformSingleRangingMeasurement` методу, у којој ће се попунити измереним растојањем.

1. Испод тога испишите измерено растојање, а затим направите паузу од једне секунде:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Изградите, отпремите и покрените овај код. Помоћу серијског монитора моћи ћете да видите измерена растојања. Поставите предмете близу сензора и видећете измерено растојање:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Даљиномер се налази на полеђини сензора, па приликом мерења растојања обавезно користите исправну страну.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Овај код можете пронаћи у фасцикли [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Успешно сте направили програм за сензор близине!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
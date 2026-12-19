# Обнаружение приближения — Wio Terminal

В этой части урока вы добавите датчик приближения к Wio Terminal и научитесь считывать расстояние с него.

## Оборудование

Для Wio Terminal понадобится датчик приближения.

Датчик, который вы будете использовать, — это [датчик расстояния Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Он использует лазерный дальномер для определения расстояния. Диапазон измерений датчика составляет от 10 до 2000 мм (1 см — 2 м), и в этом диапазоне он показывает довольно точные значения. При расстоянии более 1000 мм он сообщает значение 8109 мм.

Лазерный дальномер находится на обратной стороне датчика, напротив разъёма Grove.

Это датчик I<sup>2</sup>C.

### Подключение датчика Time of Flight

Датчик Grove Time of Flight можно подключить к Wio Terminal.

#### Задание — подключите датчик Time of Flight

Подключите датчик Time of Flight.

![Датчик Grove Time of Flight](../../../../../translated_images/ru/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Вставьте один конец кабеля Grove в разъём датчика Time of Flight. Его можно вставить только одной стороной.

1. Отключив Wio Terminal от компьютера или другого источника питания, подключите другой конец кабеля Grove к левому разъёму Grove на Wio Terminal, если смотреть на экран. Это разъём, ближайший к кнопке питания. Он совмещает цифровой интерфейс и I<sup>2</sup>C-разъём.

![Датчик Grove Time of Flight, подключённый к левому разъёму](../../../../../translated_images/ru/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Теперь можно подключить Wio Terminal к компьютеру.

## Программирование датчика Time of Flight

Теперь Wio Terminal можно запрограммировать для работы с подключённым датчиком Time of Flight.

### Задание — запрограммируйте датчик Time of Flight

1. Создайте новый проект Wio Terminal в PlatformIO. Назовите его `distance-sensor`. Добавьте код в функцию `setup` для настройки последовательного порта.

1. Добавьте зависимость от библиотеки датчика расстояния Seeed Grove Time of Flight в файл `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. В файле `main.cpp`добавьте следующий код после существующих директив include, чтобы объявить экземпляр класса `Seeed_vl53l0x` для работы с датчиком Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Добавьте следующий код в конец функции `setup` для инициализации датчика:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. В функции `loop` считайте значение с датчика:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Этот код инициализирует структуру данных для чтения данных, а затем передаёт её методу `PerformSingleRangingMeasurement` , который заполнит её измеренным расстоянием.

1. Ниже выведите измеренное расстояние, а затем добавьте задержку в 1 секунду:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Соберите, загрузите и запустите этот код. Показания расстояния можно будет увидеть в последовательном мониторе. Разместите рядом с датчиком какие-нибудь предметы — и вы увидите измеренное расстояние:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Дальномер находится на обратной стороне датчика, поэтому при измерении расстояния убедитесь, что используете правильную сторону.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ru/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Этот код можно найти в папке [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Программа для датчика приближения успешно выполнена!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
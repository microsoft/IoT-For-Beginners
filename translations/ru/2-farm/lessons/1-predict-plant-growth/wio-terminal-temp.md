# Измерение температуры — Wio Terminal

В этой части урока вы добавите датчик температуры к Wio Terminal и будете считывать с него значения температуры.

## Оборудование

Для Wio Terminal нужен датчик температуры.

Для этого используется датчик [влажности и температуры DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), объединяющий два датчика в одном корпусе. Это довольно популярное решение: существует множество коммерчески доступных датчиков, измеряющих температуру, влажность, а иногда и атмосферное давление. Компонент датчика температуры — термистор с отрицательным температурным коэффициентом (NTC) — термистор, сопротивление которого уменьшается с повышением температуры.

Это цифровой датчик, поэтому в нём есть встроенный АЦП, формирующий цифровой сигнал с данными о температуре и влажности, который может считывать микроконтроллер.

### Подключение датчика температуры

Датчик температуры Grove можно подключить к цифровому порту Wio Terminal.

#### Задание — подключите датчик температуры

Подключите датчик температуры.

![Датчик температуры Grove](../../../../../translated_images/ru/grove-dht11.07f8eafceee17004.webp)

1. Вставьте один конец кабеля Grove в разъём датчика влажности и температуры. Кабель можно вставить только в одном положении.

1. Отключив Wio Terminal от компьютера или другого источника питания, подключите другой конец кабеля Grove к правому разъёму Grove на Wio Terminal, если смотреть на экран. Это разъём, расположенный дальше всего от кнопки питания.

![Датчик температуры Grove, подключённый к правому разъёму](../../../../../translated_images/ru/wio-temperature-sensor.2934928f38c7f79a.webp)

## Программирование датчика температуры

Теперь Wio Terminal можно запрограммировать для работы с подключённым датчиком температуры.

### Задание — запрограммируйте датчик температуры

Запрограммируйте устройство.

1. Создайте новый проект Wio Terminal с помощью PlatformIO. Назовите проект `temperature-sensor`. Добавьте код в `setup` функцию, чтобы настроить последовательный порт.

    > ⚠️ При необходимости обратитесь к [инструкциям по созданию проекта PlatformIO в проекте 1, уроке 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Добавьте зависимость библиотеки Seeed Grove Humidity and Temperature в файл `platformio.ini` проекта:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ При необходимости обратитесь к [инструкциям по добавлению библиотек в проект PlatformIO в проекте 1, уроке 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Добавьте следующие `#include` директивы в начало файла, под уже имеющимися `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Этот код подключает файлы, необходимые для взаимодействия с датчиком. Заголовочный файл `DHT.h` содержит код самого датчика, а добавление заголовочного файла `SPI.h` гарантирует, что необходимый для работы с датчиком код будет включён при компиляции приложения.

1. Перед`setup` функцией объявите датчик DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Это объявляет экземпляр класса `DHT` для работы с **Ц**ифровым **В**лажности и **Т**емпературы. Он подключён к порту `D0`, правому разъёму Grove на Wio Terminal. Второй параметр указывает коду, какой датчик используется: *DHT11* . Используемая вами библиотека поддерживает и другие варианты этого датчика.

1. В `setup` функции добавьте код для настройки последовательного соединения:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. В конце `setup` функции, после последнего `delay`, добавьте вызов для запуска датчика DHT:

    ```cpp
    dht.begin();
    ```

1. В `loop` функцию добавьте код для считывания показаний датчика и вывода температуры в последовательный порт:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Этот код объявляет пустой массив из двух чисел с плавающей точкой и передаёт его вызову `readTempAndHumidity` для экземпляра `DHT` . Вызов заполняет массив двумя значениями: влажность записывается в элемент с индексом 0 (помните, что в C++ индексация массивов начинается с 0, поэтому элемент с индексом 0 — это «первый» элемент массива), а температура записывается в элемент с индексом 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Соберите и загрузите код на Wio Terminal.

    > ⚠️ При необходимости обратитесь к [инструкциям по созданию проекта PlatformIO в проекте 1, уроке 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. После загрузки отслеживать температуру можно с помощью монитора последовательного порта:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Этот код можно найти в папке [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Программа для датчика температуры успешно создана!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Измерване на температурата – Wio Terminal

В тази част на урока ще добавите температурен сензор към Wio Terminal и ще прочетете температурните му стойности.

## Хардуер

За Wio Terminal е необходим температурен сензор.

Сензорът, който ще използвате, е [сензор за влажност и температура DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), който съчетава 2 сензора в един корпус. Този сензор е доста популярен и има редица предлагани в търговската мрежа сензори, които съчетават измерване на температура, влажност и понякога атмосферно налягане. Компонентът за измерване на температурата е термистор с отрицателен температурен коефициент (NTC) – термистор, чието съпротивление намалява с повишаването на температурата.

Това е цифров сензор, затова има вграден АЦП, който създава цифров сигнал с данни за температурата и влажността, които микроконтролерът може да прочете.

### Свързване на температурния сензор

Температурният сензор Grove може да се свърже към цифровия порт на Wio Terminal.

#### Задача – свързване на температурния сензор

Свържете температурния сензор.

![Температурен сензор Grove](../../../../../translated_images/bg/grove-dht11.07f8eafceee17004.webp)

1. Включете единия край на кабел Grove в гнездото на сензора за влажност и температура. Той може да се постави само в едната посока.

1. Когато Wio Terminal е изключен от компютъра или друг източник на захранване, свържете другия край на кабела Grove към дясното гнездо Grove на Wio Terminal, когато гледате екрана. Това е гнездото, което е най-далече от бутона за захранване.

![Температурният сензор Grove, свързан към дясното гнездо](../../../../../translated_images/bg/wio-temperature-sensor.2934928f38c7f79a.webp)

## Програмиране на температурния сензор

Сега Wio Terminal може да бъде програмиран да използва свързания температурен сензор.

### Задача – програмиране на температурния сензор

Програмирайте устройството.

1. Създайте изцяло нов проект за Wio Terminal с помощта на PlatformIO. Наречете проекта `temperature-sensor`. Добавете код във функцията `setup` за конфигуриране на серийния порт.

    > ⚠️ При нужда можете да разгледате [инструкциите за създаване на проект PlatformIO в проект 1, урок 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Добавете зависимост към библиотеката на Seeed за сензора Grove за влажност и температура във файла на проекта `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ При нужда можете да разгледате [инструкциите за добавяне на библиотеки към проект PlatformIO в проект 1, урок 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Добавете следните `#include` директиви в горната част на файла, под съществуващия `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Това включва файловете, необходими за работа със сензора. Заглавният файл `DHT.h` съдържа кода за самия сензор, а добавянето на заглавния файл `SPI.h` гарантира, че при компилирането на приложението се свързва необходимият код за работа със сензора.

1. Преди`setup` функцията декларирайте сензора DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Това декларира екземпляр на класа `DHT` за управление на **Ц**ифров сензор за **в**лажност и **т**емпература. Той е свързан към порт `D0`, дясното гнездо Grove на Wio Terminal. Вторият параметър указва на кода, че използваният сензор е *DHT11* – библиотеката, която използвате, поддържа и други варианти на този сензор.

1. Във функцията `setup` добавете код за настройване на серийната връзка:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. В края на функцията `setup` , след последния `delay`, добавете извикване за стартиране на сензора DHT:

    ```cpp
    dht.begin();
    ```

1. Във функцията `loop` добавете код за извикване на сензора и отпечатване на температурата през серийния порт:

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

    Този код декларира празен масив от 2 числа с плаваща запетая и го подава при извикването на `readTempAndHumidity` за екземпляра `DHT` . Това извикване попълва масива с 2 стойности – влажността се записва в елемент 0 на масива (имайте предвид, че в C++ индексирането на масивите започва от 0, така че елемент 0 е „първият“ елемент в масива), а температурата се записва в елемент 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Компилирайте и качете кода в Wio Terminal.

    > ⚠️ При нужда можете да разгледате [инструкциите за създаване на проект PlatformIO в проект 1, урок 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. След качването можете да следите температурата чрез серийния монитор:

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

> 💁 Можете да намерите този код в папката [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Програмата за температурния сензор работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
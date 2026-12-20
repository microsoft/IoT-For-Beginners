# Вимірювання температури — Wio Terminal

У цій частині уроку ви додасте до Wio Terminal датчик температури й зчитуватимете його показники.

## Обладнання

Для Wio Terminal потрібен датчик температури.

Ви використовуватимете [датчик вологості й температури DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), який поєднує два датчики в одному корпусі. Такі датчики досить поширені: у продажу є моделі, що поєднують вимірювання температури, вологості, а іноді й атмосферного тиску. Компонент датчика температури — це терморезистор із негативним температурним коефіцієнтом (NTC) , опір якого зменшується зі зростанням температури.

Це цифровий датчик, тому він має вбудований АЦП, який формує цифровий сигнал із даними про температуру й вологість, що їх може зчитувати мікроконтролер.

### Під’єднайте датчик температури

Датчик температури Grove можна під’єднати до цифрового порту Wio Terminal.

#### Завдання — під’єднати датчик температури

Під’єднайте датчик температури.

![Датчик температури Grove](../../../../../translated_images/uk/grove-dht11.07f8eafceee17004.webp)

1. Вставте один кінець кабелю Grove у роз’єм датчика вологості й температури. Його можна вставити лише одним боком.

1. Коли Wio Terminal від’єднано від комп’ютера чи іншого джерела живлення, під’єднайте інший кінець кабелю Grove до правого роз’єму Grove на Wio Terminal, якщо дивитися на екран. Це роз’єм, розташований найдалі від кнопки живлення.

![Датчик температури Grove, під’єднаний до правого роз’єму](../../../../../translated_images/uk/wio-temperature-sensor.2934928f38c7f79a.webp)

## Запрограмуйте датчик температури

Тепер Wio Terminal можна запрограмувати для роботи з під’єднаним датчиком температури.

### Завдання — запрограмувати датчик температури

Запрограмуйте пристрій.

1. Створіть новий проєкт Wio Terminal у PlatformIO. Назвіть проєкт `temperature-sensor`. Додайте код у `setup` функцію, щоб налаштувати послідовний порт.

    > ⚠️ За потреби перегляньте [інструкції зі створення проєкту PlatformIO в проєкті 1, уроці 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Додайте залежність бібліотеки Seeed Grove Humidity and Temperature до `platformio.ini` файлу:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ За потреби перегляньте [інструкції з додавання бібліотек до проєкту PlatformIO в проєкті 1, уроці 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Додайте наведені нижче `#include` директиви на початку файлу, під наявною `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Цей код підключає файли, потрібні для взаємодії з датчиком. Заголовковий `DHT.h` файл містить код самого датчика, а додавання `SPI.h` заголовкового файлу забезпечує долучення коду для взаємодії з датчиком під час компіляції застосунку.

1. Перед`setup` функцією оголосіть датчик DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Цей код оголошує екземпляр класу `DHT` , який керує **Ц**ифровим датчиком **в**имірювання вологості та **т**емператури. Його під’єднано до порту `D0`, тобто до правого роз’єму Grove на Wio Terminal. Другий параметр указує, що використовується датчик *DHT11* . Бібліотека, яку ви використовуєте, підтримує й інші варіанти цього датчика.

1. У `setup` функції додайте код для налаштування послідовного з’єднання:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Наприкінці `setup` функції, після останньої `delay`, додайте виклик для запуску датчика DHT:

    ```cpp
    dht.begin();
    ```

1. У `loop` функції додайте код для зчитування показників датчика й виведення температури в послідовний порт:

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

    Цей код оголошує порожній масив із двох чисел із рухомою комою та передає його у виклик `readTempAndHumidity` для екземпляра `DHT` . Цей виклик заповнює масив двома значеннями: вологість записується в елемент масиву з індексом 0 (пам’ятайте, що в C++ індексація масивів починається з 0, тож елемент із індексом 0 є першим елементом масиву), а температура записується в елемент із індексом 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Зберіть і завантажте код на Wio Terminal.

    > ⚠️ За потреби перегляньте [інструкції зі створення проєкту PlatformIO в проєкті 1, уроці 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Після завантаження можна стежити за температурою за допомогою монітора послідовного порту:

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

> 💁 Цей код можна знайти в папці [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Програму для датчика температури успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
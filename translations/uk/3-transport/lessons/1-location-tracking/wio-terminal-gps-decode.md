# Декодування даних GPS — Wio Terminal

У цій частині уроку ви декодуєте повідомлення NMEA, зчитані Wio Terminal із датчика GPS, і отримаєте широту та довготу.

## Декодування даних GPS

Після зчитування необроблених даних NMEA з послідовного порту їх можна декодувати за допомогою бібліотеки NMEA з відкритим кодом.

### Завдання — декодувати дані GPS

Запрограмуйте пристрій для декодування даних GPS.

1. Відкрийте `gps-sensor` проєкт програми, якщо його ще не відкрито

1. Додайте залежність бібліотеки [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) до файлу проєкту `platformio.ini` . Ця бібліотека містить код для декодування даних NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. У `main.cpp`, додайте директиву include для бібліотеки TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Нижче оголошення `Serial3`, оголосіть об’єкт TinyGPSPlus для обробки речень NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Змініть вміст функції `printGPSData` на такий:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Цей код зчитує наступний символ із послідовного порту UART у `gps` декодер NMEA. Після кожного символу він перевірятиме, чи зчитав декодер коректне речення, а потім — чи зчитав він коректне місцезнаходження. Якщо місцезнаходження коректне, код надсилає його на послідовний монітор разом із кількістю супутників, задіяних для визначення координат.

1. Зберіть код і завантажте його на Wio Terminal.

1. Після завантаження ви можете переглядати дані про місцезнаходження GPS за допомогою послідовного монітора.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Цей код можна знайти в [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) папці.

😀 Програму для датчика GPS із декодуванням даних успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
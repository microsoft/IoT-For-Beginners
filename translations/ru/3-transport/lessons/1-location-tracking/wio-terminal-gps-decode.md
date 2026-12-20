# Декодирование данных GPS — Wio Terminal

В этой части урока вы декодируете сообщения NMEA, считываемые Wio Terminal с датчика GPS, и извлечёте широту и долготу.

## Декодирование данных GPS

После считывания необработанных данных NMEA из последовательного порта их можно декодировать с помощью библиотеки NMEA с открытым исходным кодом.

### Задание — декодирование данных GPS

Запрограммируйте устройство для декодирования данных GPS.

1. Откройте `gps-sensor` проект приложения, если он ещё не открыт

1. Добавьте зависимость библиотеки [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) в файл проекта `platformio.ini` файл. Эта библиотека содержит код для декодирования данных NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. В `main.cpp`, добавьте директиву include для библиотеки TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Ниже объявления `Serial3`, объявите объект TinyGPSPlus для обработки предложений NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Измените содержимое `printGPSData` функции следующим образом:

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

    Этот код считывает следующий символ из последовательного порта UART в `gps` декодер NMEA. После каждого символа он проверяет, прочитал ли декодер корректное предложение, а затем — корректное местоположение. Если местоположение корректно, оно передаётся в монитор последовательного порта вместе с количеством спутников, участвовавших в определении координат.

1. Соберите и загрузите код на Wio Terminal.

1. После загрузки вы можете просматривать данные о местоположении GPS с помощью монитора последовательного порта.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Этот код можно найти в папке [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) папке.

😀 Программа для датчика GPS с декодированием данных успешно создана!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
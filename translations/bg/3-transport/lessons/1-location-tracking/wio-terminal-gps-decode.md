# Декодиране на GPS данни — Wio Terminal

В тази част от урока ще декодирате NMEA съобщенията, прочетени от GPS сензора от Wio Terminal, и ще извлечете географската ширина и дължина.

## Декодиране на GPS данни

След като суровите NMEA данни бъдат прочетени от серийния порт, те могат да бъдат декодирани с помощта на NMEA библиотека с отворен код.

### Задача — декодиране на GPS данни

Програмирайте устройството да декодира GPS данните.

1. Отворете `gps-sensor` проекта на приложението, ако още не е отворен

1. Добавете зависимост за библиотеката [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) към проекта във `platformio.ini` файл. Тази библиотека съдържа код за декодиране на NMEA данни.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. В `main.cpp`, добавете директива include за библиотеката TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Под декларацията на `Serial3`, декларирайте обект TinyGPSPlus за обработване на NMEA изреченията:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Променете съдържанието на `printGPSData` функцията, както следва:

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

    Този код прочита следващия знак от серийния порт UART в `gps` декодера за NMEA. След всеки знак той проверява дали декодерът е прочел валидно изречение, а след това — дали е прочел валидно местоположение. Ако местоположението е валидно, то се изпраща към серийния монитор заедно с броя на спътниците, използвани за определянето му.

1. Компилирайте и качете кода на Wio Terminal.

1. След качването можете да наблюдавате данните за местоположението от GPS чрез серийния монитор.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Можете да намерите този код в папката [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Програмата ви за GPS сензора с декодиране на данни работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
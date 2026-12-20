# Декодирање GPS података – Wio Terminal

У овом делу лекције декодираћете NMEA поруке које је Wio Terminal прочитао са GPS сензора и издвојити географску ширину и дужину.

## Декодирање GPS података

Када се необрађени NMEA подаци прочитају са серијског порта, могу се декодирати помоћу библиотеке за NMEA отвореног кода.

### Задатак – декодирање GPS података

Програмирајте уређај тако да декодира GPS податке.

1. Отворите `gps-sensor` пројекат апликације ако већ није отворен

1. Додајте зависност библиотеке [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) у датотеку пројекта. `platformio.ini` Ова библиотека садржи код за декодирање NMEA података.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. У `main.cpp`, додајте директиву include за библиотеку TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Испод декларације функције `Serial3`, декларишите објекат TinyGPSPlus за обраду NMEA порука:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Промените садржај функције `printGPSData` на следеће:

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

    Овај код чита следећи знак са серијског порта UART у `gps` NMEA декодер. После сваког знака проверава да ли је декодер прочитао исправну поруку, а затим и да ли је прочитао исправну локацију. Ако је локација исправна, шаље је на серијски монитор, заједно са бројем сателита који су допринели овом одређивању положаја.

1. Изградите и отпремите код на Wio Terminal.

1. Када га отпремите, податке о GPS локацији можете да надгледате помоћу серијског монитора.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Овај код можете пронаћи у директоријуму [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) директоријуму.

😀 Успешно сте направили програм за GPS сензор са декодирањем података!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
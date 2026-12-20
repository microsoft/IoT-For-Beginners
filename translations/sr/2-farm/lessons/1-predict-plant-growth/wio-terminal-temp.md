# Мерење температуре — Wio Terminal

У овом делу лекције додаћете температурни сензор на Wio Terminal и очитавати вредности температуре.

## Хардвер

Wio Terminal-у је потребан температурни сензор.

Сензор који ћете користити је [сензор влажности и температуре DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), који обједињује 2 сензора у једном кућишту. Прилично је популаран, а постоји и низ комерцијално доступних сензора који обједињују мерење температуре, влажности, а понекад и атмосферског притиска. Компонента температурног сензора је термистор са негативним температурним коефицијентом (NTC) , односно термистор чији се отпор смањује са порастом температуре.

Ово је дигитални сензор, па има уграђен ADC који ствара дигитални сигнал са подацима о температури и влажности које микроконтролер може да очита.

### Повежите температурни сензор

Grove температурни сензор може да се повеже на дигитални порт Wio Terminal-а.

#### Задатак — повезивање температурног сензора

Повежите температурни сензор.

![Grove температурни сензор](../../../../../translated_images/sr/grove-dht11.07f8eafceee17004.webp)

1. Уметните један крај Grove кабла у прикључак на сензору влажности и температуре. Може да се уметне само у једном смеру.

1. Док Wio Terminal није повезан са рачунаром или другим извором напајања, повежите други крај Grove кабла са десним Grove прикључком на Wio Terminal-у, гледано док гледате у екран. То је прикључак који је најудаљенији од дугмета за напајање.

![Grove температурни сензор повезан са десним прикључком](../../../../../translated_images/sr/wio-temperature-sensor.2934928f38c7f79a.webp)

## Програмирање температурног сензора

Сада можете да програмирате Wio Terminal за коришћење повезаног температурног сензора.

### Задатак — програмирање температурног сензора

Програмирајте уређај.

1. Направите потпуно нови Wio Terminal пројекат користећи PlatformIO. Назовите пројекат `temperature-sensor`. Додајте код у `setup` функцију да бисте конфигурисали серијски порт.

    > ⚠️ По потреби погледајте [упутства за прављење PlatformIO пројекта у пројекту 1, лекцији 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Додајте зависност од библиотеке Seeed Grove Humidity and Temperature у датотеку `platformio.ini` пројекта:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ По потреби погледајте [упутства за додавање библиотека у PlatformIO пројекат у пројекту 1, лекцији 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Додајте следеће `#include` директиве на врх датотеке, испод постојећих `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Ово увози датотеке потребне за рад са сензором. Заглавље `DHT.h` садржи код самог сензора, а додавањем заглавља `SPI.h` обезбеђује се да се код потребан за комуникацију са сензором повеже приликом компајлирања апликације.

1. Пре`setup` функције, декларишите DHT сензор:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Овим се декларише инстанца класе `DHT` која управља сензором **Д**игиталне **В**лажности и **Т**емпературе. Он је повезан на порт `D0`, односно десни Grove прикључак на Wio Terminal-у. Други параметар саопштава коду да је сензор који се користи *DHT11* — библиотека коју користите подржава и друге варијанте овог сензора.

1. У `setup` функцију додајте код за успостављање серијске везе:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. На крају функције `setup` додајте, после последњег `delay`, позив за покретање DHT сензора:

    ```cpp
    dht.begin();
    ```

1. У `loop` функцију додајте код који позива сензор и исписује температуру на серијски порт:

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

    Овај код декларише празан низ од 2 броја са покретним зарезом и прослеђује га позиву функције `readTempAndHumidity` на инстанци `DHT` . Овај позив попуњава низ са 2 вредности — влажност се смешта у елемент низа са индексом 0 (имајте на уму да низови у C++-у имају индексе од 0, па је елемент са индексом 0 „први“ елемент низа), а температура се смешта у елемент са индексом 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Изградите код и отпремите га на Wio Terminal.

    > ⚠️ По потреби погледајте [упутства за прављење PlatformIO пројекта у пројекту 1, лекцији 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Када отпремите код, температуру можете да пратите помоћу серијског монитора:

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

> 💁 Овај код можете пронаћи у фасцикли [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Програм за температурни сензор успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
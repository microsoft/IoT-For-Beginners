# Pagsukat ng temperatura - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng sensor ng temperatura sa iyong Wio Terminal at babasahin ang mga halaga ng temperatura mula rito.

## Hardware

Nangangailangan ang Wio Terminal ng sensor ng temperatura.

Ang sensor na gagamitin mo ay isang [DHT11 humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), na pinagsasama ang 2 sensor sa iisang pakete. Medyo popular ito; may ilang sensor na mabibili sa merkado na pinagsasama ang temperatura, halumigmig, at kung minsan ay presyon ng atmospera. Ang bahagi nitong sumusukat ng temperatura ay isang negative temperature coefficient (NTC) thermistor—isang thermistor na bumababa ang resistansiya habang tumataas ang temperatura.

Digital ang sensor na ito, kaya mayroon itong nakalaang ADC na lumilikha ng digital na signal na naglalaman ng datos tungkol sa temperatura at halumigmig na mababasa ng microcontroller.

### Ikonekta ang sensor ng temperatura

Maikokonekta ang Grove temperature sensor sa digital port ng Wio Terminal.

#### Gawain - ikonekta ang sensor ng temperatura

Ikonekta ang sensor ng temperatura.

![Isang Grove temperature sensor](../../../../../translated_images/tl/grove-dht11.07f8eafceee17004.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng humidity and temperature sensor. Iisa lang ang tamang direksiyon ng pagsaksak nito.

1. Habang hindi nakakonekta ang Wio Terminal sa computer mo o sa iba pang pinagmumulan ng kuryente, ikonekta ang kabilang dulo ng Grove cable sa kanang Grove socket ng Wio Terminal kapag nakaharap ka sa screen. Ito ang socket na pinakamalayo sa power button.

![Nakakonekta ang Grove temperature sensor sa kanang socket](../../../../../translated_images/tl/wio-temperature-sensor.2934928f38c7f79a.webp)

## Iprograma ang sensor ng temperatura

Maaari nang iprograma ang Wio Terminal upang gamitin ang nakakabit na sensor ng temperatura.

### Gawain: iprograma ang sensor ng temperatura

Iprograma ang device.

1. Gumawa ng bagong proyekto ng Wio Terminal gamit ang PlatformIO. Pangalanan ang proyektong ito `temperature-sensor`. Magdagdag ng code sa `setup` function upang i-configure ang serial port.

    > ⚠️ Maaari kang sumangguni sa [mga tagubilin sa paggawa ng PlatformIO project sa project 1, lesson 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Magdagdag ng dependency ng library para sa Seeed Grove Humidity and Temperature sensor library sa `platformio.ini` file ng proyekto:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Maaari kang sumangguni sa [mga tagubilin sa pagdaragdag ng mga library sa PlatformIO project sa project 1, lesson 4 kung kinakailangan](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Idagdag ang sumusunod na `#include` mga direktiba sa itaas ng file, sa ilalim ng umiiral na `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Ini-import nito ang mga file na kailangan upang makipag-ugnayan sa sensor. Ang `DHT.h` header file ay naglalaman ng code para mismo sa sensor, at kapag idinagdag ang `SPI.h` header, maisasama sa pag-compile ng app ang code na kailangan upang makipag-ugnayan sa sensor.

1. Bago ang`setup` function, ideklara ang DHT sensor:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Nagdedeklara ito ng instance ng `DHT` class na namamahala sa **D**igital **H**umidity at **T**emperature sensor. Nakakonekta ito sa port `D0`, ang Grove socket sa kanang bahagi ng Wio Terminal. Sinasabi ng ikalawang parameter sa code kung anong sensor ang ginagamit: ang *DHT11* sensor - sinusuportahan din ng library na ginagamit mo ang iba pang bersiyon ng sensor na ito.

1. Sa `setup` function, magdagdag ng code upang i-set up ang serial connection:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Sa dulo ng `setup` function, pagkatapos ng huling `delay`, magdagdag ng tawag upang simulan ang DHT sensor:

    ```cpp
    dht.begin();
    ```

1. Sa `loop` function, magdagdag ng code upang tawagin ang sensor at i-print ang temperatura sa serial port:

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

    Nagdedeklara ang code na ito ng walang lamang array na may 2 float at ipinapasa ito sa tawag sa `readTempAndHumidity` sa instance na `DHT` . Pinupunan ng tawag na ito ang array ng 2 halaga - napupunta ang halumigmig sa ika-0 elemento ng array (tandaan na sa C++, nagsisimula sa 0 ang pagbilang ng mga array, kaya ang ika-0 elemento ang 'unang' elemento ng array), at napupunta naman ang temperatura sa ika-1 elemento.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. I-build at i-upload ang code sa Wio Terminal.

    > ⚠️ Maaari kang sumangguni sa [mga tagubilin sa paggawa ng PlatformIO project sa project 1, lesson 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Pagkatapos mag-upload, masusubaybayan mo ang temperatura gamit ang serial monitor:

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

> 💁 Mahahanap mo ang code na ito sa folder na [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Matagumpay ang programa mo para sa sensor ng temperatura!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
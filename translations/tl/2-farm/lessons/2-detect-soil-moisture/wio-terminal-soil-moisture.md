# Sukatin ang halumigmig ng lupa - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng capacitive soil moisture sensor sa iyong Wio Terminal at babasahin ang mga value mula rito.

## Hardware

Kailangan ng Wio Terminal ng capacitive soil moisture sensor.

Ang sensor na gagamitin mo ay isang [Capacitive Soil Moisture Sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), na sumusukat sa halumigmig ng lupa sa pamamagitan ng pagtukoy sa capacitance ng lupa, isang katangiang nagbabago kasabay ng pagbabago ng halumigmig ng lupa. Habang tumataas ang halumigmig ng lupa, bumababa ang boltahe.

Analog na sensor ito, kaya ikinokonekta ito sa mga analog pin ng Wio Terminal at gumagamit ng nakalaang ADC para makabuo ng value mula 0–1,023.

### Ikonekta ang soil moisture sensor

Maaaring ikonekta ang Grove soil moisture sensor sa configurable analog/digital port ng Wio Terminal.

#### Gawain - ikonekta ang soil moisture sensor

Ikonekta ang soil moisture sensor.

![Isang Grove soil moisture sensor](../../../../../translated_images/tl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng soil moisture sensor. Iisa lang ang tamang direksiyon ng pagkakakabit nito.

1. Habang hindi nakakonekta ang Wio Terminal sa computer mo o sa ibang pinagmumulan ng kuryente, ikonekta ang kabilang dulo ng Grove cable sa kanang Grove socket ng Wio Terminal kapag nakaharap ka sa screen. Ito ang socket na pinakamalayo sa power button.

![Nakakonekta ang Grove soil moisture sensor sa kanang socket](../../../../../translated_images/tl/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Ipasok ang soil moisture sensor sa lupa. Mayroon itong 'highest position line'—isang puting guhit sa sensor. Ipasok ang sensor hanggang sa guhit, ngunit huwag itong lumampas dito.

![Ang Grove soil moisture sensor na nakabaon sa lupa](../../../../../translated_images/tl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Maaari mo nang ikonekta ang Wio Terminal sa computer mo.

## Iprograma ang soil moisture sensor

Maaari nang iprograma ang Wio Terminal para gamitin ang nakakabit na soil moisture sensor.

### Gawain - iprograma ang soil moisture sensor

Iprograma ang device.

1. Gumawa ng bagong Wio Terminal project gamit ang PlatformIO. Pangalanan ang proyektong ito `soil-moisture-sensor`. Magdagdag ng code sa `setup` function para i-configure ang serial port.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa ng PlatformIO project sa project 1, lesson 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Walang library para sa sensor na ito. Sa halip, maaari kang bumasa mula sa analog pin gamit ang built-in na Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) function. Magsimula sa pag-configure sa analog pin para maging input ito, upang mabasa ang mga value mula rito, sa pamamagitan ng pagdaragdag ng sumusunod sa `setup` function.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Itinatakda nito ang `A0` pin, ang pinagsamang analog/digital pin, bilang input pin kung saan mababasa ang boltahe.

1. Idagdag ang sumusunod sa `loop` function para basahin ang boltahe mula sa pin na ito:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Sa ibaba ng code na ito, idagdag ang sumusunod na code para i-print ang value sa serial port:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Panghuli, magdagdag ng 10 segundong delay sa dulo:

    ```cpp
    delay(10000);
    ```

1. I-build at i-upload ang code sa Wio Terminal.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa ng PlatformIO project sa project 1, lesson 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Pagkatapos mag-upload, masusubaybayan mo ang halumigmig ng lupa gamit ang serial monitor. Magdagdag ng tubig sa lupa o alisin ang sensor dito, at tingnan kung paano nagbabago ang value.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Sa halimbawang output sa itaas, makikita mong bumababa ang boltahe habang nagdaragdag ng tubig.

> 💁 Makikita mo ang code na ito sa folder na [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Matagumpay ang programa mo para sa soil moisture sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Magdagdag ng sensor - Wio Terminal

Sa bahaging ito ng aralin, gagamitin mo ang sensor ng liwanag ng iyong Wio Terminal.

## Hardware

Ang sensor para sa araling ito ay isang **sensor ng liwanag** na gumagamit ng [photodiode](https://wikipedia.org/wiki/Photodiode) upang gawing elektrikal na signal ang liwanag. Isa itong analog na sensor na nagpapadala ng integer na halaga mula 0 hanggang 1,023 na nagpapahiwatig ng relatibong dami ng liwanag at hindi tumutugma sa anumang karaniwang yunit ng pagsukat gaya ng [lux](https://wikipedia.org/wiki/Lux).

Nakasama na sa Wio Terminal ang sensor ng liwanag at makikita ito sa likod, sa pamamagitan ng malinaw na plastik na bintana.

![Ang sensor ng liwanag sa likod ng Wio Terminal](../../../../../translated_images/tl/wio-light-sensor.b1f529f3c95f5165.webp)

## I-program ang sensor ng liwanag

Maaari nang i-program ang device para gamitin ang nakapaloob na sensor ng liwanag.

### Gawain

I-program ang device.

1. Buksan sa VS Code ang proyektong nightlight na ginawa mo sa naunang bahagi ng gawaing ito

1. Idagdag ang sumusunod na linya sa pinakailalim ng `setup` function:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Kino-configure ng linyang ito ang mga pin na ginagamit para makipag-ugnayan sa hardware ng sensor.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Burahin ang laman ng `loop` function.

1. Idagdag ang sumusunod na code sa function na wala nang laman `loop` function.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Binabasa ng code na ito ang analog na halaga mula sa `WIO_LIGHT` pin. Nagbabasa ito ng halagang 0–1,023 mula sa nakapaloob na sensor ng liwanag. Ipinapadala ang halagang ito sa serial port upang mabasa mo ito sa Serial Monitor habang tumatakbo ang code na ito. `Serial.print` isinusulat ang teksto nang walang bagong linya sa dulo, kaya magsisimula ang bawat linya sa `Light value:` at magtatapos sa aktuwal na halaga ng liwanag.

1. Magdagdag ng maikling isang segundong pagkaantala (1,000ms) sa dulo ng `loop` dahil hindi kailangang patuloy na suriin ang antas ng liwanag. Binabawasan ng pagkaantala ang konsumo ng kuryente ng device.

    ```cpp
    delay(1000);
    ```

1. Ikonekta muli ang Wio Terminal sa iyong computer, at i-upload ang bagong code gaya ng ginawa mo kanina.

1. Ikonekta ang Serial Monitor. Ipapakita sa terminal ang mga halaga ng liwanag. Takpan at alisin ang takip sa sensor ng liwanag sa likod ng Wio Terminal, at magbabago ang mga halaga.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Matagumpay ang pagdaragdag ng sensor sa iyong programa para sa nightlight!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
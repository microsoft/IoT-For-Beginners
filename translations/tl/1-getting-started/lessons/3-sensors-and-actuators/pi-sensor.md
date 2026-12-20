# Gumawa ng ilaw-pang-gabi - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng light sensor sa iyong Raspberry Pi.

## Hardware

Ang sensor para sa araling ito ay isang **sensor ng liwanag** na gumagamit ng [photodiode](https://wikipedia.org/wiki/Photodiode) upang i-convert ang liwanag sa isang de-koryenteng signal. Isa itong analog sensor na nagpapadala ng integer value mula 0 hanggang 1,000 na nagpapahiwatig ng relatibong dami ng liwanag, na hindi tumutugma sa anumang karaniwang yunit ng pagsukat gaya ng [lux](https://wikipedia.org/wiki/Lux).

Ang light sensor ay isang panlabas na Grove sensor at kailangang ikonekta sa Grove Base hat sa Raspberry Pi.

### Ikonekta ang light sensor

Kailangang ikonekta sa Raspberry Pi ang Grove light sensor na ginagamit upang matukoy ang mga antas ng liwanag.

#### Gawain - ikonekta ang light sensor

Ikonekta ang light sensor

![Isang Grove light sensor](../../../../../translated_images/tl/grove-light-sensor.b8127b7c434e632d.webp)

1. Ipasok ang isang dulo ng Grove cable sa socket sa module ng light sensor. Iisa lang ang direksyong puwede rito.

1. Habang nakapatay ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa analog socket na may markang **A0** sa Grove Base hat na nakakabit sa Pi. Ito ang ikalawang socket mula sa kanan, sa hanay ng mga socket sa tabi ng mga GPIO pin.

![Ang Grove light sensor na nakakabit sa socket A0](../../../../../translated_images/tl/pi-light-sensor.66cc1e31fa48cd7d.webp)

## I-program ang light sensor

Maaari nang i-program ang device gamit ang Grove light sensor.

### Gawain - i-program ang light sensor

I-program ang device.

1. Paandarin ang Pi at hintaying mag-boot ito

1. Buksan ang nightlight project sa VS Code na ginawa mo sa naunang bahagi ng takdang-araling ito, tumatakbo man ito nang direkta sa Pi o nakakonekta gamit ang Remote SSH extension.

1. Buksan ang `app.py` file at alisin ang lahat ng code rito

1. Idagdag ang sumusunod na code sa `app.py` file upang mag-import ng ilang kinakailangang library:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Ang `import time` na pahayag ay nag-i-import ng `time` module na gagamitin sa bandang huli ng takdang-araling ito.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Idagdag ang sumusunod na code pagkatapos ng code sa itaas upang gumawa ng instance ng class na namamahala sa light sensor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Ang linyang `light_sensor = GroveLightSensor(0)` ay lumilikha ng instance ng `GroveLightSensor` class na kumokonekta sa pin **A0** - ang analog Grove pin kung saan nakakonekta ang light sensor.

1. Idagdag ang infinite loop pagkatapos ng code sa itaas upang i-poll ang value ng light sensor at i-print ito sa console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Babasahin nito ang kasalukuyang antas ng liwanag sa sukat na 0-1,023 gamit ang `light` property ng `GroveLightSensor` class. Binabasa ng property na ito ang analog value mula sa pin. Pagkatapos, ipi-print ang value na ito sa console.

1. Magdagdag ng maikling paghinto nang isang segundo sa dulo ng `loop` dahil hindi kailangang patuloy na suriin ang mga antas ng liwanag. Binabawasan ng paghinto ang konsumo ng kuryente ng device.

    ```python
    time.sleep(1)
    ```

1. Mula sa VS Code Terminal, patakbuhin ang sumusunod upang patakbuhin ang iyong Python app:

    ```sh
    python3 app.py
    ```

    Ipapakita sa console ang mga value ng liwanag. Takpan at alisan ng takip ang light sensor, at magbabago ang mga value:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Mahahanap mo ang code na ito sa [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) folder.

😀 Matagumpay ang pagdaragdag ng sensor sa programa ng iyong ilaw-pang-gabi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
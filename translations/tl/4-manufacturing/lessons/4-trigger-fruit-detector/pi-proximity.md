# Tuklasin ang kalapitan - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng proximity sensor sa iyong Raspberry Pi at babasahin mo ang distansya mula rito.

## Hardware

Kailangan ng Raspberry Pi ng proximity sensor.

Ang sensor na gagamitin mo ay isang [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Gumagamit ang sensor na ito ng laser ranging module para matukoy ang distansya. May saklaw na 10 mm hanggang 2000 mm ang sensor na ito (1 cm - 2 m), at medyo tumpak itong mag-uulat ng mga halaga sa saklaw na iyon; iuulat naman nito bilang 8109 mm ang mga distansyang lampas sa 1000 mm.

Nasa likod ng sensor ang laser rangefinder, sa kabilang panig ng Grove socket.

Isa itong I<sup>2</sup>C sensor.

### Ikonekta ang time of flight sensor

Maikokonekta ang Grove time of flight sensor sa Raspberry Pi.

#### Gawain - ikonekta ang time of flight sensor

Ikonekta ang time of flight sensor.

![Isang Grove time of flight sensor](../../../../../translated_images/tl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng time of flight sensor. Iisa lang ang tamang direksiyon ng pagkakasaksak nito.

1. Habang nakapatay ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa isa sa mga I<sup>2</sup>C socket na may markang **I<sup>2</sup>C** sa Grove Base hat na nakakabit sa Pi. Nasa ilalim na hanay ang mga socket na ito, sa kabilang dulo mula sa mga GPI pin at katabi ng puwang para sa camera cable.

![Nakakonekta ang Grove time of flight sensor sa I squared C socket](../../../../../translated_images/tl/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## I-program ang time of flight sensor

Maaari nang i-program ang Raspberry Pi para gamitin ang nakakabit na time of flight sensor.

### Gawain - i-program ang time of flight sensor

I-program ang device.

1. Buksan ang Pi at hintaying mag-boot ito.

1. Buksan ang `fruit-quality-detector` code sa VS Code, direkta man sa Pi o sa pamamagitan ng Remote SSH extension.

1. I-install ang rpi-vl53l0x Pip package, isang Python package na nakikipag-ugnayan sa VL53L0X time-of-flight distance sensor. I-install ito gamit ang pip command na ito

    ```sh
    pip install rpi-vl53l0x
    ```

1. Gumawa ng bagong file sa proyektong ito na ang pangalan ay `distance-sensor.py`.

    > 💁 Madaling magsimulate ng maraming IoT device: gumawa ng hiwalay na Python file para sa bawat isa, saka patakbuhin ang mga ito nang sabay-sabay.

1. Idagdag ang sumusunod na code sa file na ito:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ini-import nito ang Grove I<sup>2</sup>C bus library at ang sensor library para sa pangunahing hardware ng sensor na nakapaloob sa Grove time of flight sensor.

1. Sa ibaba nito, idagdag ang sumusunod na code para ma-access ang sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Ipinapahayag ng code na ito ang isang distance sensor gamit ang Grove I<sup>2</sup>C bus, pagkatapos ay sinisimulan ang sensor.

1. Panghuli, magdagdag ng walang-hanggang loop para magbasa ng mga distansya:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Naghihintay ang code na ito hanggang maging handa nang basahin ang isang halaga mula sa sensor, saka ito ipinapakita sa console.

1. Patakbuhin ang code na ito.

    > 💁 Huwag kalimutan na ang pangalan ng file na ito ay `distance-sensor.py`! Tiyaking patakbuhin ito gamit ang Python, hindi `app.py`.

1. Makikita mong lilitaw sa console ang mga sukat ng distansya. Maglagay ng mga bagay malapit sa sensor at makikita mo ang sukat ng distansya:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Nasa likod ng sensor ang rangefinder, kaya tiyaking gamitin ang tamang panig kapag nagsusukat ng distansya.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/tl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Makikita mo ang code na ito sa folder na [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Matagumpay ang programa mo para sa proximity sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
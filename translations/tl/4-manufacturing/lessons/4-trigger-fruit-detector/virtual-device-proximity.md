# Pag-detect ng kalapitan - Virtual IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng proximity sensor sa iyong virtual na IoT device at babasahin ang distansya mula rito.

## Hardware

Gagamit ang virtual na IoT device ng ginayang distance sensor.

Sa isang pisikal na IoT device, gagamit ka ng sensor na may laser ranging module para matukoy ang distansya.

### Idagdag ang distance sensor sa CounterFit

Para gumamit ng virtual na distance sensor, kailangan mo itong idagdag sa CounterFit app

#### Gawain - idagdag ang distance sensor sa CounterFit

Idagdag ang distance sensor sa CounterFit app.

1. Buksan ang `fruit-quality-detector` code sa VS Code, at tiyaking naka-activate ang virtual environment.

1. Mag-install ng karagdagang Pip package para mag-install ng CounterFit shim na kayang makipag-ugnayan sa mga distance sensor sa pamamagitan ng paggaya sa [rpi-vl53l0x Pip package](https://pypi.org/project/rpi-vl53l0x/), isang Python package na nakikipag-ugnayan sa [isang VL53L0X time-of-flight na sensor ng distansya](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Tiyaking nag-i-install ka mula sa terminal na naka-activate ang virtual environment.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Tiyaking tumatakbo ang CounterFit web app

1. Gumawa ng distance sensor:

    1. Sa *Create sensor* kahon sa *Sensors* pane, buksan ang dropdown ng *Sensor type* kahon at piliin ang *Distance*.

    1. Iwanang nakatakda ang *Units* sa `Millimeter`

    1. Ang sensor na ito ay I<sup>2</sup>C sensor, kaya itakda ang address sa `0x29`. Kung gagamit ka ng pisikal na VL53L0X sensor, nakapirmi na ang address nito sa address na ito.

    1. Piliin ang **Add** button para gawin ang distance sensor

    ![Mga setting ng distance sensor](../../../../../translated_images/tl/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Gagawin ang distance sensor at lalabas ito sa listahan ng mga sensor.

    ![Nagawa na ang distance sensor](../../../../../translated_images/tl/counterfit-distance-sensor.079eefeeea0b68af.webp)

## I-program ang distance sensor

Maaari nang i-program ang virtual na IoT device para gamitin ang ginayang distance sensor.

### Gawain - i-program ang time-of-flight sensor

1. Gumawa ng bagong file sa `fruit-quality-detector` proyektong tinatawag na `distance-sensor.py`.

    > 💁 Ang madaling paraan para gayahin ang maraming IoT device ay gawin ang bawat isa sa magkakaibang Python file, saka patakbuhin ang mga ito nang sabay-sabay.

1. Simulan ang koneksyon sa CounterFit gamit ang sumusunod na code:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Idagdag ang sumusunod na code sa ibaba nito:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ini-import nito ang sensor library shim para sa VL53L0X time-of-flight sensor.

1. Sa ibaba nito, idagdag ang sumusunod na code para ma-access ang sensor:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Ipinapahayag ng code na ito ang isang distance sensor, saka sinisimulan ang sensor.

1. Panghuli, magdagdag ng walang-hanggang loop para basahin ang mga distansya:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Naghihintay ang code na ito hanggang may value nang mababasa mula sa sensor, saka ito inililimbag sa console.

1. Patakbuhin ang code na ito.

    > 💁 Huwag kalimutan na ang pangalan ng file na ito ay `distance-sensor.py`! Tiyaking patakbuhin ito gamit ang Python, hindi ang `app.py`.

1. Makikita mong lilitaw sa console ang mga sukat ng distansya. Baguhin ang value sa CounterFit para makita ang pagbabago nito, o gumamit ng mga random na value.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Makikita mo ang code na ito sa [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) na folder.

😀 Matagumpay ang programa mo para sa proximity sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
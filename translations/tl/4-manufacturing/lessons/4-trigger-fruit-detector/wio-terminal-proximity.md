# Tukuyin ang kalapitan - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng proximity sensor sa iyong Wio Terminal at babasahin ang distansya mula rito.

## Hardware

Kailangan ng Wio Terminal ng proximity sensor.

Ang sensor na gagamitin mo ay isang [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Gumagamit ang sensor na ito ng laser ranging module para tukuyin ang distansya. May saklaw na 10 mm hanggang 2000 mm ang sensor na ito (1 cm - 2 m), at mag-uulat ito ng mga value sa saklaw na iyon nang medyo tumpak. Iniuulat nito ang mga distansyang lampas 1000 mm bilang 8109 mm.

Nasa likod ng sensor ang laser rangefinder, sa kabilang panig ng Grove socket.

Isa itong I<sup>2</sup>C sensor.

### Ikonekta ang time of flight sensor

Maaaring ikonekta ang Grove time of flight sensor sa Wio Terminal.

#### Gawain - ikonekta ang time of flight sensor

Ikonekta ang time of flight sensor.

![Isang Grove time of flight sensor](../../../../../translated_images/tl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng time of flight sensor. Isang paraan lang ang tamang pagkakasaksak nito.

1. Habang hindi nakakonekta ang Wio Terminal sa iyong computer o sa iba pang pinagmumulan ng kuryente, ikonekta ang kabilang dulo ng Grove cable sa socket ng Grove sa kaliwang bahagi ng Wio Terminal kapag nakaharap ka sa screen. Ito ang socket na pinakamalapit sa power button. Pinagsamang digital at I<sup>2</sup>C socket ito.

![Nakakonekta ang Grove time of flight sensor sa socket sa kaliwa](../../../../../translated_images/tl/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Maaari mo nang ikonekta ang Wio Terminal sa iyong computer.

## I-program ang time of flight sensor

Maaari na ngayong i-program ang Wio Terminal para gamitin ang nakakabit na time of flight sensor.

### Gawain - i-program ang time of flight sensor

1. Gumawa ng bagong Wio Terminal project gamit ang PlatformIO. Pangalanan ang proyektong ito `distance-sensor`. Magdagdag ng code sa `setup` function para i-configure ang serial port.

1. Magdagdag ng dependency sa library ng Seeed Grove time of flight distance sensor sa `platformio.ini` file ng proyekto:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Sa `main.cpp`, idagdag ang sumusunod pagkatapos ng mga kasalukuyang include directive para magdeklara ng instance ng `Seeed_vl53l0x` class na gagamitin para makipag-ugnayan sa time of flight sensor:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Idagdag ang sumusunod sa dulo ng `setup` function para simulan ang sensor:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Sa `loop` function, magbasa ng value mula sa sensor:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Sinisimulan ng code na ito ang isang data structure kung saan babasahin ang data, at pagkatapos ay ipinapasa ito sa `PerformSingleRangingMeasurement` method na pupunuan ng sukat ng distansya.

1. Sa ibaba nito, ilabas ang sukat ng distansya, pagkatapos ay maghintay nang 1 segundo:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. I-build, i-upload, at patakbuhin ang code na ito. Makikita mo ang mga sukat ng distansya gamit ang serial monitor. Maglagay ng mga bagay malapit sa sensor at makikita mo ang sukat ng distansya:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Nasa likod ng sensor ang rangefinder, kaya tiyaking ginagamit mo ang tamang panig kapag sumusukat ng distansya.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/tl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Makikita mo ang code na ito sa folder na [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Tagumpay ang iyong proximity sensor program!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
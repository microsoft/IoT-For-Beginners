# Gumawa ng ilaw-pang-gabi - Virtual IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng light sensor sa iyong virtual na IoT device.

## Virtual na Hardware

Kailangan ng ilaw-pang-gabi ng isang sensor na gagawin sa CounterFit app.

Ang sensor ay isang **light sensor**. Sa pisikal na IoT device, isa itong [photodiode](https://wikipedia.org/wiki/Photodiode) na nagko-convert ng liwanag tungo sa elektrikal na signal. Mga analog sensor ang light sensor na nagpapadala ng integer value na nagpapahiwatig ng relatibong dami ng liwanag, na hindi tumutugma sa anumang karaniwang yunit ng pagsukat gaya ng [lux](https://wikipedia.org/wiki/Lux).

### Idagdag ang mga sensor sa CounterFit

Para gumamit ng virtual na light sensor, kailangan mo itong idagdag sa CounterFit app

#### Gawain - idagdag ang mga sensor sa CounterFit

Idagdag ang light sensor sa CounterFit app.

1. Tiyaking tumatakbo ang CounterFit web app mula sa naunang bahagi ng takdang-araling ito. Kung hindi, simulan ito.

1. Gumawa ng light sensor:

    1. Sa *Gumawa ng sensor* na kahon sa *pane ng Mga Sensor, buksan ang dropdown ng* kahon ng *Uri ng sensor* at piliin ang *Liwanag*.

    1. Iwanang nakatakda ang *Mga Yunit* sa *WalangYunit*

    1. Tiyaking ang *Pin* ay nakatakda sa *0*

    1. Piliin ang **Idagdag** na button para gawin ang light sensor sa Pin 0

    ![Mga setting ng light sensor](../../../../../translated_images/tl/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Gagawin ang light sensor at lalabas ito sa listahan ng mga sensor.

    ![Ginawang light sensor](../../../../../translated_images/tl/counterfit-light-sensor.5d0f5584df56b90f.webp)

## I-program ang light sensor

Maaari nang i-program ang device para gamitin ang built-in na light sensor.

### Gawain - i-program ang light sensor

I-program ang device.

1. Buksan sa VS Code ang proyekto ng ilaw-pang-gabi na ginawa mo sa naunang bahagi ng takdang-araling ito. Isara at muling likhain ang terminal upang matiyak na gumagamit ito ng virtual environment, kung kinakailangan.

1. Buksan ang `app.py` file

1. Idagdag ang sumusunod na code sa itaas ng `app.py` file, kasama ng iba pang `import` mga pahayag upang mag-import ng ilang kinakailangang library:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Ang `import time` na pahayag ay nag-i-import ng Python `time` module na gagamitin sa susunod na bahagi ng takdang-araling ito.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Idagdag ang sumusunod na code sa ibaba ng file upang gumawa ng mga instance ng mga class na namamahala sa light sensor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Ang linyang `light_sensor = GroveLightSensor(0)` ay gumagawa ng instance ng `GroveLightSensor` class na kumokonekta sa pin **0** - ang CounterFit Grove pin kung saan nakakonekta ang light sensor.

1. Magdagdag ng walang-hanggang loop pagkatapos ng code sa itaas upang kunin ang value ng light sensor at ipakita ito sa console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Babasa ito ng kasalukuyang antas ng liwanag gamit ang property na `light` ng `GroveLightSensor` class. Binabasa ng property na ito ang analog value mula sa pin. Pagkatapos, ipapakita ang value na ito sa console.

1. Magdagdag ng maikling isang segundong paghinto sa dulo ng `while` loop dahil hindi kailangang patuloy na suriin ang antas ng liwanag. Nakababawas ng konsumo ng kuryente ng device ang paghinto.

    ```python
    time.sleep(1)
    ```

1. Mula sa VS Code Terminal, patakbuhin ang sumusunod upang patakbuhin ang iyong Python app:

    ```sh
    python3 app.py
    ```

    Ipapakita sa console ang mga value ng liwanag. Sa una, magiging 0 ang value na ito.

1. Sa CounterFit app, baguhin ang value ng light sensor na babasahin ng app. Magagawa mo ito sa isa sa dalawang paraan:

    * Maglagay ng numero sa kahong *Value* para sa light sensor, pagkatapos ay piliin ang **Set** button. Ang numerong ilalagay mo ang magiging value na ibabalik ng sensor.

    * Lagyan ng tsek ang kahong *Random* at maglagay ng value na *Min* at *Max* pagkatapos ay piliin ang **Set** button. Sa tuwing magbabasa ng value ang sensor, babasahin nito ang isang random na numero sa pagitan ng *Min* at *Max*.

    Ipapakita sa console ang mga value na itinakda mo. Baguhin ang mga setting ng *Value* o ng *Random* upang magbago ang value.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Mahahanap mo ang code na ito sa folder na [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Naging matagumpay ang programa mo para sa ilaw-pang-gabi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
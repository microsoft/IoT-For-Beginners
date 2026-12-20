# Sukatin ang temperatura - Virtual IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng temperature sensor sa iyong virtual na IoT device.

## Virtual na Hardware

Gagamit ang virtual na IoT device ng kunwaring Grove Digital Humidity and Temperature sensor. Dahil dito, mananatiling pareho ang lab na ito sa paggamit ng Raspberry Pi na may pisikal na Grove DHT11 sensor.

Pinagsasama ng sensor ang isang **temperature sensor** at isang **humidity sensor**, ngunit sa lab na ito, ang bahagi lang na temperature sensor ang mahalaga sa iyo. Sa pisikal na IoT device, magiging [thermistor](https://wikipedia.org/wiki/Thermistor) ang temperature sensor na sumusukat ng temperatura sa pamamagitan ng pagtukoy sa pagbabago ng resistance habang nagbabago ang temperatura. Karaniwang mga digital sensor ang temperature sensor na panloob na nagko-convert ng nasukat na resistance tungo sa temperatura sa digri Celsius (o Kelvin, o Fahrenheit).

### Idagdag ang mga sensor sa CounterFit

Para gumamit ng virtual na humidity at temperature sensor, kailangan mong idagdag ang dalawang sensor sa CounterFit app

#### Gawain - idagdag ang mga sensor sa CounterFit

Idagdag ang humidity at temperature sensor sa CounterFit app.

1. Gumawa ng bagong Python app sa iyong computer sa isang folder na tinatawag na `temperature-sensor` na may iisang file na tinatawag na `app.py` at isang Python virtual environment, at idagdag ang mga CounterFit pip package.

    > ⚠️ Maaari kang sumangguni sa [mga tagubilin sa paggawa at pagse-set up ng CounterFit Python project sa aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Mag-install ng karagdagang Pip package para mai-install ang CounterFit shim para sa DHT11 sensor. Tiyaking nag-i-install ka mula sa terminal na naka-activate ang virtual environment.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Tiyaking tumatakbo ang CounterFit web app

1. Gumawa ng humidity sensor:

    1. Sa *Gumawa ng sensor* kahon sa *pane ng mga sensor, buksan ang dropdown ng* kahon ng uri ng sensor at piliin ang *Uri ng sensor* kahon at piliin ang *Humidity*.

    1. Iwanang naka *Mga unit* nakatalaga ang *Porsiyento*

    1. Tiyaking ang *Pin* ay nakatakda sa *5*

    1. Piliin ang **Idagdag** button para gumawa ng humidity sensor sa Pin 5

    ![Mga setting ng humidity sensor](../../../../../translated_images/tl/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Gagawin ang humidity sensor at lilitaw ito sa listahan ng mga sensor.

    ![Nagawa na ang humidity sensor](../../../../../translated_images/tl/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Gumawa ng temperature sensor:

    1. Sa *Gumawa ng sensor* kahon sa *pane ng mga sensor, buksan ang dropdown ng* kahon ng uri ng sensor at piliin ang *Uri ng sensor* kahon at piliin ang *Temperature*.

    1. Iwanang naka *Mga unit* nakatalaga ang *Celsius*

    1. Tiyaking ang *Pin* ay nakatakda sa *6*

    1. Piliin ang **Idagdag** button para gumawa ng temperature sensor sa Pin 6

    ![Mga setting ng temperature sensor](../../../../../translated_images/tl/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Gagawin ang temperature sensor at lilitaw ito sa listahan ng mga sensor.

    ![Nagawa na ang temperature sensor](../../../../../translated_images/tl/counterfit-temperature-sensor.f0560236c96a9016.webp)

## I-program ang temperature sensor app

Maaari nang i-program ang temperature sensor app gamit ang mga sensor ng CounterFit.

### Gawain - i-program ang temperature sensor app

I-program ang temperature sensor app.

1. Tiyaking nakabukas ang `temperature-sensor` app sa VS Code

1. Buksan ang `app.py` file

1. Idagdag ang sumusunod na code sa itaas ng `app.py` para ikonekta ang app sa CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Idagdag ang sumusunod na code sa `app.py` file para i-import ang mga kinakailangang library:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Ang `from seeed_dht import DHT` pahayag ay nag-i-import ng `DHT` sensor class para makipag-ugnayan sa virtual na Grove temperature sensor gamit ang shim mula sa `counterfit_shims_seeed_python_dht` module.

1. Idagdag ang sumusunod na code pagkatapos ng code sa itaas para gumawa ng instance ng class na namamahala sa virtual na humidity at temperature sensor:

    ```python
    sensor = DHT("11", 5)
    ```

    Idinedeklara nito ang isang instance ng `DHT` class na namamahala sa virtual na **D**igital **H**umidity and **T**emperature sensor. Ipinapaalam ng unang parameter sa code na virtual na *DHT11* sensor ang ginagamit. Ipinapaalam ng ikalawang parameter sa code na nakakonekta ang sensor sa port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Magdagdag ng walang-hanggang loop pagkatapos ng code sa itaas para kunin ang halaga ng temperature sensor at i-print ito sa console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Ang pagtawag sa `sensor.read()` ay nagbabalik ng tuple ng humidity at temperature. Temperature value lang ang kailangan mo, kaya hindi papansinin ang humidity. Pagkatapos, ipi-print sa console ang temperature value.

1. Magdagdag ng maikling sampung segundong paghinto sa dulo ng `loop` dahil hindi kailangang patuloy na suriin ang mga antas ng temperatura. Nababawasan ng paghinto ang konsumo ng kuryente ng device.

    ```python
    time.sleep(10)
    ```

1. Mula sa VS Code Terminal na naka-activate ang virtual environment, patakbuhin ang sumusunod para patakbuhin ang iyong Python app:

    ```sh
    python app.py
    ```

1. Mula sa CounterFit app, baguhin ang halaga ng temperature sensor na babasahin ng app. Magagawa mo ito sa isa sa dalawang paraan:

    * Maglagay ng numero sa *kahon ng Value* para sa temperature sensor, pagkatapos ay piliin ang **Itakda** button. Ang numerong ilalagay mo ang halagang ibabalik ng sensor.

    * Lagyan ng tsek ang *checkbox na Random* at maglagay ng *Min* at *Max* na halaga, pagkatapos ay piliin ang **Itakda** button. Sa tuwing magbabasa ng halaga ang sensor, random na numero sa pagitan ng *Min* at *Max*.

    Dapat mong makita sa console ang mga halagang itinakda mo. Baguhin ang *Value* o ang mga setting ng *Random* para makita ang pagbabago ng halaga.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Matagumpay ang programa mo para sa temperature sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Sukatin ang halumigmig ng lupa - Virtual IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng capacitive soil moisture sensor sa iyong virtual na IoT device at babasahin ang mga value mula rito.

## Virtual Hardware

Gagamit ang virtual na IoT device ng kunwaring Grove capacitive soil moisture sensor. Dahil dito, magiging katulad ng paggamit ng Raspberry Pi na may pisikal na Grove capacitive soil moisture sensor ang lab na ito.

Sa pisikal na IoT device, capacitive sensor ang soil moisture sensor na sumusukat sa halumigmig ng lupa sa pamamagitan ng pagtukoy sa capacitance ng lupa, isang katangiang nagbabago kasabay ng pagbabago ng halumigmig ng lupa. Habang tumataas ang halumigmig ng lupa, bumababa ang boltahe.

Analog sensor ito, kaya gumagamit ito ng kunwaring 10-bit ADC upang mag-ulat ng value mula 1 hanggang 1,023.

### Idagdag ang soil moisture sensor sa CounterFit

Para gumamit ng virtual na soil moisture sensor, kailangan mo itong idagdag sa CounterFit app

#### Gawain - Idagdag ang soil moisture sensor sa CounterFit

Idagdag ang soil moisture sensor sa CounterFit app.

1. Gumawa ng bagong Python app sa iyong computer sa isang folder na tinatawag na `soil-moisture-sensor` na may iisang file na tinatawag na `app.py` at Python virtual environment, at idagdag ang mga CounterFit pip package.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa at pag-set up ng CounterFit Python project sa aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Tiyaking tumatakbo ang CounterFit web app

1. Gumawa ng soil moisture sensor:

    1. Sa *kahon ng Create sensor* sa panel na *Sensors* ibaba ang listahan ng kahon ng *Sensor type* at piliin ang *Soil Moisture*.

    1. Iwanang nakatakda ang *Units* sa *NoUnits*

    1. Tiyaking nakatakda ang *Pin* sa *0*

    1. Piliin ang **button na Add upang gawin ang** sensor na *Soil Moisture* sa Pin 0

    ![Mga setting ng soil moisture sensor](../../../../../translated_images/tl/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Gagawa ang soil moisture sensor at lilitaw ito sa listahan ng mga sensor.

    ![Ang nalikhang soil moisture sensor](../../../../../translated_images/tl/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## I-program ang app ng soil moisture sensor

Maaari nang i-program ang app ng soil moisture sensor gamit ang mga CounterFit sensor.

### Gawain - I-program ang app ng soil moisture sensor

I-program ang app ng soil moisture sensor.

1. Tiyaking nakabukas ang `soil-moisture-sensor` app sa VS Code

1. Buksan ang `app.py` file

1. Idagdag ang sumusunod na code sa itaas ng `app.py` para ikonekta ang app sa CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Idagdag ang sumusunod na code sa `app.py` file upang mag-import ng ilang kinakailangang library:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Ang `import time` pahayag ay nag-i-import ng `time` module na gagamitin sa ibang pagkakataon sa takdang-araling ito.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Idagdag ang sumusunod na code sa ibaba nito upang gumawa ng instance ng `ADC` class:

    ```python
    adc = ADC()
    ```

1. Magdagdag ng walang-hanggang loop na nagbabasa mula sa ADC na ito sa pin 0 at isinusulat ang resulta sa console. Pagkatapos, matutulog ang loop nang 10 segundo sa pagitan ng mga pagbasa.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Mula sa CounterFit app, baguhin ang value ng soil moisture sensor na babasahin ng app. Magagawa mo ito sa isa sa dalawang paraan:

    * Maglagay ng numero sa kahon na *Value* para sa soil moisture sensor, pagkatapos ay piliin ang button na **Set** Ang numerong ilalagay mo ang magiging value na ibabalik ng sensor.

    * Lagyan ng tsek ang kahong *Random* at maglagay ng value na *Min* at *Max* pagkatapos ay piliin ang button na **Set** Sa tuwing magbabasa ng value ang sensor, babasahin nito ang isang random na numero sa pagitan ng *Min* at *Max*.

1. Patakbuhin ang Python app. Makikita mo sa console ang mga sukat ng halumigmig ng lupa. Baguhin ang *Value* o ang mga setting ng *Random* upang makita ang pagbabago ng value.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Makikita mo ang code na ito sa folder na [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Matagumpay ang iyong programa para sa soil moisture sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
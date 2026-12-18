# Sukatin ang halumigmig ng lupa - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng capacitive soil moisture sensor sa Raspberry Pi mo at babasahin ang mga value mula rito.

## Hardware

Kailangan ng Raspberry Pi ng capacitive soil moisture sensor.

Ang sensor na gagamitin mo ay isang [Capacitive Soil Moisture Sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), na sumusukat sa halumigmig ng lupa sa pamamagitan ng pagtukoy sa capacitance ng lupa, isang katangiang nagbabago habang nagbabago ang halumigmig nito. Habang tumataas ang halumigmig ng lupa, bumababa ang boltahe.

Isa itong analog sensor, kaya gumagamit ito ng analog pin at ng 10-bit ADC sa Grove Base Hat sa Pi upang i-convert ang boltahe bilang digital signal na mula 1 hanggang 1,023. Pagkatapos, ipinapadala ito sa I<sup>2</sup>C sa pamamagitan ng GPIO pins sa Pi.

### Ikonekta ang soil moisture sensor

Maaaring ikonekta sa Raspberry Pi ang Grove soil moisture sensor.

#### Gawain - ikonekta ang soil moisture sensor

Ikonekta ang soil moisture sensor.

![Isang Grove soil moisture sensor](../../../../../translated_images/tl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng soil moisture sensor. Isang direksiyon lang ang tamang pagkakasaksak nito.

1. Habang nakapatay ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa analog socket na may markang **A0** sa Grove Base Hat na nakakabit sa Pi. Ito ang pangalawang socket mula sa kanan, sa hanay ng mga socket na katabi ng GPIO pins.

![Nakakonekta ang Grove soil moisture sensor sa A0 socket](../../../../../translated_images/tl/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Ipasok ang soil moisture sensor sa lupa. Mayroon itong 'linya ng pinakamataas na posisyon'—isang puting linyang nakaguhit sa sensor. Ipasok ang sensor hanggang sa linyang ito, pero huwag lumampas dito.

![Ang Grove soil moisture sensor na nakabaon sa lupa](../../../../../translated_images/tl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## I-program ang soil moisture sensor

Maaari nang i-program ang Raspberry Pi upang gamitin ang nakakabit na soil moisture sensor.

### Gawain - i-program ang soil moisture sensor

I-program ang device.

1. Buksan ang Pi at hintaying mag-boot ito

1. Buksan ang VS Code, direkta man sa Pi o sa pamamagitan ng pagkonekta gamit ang Remote SSH extension.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pag-set up at pagbubukas ng VS Code sa nightlight - aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Sa terminal, gumawa ng bagong folder sa `pi` home directory ng user na tinatawag na `soil-moisture-sensor`. Gumawa ng file sa folder na ito na tinatawag na `app.py`.

1. Buksan ang folder na ito sa VS Code

1. Idagdag ang sumusunod na code sa `app.py` file upang mag-import ng ilang kinakailangang library:

    ```python
    import time
    from grove.adc import ADC
    ```

    Ang `import time` statement ay nag-i-import ng `time` module na gagamitin sa susunod na bahagi ng gawaing ito.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Idagdag ang sumusunod na code sa ibaba nito upang gumawa ng instance ng `ADC` class:

    ```python
    adc = ADC()
    ```

1. Magdagdag ng walang-hanggang loop na nagbabasa mula sa ADC na ito sa A0 pin at isinusulat ang resulta sa console. Pagkatapos, maaaring maghintay nang 10 segundo ang loop na ito sa pagitan ng mga pagbasa.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Patakbuhin ang Python app. Makikita mo sa console ang mga sukat ng halumigmig ng lupa. Magdagdag ng tubig sa lupa o alisin ang sensor dito, at obserbahan kung paano nagbabago ang value.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Sa halimbawang output sa itaas, makikita mong bumababa ang boltahe habang nagdaragdag ng tubig.

> 💁 Makikita mo ang code na ito sa folder na [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Matagumpay ang programa mo para sa soil moisture sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
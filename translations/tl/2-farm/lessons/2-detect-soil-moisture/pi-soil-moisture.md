# Sukatin ang kahalumigmigan ng lupa - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng capacitive soil moisture sensor sa iyong Raspberry Pi at babasahin ang mga value mula rito.

## Hardware

Kailangan ng Raspberry Pi ng capacitive soil moisture sensor.

Ang sensor na gagamitin mo ay isang [Capacitive Soil Moisture Sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), na sumusukat sa kahalumigmigan ng lupa sa pamamagitan ng pagtukoy sa capacitance ng lupa—isang katangiang nagbabago kasabay ng pagbabago ng kahalumigmigan nito. Habang tumataas ang kahalumigmigan ng lupa, bumababa ang boltahe.

Isa itong analog sensor, kaya gumagamit ito ng analog pin at ng 10-bit ADC sa Grove Base Hat ng Pi upang gawing digital signal na mula 1 hanggang 1,023 ang boltahe. Pagkatapos, ipinapadala ito sa pamamagitan ng I<sup>2</sup>C gamit ang mga GPIO pin ng Pi.

### Ikonekta ang sensor ng kahalumigmigan ng lupa

Maaaring ikonekta sa Raspberry Pi ang Grove soil moisture sensor.

#### Gawain - ikonekta ang sensor ng kahalumigmigan ng lupa

Ikonekta ang sensor ng kahalumigmigan ng lupa.

![Isang Grove soil moisture sensor](../../../../../translated_images/tl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng sensor ng kahalumigmigan ng lupa. Isang direksiyon lamang ang tamang pagsaksak nito.

1. Habang naka-off ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa analog socket na may markang **A0** sa Grove Base Hat na nakakabit sa Pi. Ito ang ikalawang socket mula sa kanan, sa hanay ng mga socket sa tabi ng mga GPIO pin.

![Nakakonekta ang Grove soil moisture sensor sa socket na A0](../../../../../translated_images/tl/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Ipasok ang sensor ng kahalumigmigan ng lupa sa lupa. Mayroon itong 'linya ng pinakamataas na posisyon'—isang puting guhit sa sensor. Ipasok ang sensor hanggang sa guhit, ngunit huwag itong lampasan.

![Ang Grove soil moisture sensor na nakabaon sa lupa](../../../../../translated_images/tl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## I-program ang sensor ng kahalumigmigan ng lupa

Maaari nang i-program ang Raspberry Pi upang gamitin ang nakakabit na sensor ng kahalumigmigan ng lupa.

### Gawain - i-program ang sensor ng kahalumigmigan ng lupa

I-program ang device.

1. Buksan ang Pi at hintaying mag-boot ito

1. Buksan ang VS Code nang direkta sa Pi o kumonekta rito gamit ang Remote SSH extension.

    > ⚠️ Maaari kang sumangguni sa [mga tagubilin sa pag-set up at pagbubukas ng VS Code sa nightlight - aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Mula sa terminal, gumawa ng bagong folder sa `pi` home directory ng user na pinangalanang `soil-moisture-sensor`. Gumawa ng file sa folder na ito na pinangalanang `app.py`.

1. Buksan ang folder na ito sa VS Code

1. Idagdag ang sumusunod na code sa `app.py` file upang i-import ang ilang kinakailangang library:

    ```python
    import time
    from grove.adc import ADC
    ```

    Ang `import time` na pahayag ay nag-i-import ng `time` module na gagamitin sa susunod na bahagi ng takdang-araling ito.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Idagdag ang sumusunod na code sa ibaba nito upang gumawa ng instance ng `ADC` class:

    ```python
    adc = ADC()
    ```

1. Magdagdag ng walang-hanggang loop na nagbabasa mula sa ADC na ito sa pin na A0 at isinusulat ang resulta sa console. Pagkatapos, maaaring maghintay nang 10 segundo ang loop bago muling magbasa.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Patakbuhin ang Python app. Makikita mo sa console ang mga sukat ng kahalumigmigan ng lupa. Diligan ang lupa o alisin ang sensor dito, at obserbahan kung paano nagbabago ang value.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Sa halimbawang output sa itaas, makikita mong bumababa ang boltahe habang dinadagdagan ng tubig ang lupa.

> 💁 Makikita mo ang code na ito sa [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) na folder.

😀 Matagumpay na gumagana ang iyong programa para sa sensor ng kahalumigmigan ng lupa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
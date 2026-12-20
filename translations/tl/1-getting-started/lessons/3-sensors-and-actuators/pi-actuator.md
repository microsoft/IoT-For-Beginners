# Bumuo ng ilaw-panggabi - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng LED sa iyong Raspberry Pi at gagamitin ito para gumawa ng ilaw-panggabi.

## Hardware

Kailangan na ngayon ng ilaw-panggabi ng actuator.

Ang actuator ay isang **LED**, isang [light-emitting diode](https://wikipedia.org/wiki/Light-emitting_diode) na naglalabas ng liwanag kapag dumadaloy dito ang kuryente. Isa itong digital actuator na may 2 estado: nakasindi at nakapatay. Kapag nagpadala ng value na 1, sisindi ang LED; kapag 0 naman, mamamatay ito. Isa itong panlabas na Grove actuator na kailangang ikonekta sa Grove Base hat ng Raspberry Pi.

Ganito ang lohika ng ilaw-panggabi sa pseudocode:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Ikonekta ang LED

Isang module ang Grove LED na may mapagpipiliang mga LED, kaya maaari mong piliin ang kulay.

#### Gawain - ikonekta ang LED

Ikonekta ang LED.

![Isang Grove LED](../../../../../translated_images/tl/grove-led.6c853be93f473cf2.webp)

1. Piliin ang paborito mong LED at ipasok ang mga paa nito sa dalawang butas sa LED module.

    Ang mga LED ay mga light-emitting diode, at ang mga diode ay mga elektronikong device na dinadaluyan lamang ng kuryente sa iisang direksyon. Ibig sabihin, kailangang ikonekta nang tama ang LED; kung hindi, hindi ito gagana.

    Positibo ang isa sa mga paa ng LED at negatibo naman ang isa. Hindi ganap na bilog ang LED at bahagya itong mas patag sa isang gilid. Ang bahagyang mas patag na gilid ang negatibong paa. Kapag ikinokonekta ang LED sa module, tiyaking nakakonekta ang paa sa may bilugang gilid sa socket na may markang **+** sa panlabas na bahagi ng module, at ang mas patag na gilid naman ay nakakonekta sa socket na mas malapit sa gitna ng module.

1. May spin button ang LED module na nagbibigay-daan sa pagkontrol sa liwanag nito. Itaas muna ito sa pinakamataas na antas sa pamamagitan ng pagpihit nang pakaliwa hanggang sa pinakadulo gamit ang maliit na Phillips screwdriver.

1. Isaksak ang isang dulo ng Grove cable sa socket ng LED module. Iisa lang ang tamang direksiyon ng pagkakasaksak nito.

1. Habang nakapatay ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa digital socket na may markang **D5** sa Grove Base hat na nakakabit sa Pi. Ito ang ikalawang socket mula sa kaliwa, sa hanay ng mga socket sa tabi ng mga GPIO pin.

![Ang Grove LED na nakakonekta sa socket D5](../../../../../translated_images/tl/pi-led.97f1d474981dc35d.webp)

## Iprograma ang ilaw-panggabi

Maaari nang iprograma ang ilaw-panggabi gamit ang Grove light sensor at Grove LED.

### Gawain - iprograma ang ilaw-panggabi

Iprograma ang ilaw-panggabi.

1. Buksan ang Pi at hintaying mag-boot ito

1. Buksan sa VS Code ang proyektong ilaw-panggabi na ginawa mo sa naunang bahagi ng gawaing ito. Maaari mong patakbuhin ito nang direkta sa Pi o kumonekta gamit ang Remote SSH extension.

1. Idagdag ang sumusunod na code sa `app.py` file para mag-import ng kinakailangang library. Idagdag ito sa itaas, sa ilalim ng iba pang `import` mga linya.

    ```python
    from grove.grove_led import GroveLed
    ```

    Ang `from grove.grove_led import GroveLed` pahayag ay nag-i-import ng `GroveLed` mula sa mga library ng Grove Python. May code ang library na ito para makipag-ugnayan sa Grove LED.

1. Idagdag ang sumusunod na code pagkatapos ng `light_sensor` deklarasyon para gumawa ng instance ng class na namamahala sa LED:

    ```python
    led = GroveLed(5)
    ```

    Ang linyang `led = GroveLed(5)` ay gumagawa ng instance ng `GroveLed` class na kumokonekta sa pin **D5** - ang digital Grove pin kung saan nakakonekta ang LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Magdagdag ng pagsusuri sa loob ng `while` loop, bago ang `time.sleep` para suriin ang antas ng liwanag at buksan o patayin ang LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Sinusuri ng code na ito ang value na `light` value. Kung mas mababa ito sa 300, tinatawag nito ang `on` method ng `GroveLed` class na nagpapadala ng digital value na 1 sa LED para sindihan ito. Kung ang light value ay katumbas o higit sa 300, tinatawag nito ang `off` method at nagpapadala ng digital value na 0 sa LED para patayin ito.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Sa VS Code Terminal, patakbuhin ang sumusunod para patakbuhin ang Python app mo:

    ```sh
    python3 app.py
    ```

    Ipapakita ang mga light value sa console.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Takpan at alisan ng takip ang light sensor. Pansinin na sisindi ang LED kapag 300 o mas mababa ang antas ng liwanag, at mamamatay naman ito kapag mas mataas sa 300 ang antas ng liwanag.

    > 💁 Kung hindi sumisindi ang LED, tiyaking tama ang pagkakakonekta nito at nakatakda sa pinakamataas na antas ang spin button.

![Ang LED na nakakonekta sa Pi na bumubukas at namamatay habang nagbabago ang antas ng liwanag](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Makikita mo ang code na ito sa folder na [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Matagumpay ang programa mo para sa ilaw-panggabi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
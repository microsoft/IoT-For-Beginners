# Bumuo ng ilaw-panggabi - Virtual IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng LED sa iyong virtual na IoT device at gagamitin ito para gumawa ng ilaw-panggabi.

## Virtual Hardware

Kailangan ng ilaw-panggabi ng isang actuator, na gagawin sa CounterFit app.

Ang actuator ay isang **LED**. Sa isang pisikal na IoT device, isa itong [light-emitting diode](https://wikipedia.org/wiki/Light-emitting_diode) na naglalabas ng liwanag kapag dumadaloy dito ang kuryente. Isa itong digital actuator na may 2 estado: naka-on at naka-off. Kapag nagpadala ng value na 1, bubukas ang LED; kapag 0 naman, mamamatay ito.

Ganito ang lohika ng ilaw-panggabi sa pseudo-code:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Idagdag ang actuator sa CounterFit

Para gumamit ng virtual na LED, kailangan mo itong idagdag sa CounterFit app

#### Gawain - idagdag ang actuator sa CounterFit

Idagdag ang LED sa CounterFit app.

1. Tiyaking tumatakbo ang CounterFit web app mula sa naunang bahagi ng takdang-araling ito. Kung hindi, simulan ito at idagdag muli ang light sensor.

1. Gumawa ng LED:

    1. Sa *Create actuator* na kahon sa *Actuator* pane, buksan ang dropdown ng *Actuator type* na kahon at piliin ang *LED*.

    1. Itakda ang *Pin* sa *5*

    1. Piliin ang button na **Add** para gawin ang LED sa Pin 5

    ![Mga setting ng LED](../../../../../translated_images/tl/counterfit-create-led.ba9db1c9b8c622a6.webp)

    Gagawin ang LED at lalabas ito sa listahan ng mga actuator.

    ![Ang nagawang LED](../../../../../translated_images/tl/counterfit-led.c0ab02de6d256ad8.webp)

    Kapag nagawa na ang LED, maaari mong baguhin ang kulay gamit ang *Color* picker. Piliin ang button na **Set** para baguhin ang kulay pagkatapos mo itong piliin.

### I-program ang ilaw-panggabi

Maaari nang i-program ang ilaw-panggabi gamit ang light sensor at LED ng CounterFit.

#### Gawain - i-program ang ilaw-panggabi

I-program ang ilaw-panggabi.

1. Buksan sa VS Code ang proyektong nightlight na ginawa mo sa naunang bahagi ng takdang-araling ito. Isara at likhain muli ang terminal para matiyak na tumatakbo ito gamit ang virtual environment, kung kinakailangan.

1. Buksan ang `app.py` file

1. Idagdag ang sumusunod na code sa `app.py` file para kumonekta at mag-import ng kinakailangang library. Idagdag ito sa itaas, sa ilalim ng iba pang `import` linya.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Ang `from counterfit_shims_grove.grove_led import GroveLed` pahayag ay nag-i-import ng `GroveLed` mula sa mga Python library ng CounterFit Grove shim. May code ang library na ito para makipag-ugnayan sa LED na ginawa sa CounterFit app.

1. Idagdag ang sumusunod na code pagkatapos ng `light_sensor` deklarasyon para gumawa ng instance ng class na namamahala sa LED:

    ```python
    led = GroveLed(5)
    ```

    Ang linyang `led = GroveLed(5)` ay gumagawa ng instance ng `GroveLed` class na kumokonekta sa pin **5** - ang CounterFit Grove pin kung saan nakakonekta ang LED.

1. Magdagdag ng pagsusuri sa loob ng `while` loop, at bago ang `time.sleep` para suriin ang antas ng liwanag at buksan o patayin ang LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Sinusuri ng code na ito ang value ng `light` . Kung mas mababa ito sa 300, tatawagin nito ang `on` method ng `GroveLed` class na nagpapadala ng digital value na 1 sa LED at binubuksan ito. Kung ang value ng liwanag ay 300 o higit pa, tatawagin nito ang `off` method, na nagpapadala ng digital value na 0 sa LED at pinapatay ito.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Mula sa VS Code Terminal, patakbuhin ang sumusunod para patakbuhin ang iyong Python app:

    ```sh
    python3 app.py
    ```

    Ipapakita ang mga value ng liwanag sa console.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Baguhin ang *Value* o ang *Random* na mga setting para mag-iba ang antas ng liwanag at maging mas mataas o mas mababa sa 300. Bubukas at mamamatay ang LED.

![Ang LED sa CounterFit app na bumubukas at namamatay habang nagbabago ang antas ng liwanag](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Makikita mo ang code na ito sa folder na [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Matagumpay ang programa mo ng ilaw-panggabi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
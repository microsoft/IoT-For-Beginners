# Gumawa ng nightlight - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng LED sa iyong Wio Terminal at gagamitin ito para gumawa ng nightlight.

## Hardware

Kailangan na ngayon ng nightlight ng actuator.

Ang actuator ay isang **LED**, isang [diyodong naglalabas ng liwanag](https://wikipedia.org/wiki/Light-emitting_diode) na naglalabas ng liwanag kapag dumadaloy dito ang kuryente. Isa itong digital actuator na may 2 estado: bukas at patay. Kapag nagpadala ng halagang 1, bubukas ang LED; kapag 0 naman, mamamatay ito. Isa itong panlabas na Grove actuator at kailangang ikonekta sa Wio Terminal.

Ganito ang lohika ng nightlight sa pseudo-code:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Ikonekta ang LED

May kasamang iba’t ibang LED ang Grove LED module, kaya maaari mong piliin ang kulay.

#### Gawain - ikonekta ang LED

Ikonekta ang LED.

![Isang Grove LED](../../../../../translated_images/tl/grove-led.6c853be93f473cf2.webp)

1. Piliin ang paborito mong LED at ipasok ang mga paa nito sa dalawang butas ng LED module.

    Ang mga LED ay mga diyodong naglalabas ng liwanag, at ang mga diode ay mga elektronikong aparatong dinadaluyan lang ng kuryente sa iisang direksiyon. Ibig sabihin, kailangang ikonekta ang LED sa tamang direksiyon; kung hindi, hindi ito gagana.

    Positibo ang isang paa ng LED, at negatibo naman ang isa pa. Hindi eksaktong bilog ang LED at bahagya itong mas patag sa isang panig. Ang bahagyang mas patag na panig ang negatibong paa. Kapag ikinonekta mo ang LED sa module, tiyaking nakakonekta ang paa sa may bilugang panig sa socket na may markang **+** sa panlabas na bahagi ng module, at nakakonekta naman ang patag na panig sa socket na mas malapit sa gitna ng module.

1. May spin button ang LED module na nagbibigay-daan para makontrol mo ang liwanag nito. Para magsimula, itaas ito nang husto sa pamamagitan ng pagpihit nito nang pakaliwa hanggang sa dulo gamit ang maliit na Phillips screwdriver.

1. Ipasok ang isang dulo ng Grove cable sa socket ng LED module. Iisang direksiyon lang ang puwedeng pagpasukan nito.

1. Habang hindi nakakonekta ang Wio Terminal sa iyong computer o sa iba pang pinagmumulan ng kuryente, ikonekta ang kabilang dulo ng Grove cable sa kanang Grove socket ng Wio Terminal kapag nakaharap ka sa screen. Ito ang socket na pinakamalayo sa power button.

    > 💁 Maaaring gamitin ang kanang Grove socket para sa mga analog o digital sensor at actuator. Ang kaliwang socket ay para sa I<sup>2</sup>C at mga digital sensor at actuator lang. Tatalakayin ang I<sup>2</sup>C sa susunod na aralin.

![Nakakonekta ang Grove LED sa kanang socket](../../../../../translated_images/tl/wio-led.265a1897e72d7f21.webp)

## I-program ang nightlight

Maaari nang i-program ang nightlight gamit ang built-in na light sensor at Grove LED.

### Gawain - i-program ang nightlight

I-program ang nightlight.

1. Buksan sa VS Code ang nightlight project na ginawa mo sa naunang bahagi ng gawaing ito

1. Idagdag ang sumusunod na linya sa dulo ng `setup` function:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Kinokontrol ng linyang ito ang pin na ginagamit para makipag-ugnayan sa LED sa pamamagitan ng Grove port.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Idagdag ang sumusunod na code kaagad bago ang `delay` sa loop function:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Sinusuri ng code na ito ang halaga ng `light` value. Kung mas mababa ito sa 300, nagpapadala ito ng halagang `HIGH` sa `D0` digital pin. Ang `HIGH` ay halagang 1 na nagbubukas sa LED. Kung ang liwanag ay katumbas o mas mataas sa 300, ipinapadala sa pin ang halagang `LOW` 0, na pinapatay ang LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Ikonekta muli ang Wio Terminal sa iyong computer at i-upload ang bagong code gaya ng ginawa mo kanina.

1. Ikonekta ang Serial Monitor. Ipapakita sa terminal ang mga halaga ng liwanag.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Takpan at alisan ng takip ang light sensor. Pansinin kung paano umiilaw ang LED kapag 300 o mas mababa ang antas ng liwanag, at namamatay kapag higit sa 300 ang antas ng liwanag.

![Nakakonekta ang LED sa WIO at bumubukas at namamatay ito habang nagbabago ang antas ng liwanag](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Makikita mo ang code na ito sa folder na [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Matagumpay ang iyong nightlight program!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
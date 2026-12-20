# Kontrolin ang relay - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng relay sa Wio Terminal mo bukod pa sa sensor ng kahalumigmigan ng lupa, at kokontrolin ito batay sa antas ng kahalumigmigan ng lupa.

## Hardware

Nangangailangan ng relay ang Wio Terminal.

Ang relay na gagamitin mo ay isang [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), isang relay na karaniwang bukas (ibig sabihin, bukas o hindi nakakonekta ang output circuit kapag walang ipinadalang signal sa relay) na kayang humawak ng mga output circuit na hanggang 250 V at 10 A.

Isa itong digital actuator, kaya ikinokonekta ito sa mga digital pin ng Wio Terminal. Ginagamit na ang pinagsamang analog/at digital port para sa sensor ng kahalumigmigan ng lupa, kaya ikinakabit ito sa kabilang port, na pinagsamang I<sub>2</sub>C at digital port.

### Ikonekta ang relay

Maaaring ikonekta ang Grove relay sa digital port ng Wio Terminal.

#### Gawain

Ikonekta ang relay.

![Isang Grove relay](../../../../../translated_images/tl/grove-relay.d426958ca210fbd0.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng relay. Iisa lamang ang tamang direksiyon ng pagsaksak nito.

1. Habang hindi nakakonekta ang Wio Terminal sa computer mo o sa iba pang power supply, ikonekta ang kabilang dulo ng Grove cable sa socket ng Grove sa kaliwang bahagi ng Wio Terminal kapag nakaharap ka sa screen. Iwanang nakakonekta ang sensor ng kahalumigmigan ng lupa sa socket sa kanan.

![Nakakonekta ang Grove relay sa socket sa kaliwa, at ang sensor ng kahalumigmigan ng lupa sa socket sa kanan](../../../../../translated_images/tl/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Ipasok ang sensor ng kahalumigmigan ng lupa sa lupa kung hindi mo pa ito nagagawa mula sa nakaraang aralin.

## Iprograma ang relay

Maaari nang i-programa ang Wio Terminal para gamitin ang nakakabit na relay.

### Gawain

Iprograma ang device.

1. Buksan ang `soil-moisture-sensor` proyekto mula sa nakaraang aralin sa VS Code kung hindi pa ito nakabukas. Magdaragdag ka sa proyektong ito.

2. Walang library para sa actuator na ito—digital actuator ito na kinokontrol ng signal na mataas o mababa. Para i-on ito, magpadala ng mataas na signal sa pin (3.3 V), at para i-off ito, magpadala ng mababang signal (0 V). Magagawa mo ito gamit ang built-in na Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) function. Magsimula sa pagdaragdag ng sumusunod sa dulo ng `setup` function upang i-set up ang pinagsamang I<sub>2</sub>C/digital port bilang output pin na magpapadala ng boltahe sa relay:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` ang numero ng port para sa pinagsamang I<sub>2</sub>C/digital port.

1. Para subukan kung gumagana ang relay, idagdag ang sumusunod sa `loop` function, kasunod ng panghuling `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Nagsusulat ang code ng mataas na signal sa pin na nakakonekta sa relay upang i-on ito, at naghihintay nang 500 ms (kalahating segundo), pagkatapos ay nagsusulat ng mababang signal upang i-off ang relay.

1. Buuin at i-upload ang code sa Wio Terminal.

1. Pagkatapos ma-upload, mag-o-on at mag-o-off ang relay kada 10 segundo, na may kalahating segundong pagitan ng pag-on at pag-off. Maririnig mo ang pag-click ng relay kapag nag-on ito at muli kapag nag-off. Sisindi ang LED sa Grove board kapag naka-on ang relay, at mamamatay kapag naka-off ito.

    ![Pag-on at pag-off ng relay](../../../../../images/relay-turn-on-off.gif)

## Kontrolin ang relay gamit ang kahalumigmigan ng lupa

Ngayong gumagana na ang relay, maaari itong kontrolin bilang tugon sa mga pagbasa ng kahalumigmigan ng lupa.

### Gawain

Kontrolin ang relay.

1. Burahin ang 3 linya ng code na idinagdag mo para subukan ang relay. Palitan ang mga ito ng sumusunod na code:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Sinusuri ng code na ito ang antas ng kahalumigmigan ng lupa gamit ang sensor ng kahalumigmigan ng lupa. Kung lampas ito sa 450, ino-on nito ang relay, at io-off naman ito kapag bumaba ito sa 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Buuin at i-upload ang code sa Wio Terminal.

1. Subaybayan ang device gamit ang serial monitor. Makikita mong mag-o-on o mag-o-off ang relay depende sa antas ng kahalumigmigan ng lupa. Subukan ito sa tuyong lupa, at pagkatapos ay dagdagan ng tubig.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Matagumpay ang programa mo na kumokontrol ng relay gamit ang sensor ng kahalumigmigan ng lupa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
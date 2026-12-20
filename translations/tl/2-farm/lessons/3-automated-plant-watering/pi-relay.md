# Kontrolin ang relay - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng relay sa iyong Raspberry Pi bukod pa sa sensor ng kahalumigmigan ng lupa, at kokontrolin ito batay sa antas ng kahalumigmigan ng lupa.

## Hardware

Nangangailangan ang Raspberry Pi ng relay.

Ang relay na gagamitin mo ay isang [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), isang relay na karaniwang bukas (na nangangahulugang bukas o hindi nakakonekta ang output circuit kapag walang ipinadadalang signal sa relay) na kayang humawak ng mga output circuit na hanggang 250V at 10A.

Isa itong digital actuator, kaya kumokonekta ito sa isang digital pin sa Grove Base Hat.

### Ikonekta ang relay

Maaaring ikonekta ang Grove relay sa Raspberry Pi.

#### Gawain

Ikonekta ang relay.

![Isang Grove relay](../../../../../translated_images/tl/grove-relay.d426958ca210fbd0.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng relay. Iisa lang ang tamang direksiyon ng pagkakasaksak nito.

1. Habang nakapatay ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa digital socket na may markang **D5** sa Grove Base Hat na nakakabit sa Pi. Ito ang pangalawang socket mula sa kaliwa, sa hanay ng mga socket sa tabi ng mga GPIO pin. Panatilihing nakakonekta ang sensor ng kahalumigmigan ng lupa sa **A0** na socket.

![Nakakonekta ang Grove relay sa socket na D5, at nakakonekta ang sensor ng kahalumigmigan ng lupa sa socket na A0](../../../../../translated_images/tl/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Ipasok sa lupa ang sensor ng kahalumigmigan ng lupa, kung hindi mo pa ito nagagawa sa nakaraang aralin.

## I-program ang relay

Maaari nang i-program ang Raspberry Pi para gamitin ang nakakabit na relay.

### Gawain

I-program ang device.

1. Buksan ang Pi at hintaying mag-boot ito

1. Buksan ang `soil-moisture-sensor` proyekto mula sa nakaraang aralin sa VS Code kung hindi pa ito nakabukas. Magdaragdag ka sa proyektong ito.

1. Idagdag ang sumusunod na code sa `app.py` file sa ibaba ng mga kasalukuyang import:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Ini-import ng pahayag na ito ang `GroveRelay` mula sa mga Grove Python library para makipag-ugnayan sa Grove relay.

1. Idagdag ang sumusunod na code sa ibaba ng deklarasyon ng `ADC` class para gumawa ng isang `GroveRelay` instance:

    ```python
    relay = GroveRelay(5)
    ```

    Gumagawa ito ng relay gamit ang pin na **D5**, ang digital pin kung saan mo ikinonekta ang relay.

1. Para subukan kung gumagana ang relay, idagdag ang sumusunod sa `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Binubuksan ng code ang relay, naghihintay nang 0.5 segundo, at saka pinapatay ang relay.

1. Patakbuhin ang Python app. Bubukas at papatayin ang relay kada 10 segundo, na may kalahating segundong pagitan sa pagbukas at pagpatay nito. Maririnig mong magki-click ang relay kapag bumukas ito at muli kapag namatay. Sisindi ang LED sa Grove board kapag bukas ang relay, at mamamatay kapag patay na ito.

    ![Pagbukas at pagpatay sa relay](../../../../../images/relay-turn-on-off.gif)

## Kontrolin ang relay gamit ang kahalumigmigan ng lupa

Ngayong gumagana na ang relay, maaari itong kontrolin bilang tugon sa mga pagbasa ng kahalumigmigan ng lupa.

### Gawain

Kontrolin ang relay.

1. Burahin ang 3 linya ng code na idinagdag mo para subukan ang relay. Palitan ang mga ito ng sumusunod na code:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Sinusuri ng code na ito ang antas ng kahalumigmigan ng lupa mula sa sensor. Kung lampas ito sa 450, bubuksan nito ang relay; papatayin naman ito kapag bumaba sa 450 ang antas.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Patakbuhin ang Python app. Makikita mong bubukas o papatayin ang relay depende sa antas ng kahalumigmigan ng lupa. Subukan ito sa tuyong lupa, at pagkatapos ay magdagdag ng tubig.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Tagumpay ang program mo kung saan kinokontrol ng sensor ng kahalumigmigan ng lupa ang relay!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
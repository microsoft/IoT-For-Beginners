# Kontrolin ang relay - Virtual na IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng relay sa iyong virtual na IoT device bukod pa sa sensor ng halumigmig ng lupa, at kokontrolin ito batay sa antas ng halumigmig ng lupa.

## Virtual na Hardware

Gagamit ang virtual na IoT device ng isang ginayang Grove relay. Dahil dito, magiging kapareho ng lab na ito ang paggamit ng Raspberry Pi na may pisikal na Grove relay.

Sa isang pisikal na IoT device, normally-open na relay ang gagamitin (ibig sabihin, bukas o hindi nakakonekta ang output circuit kapag walang ipinapadalang signal sa relay). Kayang humawak ng ganitong relay ng mga output circuit na hanggang 250V at 10A.

### Idagdag ang relay sa CounterFit

Para gumamit ng virtual na relay, kailangan mo itong idagdag sa CounterFit app

#### Gawain

Idagdag ang relay sa CounterFit app.

1. Buksan ang `soil-moisture-sensor` proyekto mula sa nakaraang aralin sa VS Code kung hindi pa ito nakabukas. Magdaragdag ka sa proyektong ito.

1. Tiyaking tumatakbo ang CounterFit web app

1. Gumawa ng relay:

    1. Sa *Create actuator* kahon sa *panel na* , buksan ang drop-down ng *kahon na* at piliin ang *Relay*.

    1. Itakda ang *Pin* sa *5*

    1. Piliin ang **Add** button para gawin ang relay sa Pin 5

    ![Mga setting ng relay](../../../../../translated_images/tl/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Gagawin ang relay at lalabas ito sa listahan ng mga actuator.

    ![Ang ginawang relay](../../../../../translated_images/tl/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## I-program ang relay

Maaari nang i-program ang app ng sensor ng halumigmig ng lupa upang gamitin ang virtual na relay.

### Gawain

I-program ang virtual na device.

1. Buksan ang `soil-moisture-sensor` proyekto mula sa nakaraang aralin sa VS Code kung hindi pa ito nakabukas. Magdaragdag ka sa proyektong ito.

1. Idagdag ang sumusunod na code sa `app.py` file sa ilalim ng mga kasalukuyang import:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Ini-import ng pahayag na ito ang `GroveRelay` mula sa mga library ng Grove Python shim upang makipag-ugnayan sa virtual na Grove relay.

1. Idagdag ang sumusunod na code sa ilalim ng deklarasyon ng `ADC` class upang gumawa ng isang `GroveRelay` instance:

    ```python
    relay = GroveRelay(5)
    ```

    Gumagawa ito ng relay gamit ang pin na **5**, ang pin na pinagkonektahan mo ng relay.

1. Para subukan kung gumagana ang relay, idagdag ang sumusunod sa `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Binubuksan ng code ang relay, naghihintay nang 0.5 segundo, at pagkatapos ay isinasara ito.

1. Patakbuhin ang Python app. Bubukas at magsasara ang relay kada 10 segundo, na may kalahating segundong pagitan sa pagbukas at pagsasara nito. Makikita mong nagsasara at bumubukas ang virtual na relay sa CounterFit app habang binubuksan at isinasara ito ng programa.

    ![Pagbukas at pagsasara ng virtual na relay](../../../../../images/virtual-relay-turn-on-off.gif)

## Kontrolin ang relay batay sa halumigmig ng lupa

Ngayong gumagana na ang relay, maaari itong kontrolin batay sa mga sukat ng halumigmig ng lupa.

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

    Sinusuri ng code na ito ang antas ng halumigmig ng lupa mula sa sensor nito. Kung lampas ito sa 450, bubuksan nito ang relay; isasara naman ito kapag bumaba sa 450 ang antas.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Patakbuhin ang Python app. Makikita mong bubukas o magsasara ang relay depende sa antas ng halumigmig ng lupa. Baguhin ang *Value* o ang *Random* mga setting ng sensor ng halumigmig ng lupa upang makita ang pagbabago ng halaga.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Makikita mo ang code na ito sa [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) na folder.

😀 Matagumpay mong nagawa ang programang gumagamit ng virtual na sensor ng halumigmig ng lupa para kontrolin ang relay!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
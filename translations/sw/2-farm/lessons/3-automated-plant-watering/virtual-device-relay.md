# Dhibiti relay - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza relay kwenye kifaa chako pepe cha IoT pamoja na kihisi cha unyevu wa udongo, kisha uidhibiti kulingana na kiwango cha unyevu wa udongo.

## Vifaa pepe

Kifaa pepe cha IoT kitatumia relay ya Grove iliyoigwa. Hii inafanya maabara hii iwe sawa na kutumia Raspberry Pi yenye relay halisi ya Grove.

Katika kifaa halisi cha IoT, relay ingekuwa relay ambayo kwa kawaida huwa wazi (yaani saketi ya kutoa matokeo huwa wazi, au haijaunganishwa wakati hakuna ishara inayotumwa kwenye relay). Relay ya aina hii inaweza kushughulikia saketi za kutoa matokeo za hadi 250V na 10A.

### Ongeza relay kwenye CounterFit

Ili kutumia relay pepe, unahitaji kuiongeza kwenye programu ya CounterFit

#### Kazi

Ongeza relay kwenye programu ya CounterFit.

1. Fungua `soil-moisture-sensor` mradi wa somo lililopita katika VS Code ikiwa bado haujafunguliwa. Utaongeza vitu kwenye mradi huu.

1. Hakikisha programu ya wavuti ya CounterFit inaendeshwa

1. Unda relay:

    1. Katika kisanduku cha *Unda kitendaji* kilicho kwenye kidirisha cha *Vitendaji* shusha menyu ya kisanduku cha *Aina ya kitendaji* na uchague *Relay*.

    1. Weka *Pini* kuwa *5*

    1. Chagua kitufe cha **Ongeza** ili kuunda relay kwenye Pini 5

    ![Mipangilio ya relay](../../../../../translated_images/sw/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relay itaundwa na kuonekana kwenye orodha ya vitendaji.

    ![Relay iliyoundwa](../../../../../translated_images/sw/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Panga relay

Sasa programu ya kihisi cha unyevu wa udongo inaweza kupangwa kutumia relay pepe.

### Kazi

Panga kifaa pepe.

1. Fungua `soil-moisture-sensor` mradi wa somo lililopita katika VS Code ikiwa bado haujafunguliwa. Utaongeza vitu kwenye mradi huu.

1. Ongeza msimbo ufuatao kwenye faili ya `app.py` iliyo chini ya uingizaji uliopo:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Kauli hii huleta `GroveRelay` kutoka kwenye maktaba za Grove Python shim ili kuwasiliana na relay pepe ya Grove.

1. Ongeza msimbo ufuatao chini ya tangazo la `ADC` darasa ili kuunda mfano wa `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Hii huunda relay kwa kutumia pini **5**, , ambayo ndiyo pini uliyounganisha relay nayo.

1. Ili kujaribu kama relay inafanya kazi, ongeza msimbo ufuatao kwenye `while True:` kitanzi:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Msimbo huu huwasha relay, husubiri sekunde 0.5, kisha huizima.

1. Endesha programu ya Python. Relay itawaka na kuzima kila baada ya sekunde 10, ikiwa na ucheleweshaji wa nusu sekunde kati ya kuwaka na kuzima. Utaona relay pepe kwenye programu ya CounterFit ikifunga na kufungua relay inapowashwa na kuzimwa.

    ![Relay pepe ikiwaka na kuzimika](../../../../../images/virtual-relay-turn-on-off.gif)

## Dhibiti relay kutokana na unyevu wa udongo

Sasa kwa kuwa relay inafanya kazi, inaweza kudhibitiwa kulingana na vipimo vya unyevu wa udongo.

### Kazi

Dhibiti relay.

1. Futa mistari 3 ya msimbo uliyoongeza ili kujaribu relay. Badala yake, iweke msimbo ufuatao:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Msimbo huu hukagua kiwango cha unyevu wa udongo kutoka kwenye kihisi cha unyevu wa udongo. Ikiwa kiwango hicho kinazidi 450, huwasha relay; huizima kiwango kinaposhuka chini ya 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Endesha programu ya Python. Utaona relay ikiwaka au kuzimika kulingana na viwango vya unyevu wa udongo. Badilisha *Thamani* au mipangilio ya *Nasibu* ya kihisi cha unyevu wa udongo ili kuona thamani ikibadilika.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Programu yako pepe inayotumia kihisi cha unyevu wa udongo kudhibiti relay imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
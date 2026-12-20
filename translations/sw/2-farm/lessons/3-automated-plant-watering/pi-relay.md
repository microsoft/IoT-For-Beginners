# Dhibiti rele - Raspberry Pi

Katika sehemu hii ya somo, utaongeza rele kwenye Raspberry Pi yako pamoja na kihisi cha unyevunyevu wa udongo, na kuidhibiti kulingana na kiwango cha unyevunyevu wa udongo.

## Vifaa

Raspberry Pi inahitaji rele.

Rele utakayotumia ni [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), rele ambayo kwa kawaida huwa wazi (ikimaanisha kuwa saketi ya matokeo huwa wazi, au haijaunganishwa, wakati hakuna ishara inayotumwa kwenye rele) ambayo inaweza kushughulikia saketi za matokeo za hadi 250V na 10A.

Hiki ni kifaa cha kiwezeshaji cha kidijitali, kwa hivyo huunganishwa kwenye pini ya kidijitali kwenye Grove Base Hat.

### Unganisha rele

Grove relay inaweza kuunganishwa kwenye Raspberry Pi.

#### Kazi

Unganisha rele.

![Rele ya Grove](../../../../../translated_images/sw/grove-relay.d426958ca210fbd0.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye tundu la rele. Itaingia kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye tundu la kidijitali lililoandikwa **D5** kwenye Grove Base Hat iliyounganishwa kwenye Pi. Tundu hili ni la pili kutoka kushoto, katika mstari wa matundu yaliyo karibu na pini za GPIO. Acha kihisi cha unyevunyevu wa udongo kikiwa kimeunganishwa kwenye tundu la **A0** .

![Rele ya Grove imeunganishwa kwenye tundu la D5, na kihisi cha unyevunyevu wa udongo kimeunganishwa kwenye tundu la A0](../../../../../translated_images/sw/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Chomeka kihisi cha unyevunyevu wa udongo kwenye udongo, ikiwa bado hujakifanya hivyo tangu somo lililopita.

## Panga programu ya rele

Sasa Raspberry Pi inaweza kupangiwa programu ili kutumia rele iliyounganishwa.

### Kazi

Panga programu ya kifaa.

1. Washa Pi na usubiri iwake

1. Fungua `soil-moisture-sensor` mradi wa somo lililopita katika VS Code ikiwa bado haujafunguliwa. Utaongeza kwenye mradi huu.

1. Ongeza msimbo ufuatao kwenye `app.py` faili, chini ya maagizo yaliyopo ya uingizaji:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Taarifa hii huingiza `GroveRelay` kutoka kwenye maktaba za Grove za Python ili kuwasiliana na Grove relay.

1. Ongeza msimbo ufuatao chini ya tamko la `ADC` darasa ili kuunda mfano wa `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Hii huunda rele kwa kutumia pini ya **D5**, pini ya kidijitali ambayo uliunganisha rele nayo.

1. Ili kujaribu kama rele inafanya kazi, ongeza yafuatayo kwenye `while True:` kitanzi:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Msimbo huu huwasha rele, husubiri sekunde 0.5, kisha huizima.

1. Endesha programu ya Python. Rele itawashwa na kuzimwa kila baada ya sekunde 10, kukiwa na kuchelewa kwa nusu sekunde kati ya kuiwasha na kuizima. Utasikia rele ikibofya inapowashwa, kisha ikibofya tena inapozimwa. LED kwenye ubao wa Grove itawaka rele ikiwa imewashwa, kisha itazima rele inapozimwa.

    ![Rele ikiendelea kuwashwa na kuzimwa](../../../../../images/relay-turn-on-off.gif)

## Dhibiti rele kwa kutumia unyevunyevu wa udongo

Sasa kwa kuwa rele inafanya kazi, inaweza kudhibitiwa kulingana na vipimo vya unyevunyevu wa udongo.

### Kazi

Dhibiti rele.

1. Futa mistari 3 ya msimbo uliyoongeza ili kujaribu rele. Ibadilishe kwa msimbo ufuatao:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Msimbo huu hukagua kiwango cha unyevunyevu wa udongo kutoka kwenye kihisi cha unyevunyevu wa udongo. Ikiwa kiko juu ya 450, huwasha rele, na huizima kinaposhuka chini ya 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Endesha programu ya Python. Utaona rele ikiwashwa au kuzimwa kulingana na kiwango cha unyevunyevu wa udongo. Ijaribu kwenye udongo mkavu, kisha ongeza maji.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Umefaulu kutengeneza programu inayotumia kihisi cha unyevunyevu wa udongo kudhibiti rele!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
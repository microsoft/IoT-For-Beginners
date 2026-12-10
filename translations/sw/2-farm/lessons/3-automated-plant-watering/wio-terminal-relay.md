# Dhibiti relay - Wio Terminal

Katika sehemu hii ya somo, utaongeza relay kwenye Wio Terminal yako pamoja na kihisi cha unyevunyevu wa udongo, kisha uidhibiti kulingana na kiwango cha unyevunyevu wa udongo.

## Vifaa

Wio Terminal inahitaji relay.

Relay utakayotumia ni [relay ya Grove](https://www.seeedstudio.com/Grove-Relay.html), relay ambayo kwa kawaida huwa wazi (ikimaanisha kuwa saketi ya kutoa ishara huwa wazi, au haijaunganishwa, wakati hakuna ishara inayotumwa kwenye relay) ambayo inaweza kushughulikia saketi za kutoa ishara hadi 250V na 10A.

Hii ni kiwezeshaji cha dijitali, kwa hiyo huunganishwa kwenye pini za dijitali za Wio Terminal. Lango la pamoja la analogi/na dijitali tayari linatumika na kihisi cha unyevunyevu wa udongo, kwa hiyo hiki huunganishwa kwenye lango lingine, ambalo ni lango la pamoja la I<sub>2</sub>C na dijitali.

### Unganisha relay

Relay ya Grove inaweza kuunganishwa kwenye lango la dijitali la Wio Terminal.

#### Kazi

Unganisha relay.

![Relay ya Grove](../../../../../translated_images/sw/grove-relay.d426958ca210fbd0.webp)

1. Ingiza ncha moja ya kebo ya Grove kwenye soketi ya relay. Inaingia kwa mwelekeo mmoja tu.

1. Wio Terminal ikiwa haijaunganishwa na kompyuta yako au chanzo kingine cha nishati, unganisha ncha nyingine ya kebo ya Grove kwenye soketi ya Grove iliyo upande wa kushoto wa Wio Terminal unapotazama skrini. Acha kihisi cha unyevunyevu wa udongo kikiwa kimeunganishwa kwenye soketi ya upande wa kulia.

![Relay ya Grove ikiwa imeunganishwa kwenye soketi ya upande wa kushoto, na kihisi cha unyevunyevu wa udongo kikiwa kimeunganishwa kwenye soketi ya upande wa kulia](../../../../../translated_images/sw/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Ingiza kihisi cha unyevunyevu wa udongo kwenye udongo, ikiwa bado hujakifanya hivyo tangu somo lililopita.

## Panga relay

Sasa Wio Terminal inaweza kupangiwa kutumia relay iliyounganishwa.

### Kazi

Panga kifaa.

1. Fungua `soil-moisture-sensor` mradi wa somo lililopita katika VS Code ikiwa bado haujafunguliwa. Utaongeza kwenye mradi huu.

2. Hakuna maktaba ya kiwezeshaji hiki - hiki ni kiwezeshaji cha dijitali kinachodhibitiwa kwa ishara ya juu au ya chini. Ili kukiwasha, tuma ishara ya juu kwenye pini (3.3V), ili kukizima tuma ishara ya chini (0V). Unaweza kufanya hivyo kwa kutumia kilichojengewa ndani cha Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) kazi. Anza kwa kuongeza yafuatayo mwishoni mwa `setup` kazi ili kuweka lango la pamoja la I<sub>2</sub>C/na dijitali kama pini ya kutoa ishara ya volteji kwenda kwenye relay:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` ndiyo nambari ya lango la pamoja la I<sub>2</sub>C/na dijitali.

1. Ili kujaribu kama relay inafanya kazi, ongeza yafuatayo kwenye `loop` kazi, chini ya ya mwisho `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Msimbo huu hutuma ishara ya juu kwenye pini ambayo relay imeunganishwa ili kuiwasha, husubiri 500ms (nusu sekunde), kisha hutuma ishara ya chini ili kuzima relay.

1. Jenga na pakia msimbo kwenye Wio Terminal.

1. Baada ya kupakiwa, relay itawaka na kuzimika kila baada ya sekunde 10, kukiwa na muda wa nusu sekunde kati ya kuwaka na kuzimika. Utasikia relay ikibofya inapowaka kisha ikibofya tena inapozimika. LED kwenye ubao wa Grove itawaka relay inapokuwa imewashwa, kisha itazimika relay inapokuwa imezimwa.

    ![Relay ikiwaka na kuzimika](../../../../../images/relay-turn-on-off.gif)

## Dhibiti relay kupitia unyevunyevu wa udongo

Sasa kwa kuwa relay inafanya kazi, inaweza kudhibitiwa kulingana na vipimo vya unyevunyevu wa udongo.

### Kazi

Dhibiti relay.

1. Futa mistari 3 ya msimbo uliyoongeza ili kujaribu relay. Ibadilishe na msimbo ufuatao:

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

    Msimbo huu hukagua kiwango cha unyevunyevu wa udongo kwa kutumia kihisi cha unyevunyevu wa udongo. Ikiwa kiwango hicho ni zaidi ya 450, huwasha relay, na huizima kiwango kinaposhuka chini ya 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Jenga na pakia msimbo kwenye Wio Terminal.

1. Fuatilia kifaa kupitia kifuatiliaji cha mfululizo. Utaona relay ikiwaka au kuzimika kulingana na kiwango cha unyevunyevu wa udongo. Jaribu kwenye udongo mkavu, kisha ongeza maji.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Programu yako ya kutumia kihisi cha unyevunyevu wa udongo kudhibiti relay imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
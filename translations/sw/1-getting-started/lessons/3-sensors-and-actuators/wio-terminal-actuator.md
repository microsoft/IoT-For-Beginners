# Tengeneza taa ya usiku - Wio Terminal

Katika sehemu hii ya somo, utaongeza LED kwenye Wio Terminal yako na kuitumia kutengeneza taa ya usiku.

## Vifaa

Taa ya usiku sasa inahitaji kiendeshi.

Kiendeshi ni **LED**, yaani [diode inayotoa mwanga](https://wikipedia.org/wiki/Light-emitting_diode) inayotoa mwanga mkondo wa umeme unapopita ndani yake. Hiki ni kiendeshi cha dijitali chenye hali 2, kuwaka na kuzimika. Kutuma thamani ya 1 huwasha LED, na 0 huizima. Hiki ni kiendeshi cha nje cha Grove na kinahitaji kuunganishwa kwenye Wio Terminal.

Mantiki ya taa ya usiku katika msimbo bandia ni:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Unganisha LED

LED ya Grove huja kama moduli yenye chaguo la LED, hivyo unaweza kuchagua rangi.

#### Kazi - unganisha LED

Unganisha LED.

![LED ya Grove](../../../../../translated_images/sw/grove-led.6c853be93f473cf2.webp)

1. Chagua LED unayoipenda na uingize miguu yake kwenye mashimo mawili ya moduli ya LED.

    LED ni diode zinazotoa mwanga, na diode ni vifaa vya kielektroniki vinavyoweza kupitisha mkondo wa umeme upande mmoja tu. Hii inamaanisha LED lazima iunganishwe ikiwa imeelekezwa upande sahihi, la sivyo haitafanya kazi.

    Mguu mmoja wa LED ni pini chanya, na mwingine ni pini hasi. LED haina umbo la duara kamili, na imebapa kidogo upande mmoja. Upande uliobapa kidogo ni pini hasi. Unapounganisha LED kwenye moduli, hakikisha pini iliyo upande wa mviringo imeunganishwa kwenye soketi iliyoandikwa **+** iliyo upande wa nje wa moduli, na upande uliobapa umeunganishwa kwenye soketi iliyo karibu zaidi na katikati ya moduli.

1. Moduli ya LED ina kitufe cha kuzungusha kinachokuwezesha kudhibiti mwangaza. Kizungushe hadi mwisho ili kuanza, kwa kukizungusha kinyume na saa kadiri kinavyoweza kwenda ukitumia bisibisi ndogo ya kichwa cha Phillips.

1. Ingiza ncha moja ya kebo ya Grove kwenye soketi iliyo kwenye moduli ya LED. Inaweza kuingizwa kwa mwelekeo mmoja tu.

1. Wio Terminal ikiwa haijaunganishwa kwenye kompyuta yako au chanzo kingine cha umeme, unganisha ncha nyingine ya kebo ya Grove kwenye soketi ya Grove iliyo upande wa kulia wa Wio Terminal, unapotazama skrini. Hii ndiyo soketi iliyo mbali zaidi na kitufe cha kuwasha.

    > 💁 Soketi ya Grove ya kulia inaweza kutumiwa na vihisi na viendeshi vya analojia au dijitali. Soketi ya kushoto ni ya I<sup>2</sup>C na vihisi na viendeshi vya dijitali pekee. I<sup>2</sup>C itafundishwa katika somo la baadaye.

![LED ya Grove ikiwa imeunganishwa kwenye soketi ya kulia](../../../../../translated_images/sw/wio-led.265a1897e72d7f21.webp)

## Panga programu ya taa ya usiku

Sasa taa ya usiku inaweza kupangiwa programu kwa kutumia kihisi cha mwanga kilichojengewa ndani na LED ya Grove.

### Kazi - panga programu ya taa ya usiku

Panga programu ya taa ya usiku.

1. Fungua katika VS Code mradi wa taa ya usiku uliouunda katika sehemu iliyotangulia ya kazi hii

1. Ongeza mstari ufuatao mwishoni mwa `setup` kazi:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Mstari huu husanidi pini inayotumiwa kuwasiliana na LED kupitia mlango wa Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Ongeza msimbo ufuatao mara moja kabla ya `delay` katika kazi ya loop:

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

    Msimbo huu hukagua thamani ya `light` thamani. Ikiwa hii ni chini ya 300, hutuma thamani ya `HIGH` kwenye pini ya `D0` dijitali. Hii `HIGH` ni thamani ya 1, inayowasha LED. Ikiwa mwanga ni mkubwa kuliko au sawa na 300, thamani ya `LOW` 0 hutumwa kwenye pini, na kuizima LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Unganisha tena Wio Terminal kwenye kompyuta yako, na upakie msimbo mpya kama ulivyofanya awali.

1. Unganisha Serial Monitor. Thamani za mwanga zitaonyeshwa kwenye terminal.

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

1. Funika na ufunue kihisi cha mwanga. Angalia jinsi LED itakavyowaka ikiwa kiwango cha mwanga ni 300 au chini, na kuzimika kiwango cha mwanga kinapozidi 300.

![LED iliyounganishwa kwenye Wio Terminal ikiwaka na kuzimika kadiri kiwango cha mwanga kinavyobadilika](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Unaweza kupata msimbo huu kwenye [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) folda.

😀 Umefanikiwa kutengeneza programu yako ya taa ya usiku!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
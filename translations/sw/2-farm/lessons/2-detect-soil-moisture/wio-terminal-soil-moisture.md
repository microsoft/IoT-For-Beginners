# Pima unyevunyevu wa udongo - Wio Terminal

Katika sehemu hii ya somo, utaongeza kihisi cha unyevunyevu wa udongo cha kapasitansi kwenye Wio Terminal yako, kisha usome thamani kutoka kwake.

## Vifaa

Wio Terminal inahitaji kihisi cha unyevunyevu wa udongo cha kapasitansi.

Kihisi utakachotumia ni [Kihisi cha Unyevunyevu wa Udongo cha Kapasitansi](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), kinachopima unyevunyevu wa udongo kwa kutambua kapasitansi ya udongo, sifa inayobadilika kadiri unyevunyevu wa udongo unavyobadilika. Unyevunyevu wa udongo unapoongezeka, voltage hupungua.

Hiki ni kihisi cha analogi, kwa hiyo huunganishwa kwenye pini za analogi za Wio Terminal, kwa kutumia ADC iliyojengewa ndani ili kutoa thamani kuanzia 0 hadi 1,023.

### Unganisha kihisi cha unyevunyevu wa udongo

Kihisi cha unyevunyevu wa udongo cha Grove kinaweza kuunganishwa kwenye/mlango wa analogi/dijitali unaoweza kusanidiwa wa Wio Terminal.

#### Kazi - unganisha kihisi cha unyevunyevu wa udongo

Unganisha kihisi cha unyevunyevu wa udongo.

![Kihisi cha unyevunyevu wa udongo cha Grove](../../../../../translated_images/sw/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Ingiza ncha moja ya kebo ya Grove kwenye soketi ya kihisi cha unyevunyevu wa udongo. Itaingia kwa mwelekeo mmoja tu.

1. Wio Terminal ikiwa haijaunganishwa kwenye kompyuta yako au chanzo kingine cha umeme, unganisha ncha nyingine ya kebo ya Grove kwenye soketi ya Grove iliyo upande wa kulia wa Wio Terminal unapotazama skrini. Hii ndiyo soketi iliyo mbali zaidi na kitufe cha kuwasha.

![Kihisi cha unyevunyevu wa udongo cha Grove kimeunganishwa kwenye soketi ya kulia](../../../../../translated_images/sw/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Ingiza kihisi cha unyevunyevu wa udongo kwenye udongo. Kina alama ya 'nafasi ya juu zaidi' — mstari mweupe unaopita kwenye kihisi. Ingiza kihisi hadi kwenye mstari huu, lakini usivuke mstari huo.

![Kihisi cha unyevunyevu wa udongo cha Grove kwenye udongo](../../../../../translated_images/sw/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Sasa unaweza kuunganisha Wio Terminal kwenye kompyuta yako.

## Panga programu ya kihisi cha unyevunyevu wa udongo

Sasa Wio Terminal inaweza kupangiwa programu ya kutumia kihisi cha unyevunyevu wa udongo kilichounganishwa.

### Kazi - panga programu ya kihisi cha unyevunyevu wa udongo

Panga programu ya kifaa.

1. Unda mradi mpya kabisa wa Wio Terminal ukitumia PlatformIO. Uite mradi huu `soil-moisture-sensor`. `setup` kazi ili kusanidi mlango wa seriali.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda mradi wa PlatformIO katika mradi wa 1, somo la 1 ikiwa inahitajika](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Hakuna maktaba ya kihisi hiki; badala yake, unaweza kusoma kutoka kwenye pini ya analogi kwa kutumia [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) kazi iliyojengewa ndani ya Arduino. Anza kwa kusanidi pini ya analogi iwe ya ingizo ili thamani ziweze kusomwa kutoka humo, kwa kuongeza yafuatayo kwenye `setup` kazi.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Hii huweka `A0` pini, pini iliyounganishwa ya analogi/na dijitali, kuwa pini ya ingizo ambayo voltage inaweza kusomwa kutoka kwayo.

1. Ongeza yafuatayo kwenye `loop` kazi ili kusoma voltage kutoka kwenye pini hii:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Chini ya msimbo huu, ongeza msimbo ufuatao ili kuchapisha thamani kwenye mlango wa seriali:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Hatimaye, ongeza ucheleweshaji wa sekunde 10 mwishoni:

    ```cpp
    delay(10000);
    ```

1. Jenga na pakia msimbo kwenye Wio Terminal.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda mradi wa PlatformIO katika mradi wa 1, somo la 1 ikiwa inahitajika](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Baada ya kupakia, unaweza kufuatilia unyevunyevu wa udongo ukitumia kifuatiliaji cha seriali. Ongeza maji kwenye udongo, au ondoa kihisi kwenye udongo, kisha uone thamani inavyobadilika.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Katika matokeo ya mfano hapo juu, unaweza kuona voltage ikishuka maji yanapoongezwa.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [msimbo/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Programu yako ya kihisi cha unyevunyevu wa udongo imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
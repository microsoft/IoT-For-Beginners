# Gundua ukaribu - Wio Terminal

Katika sehemu hii ya somo, utaongeza kihisi cha ukaribu kwenye Wio Terminal yako, na kusoma umbali kutoka kwake.

## Vifaa

Wio Terminal inahitaji kihisi cha ukaribu.

Kihisi utakachotumia ni [kihisi cha umbali cha Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Kihisi hiki hutumia moduli ya kupima masafa kwa leza ili kutambua umbali. Kina masafa ya 10 mm hadi 2000 mm ((sentimita 1 hadi mita 2)), na huripoti thamani zilizo ndani ya masafa hayo kwa usahihi wa kutosha, huku umbali unaozidi 1000 mm ukiripotiwa kama 8109 mm.

Kipima masafa cha leza kiko nyuma ya kihisi, upande ulio kinyume na soketi ya Grove.

Hiki ni kihisi cha I<sup>2</sup>C.

### Unganisha kihisi cha Time of Flight

Kihisi cha Grove Time of Flight kinaweza kuunganishwa kwenye Wio Terminal.

#### Kazi - unganisha kihisi cha Time of Flight

Unganisha kihisi cha Time of Flight.

![Kihisi cha Grove Time of Flight](../../../../../translated_images/sw/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye soketi ya kihisi cha Time of Flight. Itaingia kwa mwelekeo mmoja tu.

1. Wio Terminal ikiwa haijaunganishwa kwenye kompyuta yako au chanzo kingine cha nishati, unganisha ncha nyingine ya kebo ya Grove kwenye soketi ya Grove iliyo upande wa kushoto wa Wio Terminal unapotazama skrini. Hii ndiyo soketi iliyo karibu zaidi na kitufe cha kuwasha. Hii ni soketi ya pamoja ya kidijitali na I<sup>2</sup>C.

![Kihisi cha Grove Time of Flight kimeunganishwa kwenye soketi ya kushoto](../../../../../translated_images/sw/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Sasa unaweza kuunganisha Wio Terminal kwenye kompyuta yako.

## Panga kihisi cha Time of Flight

Sasa Wio Terminal inaweza kupangiwa kutumia kihisi cha Time of Flight kilichounganishwa.

### Kazi - panga kihisi cha Time of Flight

1. Unda mradi mpya kabisa wa Wio Terminal ukitumia PlatformIO. Uite mradi huu `distance-sensor`. Ongeza msimbo katika `setup` kazi ili kusanidi mlango wa serial.

1. Ongeza utegemezi wa maktaba ya kihisi cha umbali cha Seeed Grove Time of Flight kwenye `platformio.ini` faili la mradi:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Katika `main.cpp`, ongeza yafuatayo chini ya maagizo yaliyopo ya include ili kutangaza kielelezo cha darasa la `Seeed_vl53l0x` litakalotumika kuwasiliana na kihisi cha Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Ongeza yafuatayo mwishoni mwa `setup` kazi ili kuanzisha kihisi:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Katika `loop` kazi, soma thamani kutoka kwenye kihisi:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Msimbo huu huanzisha muundo wa data wa kusomea data, kisha huupitisha kwenye mbinu ya `PerformSingleRangingMeasurement` ambapo utajazwa kipimo cha umbali.

1. Chini ya hapo, andika kipimo cha umbali, kisha usubiri sekunde 1:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Jenga, pakia na endesha msimbo huu. Utaweza kuona vipimo vya umbali kwenye kifuatiliaji cha serial. Weka vitu karibu na kihisi na utaona kipimo cha umbali:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Kipima masafa kiko nyuma ya kihisi, kwa hiyo hakikisha unatumia upande sahihi unapopima umbali.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sw/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Programu yako ya kihisi cha ukaribu imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
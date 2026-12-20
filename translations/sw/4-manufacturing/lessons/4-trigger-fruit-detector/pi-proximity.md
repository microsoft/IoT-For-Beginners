# Tambua ukaribu - Raspberry Pi

Katika sehemu hii ya somo, utaongeza kihisi cha ukaribu kwenye Raspberry Pi yako, na kusoma umbali kutoka kwake.

## Vifaa

Raspberry Pi inahitaji kihisi cha ukaribu.

Kihisi utakachotumia ni [kihisi cha umbali cha Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Kihisi hiki hutumia moduli ya leza ya kupima umbali ili kutambua umbali. Kihisi hiki kina masafa ya 10 mm hadi 2000 mm (1 cm - 2 m), na kitaripoti thamani katika masafa hayo kwa usahihi wa kutosha, huku umbali ulio zaidi ya 1000 mm ukiripotiwa kama 8109 mm.

Kipima umbali cha leza kiko upande wa nyuma wa kihisi, upande ulio kinyume na soketi ya Grove.

Hiki ni kihisi cha I<sup>2</sup>C.

### Unganisha kihisi cha muda wa safari

Kihisi cha Grove cha muda wa safari kinaweza kuunganishwa kwenye Raspberry Pi.

#### Kazi - unganisha kihisi cha muda wa safari

Unganisha kihisi cha muda wa safari.

![Kihisi cha Grove cha muda wa safari](../../../../../translated_images/sw/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye soketi ya kihisi cha muda wa safari. Itaingia kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye mojawapo ya soketi za I<sup>2</sup>C zilizoandikwa **I<sup>2</sup>C** kwenye kofia ya Grove Base iliyoambatishwa kwenye Pi. Soketi hizi ziko kwenye safu ya chini, upande ulio kinyume na pini za GPI na karibu na nafasi ya kebo ya kamera.

![Kihisi cha Grove cha muda wa safari kimeunganishwa kwenye soketi ya I²C](../../../../../translated_images/sw/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Panga kihisi cha muda wa safari

Sasa Raspberry Pi inaweza kupangwa ili kutumia kihisi cha muda wa safari kilichounganishwa.

### Kazi - panga kihisi cha muda wa safari

Panga kifaa.

1. Washa Pi na usubiri iwashe.

1. Fungua `fruit-quality-detector` msimbo katika VS Code, moja kwa moja kwenye Pi au kwa kuunganisha kupitia kiendelezi cha Remote SSH.

1. Sakinisha kifurushi cha Pip cha rpi-vl53l0x, kifurushi cha Python kinachowasiliana na kihisi cha umbali cha VL53L0X cha muda wa safari. Kisakinishe kwa kutumia amri hii ya pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Unda faili mpya katika mradi huu inayoitwa `distance-sensor.py`.

    > 💁 Njia rahisi ya kuiga vifaa vingi vya IoT ni kuweka kila kifaa katika faili tofauti ya Python, kisha kuviendesha kwa wakati mmoja.

1. Ongeza msimbo ufuatao kwenye faili hii:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Hii huleta maktaba ya basi ya Grove I<sup>2</sup>C, na maktaba ya kihisi kwa ajili ya maunzi ya msingi ya kihisi yaliyojengewa ndani ya kihisi cha Grove cha muda wa safari.

1. Chini ya hapa, ongeza msimbo ufuatao ili kufikia kihisi:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Msimbo huu hutangaza kihisi cha umbali kinachotumia basi ya Grove I<sup>2</sup>C, kisha huanzisha kihisi.

1. Hatimaye, ongeza kitanzi kisicho na mwisho cha kusoma umbali:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Msimbo huu husubiri hadi thamani iwe tayari kusomwa kutoka kwenye kihisi, kisha huichapisha kwenye koni.

1. Endesha msimbo huu.

    > 💁 Usisahau kwamba faili hii inaitwa `distance-sensor.py`! Hakikisha unaiendesha kupitia Python, si `app.py`.

1. Utaona vipimo vya umbali vikionekana kwenye koni. Weka vitu karibu na kihisi na utaona kipimo cha umbali:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Kipima umbali kiko upande wa nyuma wa kihisi, kwa hiyo hakikisha unatumia upande sahihi unapopima umbali.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sw/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Unaweza kupata msimbo huu katika folda ya [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Programu yako ya kihisi cha ukaribu imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
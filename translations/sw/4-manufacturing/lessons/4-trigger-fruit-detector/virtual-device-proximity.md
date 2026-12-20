# Tambua ukaribu - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza kihisi cha ukaribu kwenye kifaa chako pepe cha IoT, na kusoma umbali kutoka kwake.

## Vifaa

Kifaa pepe cha IoT kitatumia kihisi cha umbali kilichoigwa.

Katika kifaa halisi cha IoT, ungetumia kihisi chenye moduli ya kupima umbali kwa leza ili kutambua umbali.

### Ongeza kihisi cha umbali kwenye CounterFit

Ili kutumia kihisi pepe cha umbali, unahitaji kukiongeza kwenye programu ya CounterFit

#### Kazi - ongeza kihisi cha umbali kwenye CounterFit

Ongeza kihisi cha umbali kwenye programu ya CounterFit.

1. Fungua `fruit-quality-detector` msimbo katika VS Code, na uhakikishe kuwa mazingira pepe yamewashwa.

1. Sakinisha kifurushi cha ziada cha Pip ili kusakinisha kiunganishi cha CounterFit kinachoweza kuwasiliana na vihisi vya umbali kwa kuiga [rpi-vl53l0x Pip package](https://pypi.org/project/rpi-vl53l0x/), kifurushi cha Python kinachotangamana na [kihisi cha umbali cha VL53L0X cha muda wa safari](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Hakikisha unasakinisha hiki kupitia terminal ambayo mazingira pepe yamewashwa.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Hakikisha programu ya wavuti ya CounterFit inafanya kazi

1. Unda kihisi cha umbali:

    1. Katika kisanduku cha *Unda kihisi* kwenye kidirisha cha *Vihisi* kisanduku cha *Aina ya kihisi* kisanduku na uchague *Umbali*.

    1. Acha *Vipimo* kama vilivyo `Millimeter`

    1. Kihisi hiki ni kihisi cha I<sup>2</sup>C, kwa hivyo weka anwani kuwa `0x29`. Ikiwa umetumia kihisi halisi cha VL53L0X, anwani hii ingekuwa imewekwa kwa kudumu.

    1. Chagua kitufe cha **Ongeza** ili kuunda kihisi cha umbali

    ![Mipangilio ya kihisi cha umbali](../../../../../translated_images/sw/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Kihisi cha umbali kitaundwa na kuonekana kwenye orodha ya vihisi.

    ![Kihisi cha umbali kilichoundwa](../../../../../translated_images/sw/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Panga kihisi cha umbali

Kifaa pepe cha IoT sasa kinaweza kupangiwa programu ili kitumie kihisi cha umbali kilichoigwa.

### Kazi - panga kihisi cha muda wa safari

1. Unda faili mpya katika `fruit-quality-detector` mradi inayoitwa `distance-sensor.py`.

    > 💁 Njia rahisi ya kuiga vifaa vingi vya IoT ni kufanya kila moja katika faili tofauti ya Python, kisha kuviendesha kwa wakati mmoja.

1. Anzisha muunganisho kwa CounterFit kwa kutumia msimbo ufuatao:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ongeza msimbo ufuatao chini ya huu:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Hii huingiza kiunganishi cha maktaba ya kihisi cha VL53L0X cha muda wa safari.

1. Chini ya hii, ongeza msimbo ufuatao ili kufikia kihisi:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Msimbo huu hutangaza kihisi cha umbali, kisha huwasha kihisi.

1. Hatimaye, ongeza kitanzi kisicho na mwisho ili kusoma umbali:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Msimbo huu husubiri thamani iwe tayari kusomwa kutoka kwenye kihisi, kisha huichapisha kwenye kiweko.

1. Endesha msimbo huu.

    > 💁 Usisahau kwamba faili hii inaitwa `distance-sensor.py`! Hakikisha unaendesha hii kupitia Python, si `app.py`.

1. Utaona vipimo vya umbali vikionekana kwenye kiweko. Badilisha thamani katika CounterFit ili kuona thamani hii ikibadilika, au tumia thamani nasibu.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Unaweza kupata msimbo huu kwenye [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) folda.

😀 Programu yako ya kihisi cha ukaribu imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
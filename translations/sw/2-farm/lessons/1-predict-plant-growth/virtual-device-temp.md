# Pima halijoto - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza kihisi cha halijoto kwenye kifaa chako pepe cha IoT.

## Vifaa pepe

Kifaa pepe cha IoT kitatumia kihisi cha Grove Digital Humidity and Temperature kilichoigwa. Hii inafanya maabara hii iwe sawa na kutumia Raspberry Pi pamoja na kihisi halisi cha Grove DHT11.

Kihisi hiki kinaunganisha kihisi cha **halijoto** na kihisi cha **unyevunyevu**, lakini katika maabara hii unahitaji tu sehemu ya kihisi cha halijoto. Katika kifaa halisi cha IoT, kihisi cha halijoto kingekuwa [thermistor](https://wikipedia.org/wiki/Thermistor) inayopima halijoto kwa kutambua mabadiliko ya ukinzani kadiri halijoto inavyobadilika. Kwa kawaida, vihisi vya halijoto ni vihisi vya dijitali vinavyobadilisha ukinzani uliopimwa kuwa halijoto ya nyuzi Selsiasi (au Kelvin, au Fahrenheit).

### Ongeza vihisi kwenye CounterFit

Ili kutumia kihisi pepe cha unyevunyevu na halijoto, unahitaji kuongeza vihisi vyote viwili kwenye programu ya CounterFit

#### Kazi - ongeza vihisi kwenye CounterFit

Ongeza vihisi vya unyevunyevu na halijoto kwenye programu ya CounterFit.

1. Unda programu mpya ya Python kwenye kompyuta yako ndani ya folda inayoitwa `temperature-sensor` yenye faili moja inayoitwa `app.py` na mazingira pepe ya Python, kisha uongeze vifurushi vya CounterFit vya pip.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda na kusanidi mradi wa CounterFit Python katika somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Sakinisha kifurushi kingine cha Pip ili kusakinisha shim ya CounterFit ya kihisi cha DHT11. Hakikisha unakisakinisha kutoka kwenye terminal huku mazingira pepe yakiwa yamewashwa.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Hakikisha programu ya wavuti ya CounterFit inafanya kazi

1. Unda kihisi cha unyevunyevu:

    1. Katika kisanduku cha *Unda kihisi* kwenye kidirisha cha *Vihisi* , menyu kunjuzi ya kisanduku cha *Aina ya kihisi* kisha uchague *Unyevunyevu*.

    1. Acha *Vipimo* vikiwa *Asilimia*

    1. Hakikisha *Pini* imewekwa kuwa *5*

    1. Chagua kitufe cha **Ongeza** ili kuunda kihisi cha unyevunyevu kwenye Pini 5

    ![Mipangilio ya kihisi cha unyevunyevu](../../../../../translated_images/sw/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Kihisi cha unyevunyevu kitaundwa na kuonekana katika orodha ya vihisi.

    ![Kihisi cha unyevunyevu kimeundwa](../../../../../translated_images/sw/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Unda kihisi cha halijoto:

    1. Katika kisanduku cha *Unda kihisi* kwenye kidirisha cha *Vihisi* , menyu kunjuzi ya kisanduku cha *Aina ya kihisi* kisha uchague *Halijoto*.

    1. Acha *Vipimo* vikiwa *Selsiasi*

    1. Hakikisha *Pini* imewekwa kuwa *6*

    1. Chagua kitufe cha **Ongeza** ili kuunda kihisi cha halijoto kwenye Pini 6

    ![Mipangilio ya kihisi cha halijoto](../../../../../translated_images/sw/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Kihisi cha halijoto kitaundwa na kuonekana katika orodha ya vihisi.

    ![Kihisi cha halijoto kimeundwa](../../../../../translated_images/sw/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Panga programu ya kihisi cha halijoto

Sasa programu ya kihisi cha halijoto inaweza kupangwa kwa kutumia vihisi vya CounterFit.

### Kazi - panga programu ya kihisi cha halijoto

Panga programu ya kihisi cha halijoto.

1. Hakikisha `temperature-sensor` programu imefunguliwa katika VS Code

1. Fungua faili ya `app.py` faili

1. Ongeza msimbo ufuatao juu ya `app.py` ili kuunganisha programu na CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ongeza msimbo ufuatao kwenye `app.py` faili ili kuleta maktaba zinazohitajika:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Kauli ya `from seeed_dht import DHT` huleta `DHT` darasa la kihisi ili kuwasiliana na kihisi pepe cha halijoto cha Grove kwa kutumia shim kutoka kwenye `counterfit_shims_seeed_python_dht` moduli.

1. Ongeza msimbo ufuatao baada ya msimbo ulio hapo juu ili kuunda mfano wa darasa linalodhibiti kihisi pepe cha unyevunyevu na halijoto:

    ```python
    sensor = DHT("11", 5)
    ```

    Hii hutangaza mfano wa darasa la `DHT` linalodhibiti kihisi pepe cha **D**ijitali **U**nyevunyevu na **H**alijoto. Kigezo cha kwanza huiambia msimbo kuwa kihisi kinachotumika ni *DHT11* pepe. Kigezo cha pili huiambia msimbo kuwa kihisi kimeunganishwa kwenye lango `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Ongeza kitanzi kisicho na mwisho baada ya msimbo ulio hapo juu ili kusoma mara kwa mara thamani ya kihisi cha halijoto na kuichapisha kwenye kiweko:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Wito wa `sensor.read()` hurejesha jozi ya thamani za unyevunyevu na halijoto. Unahitaji tu thamani ya halijoto, kwa hiyo thamani ya unyevunyevu hupuuzwa. Kisha thamani ya halijoto huchapishwa kwenye kiweko.

1. Ongeza muda mfupi wa kusubiri wa sekunde kumi mwishoni mwa `loop` kwa kuwa viwango vya halijoto havihitaji kukaguliwa kila wakati. Kusubiri hupunguza matumizi ya nishati ya kifaa.

    ```python
    time.sleep(10)
    ```

1. Kutoka kwenye Terminal ya VS Code huku mazingira pepe yakiwa yamewashwa, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python app.py
    ```

1. Katika programu ya CounterFit, badilisha thamani ya kihisi cha halijoto ambayo programu itasoma. Unaweza kufanya hivi kwa njia mojawapo kati ya mbili:

    * Weka nambari kwenye kisanduku cha *Thamani* cha kihisi cha halijoto, kisha uchague kitufe cha **Weka** . Nambari utakayoweka ndiyo thamani itakayoletwa na kihisi.

    * Weka alama kwenye kisanduku cha kuteua cha *Nasibu* , na uweke thamani ya *Chini* na *Juu* , kisha uchague kitufe cha **Weka** . Kila wakati kihisi kinaposoma thamani, kitasoma nambari nasibu kati ya *Chini* na *Juu*.

    Unapaswa kuona thamani ulizoweka zikionekana kwenye kiweko. Badilisha mipangilio ya *Thamani* au ya *Nasibu* ili kuona thamani ikibadilika.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Umefanikiwa kuandika programu ya kihisi chako cha halijoto!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
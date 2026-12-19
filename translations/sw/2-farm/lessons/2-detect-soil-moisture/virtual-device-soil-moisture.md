# Pima unyevunyevu wa udongo - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza kitambuzi cha unyevunyevu wa udongo chenye uwezo wa kupima kapasitansi kwenye kifaa chako pepe cha IoT, na kusoma thamani kutoka kwake.

## Vifaa pepe

Kifaa pepe cha IoT kitatumia kitambuzi kilichoigwa cha Grove cha unyevunyevu wa udongo chenye uwezo wa kupima kapasitansi. Hii inafanya maabara hii iwe sawa na kutumia Raspberry Pi yenye kitambuzi halisi cha Grove cha unyevunyevu wa udongo chenye uwezo wa kupima kapasitansi.

Katika kifaa halisi cha IoT, kitambuzi cha unyevunyevu wa udongo kingekuwa kitambuzi chenye uwezo wa kupima kapasitansi, ambacho hupima unyevunyevu wa udongo kwa kutambua kapasitansi ya udongo, sifa inayobadilika kadiri unyevunyevu wa udongo unavyobadilika. Kadiri unyevunyevu wa udongo unavyoongezeka, volteji hupungua.

Hiki ni kitambuzi cha analogi, kwa hivyo hutumia ADC ya biti 10 iliyoigwa ili kuripoti thamani kati ya 1 na 1,023.

### Ongeza kitambuzi cha unyevunyevu wa udongo kwenye CounterFit

Ili kutumia kitambuzi pepe cha unyevunyevu wa udongo, unahitaji kukiongeza kwenye programu ya CounterFit

#### Kazi - Ongeza kitambuzi cha unyevunyevu wa udongo kwenye CounterFit

Ongeza kitambuzi cha unyevunyevu wa udongo kwenye programu ya CounterFit.

1. Unda programu mpya ya Python kwenye kompyuta yako katika folda inayoitwa `soil-moisture-sensor` yenye faili moja inayoitwa `app.py` na mazingira pepe ya Python, kisha ongeza vifurushi vya pip vya CounterFit.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda na kusanidi mradi wa Python wa CounterFit katika somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Hakikisha programu ya wavuti ya CounterFit inaendeshwa

1. Unda kitambuzi cha unyevunyevu wa udongo:

    1. Katika kisanduku cha *Unda kitambuzi* cha *vifaa vya kupimia, fungua orodha kunjuzi ya kisanduku cha* Aina ya kitambuzi *na uchague* kisanduku cha *Unyevunyevu wa Udongo*.

    1. Acha *Vitengo* vikiwa vimewekwa kuwa *NoUnits*

    1. Hakikisha *Pini* imewekwa kuwa *0*

    1. Chagua kitufe cha **Ongeza** ili kuunda kitambuzi cha *Unyevunyevu wa Udongo* kwenye Pini 0

    ![Mipangilio ya kitambuzi cha unyevunyevu wa udongo](../../../../../translated_images/sw/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Kitambuzi cha unyevunyevu wa udongo kitaundwa na kuonekana kwenye orodha ya vitambuzi.

    ![Kitambuzi cha unyevunyevu wa udongo kilichoundwa](../../../../../translated_images/sw/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Panga programu ya kitambuzi cha unyevunyevu wa udongo

Sasa programu ya kitambuzi cha unyevunyevu wa udongo inaweza kupangwa kwa kutumia vitambuzi vya CounterFit.

### Kazi - Panga programu ya kitambuzi cha unyevunyevu wa udongo

Panga programu ya kitambuzi cha unyevunyevu wa udongo.

1. Hakikisha `soil-moisture-sensor` programu imefunguliwa katika VS Code

1. Fungua faili ya `app.py` faili

1. Ongeza msimbo ufuatao juu ya `app.py` ili kuunganisha programu na CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ongeza msimbo ufuatao kwenye faili ya `app.py` ili kuleta maktaba zinazohitajika:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Taarifa ya `import time` huleta darasa la `time` moduli itakayotumika baadaye katika kazi hii.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Ongeza msimbo ufuatao hapa chini ili kuunda mfano wa darasa la `ADC` :

    ```python
    adc = ADC()
    ```

1. Ongeza kitanzi kisicho na kikomo kinachosoma kutoka kwenye ADC hii kwenye pini ya 0 na kuandika matokeo kwenye dashibodi. Kisha kitanzi hiki kinaweza kusubiri sekunde 10 kati ya usomaji.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Kutoka kwenye programu ya CounterFit, badilisha thamani ya kitambuzi cha unyevunyevu wa udongo itakayosomwa na programu. Unaweza kufanya hivi kwa mojawapo ya njia mbili:

    * Weka nambari kwenye kisanduku cha *Thamani* cha kitambuzi cha unyevunyevu wa udongo, kisha uchague kitufe cha **Weka** . Nambari utakayoweka ndiyo thamani itakayorejeshwa na kitambuzi.

    * Weka alama kwenye kisanduku cha kuteua cha *Nasibu* , kisha weka thamani ya *Kima cha chini* na *Kima cha juu* , kisha uchague kitufe cha **Weka** . Kila wakati kitambuzi kinaposoma thamani, kitasoma nambari nasibu kati ya *Kima cha chini* na *Kima cha juu*.

1. Endesha programu ya Python. Utaona vipimo vya unyevunyevu wa udongo vikiandikwa kwenye dashibodi. Badilisha mipangilio ya *Thamani* au ya *Nasibu* ili kuona thamani ikibadilika.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Programu yako ya kitambuzi cha unyevunyevu wa udongo imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
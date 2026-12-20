# Pima unyevunyevu wa udongo - Raspberry Pi

Katika sehemu hii ya somo, utaongeza kihisi cha unyevunyevu wa udongo chenye uwezo wa kupima kapasitansi kwenye Raspberry Pi yako, kisha usome thamani zake.

## Vifaa

Raspberry Pi inahitaji kihisi cha unyevunyevu wa udongo chenye uwezo wa kupima kapasitansi.

Kihisi utakachotumia ni [Kihisi cha Unyevunyevu wa Udongo chenye Uwezo wa Kupima Kapasitansi](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), ambacho hupima unyevunyevu wa udongo kwa kutambua kapasitansi ya udongo, sifa inayobadilika kadiri unyevunyevu wa udongo unavyobadilika. Unyevunyevu wa udongo unapoongezeka, volteji hupungua.

Hiki ni kihisi cha analogi, kwa hiyo hutumia pini ya analogi, na ADC ya biti 10 iliyo kwenye Grove Base Hat ya Pi kubadilisha volteji kuwa mawimbi ya dijitali yenye thamani kuanzia 1 hadi 1,023. Kisha mawimbi haya hutumwa kupitia I<sup>2</sup>C kwa kutumia pini za GPIO za Pi.

### Unganisha kihisi cha unyevunyevu wa udongo

Kihisi cha unyevunyevu wa udongo cha Grove kinaweza kuunganishwa kwenye Raspberry Pi.

#### Kazi - unganisha kihisi cha unyevunyevu wa udongo

Unganisha kihisi cha unyevunyevu wa udongo.

![Kihisi cha unyevunyevu wa udongo cha Grove](../../../../../translated_images/sw/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye tundu la kihisi cha unyevunyevu wa udongo. Itaingia kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye tundu la analogi lililoandikwa **A0** kwenye Grove Base Hat iliyounganishwa na Pi. Tundu hili ni la pili kutoka kulia, kwenye safu ya matundu iliyo karibu na pini za GPIO.

![Kihisi cha unyevunyevu wa udongo cha Grove kimeunganishwa kwenye tundu la A0](../../../../../translated_images/sw/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Ingiza kihisi cha unyevunyevu wa udongo kwenye udongo. Kina mstari wa juu kabisa wa kuingiza — mstari mweupe unaopita kwenye kihisi. Ingiza kihisi hadi kwenye mstari huu, lakini usivuke mstari huo.

![Kihisi cha unyevunyevu wa udongo cha Grove kikiwa ndani ya udongo](../../../../../translated_images/sw/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Panga programu ya kihisi cha unyevunyevu wa udongo

Sasa Raspberry Pi inaweza kupangiwa programu ya kutumia kihisi cha unyevunyevu wa udongo kilichounganishwa.

### Kazi - panga programu ya kihisi cha unyevunyevu wa udongo

Panga programu ya kifaa.

1. Washa Pi na usubiri iwake

1. Fungua VS Code moja kwa moja kwenye Pi, au unganisha kupitia kiendelezi cha Remote SSH.

    > ⚠️ Unaweza kurejelea [maelekezo ya kusanidi na kufungua VS Code katika somo la 1 la nightlight ikiwa inahitajika](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Kutoka kwenye terminali, unda folda mpya katika saraka ya `pi` nyumbani ya mtumiaji inayoitwa `soil-moisture-sensor`. Unda faili katika folda hii inayoitwa `app.py`.

1. Fungua folda hii katika VS Code

1. Ongeza msimbo ufuatao kwenye `app.py` faili ili kuleta maktaba zinazohitajika:

    ```python
    import time
    from grove.adc import ADC
    ```

    Kauli ya `import time` huleta `time` moduli itakayotumika baadaye katika zoezi hili.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Ongeza msimbo ufuatao chini ya huu ili kuunda mfano wa `ADC` darasa:

    ```python
    adc = ADC()
    ```

1. Ongeza kitanzi kisicho na mwisho kinachosoma kutoka kwenye ADC hii kupitia pini ya A0, kisha kuandika matokeo kwenye dashibodi. Kitanzi hiki kinaweza kusubiri sekunde 10 kati ya usomaji.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Endesha programu ya Python. Utaona vipimo vya unyevunyevu wa udongo vikiandikwa kwenye dashibodi. Ongeza maji kwenye udongo, au ondoa kihisi kwenye udongo, kisha uone thamani ikibadilika.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Katika matokeo ya mfano hapo juu, unaweza kuona volteji ikishuka maji yanapoongezwa.

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Programu yako ya kihisi cha unyevunyevu wa udongo imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
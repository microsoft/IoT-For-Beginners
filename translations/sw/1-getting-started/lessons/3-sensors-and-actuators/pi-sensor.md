# Tengeneza taa ya usiku - Raspberry Pi

Katika sehemu hii ya somo, utaongeza kihisi cha mwanga kwenye Raspberry Pi yako.

## Vifaa

Kihisi cha somo hili ni **kihisi cha mwanga** kinachotumia [fotodiodi](https://wikipedia.org/wiki/Photodiode) kubadilisha mwanga kuwa ishara ya umeme. Hiki ni kihisi cha analogi kinachotuma thamani kamili kutoka 0 hadi 1,000 inayoonyesha kiasi cha mwanga kwa kulinganisha, ambacho hakilingani na kipimo chochote sanifu kama vile [lux](https://wikipedia.org/wiki/Lux).

Kihisi cha mwanga ni kihisi cha nje cha Grove na kinahitaji kuunganishwa kwenye Grove Base hat ya Raspberry Pi.

### Unganisha kihisi cha mwanga

Kihisi cha mwanga cha Grove kinachotumika kutambua viwango vya mwanga kinahitaji kuunganishwa kwenye Raspberry Pi.

#### Kazi - unganisha kihisi cha mwanga

Unganisha kihisi cha mwanga

![Kihisi cha mwanga cha Grove](../../../../../translated_images/sw/grove-light-sensor.b8127b7c434e632d.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye tundu la moduli ya kihisi cha mwanga. Inaweza kuchomekwa kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye tundu la analogi lililoandikwa **A0** kwenye Grove Base hat iliyounganishwa na Pi. Tundu hili ni la pili kutoka kulia, katika safu ya matundu yaliyo karibu na pini za GPIO.

![Kihisi cha mwanga cha Grove kimeunganishwa kwenye tundu A0](../../../../../translated_images/sw/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Panga kihisi cha mwanga

Sasa kifaa kinaweza kupangwa kwa kutumia kihisi cha mwanga cha Grove.

### Kazi - panga kihisi cha mwanga

Panga kifaa.

1. Washa Pi na usubiri iwake

1. Fungua mradi wa nightlight katika VS Code uliounda katika sehemu iliyotangulia ya kazi hii, ukiendesha moja kwa moja kwenye Pi au ukiunganisha kwa kutumia kiendelezi cha Remote SSH.

1. Fungua `app.py` faili na uondoe msimbo wote ndani yake

1. Ongeza msimbo ufuatao kwenye `app.py` faili ili kuleta baadhi ya maktaba zinazohitajika:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Kauli ya `import time` huleta `time` moduli itakayotumika baadaye katika kazi hii.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Ongeza msimbo ufuatao baada ya msimbo ulio hapo juu ili kuunda kielelezo cha darasa linalodhibiti kihisi cha mwanga:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Mstari wa `light_sensor = GroveLightSensor(0)` huunda kielelezo cha darasa la `GroveLightSensor` linalounganisha kwenye pini **A0** - pini ya analogi ya Grove ambayo kihisi cha mwanga kimeunganishwa nayo.

1. Ongeza kitanzi kisicho na mwisho baada ya msimbo ulio hapo juu ili kusoma thamani ya kihisi cha mwanga mara kwa mara na kuichapisha kwenye kiweko:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Hii itasoma kiwango cha sasa cha mwanga kwenye kipimo cha 0-1,023 kwa kutumia `light` sifa ya darasa la `GroveLightSensor` . Sifa hii husoma thamani ya analogi kutoka kwenye pini. Kisha thamani hii huchapishwa kwenye kiweko.

1. Ongeza muda mfupi wa kusubiri wa sekunde moja mwishoni mwa `loop` kwa kuwa viwango vya mwanga havihitaji kukaguliwa kila mara. Kusubiri hupunguza matumizi ya nishati ya kifaa.

    ```python
    time.sleep(1)
    ```

1. Kutoka kwenye Kituo cha VS Code, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python3 app.py
    ```

    Thamani za mwanga zitaonyeshwa kwenye kiweko. Funika na ufunue kihisi cha mwanga, na thamani zitabadilika:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Umefaulu kuongeza kihisi kwenye programu yako ya taa ya usiku!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
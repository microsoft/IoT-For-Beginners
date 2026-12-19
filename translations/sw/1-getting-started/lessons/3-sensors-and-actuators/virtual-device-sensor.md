# Jenga taa ya usiku - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza kihisi cha mwanga kwenye kifaa chako pepe cha IoT.

## Vifaa pepe

Taa ya usiku inahitaji kihisi kimoja, kitakachoundwa katika programu ya CounterFit.

Kihisi hicho ni **kihisi cha mwanga**. Katika kifaa halisi cha IoT, kingekuwa [fotodiodi](https://wikipedia.org/wiki/Photodiode) inayobadilisha mwanga kuwa ishara ya umeme. Vihisi vya mwanga ni vihisi vya analojia vinavyotuma thamani kamili inayoonyesha kiasi cha mwanga kwa kulinganisha, ambayo haihusiani na kitengo chochote cha kawaida cha kipimo kama vile [lux](https://wikipedia.org/wiki/Lux).

### Ongeza vihisi kwenye CounterFit

Ili kutumia kihisi pepe cha mwanga, unahitaji kukiongeza kwenye programu ya CounterFit

#### Kazi - ongeza vihisi kwenye CounterFit

Ongeza kihisi cha mwanga kwenye programu ya CounterFit.

1. Hakikisha programu ya wavuti ya CounterFit inaendeshwa kutoka sehemu iliyotangulia ya kazi hii. Ikiwa sivyo, iwashe.

1. Unda kihisi cha mwanga:

    1. Katika kisanduku cha *Unda kihisi* kwenye kidirisha cha *Vihisi* , fungua menyu kunjuzi ya kisanduku cha *Aina ya kihisi* na uchague *Mwanga*.

    1. Acha *Vitengo* ikiwa *HakunaVitengo*

    1. Hakikisha *Pini* imewekwa kuwa *0*

    1. Chagua kitufe cha **Ongeza** ili kuunda kihisi cha mwanga kwenye Pini 0

    ![Mipangilio ya kihisi cha mwanga](../../../../../translated_images/sw/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Kihisi cha mwanga kitaundwa na kuonekana kwenye orodha ya vihisi.

    ![Kihisi cha mwanga kilichoundwa](../../../../../translated_images/sw/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Panga kihisi cha mwanga

Kifaa sasa kinaweza kupangiwa programu ili kutumia kihisi cha mwanga kilichojengewa ndani.

### Kazi - panga kihisi cha mwanga

Panga kifaa.

1. Fungua mradi wa nightlight katika VS Code uliouunda katika sehemu iliyotangulia ya kazi hii. Funga na uunde upya terminal ili kuhakikisha inaendeshwa kwa kutumia mazingira pepe ikihitajika.

1. Fungua `app.py` faili

1. Ongeza msimbo ufuatao juu ya `app.py` faili pamoja na sehemu nyingine za `import` taarifa za kuunganisha ili kuleta baadhi ya maktaba zinazohitajika:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Taarifa ya `import time` huleta moduli ya Python `time` ambayo itatumika baadaye katika kazi hii.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Ongeza msimbo ufuatao chini ya faili ili kuunda mifano ya madarasa yanayosimamia kihisi cha mwanga:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Mstari `light_sensor = GroveLightSensor(0)` huunda mfano wa darasa la `GroveLightSensor` linalounganishwa na pini **0** - pini ya CounterFit Grove ambayo kihisi cha mwanga kimeunganishwa nayo.

1. Ongeza kitanzi kisicho na kikomo baada ya msimbo ulio juu ili kusoma thamani ya kihisi cha mwanga na kuichapisha kwenye dashibodi:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Hii itasoma kiwango cha sasa cha mwanga kwa kutumia sifa ya `light` ya darasa la `GroveLightSensor` . Sifa hii husoma thamani ya analojia kutoka kwenye pini. Kisha thamani hii huchapishwa kwenye dashibodi.

1. Ongeza kusubiri kwa muda mfupi wa sekunde moja mwishoni mwa `while` kitanzi kwa kuwa viwango vya mwanga havihitaji kukaguliwa mfululizo. Kusubiri hupunguza matumizi ya nishati ya kifaa.

    ```python
    time.sleep(1)
    ```

1. Kutoka kwenye Terminal ya VS Code, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python3 app.py
    ```

    Thamani za mwanga zitatolewa kwenye dashibodi. Mwanzoni thamani hii itakuwa 0.

1. Kutoka kwenye programu ya CounterFit, badilisha thamani ya kihisi cha mwanga itakayosomwa na programu. Unaweza kufanya hivi kwa mojawapo ya njia mbili:

    * Weka nambari kwenye kisanduku cha *Thamani* cha kihisi cha mwanga, kisha uchague kitufe cha **Weka** . Nambari utakayoweka ndiyo thamani itakayoletwa na kihisi.

    * Teua kisanduku cha kuteua cha *Nasibu* , na uweke *Kima cha chini* na *Kima cha juu* , kisha uchague kitufe cha **Weka** . Kila wakati kihisi kinaposoma thamani, kitasoma nambari nasibu kati ya *Kima cha chini* na *Kima cha juu*.

    Thamani ulizoweka zitatolewa kwenye dashibodi. Badilisha mipangilio ya *Thamani* au *Nasibu* ili kufanya thamani ibadilike.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Programu yako ya taa ya usiku imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
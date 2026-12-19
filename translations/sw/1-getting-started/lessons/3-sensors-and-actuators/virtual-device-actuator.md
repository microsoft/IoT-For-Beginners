# Tengeneza taa ya usiku - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza LED kwenye kifaa chako pepe cha IoT na kuitumia kutengeneza taa ya usiku.

## Vifaa pepe

Taa ya usiku inahitaji kitendaji kimoja, kitakachoundwa katika programu ya CounterFit.

Kitendaji hicho ni **LED**. Katika kifaa halisi cha IoT, hiki kingekuwa [diode inayotoa mwanga](https://wikipedia.org/wiki/Light-emitting_diode) ambayo hutoa mwanga mkondo wa umeme unapopita ndani yake. Hiki ni kitendaji cha kidijitali chenye hali 2, kuwashwa na kuzimwa. Kutuma thamani ya 1 huwasha LED, na 0 huizima.

Mantiki ya taa ya usiku katika msimbo bandia ni:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Ongeza kitendaji kwenye CounterFit

Ili kutumia LED pepe, unahitaji kuiongeza kwenye programu ya CounterFit

#### Kazi - ongeza kitendaji kwenye CounterFit

Ongeza LED kwenye programu ya CounterFit.

1. Hakikisha programu ya wavuti ya CounterFit inafanya kazi kutoka sehemu iliyotangulia ya kazi hii. Ikiwa haifanyi kazi, iwashe na uongeze tena kihisi cha mwanga.

1. Unda LED:

    1. Katika kisanduku cha *Unda kitendaji* kwenye kidirisha cha *Kitendaji* , fungua menyu kunjuzi ya kisanduku cha *Aina ya kitendaji* na uchague *LED*.

    1. Weka *Pini* kuwa *5*

    1. Chagua kitufe cha **Ongeza** ili kuunda LED kwenye Pini 5

    ![Mipangilio ya LED](../../../../../translated_images/sw/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED itaundwa na kuonekana kwenye orodha ya vitendaji.

    ![LED iliyoundwa](../../../../../translated_images/sw/counterfit-led.c0ab02de6d256ad8.webp)

    Baada ya LED kuundwa, unaweza kubadilisha rangi kwa kutumia kiteuzi cha *Rangi* . Chagua kitufe cha **Weka** ili kubadilisha rangi baada ya kuichagua.

### Panga programu ya taa ya usiku

Sasa taa ya usiku inaweza kupangwa kwa kutumia kihisi cha mwanga cha CounterFit na LED.

#### Kazi - panga programu ya taa ya usiku

Panga programu ya taa ya usiku.

1. Fungua mradi wa taa ya usiku katika VS Code uliouunda katika sehemu iliyotangulia ya kazi hii. Ikihitajika, simamisha na uunde upya terminal ili kuhakikisha inatumia mazingira pepe.

1. Fungua `app.py` faili

1. Ongeza msimbo ufuatao kwenye `app.py` faili ili kuunganisha na kuingiza maktaba inayohitajika. Unapaswa kuuongeza juu, chini ya mistari mingine ya `import` .

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Kauli ya `from counterfit_shims_grove.grove_led import GroveLed` inaingiza `GroveLed` kutoka kwenye maktaba za Python za CounterFit Grove shim. Maktaba hii ina msimbo wa kuingiliana na LED iliyoundwa katika programu ya CounterFit.

1. Ongeza msimbo ufuatao baada ya tamko la `light_sensor` ili kuunda mfano wa darasa linalodhibiti LED:

    ```python
    led = GroveLed(5)
    ```

    Mstari huu `led = GroveLed(5)` huunda mfano wa darasa la `GroveLed` linalounganishwa na pini **5** - pini ya CounterFit Grove ambayo LED imeunganishwa nayo.

1. Ongeza ukaguzi ndani ya kitanzi cha `while` , na kabla ya `time.sleep` ili kuangalia viwango vya mwanga na kuwasha au kuzima LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Msimbo huu hukagua thamani ya `light` . Ikiwa ni chini ya 300, huita mbinu ya `on` ya darasa la `GroveLed` ambayo hutuma thamani ya kidijitali ya 1 kwa LED na kuiwasha. Ikiwa thamani ya mwanga ni sawa na au kubwa kuliko 300, huita mbinu ya `off` na kutuma thamani ya kidijitali ya 0 kwa LED ili kuizima.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Kutoka kwenye Terminal ya VS Code, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python3 app.py
    ```

    Thamani za mwanga zitaonyeshwa kwenye koni.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Badilisha *Thamani* au mipangilio ya *Nasibu* ili kubadilisha kiwango cha mwanga kiwe juu au chini ya 300. LED itawaka na kuzimika.

![LED katika programu ya CounterFit ikiwaka na kuzimika kadiri kiwango cha mwanga kinavyobadilika](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Unaweza kupata msimbo huu katika folda ya [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Umefanikiwa kutengeneza programu yako ya taa ya usiku!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
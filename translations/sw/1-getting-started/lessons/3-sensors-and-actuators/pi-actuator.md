# Tengeneza taa ya usiku - Raspberry Pi

Katika sehemu hii ya somo, utaongeza LED kwenye Raspberry Pi yako na kuitumia kutengeneza taa ya usiku.

## Vifaa

Taa ya usiku sasa inahitaji kifaa tendaji.

Kifaa tendaji ni **LED**, yaani [diodi inayotoa mwanga](https://wikipedia.org/wiki/Light-emitting_diode) ambayo hutoa mwanga mkondo wa umeme unapopita ndani yake. Hiki ni kifaa tendaji cha kidijitali chenye hali 2: kuwaka na kuzimwa. Kutuma thamani ya 1 huwasha LED, na 0 huizima. LED ni kifaa tendaji cha Grove cha nje na inahitaji kuunganishwa kwenye Grove Base hat iliyo kwenye Raspberry Pi.

Mantiki ya taa ya usiku katika msimbo bandia ni:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Unganisha LED

Grove LED huja kama moduli yenye LED mbalimbali za kuchagua, hivyo unaweza kuchagua rangi unayotaka.

#### Kazi - unganisha LED

Unganisha LED.

![LED ya Grove](../../../../../translated_images/sw/grove-led.6c853be93f473cf2.webp)

1. Chagua LED unayoipenda na uingize miguu yake kwenye matundu mawili ya moduli ya LED.

    LED ni diodi zinazotoa mwanga, na diodi ni vifaa vya kielektroniki vinavyoweza kupitisha mkondo wa umeme kuelekea upande mmoja tu. Hii inamaanisha kwamba LED inahitaji kuunganishwa kwa mwelekeo sahihi, la sivyo haitafanya kazi.

    Mguu mmoja wa LED ni pini chanya, na mwingine ni pini hasi. LED si ya mviringo kabisa na imebanwa kidogo upande mmoja. Upande uliobanwa kidogo ndio pini hasi. Unapounganisha LED kwenye moduli, hakikisha pini iliyo upande wa mviringo imeunganishwa kwenye soketi iliyoandikwa **+** upande wa nje wa moduli, na upande uliobanwa umeunganishwa kwenye soketi iliyo karibu zaidi na katikati ya moduli.

1. Moduli ya LED ina kitufe cha kuzungusha kinachokuwezesha kudhibiti mwangaza. Ili kuanza, kizungushe kinyume cha saa hadi mwisho kwa kutumia bisibisi ndogo yenye kichwa cha Phillips.

1. Ingiza ncha moja ya kebo ya Grove kwenye soketi ya moduli ya LED. Itaingia kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye soketi ya kidijitali iliyoandikwa **D5** kwenye Grove Base hat iliyounganishwa na Pi. Soketi hii ni ya pili kutoka kushoto, kwenye safu ya soketi zilizo karibu na pini za GPIO.

![LED ya Grove iliyounganishwa kwenye soketi D5](../../../../../translated_images/sw/pi-led.97f1d474981dc35d.webp)

## Panga taa ya usiku

Sasa unaweza kupanga taa ya usiku kwa kutumia kihisi cha mwanga cha Grove na LED ya Grove.

### Kazi - panga taa ya usiku

Panga taa ya usiku.

1. Washa Pi na usubiri iwake

1. Fungua mradi wa taa ya usiku katika VS Code ulioutengeneza katika sehemu iliyotangulia ya kazi hii. Unaweza kuendesha VS Code moja kwa moja kwenye Pi au kuiunganisha kwa kutumia kiendelezi cha Remote SSH.

1. Ongeza msimbo ufuatao kwenye `app.py` faili ili kuagiza maktaba inayohitajika. Unapaswa kuuongeza juu ya faili, chini ya mistari mingine ya `import` msimbo.

    ```python
    from grove.grove_led import GroveLed
    ```

    Taarifa ya `from grove.grove_led import GroveLed` huagiza `GroveLed` kutoka kwenye maktaba za Grove Python. Maktaba hii ina msimbo wa kuwasiliana na LED ya Grove.

1. Ongeza msimbo ufuatao baada ya tamko la `light_sensor` ili kuunda kielelezo cha darasa linalodhibiti LED:

    ```python
    led = GroveLed(5)
    ```

    Mstari `led = GroveLed(5)` huunda kielelezo cha darasa la `GroveLed` linalounganishwa kwenye pini **D5** - pini ya kidijitali ya Grove ambayo LED imeunganishwa nayo.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Ongeza ukaguzi ndani ya kitanzi cha `while` kitanzi, na kabla ya `time.sleep` ili kuangalia viwango vya mwanga na kuwasha au kuzima LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Msimbo huu hukagua thamani ya `light` . Ikiwa thamani hii ni chini ya 300, huita mbinu ya `on` ya darasa la `GroveLed` ambayo hutuma thamani ya kidijitali ya 1 kwa LED na kuiwasha. Ikiwa thamani ya mwanga ni sawa na au zaidi ya 300, huita mbinu ya `off` na kutuma thamani ya kidijitali ya 0 kwa LED ili kuizima.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Kutoka kwenye Terminal ya VS Code, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python3 app.py
    ```

    Thamani za mwanga zitaonyeshwa kwenye konsoli.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Funika na ufunue kihisi cha mwanga. Angalia jinsi LED inavyowaka kiwango cha mwanga kinapokuwa 300 au chini, na kuzimika kiwango cha mwanga kinapozidi 300.

    > 💁 Ikiwa LED haiwaki, hakikisha imeunganishwa kwa mwelekeo sahihi na kitufe cha kuzungusha kimewekwa kwenye mwangaza wa juu kabisa.

![LED iliyounganishwa kwenye Pi ikiwaka na kuzimika kadiri kiwango cha mwanga kinavyobadilika](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Programu yako ya taa ya usiku imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
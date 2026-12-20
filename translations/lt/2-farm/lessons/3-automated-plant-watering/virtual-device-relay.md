# Relės valdymas – virtualioji daiktų interneto aparatinė įranga

Šioje pamokos dalyje prie virtualiojo daiktų interneto įrenginio pridėsite relę ir dirvožemio drėgmės jutiklį, o relę valdysite pagal dirvožemio drėgmės lygį.

## Virtualioji aparatinė įranga

Virtualiajame daiktų interneto įrenginyje bus naudojama imituojama Grove relė. Taip šis praktinis darbas bus toks pat, kaip naudojant „Raspberry Pi“ su fizine Grove rele.

Fiziniame daiktų interneto įrenginyje relė būtų normaliai atvira relė (tai reiškia, kad išvesties grandinė yra atvira arba atjungta, kai relei nesiunčiamas signalas). Tokia relė gali valdyti iki 250 V ir 10 A išvesties grandines.

### Pridėkite relę prie CounterFit

Norėdami naudoti virtualiąją relę, turite ją pridėti prie CounterFit programėlės

#### Užduotis

Pridėkite relę prie CounterFit programėlės.

1. Atidarykite `soil-moisture-sensor` ankstesnės pamokos projektą programoje „VS Code“, jei jis dar neatidarytas. Šį projektą papildysite.

1. Įsitikinkite, kad veikia CounterFit žiniatinklio programėlė

1. Sukurkite relę:

    1. Lauke *Create actuator* srityje *Actuators* išskleidžiamajame lauke *Actuator type* pasirinkite *Relė*.

    1. Nustatykite *Pin* į reikšmę *5*

    1. Pasirinkite **Add** mygtuką, kad sukurtumėte relę 5-ame kontakte

    ![Relės nustatymai](../../../../../translated_images/lt/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relė bus sukurta ir rodoma vykdiklių sąraše.

    ![Sukurta relė](../../../../../translated_images/lt/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Užprogramuokite relę

Dirvožemio drėgmės jutiklio programėlę dabar galima užprogramuoti naudoti virtualiąją relę.

### Užduotis

Užprogramuokite virtualųjį įrenginį.

1. Atidarykite `soil-moisture-sensor` ankstesnės pamokos projektą programoje „VS Code“, jei jis dar neatidarytas. Šį projektą papildysite.

1. Pridėkite šį kodą prie `app.py` failo, po esamų importavimo eilučių:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Šis sakinys importuoja `GroveRelay` iš „Grove“ Python shim bibliotekų, kad būtų galima sąveikauti su virtualiąja „Grove“ rele.

1. Pridėkite šį kodą po deklaracijos `ADC` klasės, kad sukurtumėte `GroveRelay` egzempliorių:

    ```python
    relay = GroveRelay(5)
    ```

    Taip sukuriama relė, naudojanti kontaktą **5**, – kontaktą, prie kurio prijungėte relę.

1. Norėdami patikrinti, ar relė veikia, pridėkite šį kodą į `while True:` ciklą:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kodas įjungia relę, palaukia 0,5 sekundės ir tada ją išjungia.

1. Paleiskite Python programėlę. Relė įsijungs ir išsijungs kas 10 sekundžių, tarp įjungimo ir išjungimo palaukdama pusę sekundės. CounterFit programėlėje matysite, kaip virtualiosios relės kontaktai užsidaro ir atsidaro, kai relė įjungiama ir išjungiama.

    ![Virtualioji relė įsijungia ir išsijungia](../../../../../images/virtual-relay-turn-on-off.gif)

## Valdykite relę pagal dirvožemio drėgmę

Dabar, kai relė veikia, ją galima valdyti pagal dirvožemio drėgmės rodmenis.

### Užduotis

Valdykite relę.

1. Ištrinkite 3 kodo eilutes, kurias pridėjote relei išbandyti. Vietoj jų įterpkite šį kodą:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Šis kodas tikrina dirvožemio drėgmės jutiklio rodmenis. Jei reikšmė viršija 450, relė įjungiama, o jai nukritus žemiau 450 – išjungiama.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Paleiskite Python programėlę. Matysite, kaip relė įsijungia arba išsijungia priklausomai nuo dirvožemio drėgmės lygio. Pakeiskite dirvožemio drėgmės jutiklio nustatymus *Value* arba *Random* ir stebėkite, kaip keičiasi reikšmė.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Šį kodą rasite aplanke [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Puikiai pavyko sukurti programą, kurioje virtualusis dirvožemio drėgmės jutiklis valdo relę!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
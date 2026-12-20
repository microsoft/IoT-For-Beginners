# Sukurkite naktinę lemputę – virtualioji IoT aparatinė įranga

Šioje pamokos dalyje prie virtualiojo IoT įrenginio pridėsite šviesos jutiklį.

## Virtualioji aparatinė įranga

Naktinei lemputei reikia vieno jutiklio, sukurto CounterFit programėlėje.

Jutiklis yra **šviesos jutiklis**. Fiziniame IoT įrenginyje tai būtų [fotodiodas](https://wikipedia.org/wiki/Photodiode) kuris šviesą paverčia elektriniu signalu. Šviesos jutikliai yra analoginiai jutikliai, siunčiantys sveikąjį skaičių, nurodantį santykinį šviesos kiekį, nesusietą su jokiu standartiniu matavimo vienetu, pavyzdžiui, [liuksais](https://wikipedia.org/wiki/Lux).

### Pridėkite jutiklius prie CounterFit

Norėdami naudoti virtualųjį šviesos jutiklį, turite jį pridėti prie CounterFit programėlės

#### Užduotis – pridėkite jutiklius prie CounterFit

Pridėkite šviesos jutiklį prie CounterFit programėlės.

1. Įsitikinkite, kad CounterFit žiniatinklio programėlė veikia nuo ankstesnės šios užduoties dalies. Jei ne, paleiskite ją.

1. Sukurkite šviesos jutiklį:

    1. Lauke *Sukurti jutiklį* srityje *Jutikliai* išskleidžiamajame lauke *Jutiklio tipas* ir pasirinkite *Šviesa*.

    1. Palikite *Vienetai* nustatytą į *Nėra vienetų*

    1. Įsitikinkite, kad *Kaištis* nustatytas į *0*

    1. Pasirinkite mygtuką **Pridėti** ir sukurkite šviesos jutiklį prie 0 kaiščio

    ![Šviesos jutiklio parametrai](../../../../../translated_images/lt/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Šviesos jutiklis bus sukurtas ir rodomas jutiklių sąraše.

    ![Sukurtas šviesos jutiklis](../../../../../translated_images/lt/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Užprogramuokite šviesos jutiklį

Dabar galima užprogramuoti įrenginį, kad jis naudotų įtaisytąjį šviesos jutiklį.

### Užduotis – užprogramuokite šviesos jutiklį

Užprogramuokite įrenginį.

1. VS Code atidarykite naktinės lemputės projektą, kurį sukūrėte ankstesnėje šios užduoties dalyje. Jei reikia, uždarykite ir iš naujo atidarykite terminalą, kad įsitikintumėte, jog jis veikia virtualiojoje aplinkoje.

1. Atidarykite failą `app.py` failas

1. Pridėkite šį kodą failo pradžioje `app.py` faile, kartu su kitais `import` importavimo sakiniais, kad galėtumėte prisijungti ir importuoti reikalingas bibliotekas:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Sakinys `import time` importuoja Python `time` modulį, kuris bus naudojamas vėliau šioje užduotyje.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Pridėkite šį kodą failo pabaigoje, kad sukurtumėte šviesos jutiklį valdančių klasių egzempliorius:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Eilutė `light_sensor = GroveLightSensor(0)` sukuria klasės `GroveLightSensor` egzempliorių, prijungtą prie kaiščio **0** – CounterFit Grove kaiščio, prie kurio prijungtas šviesos jutiklis.

1. Po pirmiau pateiktu kodu pridėkite begalinį ciklą, kuris nuskaitys šviesos jutiklio reikšmę ir ją išves į konsolę:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Jis nuskaitys esamą šviesos lygį naudodamas klasės `light` savybę `GroveLightSensor` . Ši savybė nuskaito analoginę reikšmę iš kaiščio. Tada ši reikšmė išvedama į konsolę.

1. Ciklo pabaigoje `while` pridėkite trumpą, vienos sekundės pauzę, nes šviesos lygio nereikia tikrinti nuolat. Pauzė sumažina įrenginio energijos sąnaudas.

    ```python
    time.sleep(1)
    ```

1. VS Code terminale paleiskite šią komandą, kad paleistumėte Python programėlę:

    ```sh
    python3 app.py
    ```

    Šviesos reikšmės bus išvedamos į konsolę. Iš pradžių ši reikšmė bus 0.

1. CounterFit programėlėje pakeiskite šviesos jutiklio reikšmę, kurią nuskaitys programėlė. Tai galite padaryti vienu iš dviejų būdų:

    * Įveskite skaičių į šviesos jutiklio lauką *Reikšmė* tada pasirinkite mygtuką **Nustatyti** . Įvestas skaičius bus jutiklio grąžinama reikšmė.

    * Pažymėkite žymimąjį laukelį *Atsitiktinė* ir įveskite *mažiausią* bei *didžiausią* reikšmes, tada pasirinkite mygtuką **Nustatyti** . Kaskart nuskaitydamas reikšmę jutiklis nuskaitys atsitiktinį skaičių nuo *mažiausios* iki *didžiausios reikšmės.*.

    Nustatytos reikšmės bus išvedamos į konsolę. Pakeiskite *reikšmės* arba *atsitiktinės reikšmės* parametrus, kad reikšmė keistųsi.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Šį kodą rasite aplanke [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Jūsų naktinės lemputės programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
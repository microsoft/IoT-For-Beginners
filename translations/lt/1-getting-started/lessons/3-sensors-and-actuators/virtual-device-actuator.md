# Sukurkite naktinę lemputę – virtualioji IoT aparatinė įranga

Šioje pamokos dalyje prie virtualiojo IoT įrenginio pridėsite LED ir panaudosite jį naktinei lemputei sukurti.

## Virtualioji aparatinė įranga

Naktinei lemputei reikia vieno vykdiklio, kurį sukursite CounterFit programėlėje.

Vykdiklis yra **LED**. Fiziniame IoT įrenginyje tai būtų [šviesos diodas](https://wikipedia.org/wiki/Light-emitting_diode) kuris skleidžia šviesą, kai juo teka srovė. Tai skaitmeninis vykdiklis, turintis 2 būsenas: įjungta ir išjungta. Nusiuntus reikšmę 1, LED įsijungia, o nusiuntus 0 – išsijungia.

Naktinės lemputės logika pseudokodu:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Pridėkite vykdiklį prie CounterFit

Norėdami naudoti virtualų LED, turite jį pridėti prie CounterFit programėlės

#### Užduotis – pridėkite vykdiklį prie CounterFit

Pridėkite LED prie CounterFit programėlės.

1. Įsitikinkite, kad CounterFit žiniatinklio programėlė veikia nuo ankstesnės šios užduoties dalies. Jei ne, paleiskite ją ir iš naujo pridėkite šviesos jutiklį.

1. Sukurkite LED:

    1. Lauke *Kurti vykdiklį* srityje *Vykdiklis* išskleidžiamąjį *Vykdiklio tipas* ir pasirinkite *LED*.

    1. Nustatykite *kontaktą* į *5*

    1. Pasirinkite **Pridėti** mygtuką, kad sukurtumėte LED 5 kontakte

    ![LED nustatymai](../../../../../translated_images/lt/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED bus sukurtas ir bus rodomas vykdiklių sąraše.

    ![Sukurtas LED](../../../../../translated_images/lt/counterfit-led.c0ab02de6d256ad8.webp)

    Sukūrę LED, galite pakeisti jo spalvą naudodami *spalvos* parinkiklį. Pasirinkite **Nustatyti** mygtuką, kad pakeistumėte spalvą ją pasirinkę.

### Užprogramuokite naktinę lemputę

Dabar galite užprogramuoti naktinę lemputę naudodami CounterFit šviesos jutiklį ir LED.

#### Užduotis – užprogramuokite naktinę lemputę

Užprogramuokite naktinę lemputę.

1. Atidarykite VS Code naktinės lemputės projektą, kurį sukūrėte ankstesnėje šios užduoties dalyje. Jei reikia, uždarykite ir iš naujo sukurkite terminalą, kad įsitikintumėte, jog jis veikia virtualiojoje aplinkoje.

1. Atidarykite `app.py` failą

1. Į failą įtraukite šį kodą `app.py` failą, kad importuotumėte reikiamą biblioteką. Jį reikia įtraukti viršuje, po kitomis `import` eilutėmis.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Instrukcija `from counterfit_shims_grove.grove_led import GroveLed` importuoja `GroveLed` iš CounterFit Grove shim Python bibliotekų. Šioje bibliotekoje yra kodas, skirtas sąveikauti su CounterFit programėlėje sukurtu LED.

1. Po `light_sensor` deklaracijos pridėkite šį kodą, kad sukurtumėte LED valdančios klasės egzempliorių:

    ```python
    led = GroveLed(5)
    ```

    Eilutė `led = GroveLed(5)` sukuria `GroveLed` klasės egzempliorių, prijungtą prie kontakto **5** – CounterFit Grove kontakto, prie kurio prijungtas LED.

1. Pridėkite patikrą į `while` ciklą ir prieš `time.sleep` kad patikrintumėte šviesos lygį ir įjungtumėte arba išjungtumėte LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Šis kodas patikrina `light` reikšmę. Jei ji mažesnė nei 300, iškviečiamas klasės `on` metodas `GroveLed` , kuris siunčia LED skaitmeninę reikšmę 1 ir jį įjungia. Jei šviesos reikšmė yra lygi 300 arba didesnė, iškviečiamas `off` metodas, siunčiantis LED skaitmeninę reikšmę 0 ir jį išjungiantis.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Norėdami paleisti Python programą, VS Code terminale įvykdykite šią komandą:

    ```sh
    python3 app.py
    ```

    Šviesos reikšmės bus išvedamos į konsolę.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Pakeiskite *reikšmės* arba *atsitiktines* nuostatas, kad šviesos lygis svyruotų virš ir žemiau 300. LED įsijungs ir išsijungs.

![LED CounterFit programėlėje įsijungia ir išsijungia kintant šviesos lygiui](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Šį kodą rasite aplanke [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Naktinės lemputės programa sėkmingai sukurta!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
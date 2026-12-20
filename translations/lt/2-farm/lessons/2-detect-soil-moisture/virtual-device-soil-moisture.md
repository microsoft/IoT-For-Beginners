# Dirvožemio drėgmės matavimas – virtualioji IoT aparatinė įranga

Šioje pamokos dalyje prie virtualiojo IoT įrenginio pridėsite talpinį dirvožemio drėgmės jutiklį ir nuskaitysite jo reikšmes.

## Virtualioji aparatinė įranga

Virtualusis IoT įrenginys naudos imituojamą „Grove“ talpinį dirvožemio drėgmės jutiklį. Taip ši laboratorinė užduotis bus tokia pati kaip naudojant „Raspberry Pi“ su fiziniu „Grove“ talpiniu dirvožemio drėgmės jutikliu.

Fiziniame IoT įrenginyje dirvožemio drėgmės jutiklis būtų talpinis jutiklis, kuris matuoja dirvožemio drėgmę nustatydamas dirvožemio talpą – savybę, kuri kinta keičiantis dirvožemio drėgmei. Didėjant dirvožemio drėgmei, įtampa mažėja.

Tai analoginis jutiklis, todėl jo reikšmei nuo 1 iki 1 023 pateikti naudojamas imituojamas 10 bitų ADC.

### Pridėkite dirvožemio drėgmės jutiklį prie CounterFit

Norėdami naudoti virtualųjį dirvožemio drėgmės jutiklį, turite jį pridėti prie CounterFit programos.

#### Užduotis – pridėti dirvožemio drėgmės jutiklį prie CounterFit

Pridėkite dirvožemio drėgmės jutiklį prie CounterFit programos.

1. Kompiuteryje sukurkite naują Python programą aplanke, pavadintame `soil-moisture-sensor` su vienu failu, pavadintu `app.py` ir Python virtualiąja aplinka, tada įdiekite CounterFit pip paketus.

    > ⚠️ Jei reikia, galite peržiūrėti [1 pamokos instrukcijas, kaip sukurti ir nustatyti CounterFit Python projektą](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Įsitikinkite, kad veikia CounterFit žiniatinklio programa

1. Sukurkite dirvožemio drėgmės jutiklį:

    1. Laukelyje *Sukurti jutiklį* srityje *Jutikliai* išskleidžiamąjį *Jutiklio tipas* lauką ir pasirinkite *Dirvožemio drėgmė*.

    1. Palikite *Vienetai* nustatytus į *Jokių vienetų*

    1. Įsitikinkite, kad *Kontaktas* nustatytas į *0*

    1. Pasirinkite **Pridėti** mygtuką, kad sukurtumėte *Dirvožemio drėgmės* jutiklį ties 0 kontaktu

    ![Dirvožemio drėgmės jutiklio nuostatos](../../../../../translated_images/lt/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Bus sukurtas dirvožemio drėgmės jutiklis ir jis atsiras jutiklių sąraše.

    ![Sukurtas dirvožemio drėgmės jutiklis](../../../../../translated_images/lt/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Užprogramuokite dirvožemio drėgmės jutiklio programą

Dabar dirvožemio drėgmės jutiklio programą galima programuoti naudojant CounterFit jutiklius.

### Užduotis – užprogramuoti dirvožemio drėgmės jutiklio programą

Užprogramuokite dirvožemio drėgmės jutiklio programą.

1. Įsitikinkite, kad `soil-moisture-sensor` programa atidaryta VS Code

1. Atidarykite `app.py` failą

1. Failo viršuje įtraukite šį kodą `app.py` kad programa prisijungtų prie CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Į failą `app.py` įtraukite šį kodą, kad importuotumėte reikalingas bibliotekas:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Sakinys `import time` importuoja `time` modulį, kuris bus naudojamas vėliau šioje užduotyje.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Žemiau įtraukite šį kodą, kad sukurtumėte klasės `ADC` egzempliorių:

    ```python
    adc = ADC()
    ```

1. Pridėkite begalinį ciklą, kuris nuskaito šio ADC duomenis iš 0 kontakto ir išveda rezultatą į konsolę. Tada tarp nuskaitymų šis ciklas gali miegoti 10 sekundžių.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. CounterFit programoje pakeiskite dirvožemio drėgmės jutiklio reikšmę, kurią nuskaitys programa. Tai galite padaryti vienu iš dviejų būdų:

    * Įveskite skaičių *Reikšmė* dirvožemio drėgmės jutiklio laukelyje, tada pasirinkite **Nustatyti** mygtuką. Įvestas skaičius bus jutiklio grąžinama reikšmė.

    * Pažymėkite *Atsitiktinė reikšmė* žymimąjį laukelį ir įveskite *Mažiausią* ir *Didžiausią* reikšmes, tada pasirinkite **mygtuką. Kaskart jutikliui nuskaitant reikšmę, jis nuskaitys atsitiktinį skaičių nuo** iki *Mažiausios* iki *Didžiausios reikšmės.*.

1. Paleiskite Python programą. Konsolėje matysite išvedamus dirvožemio drėgmės matavimus. Pakeiskite *Reikšmės* arba *Atsitiktinės reikšmės* nuostatas, kad pamatytumėte, kaip kinta reikšmė.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Šį kodą rasite aplanke [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) aplanke.

😀 Dirvožemio drėgmės jutiklio programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
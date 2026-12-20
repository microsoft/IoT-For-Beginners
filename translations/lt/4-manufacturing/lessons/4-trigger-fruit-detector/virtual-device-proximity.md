# Aptikimas pagal artumą – virtualioji IoT aparatinė įranga

Šioje pamokos dalyje prie virtualiojo IoT įrenginio pridėsite artumo jutiklį ir nuskaitysite atstumą nuo jo.

## Aparatinė įranga

Virtualusis IoT įrenginys naudos imituojamą atstumo jutiklį.

Fiziniame IoT įrenginyje atstumui aptikti naudotumėte jutiklį su lazeriniu nuotolio matavimo moduliu.

### Pridėkite atstumo jutiklį prie CounterFit

Norėdami naudoti virtualųjį atstumo jutiklį, turite jį pridėti prie CounterFit programos

#### Užduotis – pridėti atstumo jutiklį prie CounterFit

Pridėkite atstumo jutiklį prie CounterFit programos.

1. Atidarykite `fruit-quality-detector` kodą VS Code aplinkoje ir įsitikinkite, kad virtualioji aplinka aktyvinta.

1. Įdiekite papildomą Pip paketą, kad įdiegtumėte CounterFit tarpinį sluoksnį, galintį sąveikauti su atstumo jutikliais, imituodamas [rpi-vl53l0x Pip paketą](https://pypi.org/project/rpi-vl53l0x/), Python paketą, kuris sąveikauja su [VL53L0X skrydžio trukmės atstumo jutikliu](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Įsitikinkite, kad diegiate jį terminale, kuriame aktyvinta virtualioji aplinka.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Įsitikinkite, kad CounterFit žiniatinklio programa veikia

1. Sukurkite atstumo jutiklį:

    1. Laukelyje *Sukurti jutiklį* srityje *Jutikliai* išskleidžiamajame sąraše *Jutiklio tipas* ir pasirinkite *Atstumas*.

    1. Palikite *Vienetus* kaip `Millimeter`

    1. Šis jutiklis yra I<sup>2</sup>C jutiklis, todėl nustatykite adresą į `0x29`. Jei naudotumėte fizinį VL53L0X jutiklį, šis adresas būtų užprogramuotas jame.

    1. Pasirinkite **Pridėti** mygtuką, kad sukurtumėte atstumo jutiklį

    ![Atstumo jutiklio nustatymai](../../../../../translated_images/lt/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Atstumo jutiklis bus sukurtas ir rodomas jutiklių sąraše.

    ![Sukurtas atstumo jutiklis](../../../../../translated_images/lt/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programuokite atstumo jutiklį

Dabar virtualųjį IoT įrenginį galima programuoti taip, kad jis naudotų imituojamą atstumo jutiklį.

### Užduotis – programuoti skrydžio trukmės jutiklį

1. Sukurkite naują failą `fruit-quality-detector` projekte pavadinimu `distance-sensor.py`.

    > 💁 Paprastas būdas imituoti kelis IoT įrenginius – kiekvieną kurti atskirame Python faile, tada paleisti juos tuo pačiu metu.

1. Pradėkite ryšį su CounterFit naudodami šį kodą:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Po šiuo kodu pridėkite:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Taip importuojamas VL53L0X skrydžio trukmės jutiklio bibliotekos tarpinis sluoksnis.

1. Po juo pridėkite šį kodą, kad pasiektumėte jutiklį:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Šis kodas deklaruoja atstumo jutiklį, tada jį paleidžia.

1. Galiausiai pridėkite begalinį ciklą atstumams nuskaityti:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Šis kodas laukia, kol jutiklio reikšmė bus paruošta nuskaityti, tada išveda ją į konsolę.

1. Paleiskite šį kodą.

    > 💁 Nepamirškite, kad šis failas vadinasi `distance-sensor.py`! Būtinai paleiskite jį naudodami Python, o ne `app.py`.

1. Konsolėje matysite atstumo matavimus. Pakeiskite reikšmę CounterFit aplinkoje, kad pamatytumėte, kaip ji keičiasi, arba naudokite atsitiktines reikšmes.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Šį kodą rasite aplanke [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) aplanke.

😀 Jūsų artumo jutiklio programa veikė sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
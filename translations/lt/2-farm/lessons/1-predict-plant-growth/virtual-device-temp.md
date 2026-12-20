# Temperatūros matavimas – virtualioji IoT aparatinė įranga

Šioje pamokos dalyje prie virtualiojo IoT įrenginio pridėsite temperatūros jutiklį.

## Virtualioji aparatinė įranga

Virtualiajame IoT įrenginyje bus naudojamas imituojamas „Grove“ skaitmeninis drėgmės ir temperatūros jutiklis. Taip šis laboratorinis darbas bus toks pat, kaip naudojant „Raspberry Pi“ su fiziniu „Grove DHT11“ jutikliu.

Jutiklis apjungia **temperatūros jutiklį** ir **drėgmės jutiklį**, tačiau šiame laboratoriniame darbe jus domina tik temperatūros jutiklio dalis. Fiziniame IoT įrenginyje temperatūros jutiklis būtų [termistorius](https://wikipedia.org/wiki/Thermistor) kuris temperatūrą matuoja nustatydamas varžos pokytį kintant temperatūrai. Temperatūros jutikliai paprastai yra skaitmeniniai jutikliai, kurie viduje konvertuoja išmatuotą varžą į temperatūrą Celsijaus laipsniais (arba kelvinais, arba Farenheito laipsniais).

### Jutiklių pridėjimas prie „CounterFit“

Norėdami naudoti virtualų drėgmės ir temperatūros jutiklį, turite pridėti abu jutiklius prie „CounterFit“ programos

#### Užduotis – pridėti jutiklius prie „CounterFit“

Pridėkite drėgmės ir temperatūros jutiklius prie „CounterFit“ programos.

1. Kompiuteryje sukurkite naują Python programą aplanke, pavadintame `temperature-sensor` su vienu failu, pavadintu `app.py` ir Python virtualiąja aplinka, tada pridėkite CounterFit pip paketus.

    > ⚠️ Jei reikia, galite peržiūrėti [1 pamokos instrukcijas, kaip sukurti ir nustatyti CounterFit Python projektą](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Įdiekite papildomą Pip paketą, skirtą DHT11 jutiklio CounterFit shim įdiegti. Įsitikinkite, kad diegiate jį terminale, kuriame aktyvinta virtualioji aplinka.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Įsitikinkite, kad veikia „CounterFit“ žiniatinklio programa

1. Sukurkite drėgmės jutiklį:

    1. Lauke *Kurti jutiklį* srityje, esančioje *Jutikliai* srityje, išskleiskite *Jutiklio tipas* lauką ir pasirinkite *Drėgmė*.

    1. Palikite *Vienetai* nustatytą į *Procentai*

    1. Įsitikinkite, kad *Kontaktas* nustatytas į *5*

    1. Pasirinkite **Pridėti** mygtuką, kad sukurtumėte drėgmės jutiklį 5 kontakte

    ![Drėgmės jutiklio nustatymai](../../../../../translated_images/lt/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Drėgmės jutiklis bus sukurtas ir rodomas jutiklių sąraše.

    ![Sukurtas drėgmės jutiklis](../../../../../translated_images/lt/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Sukurkite temperatūros jutiklį:

    1. Lauke *Kurti jutiklį* srityje, esančioje *Jutikliai* srityje, išskleiskite *Jutiklio tipas* lauką ir pasirinkite *Temperatūra*.

    1. Palikite *Vienetai* nustatytus į *Celsijaus laipsniai*

    1. Įsitikinkite, kad *Kontaktas* nustatytas į *6*

    1. Pasirinkite **Pridėti** mygtuką, kad sukurtumėte temperatūros jutiklį 6 kontakte

    ![Temperatūros jutiklio nustatymai](../../../../../translated_images/lt/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Temperatūros jutiklis bus sukurtas ir rodomas jutiklių sąraše.

    ![Sukurtas temperatūros jutiklis](../../../../../translated_images/lt/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Temperatūros jutiklio programos programavimas

Dabar temperatūros jutiklio programą galima programuoti naudojant „CounterFit“ jutiklius.

### Užduotis – programuoti temperatūros jutiklio programą

Programuokite temperatūros jutiklio programą.

1. Įsitikinkite, kad `temperature-sensor` programa atidaryta VS Code

1. Atidarykite `app.py` failą

1. Pridėkite šį kodą į `app.py` viršų, kad programa prisijungtų prie CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Pridėkite šį kodą į `app.py` failą, kad importuotumėte reikiamas bibliotekas:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Šis `from seeed_dht import DHT` teiginys importuoja `DHT` jutiklio klasę, skirtą sąveikauti su virtualiu „Grove“ temperatūros jutikliu, naudojant shim iš `counterfit_shims_seeed_python_dht` modulio.

1. Po anksčiau pateikto kodo pridėkite šį kodą, kad sukurtumėte klasės, valdančios virtualų drėgmės ir temperatūros jutiklį, egzempliorių:

    ```python
    sensor = DHT("11", 5)
    ```

    Taip deklaruojamas `DHT` klasės egzempliorius, valdantis virtualaus **S**kaitmeninio **D**rėgmės ir **T**emperatūros jutiklio. Pirmasis parametras nurodo kodui, kad naudojamas jutiklis yra virtualus *DHT11* jutiklis. Antrasis parametras nurodo kodui, kad jutiklis prijungtas prie prievado `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Po anksčiau pateikto kodo pridėkite begalinį ciklą, kuris nuskaitytų temperatūros jutiklio reikšmę ir išspausdintų ją konsolėje:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Kvietimas `sensor.read()` grąžina drėgmės ir temperatūros reikšmių porą. Jums reikia tik temperatūros reikšmės, todėl drėgmės reikšmė ignoruojama. Tada temperatūros reikšmė išspausdinama konsolėje.

1. Pabaigoje pridėkite trumpą dešimties sekundžių pauzę `loop` nes temperatūros lygio nereikia tikrinti nuolat. Pauzė sumažina įrenginio energijos sąnaudas.

    ```python
    time.sleep(10)
    ```

1. VS Code terminale, kuriame aktyvinta virtualioji aplinka, paleiskite šią komandą, kad paleistumėte Python programą:

    ```sh
    python app.py
    ```

1. „CounterFit“ programoje pakeiskite temperatūros jutiklio reikšmę, kurią nuskaitys programa. Tai galite padaryti vienu iš dviejų būdų:

    * Įveskite skaičių laukelyje „ *Reikšmė* “ temperatūros jutikliui, tada pasirinkite **Nustatyti** mygtuką. Įvestas skaičius bus jutiklio grąžinama reikšmė.

    * Pažymėkite žymimąjį langelį „ *Atsitiktinis* “ ir įveskite „ *Min* “ bei „ *Max* “, tada pasirinkite **Nustatyti** mygtuką. Kiekvieną kartą nuskaitęs reikšmę jutiklis grąžins atsitiktinį skaičių nuo *Min* iki *Max*.

    Konsolėje turėtumėte matyti nustatytas reikšmes. Pakeiskite *Reikšmės* arba *Atsitiktinio parinkimo* nustatymus, kad pamatytumėte, kaip keičiasi reikšmė.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Šį kodą rasite aplanke [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Temperatūros jutiklio programa veikia sėkmingai!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
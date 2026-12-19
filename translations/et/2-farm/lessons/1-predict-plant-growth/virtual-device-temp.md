# Temperatuuri mõõtmine – virtuaalne asjade interneti riistvara

Selle õppetunni osa jooksul lisate oma virtuaalsele asjade interneti seadmele temperatuurianduri.

## Virtuaalne riistvara

Virtuaalne asjade interneti seade kasutab simuleeritud Grove'i digitaalset niiskus- ja temperatuuriandurit. Nii on see labor sama, mis Raspberry Pi kasutamine koos füüsilise Grove DHT11 anduriga.

Andur ühendab endas **temperatuurianduri** ja **niiskusanduri**, kuid selles laboris huvitab teid ainult temperatuurianduri osa. Füüsilises asjade interneti seadmes oleks temperatuuriandur [termistor](https://wikipedia.org/wiki/Thermistor) mis mõõdab temperatuuri, tajudes temperatuuri muutudes takistuse muutumist. Temperatuuriandurid on tavaliselt digitaalsed andurid, mis teisendavad mõõdetud takistuse seesmiselt temperatuuriks Celsiuse kraadides (või kelvinites või Fahrenheiti kraadides).

### Andurite lisamine CounterFiti

Virtuaalse niiskus- ja temperatuurianduri kasutamiseks tuleb lisada mõlemad andurid CounterFiti rakendusse

#### Ülesanne – andurite lisamine CounterFiti

Lisage CounterFiti rakendusse niiskus- ja temperatuuriandur.

1. Looge arvutis uus Pythoni rakendus kaustas nimega `temperature-sensor` milles on üks fail nimega `app.py` ja Pythoni virtuaalkeskkond, ning lisage CounterFiti pip-paketid.

    > ⚠️ Vajaduse korral vaadake [1. õppetunni juhiseid CounterFiti Pythoni projekti loomiseks ja seadistamiseks](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Paigaldage täiendav Pipi pakett, et installida DHT11 anduri jaoks CounterFiti shim. Veenduge, et paigaldate selle terminalist, kus virtuaalkeskkond on aktiveeritud.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Veenduge, et CounterFiti veebirakendus töötab

1. Looge niiskusandur:

    1. Valige *Anduri loomine* kastis *Andurid* paneelil rippmenüü *Anduri tüüp* kastist ja valige *Niiskus*.

    1. Jätke *Ühikud* väärtuseks *Protsent*

    1. Veenduge, et *viiguks* on määratud *5*

    1. Valige **Lisa** nupp, et luua viigule 5 niiskusandur

    ![Niiskusanduri seaded](../../../../../translated_images/et/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Niiskusandur luuakse ja see kuvatakse andurite loendis.

    ![Loodud niiskusandur](../../../../../translated_images/et/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Looge temperatuuriandur:

    1. Valige *Anduri loomine* kastis *Andurid* paneelil rippmenüü *Anduri tüüp* kastist ja valige *Temperatuur*.

    1. Jätke *Ühikud* väärtuseks *Celsius*

    1. Veenduge, et *viiguks* on määratud *6*

    1. Valige **Lisa** nupp, et luua viigule 6 temperatuuriandur

    ![Temperatuurianduri seaded](../../../../../translated_images/et/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Temperatuuriandur luuakse ja see kuvatakse andurite loendis.

    ![Loodud temperatuuriandur](../../../../../translated_images/et/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Temperatuurianduri rakenduse programmeerimine

Nüüd saab temperatuurianduri rakendust programmeerida CounterFiti andurite abil.

### Ülesanne – temperatuurianduri rakenduse programmeerimine

Programmeerige temperatuurianduri rakendus.

1. Veenduge, et `temperature-sensor` rakendus on VS Code'is avatud

1. Avage `app.py` fail

1. Lisage järgmine kood faili algusesse `app.py` rakenduse CounterFitiga ühendamiseks:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisage järgmine kood `app.py` faili, et importida vajalikud teegid:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Lause `from seeed_dht import DHT` impordib `DHT` anduriklassi, millega suhelda shim-mooduli abil virtuaalse Grove'i temperatuurianduriga `counterfit_shims_seeed_python_dht` moodulist.

1. Lisage ülaltoodud koodi järele järgmine kood, et luua virtuaalset niiskus- ja temperatuuriandurit haldava klassi eksemplar:

    ```python
    sensor = DHT("11", 5)
    ```

    See deklareerib `DHT` klassi eksemplari, mis haldab virtuaalset **D**igital **H**umidity and **T**emperature sensorit. Esimene parameeter ütleb koodile, et kasutatav andur on virtuaalne *DHT11* andur. Teine parameeter ütleb koodile, et andur on ühendatud porti `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Lisage ülaltoodud koodi järele lõpmatu tsükkel, mis loeb temperatuurianduri väärtust ja väljastab selle konsooli:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Väljakutse `sensor.read()` tagastab niiskuse ja temperatuuri korteeži. Teil on vaja ainult temperatuuri väärtust, seega jäetakse niiskus arvestamata. Seejärel väljastatakse temperatuuri väärtus konsooli.

1. Lisage faili lõppu kümnesekundiline lühike ooteaeg `loop` kuna temperatuuri pole vaja pidevalt kontrollida. Ooteaeg vähendab seadme energiatarvet.

    ```python
    time.sleep(10)
    ```

1. Käivitage VS Code'i terminalis aktiveeritud virtuaalkeskkonnaga järgmine käsk, et käivitada Pythoni rakendus:

    ```sh
    python app.py
    ```

1. Muutke CounterFiti rakenduses temperatuurianduri väärtust, mida rakendus loeb. Seda saab teha kahel viisil:

    * Sisestage temperatuurianduri *Väärtus* kasti arv ja valige seejärel **Määra** nupp. Sisestatud arvust saab anduri tagastatav väärtus.

    * Märkige ruut *Juhuslik* ning sisestage *Miinimum* ja *Maksimum* väärtus, seejärel valige **Määra** nupp. Iga kord, kui andur väärtust loeb, loeb see juhusliku arvu vahemikus *Miinimum* ja *Maksimum*.

    Konsoolis peaksid kuvatama teie määratud väärtused. Muutke *Väärtus* või *Juhuslik* seadeid, et näha väärtuse muutumist.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Selle koodi leiate kaustast [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Temperatuurianduri programm töötab edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Mulla niiskuse mõõtmine – virtuaalne IoT-riistvara

Selles tunni osas lisate virtuaalsele IoT-seadmele mahtuvusliku mulla niiskuse anduri ja loete sellelt väärtusi.

## Virtuaalne riistvara

Virtuaalne IoT-seade kasutab simuleeritud Grove'i mahtuvuslikku mulla niiskuse andurit. Nii on see labor sama, mis Raspberry Pi kasutamine koos füüsilise Grove'i mahtuvusliku mulla niiskuse anduriga.

Füüsilises IoT-seadmes oleks mulla niiskuse andur mahtuvuslik andur, mis mõõdab mulla niiskust, tuvastades mulla mahtuvuse – omaduse, mis muutub mulla niiskuse muutudes. Mulla niiskuse suurenedes pinge väheneb.

See on analoogandur, mis kasutab väärtuse vahemikus 1–1023 edastamiseks simuleeritud 10-bitist ADC-d.

### Lisa mulla niiskuse andur CounterFitisse

Virtuaalse mulla niiskuse anduri kasutamiseks tuleb see lisada CounterFiti rakendusse.

#### Ülesanne – mulla niiskuse anduri lisamine CounterFitisse

Lisa mulla niiskuse andur CounterFiti rakendusse.

1. Loo arvutis uus Pythoni rakendus kaustas nimega `soil-moisture-sensor` ühe failiga nimega `app.py` ning Pythoni virtuaalkeskkonnaga ja lisa CounterFiti pip-paketid.

    > ⚠️ Vajaduse korral vaata [juhiseid CounterFiti Pythoni projekti loomiseks ja seadistamiseks 1. õppetunnis](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Veendu, et CounterFiti veebirakendus töötab

1. Loo mulla niiskuse andur:

    1. Jaotise *Anduri loomine* väljal *Andurid* paanil ava rippmenüü *Anduri tüüp* väljas ja vali *Mulla niiskus*.

    1. Jäta *Ühikud* seadeks *Ühikuta*

    1. Veendu, et *Viik* on seatud väärtusele *0*

    1. Vali **Lisa** nupp, et luua *Mulla niiskuse* andur viigul 0

    ![Mulla niiskuse anduri seaded](../../../../../translated_images/et/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Mulla niiskuse andur luuakse ja see kuvatakse andurite loendis.

    ![Loodud mulla niiskuse andur](../../../../../translated_images/et/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Mulla niiskuse anduri rakenduse programmeerimine

Mulla niiskuse anduri rakendust saab nüüd programmeerida CounterFiti andurite abil.

### Ülesanne – programmeeri mulla niiskuse anduri rakendus

Programmi mulla niiskuse anduri rakendus.

1. Veendu, et `soil-moisture-sensor` rakendus on VS Code'is avatud

1. Ava `app.py` fail

1. Lisa järgmine kood faili `app.py` rakenduse ühendamiseks CounterFitiga:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisa järgmine kood `app.py` faili, et importida mõned vajalikud teegid:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Käsk `import time` impordib `time` mooduli, mida kasutatakse hiljem selles ülesandes.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Lisa selle alla järgmine kood, et luua klassi `ADC` eksemplar:

    ```python
    adc = ADC()
    ```

1. Lisa lõputu tsükkel, mis loeb sellelt ADC-lt viigul 0 väärtuse ja kirjutab tulemuse konsooli. Seejärel võib tsükkel enne järgmist lugemist 10 sekundit oodata.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Muuda CounterFiti rakenduses mulla niiskuse anduri väärtust, mida rakendus loeb. Seda saab teha kahel viisil:

    * Sisesta number *Väärtus* välja mulla niiskuse anduri jaoks ja seejärel vali **Määra** nupp. Sisestatud number on anduri tagastatav väärtus.

    * Märgi *Juhuslik* märkeruut ning sisesta *Miinimum* ja *Maksimum* väärtus, seejärel vali **Määra** nupp. Iga kord, kui andur väärtust loeb, loeb see juhusliku arvu vahemikus *Miinimum* ja *Maksimum*.

1. Käivita Pythoni rakendus. Näed mulla niiskuse mõõtmistulemusi konsoolis. Muuda *Väärtus* või *Juhuslik* seadeid, et näha väärtuse muutumist.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Selle koodi leiad [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) kaustast.

😀 Mulla niiskuse anduri programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
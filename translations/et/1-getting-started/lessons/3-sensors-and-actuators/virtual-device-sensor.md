# Öövalgusti loomine – virtuaalne IoT-riistvara

Selles tunni osas lisad oma virtuaalsele IoT-seadmele valgusanduri.

## Virtuaalne riistvara

Öövalgusti vajab üht andurit, mis luuakse CounterFiti rakenduses.

Andur on **valgusandur**. Füüsilises IoT-seadmes oleks see [fotodiood](https://wikipedia.org/wiki/Photodiode) mis teisendab valguse elektrisignaaliks. Valgusandurid on analoogandurid, mis saadavad täisarvulise väärtuse, mis näitab valguse suhtelist hulka ega vasta ühelegi standardsele mõõtühikule, näiteks [luks](https://wikipedia.org/wiki/Lux).

### Andurite lisamine CounterFiti

Virtuaalse valgusanduri kasutamiseks tuleb see lisada CounterFiti rakendusse

#### Ülesanne – andurite lisamine CounterFiti

Lisa valgusandur CounterFiti rakendusse.

1. Veendu, et CounterFiti veebirakendus töötab selle ülesande eelmise osa põhjal. Kui see ei tööta, käivita see.

1. Loo valgusandur:

    1. Vali *Loo andur* kastis *Andurid* paneelil rippmenüü *Anduri tüüp* kastis ja vali *Valgus*.

    1. Jäta *Ühikud* seadeks *Ühikuta*

    1. Veendu, et *Viik* seadeks *0*

    1. Vali **Lisa** nupp, et luua valgusandur viigule 0

    ![Valgusanduri sätted](../../../../../translated_images/et/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Valgusandur luuakse ja see ilmub andurite loendisse.

    ![Loodud valgusandur](../../../../../translated_images/et/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Valgusanduri programmeerimine

Nüüd saab seadme programmeerida kasutama sisseehitatud valgusandurit.

### Ülesanne – valgusanduri programmeerimine

Programmeerige seade.

1. Ava VS Code'is öövalgusti projekt, mille lõid selle ülesande eelmises osas. Vajaduse korral peata ja loo terminal uuesti, et veenduda, et see töötab virtuaalkeskkonnas.

1. Ava `app.py` fail

1. Lisa järgmine kood `app.py` faili algusse koos ülejäänud `import` lausetega, et importida vajalikud teegid:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Lause `import time` impordib Pythoni `time` mooduli, mida kasutatakse hiljem selles ülesandes.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Lisa faili lõppu järgmine kood, et luua valgusandurit haldavate klasside eksemplarid:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Rida `light_sensor = GroveLightSensor(0)` loob `GroveLightSensor` klassi eksemplari, mis ühendub viiguga **0** – CounterFiti Grove'i viik, millega valgusandur on ühendatud.

1. Lisa ülaltoodud koodi järele lõpmatu tsükkel, mis loeb valgusanduri väärtust ja prindib selle konsooli:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    See loeb praeguse valgustaseme, kasutades klassi `light` atribuuti `GroveLightSensor` . See atribuut loeb viigust analoogväärtuse. Seejärel prinditakse see väärtus konsooli.

1. Lisa `while` tsükli lõppu lühike, ühe sekundi pikkune paus, kuna valgustaset pole vaja pidevalt kontrollida. Paus vähendab seadme energiatarvet.

    ```python
    time.sleep(1)
    ```

1. Pythoni rakenduse käivitamiseks käivita VS Code'i terminalis järgmine käsk:

    ```sh
    python3 app.py
    ```

    Valgusväärtused väljastatakse konsooli. Esialgu on väärtus 0.

1. Muuda CounterFiti rakenduses valgusanduri väärtust, mida rakendus loeb. Seda saab teha kahel viisil:

    * Sisesta number *Väärtus* valgusanduri kasti ja vali seejärel **Määra** nupp. Sisestatud number on anduri tagastatav väärtus.

    * Märgi ruut *Juhuslik* ja sisesta *Miinimum* ja *Maksimum* väärtus, seejärel vali **Määra** nupp. Iga kord, kui andur väärtust loeb, loeb see juhusliku arvu vahemikus *Miinimum* ja *Maksimum*.

    Määratud väärtused väljastatakse konsooli. Muuda *Väärtus* või *Juhuslik* seadeid, et väärtus muutuks.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> Selle koodi leiad kaustast [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) kaustast.

😀 Sinu öövalgusti programm õnnestus!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
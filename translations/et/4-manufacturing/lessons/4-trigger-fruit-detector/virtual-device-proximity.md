# Tuvasta lähedus – virtuaalne IoT-riistvara

Selles õppetunni osas lisad oma virtuaalsele IoT-seadmele lähedusanduri ja loed sellelt kaugust.

## Riistvara

Virtuaalne IoT-seade kasutab simuleeritud kaugusandurit.

Füüsilises IoT-seadmes kasutaksid kauguse tuvastamiseks laserkaugusmõõtemooduliga andurit.

### Lisa CounterFitile kaugusandur

Virtuaalse kaugusanduri kasutamiseks tuleb see CounterFiti rakendusse lisada

#### Ülesanne – lisa CounterFitile kaugusandur

Lisa CounterFiti rakendusse kaugusandur.

1. Ava `fruit-quality-detector` kood VS Codes ja veendu, et virtuaalne keskkond on aktiveeritud.

1. Paigalda täiendav Pipi pakett, et installida CounterFiti ühilduvuskiht, mis saab kaugusanduritega suhelda, simuleerides paketti [rpi-vl53l0x Pipi pakett](https://pypi.org/project/rpi-vl53l0x/), Pythoni pakett, mis suhtleb seadmega [VL53L0X lennuaja kaugusandur](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Paigalda see kindlasti terminalist, kus virtuaalne keskkond on aktiveeritud.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Veendu, et CounterFiti veebirakendus töötab

1. Loo kaugusandur:

    1. Vali *Loo andur* kastis *Andurid* paanil rippmenüüst *Anduri tüüp* kast ja vali *Kaugus*.

    1. Jäta *Ühikud* väärtuseks `Millimeter`

    1. See andur on I<sup>2</sup>C-andur, seega määra aadressiks `0x29`. Kui kasutaksid füüsilist VL53L0X-andurit, oleks see aadress kõvakodeeritud.

    1. Klõpsa **Lisa** nupul, et kaugusandur luua

    ![Kaugusanduri sätted](../../../../../translated_images/et/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Kaugusandur luuakse ja see ilmub andurite loendisse.

    ![Loodud kaugusandur](../../../../../translated_images/et/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programmi kaugusandur

Virtuaalse IoT-seadme saab nüüd programmeerida simuleeritud kaugusandurit kasutama.

### Ülesanne – programmeeri lennuajaandur

1. Loo uus fail kausta `fruit-quality-detector` projekt nimega `distance-sensor.py`.

    > 💁 Lihtne viis mitme IoT-seadme simuleerimiseks on teha iga seadme jaoks eraldi Pythoni fail ja käivitada need samal ajal.

1. Loo CounterFitiga ühendus järgmise koodiga:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisa selle alla järgmine kood:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    See impordib VL53L0X lennuajaanduri anduriteegi ühilduvuskihi.

1. Lisa selle alla järgmine kood andurile juurdepääsemiseks:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    See kood deklareerib kaugusanduri ja käivitab selle.

1. Lõpuks lisa kauguste lugemiseks lõpmatu tsükkel:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    See kood ootab, kuni andurilt saab väärtust lugeda, ja prindib selle seejärel konsooli.

1. Käivita see kood.

    > 💁 Ära unusta, et selle faili nimi on `distance-sensor.py`! Käivita see kindlasti Pythoni, mitte `app.py`.

1. Konsoolis kuvatakse kauguse mõõtmistulemused. Muuda CounterFitis väärtust, et näha, kuidas see näit muutub, või kasuta juhuslikke väärtusi.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Selle koodi leiad kaustast [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) kaustast.

😀 Lähedusanduri programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
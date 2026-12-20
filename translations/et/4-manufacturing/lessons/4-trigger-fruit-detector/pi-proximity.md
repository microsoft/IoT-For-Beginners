# Läheduse tuvastamine – Raspberry Pi

Selles õppetunni osas lisate Raspberry Pi-le lähedusanduri ja loete sellelt kaugust.

## Riistvara

Raspberry Pi vajab lähedusandurit.

Kasutate [Grove'i lennuaja kaugusandurit](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). See andur kasutab kauguse tuvastamiseks laserkaugusmõõtja moodulit. Anduri mõõteulatus on 10–2000 mm ((1 cm – 2 m))ning see mõõdab selles vahemikus üsna täpselt. Üle 1000 mm kaugused esitatakse väärtusena 8109 mm.

Laserkaugusmõõtja asub anduri tagaküljel, Grove'i pesa vastasküljel.

See on I<sup>2</sup>C-andur.

### Lennuajaanduri ühendamine

Grove'i lennuajaanduri saab Raspberry Pi-ga ühendada.

#### Ülesanne – ühenda lennuajaandur

Ühenda lennuajaandur.

![Grove'i lennuajaandur](../../../../../translated_images/et/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Ühenda Grove'i kaabli üks ots lennuajaanduri pessa. Seda saab ühendada ainult ühtpidi.

1. Kui Raspberry Pi on välja lülitatud, ühenda Grove'i kaabli teine ots ühega järgmistest<sup>2</sup>C-pesadest, mis on märgistatud **I<sup>2</sup>C-ga** Pi külge kinnitatud Grove Base hatil. Need pesad asuvad alumises reas, GPI-viikudest teises otsas ja kaamerakaabli pesa kõrval.

![Grove'i lennuajaandur, mis on ühendatud I²C-pesaga](../../../../../translated_images/et/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Lennuajaanduri programmeerimine

Nüüd saab Raspberry Pi programmeerida ühendatud lennuajaandurit kasutama.

### Ülesanne – programmeeri lennuajaandur

Programmeerige seade.

1. Lülita Pi sisse ja oota, kuni see käivitub.

1. Ava `fruit-quality-detector` kood VS Code'is, kas otse Pi-s või Remote SSH laienduse kaudu ühendudes.

1. Paigalda rpi-vl53l0x Pipi pakett – Pythoni pakett, mis suhtleb VL53L0X lennuaja kaugusanduriga. Paigalda see järgmise pip-käsuga

    ```sh
    pip install rpi-vl53l0x
    ```

1. Loo selles projektis uus fail nimega `distance-sensor.py`.

    > 💁 Lihtne viis mitme asjade interneti seadme simuleerimiseks on teha iga seadme jaoks eraldi Pythoni fail ja käivitada need samal ajal.

1. Lisa sellesse faili järgmine kood:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    See impordib Grove'i I<sup>2</sup>C-siini teegi ning Grove'i lennuajaandurisse sisseehitatud põhianduri riistvara teegi.

1. Lisa selle alla andurile juurdepääsemiseks järgmine kood:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    See kood määratleb kaugusanduri, kasutades Grove'i I<sup>2</sup>C-siini, seejärel käivitab anduri.

1. Lõpuks lisa kauguste lugemiseks lõputu tsükkel:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    See kood ootab, kuni andurist saab väärtuse lugeda, ja prindib selle seejärel konsooli.

1. Käivita see kood.

    > 💁 Ära unusta, et selle faili nimi on `distance-sensor.py`! Käivita see kindlasti Pythoni, mitte `app.py`.

1. Konsooli ilmuvad kaugusmõõtmised. Aseta esemed anduri lähedale ja näed kauguse mõõtmist:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Kaugusmõõtja asub anduri tagaküljel, seega kasuta kauguse mõõtmisel kindlasti õiget külge.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/et/time-of-flight-banana.079921ad8b1496e4.webp)

> Selle koodi leiad [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) kaustast.

😀 Sinu lähedusanduri programm töötas edukalt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
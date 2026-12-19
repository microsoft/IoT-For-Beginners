# Ehita öölamp – Raspberry Pi

Selles tunni osas lisad Raspberry Pi-le valgusanduri.

## Riistvara

Selles tunnis kasutatav andur on **valgusandur** , mis kasutab [fotodioodi](https://wikipedia.org/wiki/Photodiode) valguse elektrisignaaliks teisendamiseks. See on analoogandur, mis saadab täisarvulise väärtuse vahemikus 0 kuni 1000, mis näitab valguse suhtelist hulka ega vasta ühelegi standardsele mõõtühikule, näiteks [luks](https://wikipedia.org/wiki/Lux).

Valgusandur on väline Grove'i andur ja see tuleb ühendada Raspberry Pi Grove Base HAT-iga.

### Ühenda valgusandur

Grove'i valgusandur, mida kasutatakse valgustaseme tuvastamiseks, tuleb ühendada Raspberry Pi-ga.

#### Ülesanne – ühenda valgusandur

Ühenda valgusandur

![Grove'i valgusandur](../../../../../translated_images/et/grove-light-sensor.b8127b7c434e632d.webp)

1. Ühenda Grove'i kaabli üks ots valgusanduri mooduli pesaga. Kaabel sobib sinna ainult ühtpidi.

1. Kui Raspberry Pi on välja lülitatud, ühenda Grove'i kaabli teine ots analoogpesaga, mille tähis on **A0** Pi külge kinnitatud Grove Base HAT-il. See pesa on GPIO viikude kõrval asuvas pesareas paremalt teine.

![Grove'i valgusandur ühendatuna pesaga A0](../../../../../translated_images/et/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programmi valgusandur

Nüüd saab seadme Grove'i valgusanduri abil programmeerida.

### Ülesanne – programmeeri valgusandur

Programmi seade.

1. Lülita Pi sisse ja oota, kuni see käivitub

1. Ava eelmises ülesandeosas loodud öölambi projekt VS Code'is, mis töötab kas otse Pi-s või on ühendatud Remote SSH laienduse abil.

1. Ava fail `app.py` ja eemalda sealt kogu kood

1. Lisa järgmine kood `app.py` faili vajalike teekide importimiseks:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Lause `import time` impordib `time` mooduli, mida kasutatakse hiljem selles ülesandes.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Lisa ülaltoodud koodi järele järgmine kood, et luua valgusandurit haldava klassi eksemplar:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Rida `light_sensor = GroveLightSensor(0)` loob `GroveLightSensor` klassi eksemplari, ühendades selle viiguga **A0** – analoogse Grove'i viiguga, millega on ühendatud valgusandur.

1. Lisa ülaltoodud koodi järele lõpmatu tsükkel, mis loeb valgusanduri väärtust ja prindib selle konsooli:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    See loeb praegust valgustaset skaalal 0–1023, kasutades klassi `light` atribuuti `GroveLightSensor` . See atribuut loeb viigult analoogväärtuse. Seejärel prinditakse väärtus konsooli.

1. Lisa käsu `loop` lõppu lühike, ühe sekundi pikkune paus, sest valgustaset pole vaja pidevalt kontrollida. Paus vähendab seadme energiatarvet.

    ```python
    time.sleep(1)
    ```

1. Käivita Python-rakenduse käivitamiseks VS Code'i terminalis järgmine käsk:

    ```sh
    python3 app.py
    ```

    Valgusväärtused kuvatakse konsoolis. Kata valgusandur kinni ja ava see uuesti – väärtused muutuvad:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Selle koodi leiad kaustast [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Öölambi programmile anduri lisamine õnnestus!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
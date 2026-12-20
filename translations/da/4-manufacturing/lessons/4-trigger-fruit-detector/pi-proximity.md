# Registrer nærhed - Raspberry Pi

I denne del af lektionen føjer du en nærhedssensor til din Raspberry Pi og aflæser afstanden fra den.

## Hardware

Raspberry Pi skal bruge en nærhedssensor.

Den sensor, du skal bruge, er en [Grove Time of Flight-afstandssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Denne sensor bruger et laserafstandsmålingsmodul til at registrere afstand. Sensoren har en rækkevidde på 10 mm til 2000 mm (1 cm - 2 m), og rapporterer værdier i dette interval ret præcist. Afstande over 1000 mm rapporteres som 8109 mm.

Laserafstandsmåleren sidder på bagsiden af sensoren, på den modsatte side af Grove-stikket.

Dette er en I<sup>2</sup>C-sensor.

### Tilslut time-of-flight-sensoren

Grove-time-of-flight-sensoren kan tilsluttes Raspberry Pi.

#### Opgave - tilslut time-of-flight-sensoren

Tilslut time-of-flight-sensoren.

![En Grove-time-of-flight-sensor](../../../../../translated_images/da/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på time-of-flight-sensoren. Det kan kun sættes i på én måde.

1. Når Raspberry Pi er slukket, skal du tilslutte den anden ende af Grove-kablet til et af I<sup>2</sup>C-stikkene mærket **I<sup>2</sup>C** på Grove Base-hatten, der er tilsluttet Pi'en. Disse stik sidder på den nederste række, i den modsatte ende af GPI-benene og ved siden af åbningen til kamerakablet.

![Grove-time-of-flight-sensoren tilsluttet I²C-stikket](../../../../../translated_images/da/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programmér time-of-flight-sensoren

Nu kan Raspberry Pi programmeres til at bruge den tilsluttede time-of-flight-sensor.

### Opgave - programmér time-of-flight-sensoren

Programmér enheden.

1. Tænd Pi'en, og vent på, at den starter op.

1. Åbn `fruit-quality-detector` koden i VS Code, enten direkte på Pi'en eller ved at oprette forbindelse via udvidelsen Remote SSH.

1. Installer Pip-pakken rpi-vl53l0x, en Python-pakke, der kommunikerer med en VL53L0X-time-of-flight-afstandssensor. Installer den med denne pip-kommando

    ```sh
    pip install rpi-vl53l0x
    ```

1. Opret en ny fil i dette projekt med navnet `distance-sensor.py`.

    > 💁 En nem måde at simulere flere IoT-enheder på er at oprette en separat Python-fil til hver enhed og derefter køre dem samtidig.

1. Føj følgende kode til denne fil:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Dette importerer Grove I<sup>2</sup>C-busbiblioteket og et sensorbibliotek til den centrale sensorhardware, der er indbygget i Grove-time-of-flight-sensoren.

1. Tilføj nedenstående kode for at få adgang til sensoren:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Denne kode erklærer en afstandssensor via Grove I<sup>2</sup>C-bussen og starter derefter sensoren.

1. Til sidst tilføjes en uendelig løkke, der aflæser afstande:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Denne kode venter på, at en værdi er klar til at blive aflæst fra sensoren, og udskriver den derefter i konsollen.

1. Kør denne kode.

    > 💁 Glem ikke, at denne fil hedder `distance-sensor.py`! Sørg for at køre dette via Python, ikke `app.py`.

1. Du vil se afstandsmålinger blive vist i konsollen. Placer genstande tæt på sensoren, så kan du se afstandsmålingen:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Afstandsmåleren sidder på bagsiden af sensoren, så sørg for at bruge den rigtige side, når du måler afstand.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/da/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Du kan finde denne kode i mappen [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Dit program til nærhedssensoren virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Registrer nærhed – virtuel IoT-hardware

I denne del af lektionen føjer du en nærhedssensor til din virtuelle IoT-enhed og aflæser afstanden fra den.

## Hardware

Den virtuelle IoT-enhed bruger en simuleret afstandssensor.

I en fysisk IoT-enhed ville du bruge en sensor med et laserafstandsmålingsmodul til at registrere afstanden.

### Føj afstandssensoren til CounterFit

Hvis du vil bruge en virtuel afstandssensor, skal du føje en til CounterFit-appen

#### Opgave – føj afstandssensoren til CounterFit

Føj afstandssensoren til CounterFit-appen.

1. Åbn `fruit-quality-detector` koden i VS Code, og sørg for, at det virtuelle miljø er aktiveret.

1. Installer en ekstra Pip-pakke, der installerer en CounterFit-shim, som kan kommunikere med afstandssensorer ved at simulere [rpi-vl53l0x Pip-pakken](https://pypi.org/project/rpi-vl53l0x/), en Python-pakke, der interagerer med [en VL53L0X-afstandssensor med time-of-flight](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Sørg for at installere den fra en terminal, hvor det virtuelle miljø er aktiveret.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Sørg for, at CounterFit-webappen kører

1. Opret en afstandssensor:

    1. I *feltet Opret sensor* i ruden *Sensorer* skal du åbne rullemenuen i feltet *Sensortype* og vælge *Afstand*.

    1. Lad *Enheder* stå på `Millimeter`

    1. Denne sensor er en I<sup>2</sup>C-sensor, så angiv adressen til `0x29`. Hvis du brugte en fysisk VL53L0X-sensor, ville adressen være fast kodet til denne værdi.

    1. Vælg **knappen Tilføj** for at oprette afstandssensoren

    ![Indstillingerne for afstandssensoren](../../../../../translated_images/da/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Afstandssensoren oprettes og vises på sensorlisten.

    ![Den oprettede afstandssensor](../../../../../translated_images/da/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programmer afstandssensoren

Den virtuelle IoT-enhed kan nu programmeres til at bruge den simulerede afstandssensor.

### Opgave – programmer time-of-flight-sensoren

1. Opret en ny fil i `fruit-quality-detector` projektet med navnet `distance-sensor.py`.

    > 💁 En nem måde at simulere flere IoT-enheder på er at oprette en separat Python-fil til hver enhed og derefter køre dem samtidig.

1. Opret forbindelse til CounterFit med følgende kode:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tilføj følgende kode nedenunder:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Dette importerer sensorbibliotekets shim til VL53L0X-time-of-flight-sensoren.

1. Tilføj følgende kode nedenunder for at få adgang til sensoren:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Denne kode erklærer en afstandssensor og starter derefter sensoren.

1. Tilføj til sidst en uendelig løkke, der aflæser afstande:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Denne kode venter, indtil en værdi er klar til at blive aflæst fra sensoren, og udskriver den derefter til konsollen.

1. Kør denne kode.

    > 💁 Glem ikke, at denne fil hedder `distance-sensor.py`! Sørg for at køre den med Python, ikke `app.py`.

1. Du vil se afstandsmålinger blive vist i konsollen. Ændr værdien i CounterFit for at se, hvordan den ændres, eller brug tilfældige værdier.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Du kan finde denne kode i mappen [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Dit program til nærhedssensoren fungerer!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Byg en natlampe - Raspberry Pi

I denne del af lektionen føjer du en lyssensor til din Raspberry Pi.

## Hardware

Sensoren i denne lektion er en **lyssensor** der bruger en [fotodiode](https://wikipedia.org/wiki/Photodiode) til at omdanne lys til et elektrisk signal. Dette er en analog sensor, der sender en heltalsværdi fra 0 til 1.000, som angiver den relative mængde lys, men som ikke svarer til nogen standardmåleenhed såsom [lux](https://wikipedia.org/wiki/Lux).

Lyssensoren er en ekstern Grove-sensor og skal tilsluttes Grove Base HAT'en på Raspberry Pi'en.

### Tilslut lyssensoren

Grove-lyssensoren, der bruges til at registrere lysniveauet, skal tilsluttes Raspberry Pi'en.

#### Opgave - tilslut lyssensoren

Tilslut lyssensoren

![En Grove-lyssensor](../../../../../translated_images/da/grove-light-sensor.b8127b7c434e632d.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på lyssensormodulet. Det kan kun sættes i på én måde.

1. Sluk Raspberry Pi'en, og tilslut den anden ende af Grove-kablet til det analoge stik mærket **A0** på Grove Base HAT'en, der er tilsluttet Pi'en. Dette stik er det næstsidste fra højre i rækken af stik ved siden af GPIO-benene.

![Grove-lyssensoren tilsluttet stik A0](../../../../../translated_images/da/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programmer lyssensoren

Nu kan enheden programmeres til at bruge Grove-lyssensoren.

### Opgave - programmer lyssensoren

Programmer enheden.

1. Tænd Pi'en, og vent på, at den starter

1. Åbn natlampeprojektet i VS Code, som du oprettede i den foregående del af denne opgave. Det kan enten være direkte på Pi'en eller via Remote SSH-udvidelsen.

1. Åbn `app.py` filen, og fjern al kode fra den

1. Føj følgende kode til `app.py` filen for at importere nogle nødvendige biblioteker:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Den `import time` -sætning importerer `time` modulet, der skal bruges senere i denne opgave.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Føj følgende kode til efter koden ovenfor for at oprette en forekomst af klassen, der styrer lyssensoren:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Linjen `light_sensor = GroveLightSensor(0)` opretter en forekomst af `GroveLightSensor` klassen, der er tilsluttet ben **A0** - den analoge Grove-pin, som lyssensoren er tilsluttet.

1. Føj en uendelig løkke til efter koden ovenfor for at aflæse lyssensorens værdi og udskrive den i konsollen:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Dette aflæser det aktuelle lysniveau på en skala fra 0 til 1.023 ved hjælp af `light` egenskaben for `GroveLightSensor` klassen. Denne egenskab aflæser den analoge værdi fra benet. Værdien udskrives derefter i konsollen.

1. Tilføj en kort pause på ét sekund til sidst i `loop` da lysniveauet ikke behøver at blive kontrolleret hele tiden. En pause reducerer enhedens strømforbrug.

    ```python
    time.sleep(1)
    ```

1. Kør følgende i VS Code-terminalen for at starte din Python-app:

    ```sh
    python3 app.py
    ```

    Lysværdierne vises i konsollen. Dæk lyssensoren til, og afdæk den igen, så ændres værdierne:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Du kan finde denne kode i mappen [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Det lykkedes at føje en sensor til dit natlampeprogram!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
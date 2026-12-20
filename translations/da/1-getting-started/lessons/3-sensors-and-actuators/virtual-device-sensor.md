# Byg en natlampe – virtuel IoT-hardware

I denne del af lektionen føjer du en lyssensor til din virtuelle IoT-enhed.

## Virtuel hardware

Natlampen skal bruge én sensor, der oprettes i CounterFit-appen.

Sensoren er en **lyssensor**. I en fysisk IoT-enhed ville det være en [fotodiode](https://wikipedia.org/wiki/Photodiode) der omdanner lys til et elektrisk signal. Lyssensorer er analoge sensorer, der sender en heltalsværdi, som angiver den relative mængde lys, og som ikke svarer til nogen standardmåleenhed såsom [lux](https://wikipedia.org/wiki/Lux).

### Føj sensorerne til CounterFit

Hvis du vil bruge en virtuel lyssensor, skal du føje den til CounterFit-appen

#### Opgave – føj sensorerne til CounterFit

Føj lyssensoren til CounterFit-appen.

1. Sørg for, at CounterFit-webappen stadig kører fra den foregående del af denne opgave. Start den, hvis den ikke gør.

1. Opret en lyssensor:

    1. I feltet *Opret sensor* i ruden *Sensorer* skal du åbne rullemenuen *Sensortype* og vælge *Lys*.

    1. Lad *Enheder* være indstillet til *NoUnits*

    1. Sørg for, at *Pin* er indstillet til *0*

    1. Vælg knappen **Tilføj** for at oprette lyssensoren på pin 0

    ![Lyssensorens indstillinger](../../../../../translated_images/da/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Lyssensoren oprettes og vises på sensorlisten.

    ![Den oprettede lyssensor](../../../../../translated_images/da/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programmer lyssensoren

Enheden kan nu programmeres til at bruge den indbyggede lyssensor.

### Opgave – programmér lyssensoren

Programmér enheden.

1. Åbn natlampeprojektet i VS Code, som du oprettede i den foregående del af denne opgave. Afslut og opret terminalen igen for at sikre, at den bruger det virtuelle miljø, hvis det er nødvendigt.

1. Åbn `app.py` filen

1. Føj følgende kode til øverst i `app.py` filen sammen med resten af `import` instruktionerne for at importere de nødvendige biblioteker:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Instruktionen `import time` importerer Python- `time` modulet, som skal bruges senere i denne opgave.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Føj følgende kode til nederst i filen for at oprette forekomster af klasser, der styrer lyssensoren:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Linjen `light_sensor = GroveLightSensor(0)` opretter en forekomst af klassen `GroveLightSensor` og tilslutter den til pin **0** – CounterFit Grove-pinnen, som lyssensoren er tilsluttet.

1. Føj en uendelig løkke til efter koden ovenfor for at hente lyssensorens værdi og udskrive den i konsollen:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Dette læser det aktuelle lysniveau ved hjælp af egenskaben `light` fra klassen `GroveLightSensor` . Egenskaben læser den analoge værdi fra pinnen. Denne værdi udskrives derefter i konsollen.

1. Føj en kort pause på ét sekund til sidst i `while` løkken, da det ikke er nødvendigt at kontrollere lysniveauerne hele tiden. En pause reducerer enhedens strømforbrug.

    ```python
    time.sleep(1)
    ```

1. Kør følgende fra VS Code-terminalen for at køre din Python-app:

    ```sh
    python3 app.py
    ```

    Lysværdierne vises i konsollen. I begyndelsen vil værdien være 0.

1. Skift lyssensorens værdi i CounterFit-appen, så appen kan aflæse den. Du kan gøre det på én af to måder:

    * Indtast et tal i feltet *Værdi* for lyssensoren, og vælg derefter knappen **Indstil** . Det indtastede tal bliver den værdi, sensoren returnerer.

    * Markér afkrydsningsfeltet *Tilfældig* og indtast en *Min.-* og en *maks.-* værdi, og vælg derefter knappen **Indstil** . Hver gang sensoren aflæser en værdi, aflæser den et tilfældigt tal mellem *min.-* og *maks.-værdien.*.

    De værdier, du indstiller, vises i konsollen. Skift indstillingerne for *Værdi* eller *Tilfældig* for at ændre værdien.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Du kan finde denne kode i mappen [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Dit natlampeprogram virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Byg en natlampe – virtuel IoT-hardware

I denne del af lektionen føjer du en LED til din virtuelle IoT-enhed og bruger den til at lave en natlampe.

## Virtuel hardware

Natlampen skal bruge én aktuator, som oprettes i CounterFit-appen.

Aktuatoren er en **LED**. I en fysisk IoT-enhed ville det være en [lysemitterende diode](https://wikipedia.org/wiki/Light-emitting_diode) der udsender lys, når der løber strøm gennem den. Dette er en digital aktuator med 2 tilstande: tændt og slukket. Hvis du sender værdien 1, tændes LED'en, og hvis du sender 0, slukkes den.

Natlampens logik i pseudokode er:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Føj aktuatoren til CounterFit

Hvis du vil bruge en virtuel LED, skal du føje den til CounterFit-appen

#### Opgave – føj aktuatoren til CounterFit

Føj LED'en til CounterFit-appen.

1. Sørg for, at CounterFit-webappen fra den forrige del af denne opgave stadig kører. Hvis ikke, skal du starte den og føje lyssensoren til igen.

1. Opret en LED:

    1. I feltet *Opret aktuator* i *ruden Aktuator skal du åbne rullemenuen* for *Aktuatortype* og vælge *LED*.

    1. Indstil *Ben* til *5*

    1. Vælg **Tilføj** for at oprette LED'en på ben 5

    ![LED-indstillingerne](../../../../../translated_images/da/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED'en oprettes og vises på listen over aktuatorer.

    ![Den oprettede LED](../../../../../translated_images/da/counterfit-led.c0ab02de6d256ad8.webp)

    Når LED'en er oprettet, kan du ændre farven ved hjælp af *farvevælgeren. Vælg* knappen **Indstil** for at ændre farven, når du har valgt den.

### Programmer natlampen

Nu kan natlampen programmeres ved hjælp af CounterFit-lyssensoren og LED'en.

#### Opgave – programmer natlampen

Programmer natlampen.

1. Åbn natlampeprojektet i VS Code, som du oprettede i den forrige del af denne opgave. Luk og opret terminalen igen for at sikre, at den om nødvendigt kører i det virtuelle miljø.

1. Åbn `app.py` filen

1. Føj følgende kode til `app.py` filen for at oprette forbindelsen og importere et nødvendigt bibliotek. Den skal føjes til toppen under de øvrige `import` linjer.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Sætningen `from counterfit_shims_grove.grove_led import GroveLed` importerer `GroveLed` fra CounterFit Grove-shim-Python-bibliotekerne. Dette bibliotek indeholder kode til at interagere med en LED, der er oprettet i CounterFit-appen.

1. Føj følgende kode til efter `light_sensor` deklarationen for at oprette en forekomst af klassen, der styrer LED'en:

    ```python
    led = GroveLed(5)
    ```

    Linjen `led = GroveLed(5)` opretter en forekomst af `GroveLed` klassen, der opretter forbindelse til ben **5** – CounterFit Grove-benet, som LED'en er tilsluttet.

1. Føj en kontrol til `while` løkken før `time.sleep` for at kontrollere lysniveauerne og tænde eller slukke LED'en:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Denne kode kontrollerer værdien af `light` . Hvis den er mindre end 300, kalder den metoden `on` i klassen `GroveLed` , som sender den digitale værdi 1 til LED'en og tænder den. Hvis lysværdien er større end eller lig med 300, kalder den metoden `off` , som sender den digitale værdi 0 til LED'en og slukker den.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Kør følgende kommando i VS Code-terminalen for at starte din Python-app:

    ```sh
    python3 app.py
    ```

    Lysværdierne vises i konsollen.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Ændr *værdien* eller indstillingerne for *tilfældighed* for at variere lysniveauet til over og under 300. LED'en tændes og slukkes.

![LED'en i CounterFit-appen, der tændes og slukkes, når lysniveauet ændres](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Du kan finde denne kode i mappen [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Det lykkedes at lave dit natlampeprogram!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
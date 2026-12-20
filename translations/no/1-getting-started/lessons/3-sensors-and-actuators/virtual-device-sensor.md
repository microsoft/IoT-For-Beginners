# Bygg en nattlampe – virtuell IoT-maskinvare

I denne delen av leksjonen legger du til en lyssensor på den virtuelle IoT-enheten din.

## Virtuell maskinvare

Nattlampen trenger én sensor, som opprettes i CounterFit-appen.

Sensoren er en **lyssensor**. I en fysisk IoT-enhet ville den vært en [fotodiode](https://wikipedia.org/wiki/Photodiode) som konverterer lys til et elektrisk signal. Lyssensorer er analoge sensorer som sender en heltallsverdi som angir den relative lysmengden, og som ikke tilsvarer noen standard måleenhet, for eksempel [lux](https://wikipedia.org/wiki/Lux).

### Legg til sensorene i CounterFit

For å bruke en virtuell lyssensor må du legge den til i CounterFit-appen

#### Oppgave – legg til sensorene i CounterFit

Legg til lyssensoren i CounterFit-appen.

1. Kontroller at CounterFit-nettappen kjører fra den forrige delen av denne oppgaven. Hvis ikke, starter du den.

1. Opprett en lyssensor:

    1. I *Opprett sensor* -boksen i *Sensorer* -panelet åpner du rullegardinmenyen for *Sensortype* -boksen og velger *Lys*.

    1. La *Enheter* stå på *NoUnits*

    1. Kontroller at *Pinne* er satt til *0*

    1. Velg **Legg til** -knappen for å opprette lyssensoren på pinne 0

    ![Innstillingene for lyssensoren](../../../../../translated_images/no/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Lyssensoren opprettes og vises i sensorlisten.

    ![Den opprettede lyssensoren](../../../../../translated_images/no/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programmer lyssensoren

Enheten kan nå programmeres til å bruke den innebygde lyssensoren.

### Oppgave – programmer lyssensoren

Programmer enheten.

1. Åpne nattlampeprosjektet i VS Code som du opprettet i den forrige delen av denne oppgaven. Avslutt og opprett terminalen på nytt for å sikre at den kjører i det virtuelle miljøet, om nødvendig.

1. Åpne `app.py` filen

1. Legg til følgende kode øverst i `app.py` -filen sammen med resten av `import` setningene for å importere noen nødvendige biblioteker:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Setningen `import time` importerer Python- `time` modulen som skal brukes senere i denne oppgaven.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Legg til følgende kode nederst i filen for å opprette forekomster av klasser som håndterer lyssensoren:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Linjen `light_sensor = GroveLightSensor(0)` oppretter en forekomst av `GroveLightSensor` -klassen som kobler til pinne **0** – CounterFit Grove-pinnen som lyssensoren er koblet til.

1. Legg til en uendelig løkke etter koden ovenfor for å hente verdien fra lyssensoren og skrive den ut i konsollen:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Dette leser det gjeldende lysnivået ved hjelp av `light` -egenskapen til `GroveLightSensor` -klassen. Denne egenskapen leser den analoge verdien fra pinnen. Deretter skrives denne verdien ut i konsollen.

1. Legg til en kort pause på ett sekund på slutten av `while` -løkken, siden lysnivået ikke trenger å kontrolleres kontinuerlig. En pause reduserer enhetens strømforbruk.

    ```python
    time.sleep(1)
    ```

1. Kjør følgende kommando fra VS Code-terminalen for å starte Python-appen:

    ```sh
    python3 app.py
    ```

    Lysverdiene skrives ut i konsollen. Til å begynne med er verdien 0.

1. Endre verdien til lyssensoren som appen leser, fra CounterFit-appen. Dette kan du gjøre på én av to måter:

    * Skriv inn et tall i *Verdiboksen* for lyssensoren, og velg deretter **Angi** -knappen. Tallet du skriver inn, blir verdien sensoren returnerer.

    * Merk av for *Tilfeldig* og skriv inn en *Minimums-* og en *maksimumsverdi* før du velger **Angi** -knappen. Hver gang sensoren leser en verdi, leser den et tilfeldig tall mellom *minimumsverdien* og *maksimumsverdien*.

    Verdiene du angir, skrives ut i konsollen. Endre *verdien* eller *innstillingene for tilfeldige verdier* for å få verdien til å endre seg.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Du finner denne koden i mappen [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Nattlampeprogrammet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Bygg en nattlampe – virtuell IoT-maskinvare

I denne delen av leksjonen legger du til en LED i den virtuelle IoT-enheten din og bruker den til å lage en nattlampe.

## Virtuell maskinvare

Nattlampen trenger én aktuator, som opprettes i CounterFit-appen.

Aktuatoren er en **LED**. I en fysisk IoT-enhet ville det vært en [lysdiode](https://wikipedia.org/wiki/Light-emitting_diode) som avgir lys når det går strøm gjennom den. Dette er en digital aktuator med to tilstander: på og av. Hvis du sender verdien 1, slås LED-en på, og med verdien 0 slås den av.

Logikken for nattlampen i pseudokode er:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Legg til aktuatoren i CounterFit

For å bruke en virtuell LED må du legge den til i CounterFit-appen

#### Oppgave – legg til aktuatoren i CounterFit

Legg LED-en til i CounterFit-appen.

1. Kontroller at CounterFit-nettappen fra forrige del av denne oppgaven kjører. Hvis ikke starter du den og legger til lyssensoren på nytt.

1. Opprett en LED:

    1. I *Opprett aktuator* -boksen i *Aktuator* -ruten åpner du rullegardinmenyen for *Aktuatortype* -boksen og velger *LED*.

    1. Sett *Pinne* til *5*

    1. Velg **Legg til** -knappen for å opprette LED-en på pinne 5

    ![LED-innstillingene](../../../../../translated_images/no/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED-en opprettes og vises i listen over aktuatorer.

    ![Den opprettede LED-en](../../../../../translated_images/no/counterfit-led.c0ab02de6d256ad8.webp)

    Når LED-en er opprettet, kan du endre fargen ved hjelp av *Farge* -velgeren. Velg **Bruk** -knappen for å endre fargen etter at du har valgt den.

### Programmer nattlampen

Nå kan du programmere nattlampen ved hjelp av CounterFit-lyssensoren og LED-en.

#### Oppgave – programmer nattlampen

Programmer nattlampen.

1. Åpne nattlampeprosjektet i VS Code som du opprettet i forrige del av denne oppgaven. Avslutt terminalen og opprett den på nytt for å sikre at den kjører i det virtuelle miljøet, om nødvendig.

1. Åpne `app.py` filen

1. Legg til følgende kode i `app.py` filen for å importere et nødvendig bibliotek. Den skal legges til øverst, under de andre `import` linjene.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    -setningen `from counterfit_shims_grove.grove_led import GroveLed` importerer `GroveLed` fra CounterFit Grove shim Python-bibliotekene. Dette biblioteket inneholder kode for å samhandle med en LED som er opprettet i CounterFit-appen.

1. Legg til følgende kode etter `light_sensor` -deklarasjonen for å opprette en forekomst av klassen som styrer LED-en:

    ```python
    led = GroveLed(5)
    ```

    Linjen `led = GroveLed(5)` oppretter en forekomst av `GroveLed` -klassen som kobles til pinne **5** – CounterFit Grove-pinnen som LED-en er koblet til.

1. Legg til en kontroll i `while` -løkken, før `time.sleep` for å kontrollere lysnivåene og slå LED-en av eller på:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Denne koden kontrollerer verdien for `light` . Hvis den er mindre enn 300, kaller den `on` -metoden til `GroveLed` -klassen, som sender den digitale verdien 1 til LED-en og slår den på. Hvis lysverdien er større enn eller lik 300, kaller den `off` -metoden og sender den digitale verdien 0 til LED-en, slik at den slås av.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Kjør følgende kommando fra VS Code-terminalen for å kjøre Python-appen:

    ```sh
    python3 app.py
    ```

    Lysverdiene skrives ut i konsollen.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Endre *Verdien* eller *Tilfeldig* -innstillingene for å variere lysnivået over og under 300. LED-en slås av og på.

![LED-en i CounterFit-appen slås av og på når lysnivået endres](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Du finner denne koden i mappen [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Nattlampeprogrammet fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
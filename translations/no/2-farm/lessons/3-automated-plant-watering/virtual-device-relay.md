# Styr et relé – virtuell IoT-maskinvare

I denne delen av leksjonen legger du til et relé i den virtuelle IoT-enheten din, i tillegg til jordfuktighetssensoren, og styrer det basert på jordfuktighetsnivået.

## Virtuell maskinvare

Den virtuelle IoT-enheten bruker et simulert Grove-relé. Dermed blir denne øvingen lik det å bruke en Raspberry Pi med et fysisk Grove-relé.

I en fysisk IoT-enhet ville reléet vært et normalt åpent relé (Det vil si at utgangskretsen er åpen, eller frakoblet, når det ikke sendes noe signal til reléet). Et slikt relé kan håndtere utgangskretser på opptil 250 V og 10 A.

### Legg til reléet i CounterFit

For å bruke et virtuelt relé må du legge det til i CounterFit-appen

#### Oppgave

Legg til reléet i CounterFit-appen.

1. Åpne `soil-moisture-sensor` prosjektet fra forrige leksjon i VS Code hvis det ikke allerede er åpent. Du skal legge til kode i dette prosjektet.

1. Kontroller at CounterFit-nettappen kjører

1. Opprett et relé:

    1. I *Opprett aktuator* boksen i *Aktuatorer* ruten åpner du rullegardinmenyen for *Aktuatortype* og velger *Relé*.

    1. Sett *Pinne* til *5*

    1. Velg **Legg til** knappen for å opprette reléet på pinne 5

    ![Reléinnstillingene](../../../../../translated_images/no/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Reléet opprettes og vises i listen over aktuatorer.

    ![Det opprettede reléet](../../../../../translated_images/no/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programmer reléet

Jordfuktighetssensorappen kan nå programmeres til å bruke det virtuelle reléet.

### Oppgave

Programmer den virtuelle enheten.

1. Åpne `soil-moisture-sensor` prosjektet fra forrige leksjon i VS Code hvis det ikke allerede er åpent. Du skal legge til kode i dette prosjektet.

1. Legg til følgende kode i `app.py` filen under de eksisterende importene:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Denne setningen importerer `GroveRelay` fra Grove Python-shim-bibliotekene for å kommunisere med det virtuelle Grove-reléet.

1. Legg til følgende kode under deklarasjonen av `ADC` klassen for å opprette en `GroveRelay` forekomst:

    ```python
    relay = GroveRelay(5)
    ```

    Dette oppretter et relé ved hjelp av pinne **5**, pinnen du koblet reléet til.

1. For å teste at reléet fungerer, legger du til følgende i `while True:` løkke:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koden slår på reléet, venter 0,5 sekunder og slår deretter av reléet.

1. Kjør Python-appen. Reléet slås av og på hvert 10. sekund, med et halvt sekunds forsinkelse mellom på- og avslåing. Du vil se det virtuelle reléet lukke og åpne seg i CounterFit-appen når reléet slås av og på.

    ![Det virtuelle reléet slås av og på](../../../../../images/virtual-relay-turn-on-off.gif)

## Styr reléet ut fra jordfuktigheten

Nå som reléet fungerer, kan det styres som svar på målinger av jordfuktigheten.

### Oppgave

Styr reléet.

1. Slett de tre kodelinjene du la til for å teste reléet. Erstatt dem med følgende kode:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Denne koden kontrollerer jordfuktighetsnivået fra jordfuktighetssensoren. Hvis nivået er over 450, slår den på reléet. Den slår det av igjen hvis nivået går under 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Kjør Python-appen. Du vil se at reléet slås på eller av avhengig av jordfuktighetsnivået. Endre *Verdi* eller *Tilfeldig* innstillingene for jordfuktighetssensoren for å se at verdien endres.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du finner denne koden i mappen [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Programmet ditt, der en virtuell jordfuktighetssensor styrer et relé, fungerer som det skal!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
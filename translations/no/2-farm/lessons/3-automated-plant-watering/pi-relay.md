# Styr et relé – Raspberry Pi

I denne delen av leksjonen skal du legge til et relé på Raspberry Pi-en din i tillegg til jordfuktighetssensoren, og styre det ut fra jordfuktighetsnivået.

## Maskinvare

Raspberry Pi-en trenger et relé.

Reléet du skal bruke, er et [Grove-relé](https://www.seeedstudio.com/Grove-Relay.html), et normalt åpent relé (det vil si at utgangskretsen er åpen, eller frakoblet, når det ikke sendes noe signal til reléet) som kan håndtere utgangskretser på opptil 250 V og 10 A.

Dette er en digital aktuator, så den kobles til en digital pinne på Grove Base Hat.

### Koble til reléet

Grove-reléet kan kobles til Raspberry Pi-en.

#### Oppgave

Koble til reléet.

![Et Grove-relé](../../../../../translated_images/no/grove-relay.d426958ca210fbd0.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på reléet. Den kan bare settes inn én vei.

1. Koble den andre enden av Grove-kabelen til den digitale kontakten merket **D5** på Grove Base Hat-en som er koblet til Pi-en. Denne kontakten er den nest lengst til venstre på raden med kontakter ved siden av GPIO-pinnene. La jordfuktighetssensoren være koblet til kontakten **A0** .

![Grove-reléet koblet til D5-kontakten, og jordfuktighetssensoren koblet til A0-kontakten](../../../../../translated_images/no/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Sett jordfuktighetssensoren ned i jorda hvis du ikke allerede gjorde det i forrige leksjon.

## Programmer reléet

Nå kan Raspberry Pi-en programmeres til å bruke det tilkoblede reléet.

### Oppgave

Programmer enheten.

1. Slå på Pi-en og vent til den starter

1. Åpne `soil-moisture-sensor` prosjektet fra forrige leksjon i VS Code hvis det ikke allerede er åpent. Du skal legge til kode i dette prosjektet.

1. Legg til følgende kode i `app.py` filen under de eksisterende importene:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Denne setningen importerer `GroveRelay` fra Grove Python-bibliotekene for å kommunisere med Grove-reléet.

1. Legg til følgende kode under deklarasjonen av `ADC` klassen for å opprette en `GroveRelay` instans:

    ```python
    relay = GroveRelay(5)
    ```

    Dette oppretter et relé ved hjelp av pinne **D5**, den digitale pinnen du koblet reléet til.

1. For å teste at reléet fungerer, legger du til følgende i `while True:` løkken:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koden slår på reléet, venter 0,5 sekunder og slår deretter av reléet.

1. Kjør Python-appen. Reléet slås av og på hvert 10. sekund, med et halvt sekunds pause mellom på- og avslag. Du vil høre reléet klikke på og deretter av. En LED på Grove-kortet lyser når reléet er på, og slukker når reléet er av.

    ![Reléet slår seg av og på](../../../../../images/relay-turn-on-off.gif)

## Styr reléet ut fra jordfuktigheten

Nå som reléet fungerer, kan det styres ut fra målingene av jordfuktigheten.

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

    Denne koden kontrollerer jordfuktighetsnivået fra jordfuktighetssensoren. Hvis nivået er over 450, slår den på reléet, og den slår det av når nivået går under 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Kjør Python-appen. Du vil se at reléet slås på eller av, avhengig av jordfuktighetsnivået. Prøv i tørr jord, og tilsett deretter vann.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du finner denne koden i mappen [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Programmet der jordfuktighetssensoren styrer et relé, fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
# Styr et relé – Wio Terminal

I denne delen av leksjonen skal du legge til et relé på Wio Terminal i tillegg til jordfuktighetssensoren, og styre det basert på jordfuktighetsnivået.

## Maskinvare

Wio Terminal trenger et relé.

Reléet du skal bruke, er et [Grove-relé](https://www.seeedstudio.com/Grove-Relay.html), et normalt åpent relé (som betyr at utgangskretsen er åpen eller frakoblet når det ikke sendes noe signal til reléet) og som kan håndtere utgangskretser på opptil 250 V og 10 A.

Dette er en digital aktuator, så den kobles til digitale pinner på Wio Terminal. Den kombinerte analoge/digitale porten er allerede i bruk med jordfuktighetssensoren, så dette kobles til den andre porten, som er en kombinert I<sub>2</sub>C- og digitalport.

### Koble til reléet

Grove-reléet kan kobles til den digitale porten på Wio Terminal.

#### Oppgave

Koble til reléet.

![Et Grove-relé](../../../../../translated_images/no/grove-relay.d426958ca210fbd0.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på reléet. Den passer bare én vei.

1. Koble den andre enden av Grove-kabelen til Grove-kontakten på venstre side av Wio Terminal når du ser på skjermen, mens Wio Terminal er koblet fra datamaskinen eller en annen strømforsyning. La jordfuktighetssensoren være koblet til kontakten på høyre side.

![Grove-reléet koblet til kontakten på venstre side, og jordfuktighetssensoren koblet til kontakten på høyre side](../../../../../translated_images/no/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Sett jordfuktighetssensoren ned i jorden hvis du ikke allerede gjorde det i forrige leksjon.

## Programmer reléet

Nå kan Wio Terminal programmeres til å bruke det tilkoblede reléet.

### Oppgave

Programmer enheten.

1. Åpne `soil-moisture-sensor` prosjektet fra forrige leksjon i VS Code hvis det ikke allerede er åpent. Du skal legge til mer i dette prosjektet.

2. Det finnes ikke noe bibliotek for denne aktuatoren – det er en digital aktuator som styres med et høyt eller lavt signal. For å slå den på sender du et høyt signal til pinnen (3,3 V), og for å slå den av sender du et lavt signal (0 V). Dette kan du gjøre med den innebygde Arduino- [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funksjonen. Begynn med å legge til følgende nederst i `setup` funksjonen for å konfigurere den kombinerte I<sub>2</sub>C-/digitalporten som en utgangspinne for å sende en spenning til reléet:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` er portnummeret for den kombinerte I<sub>2</sub>C-/digitalporten.

1. For å teste at reléet fungerer, legger du til følgende i `loop` funksjonen, under den siste `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Koden skriver et høyt signal til pinnen som reléet er koblet til, for å slå det på, og venter i 500 ms (et halvt sekund), før den skriver et lavt signal for å slå av reléet.

1. Bygg og last opp koden til Wio Terminal.

1. Når koden er lastet opp, slås reléet av og på hvert 10. sekund, med en pause på et halvt sekund mellom av- og påslåing. Du hører reléet klikke på og deretter av. En LED på Grove-kortet lyser når reléet er på, og slukkes når reléet er av.

    ![Reléet slås av og på](../../../../../images/relay-turn-on-off.gif)

## Styr reléet med jordfuktighet

Nå som reléet fungerer, kan det styres som svar på målinger av jordfuktigheten.

### Oppgave

Styr reléet.

1. Slett de tre kodelinjene du la til for å teste reléet. Erstatt dem med følgende kode:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Denne koden kontrollerer jordfuktighetsnivået som måles av jordfuktighetssensoren. Hvis nivået er over 450, slår den på reléet, og den slår det av når nivået faller under 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Bygg og last opp koden til Wio Terminal.

1. Følg med på enheten via den serielle skjermen. Du vil se at reléet slås av eller på, avhengig av jordfuktighetsnivået. Prøv i tørr jord, og tilsett deretter vann.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du finner denne koden i mappen [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Programmet der jordfuktighetssensoren styrer et relé, fungerte!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
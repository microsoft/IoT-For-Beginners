# Styr et relæ – Wio Terminal

I denne del af lektionen føjer du et relæ til din Wio Terminal ud over jordfugtighedssensoren, og styrer det ud fra jordens fugtighedsniveau.

## Hardware

Wio Terminal skal bruge et relæ.

Det relæ, du skal bruge, er et [Grove-relæ](https://www.seeedstudio.com/Grove-Relay.html), et normalt åbent relæ (hvilket betyder, at udgangskredsløbet er åbent eller afbrudt, når der ikke sendes noget signal til relæet) som kan håndtere udgangskredsløb på op til 250 V og 10 A.

Dette er en digital aktuator, så den forbindes til digitale ben på Wio Terminal. Den kombinerede analoge/digitale port er allerede i brug med jordfugtighedssensoren, så dette tilsluttes den anden port, som er en kombineret I<sub>2</sub>C- og digitalport.

### Tilslut relæet

Grove-relæet kan tilsluttes Wio Terminals digitale port.

#### Opgave

Tilslut relæet.

![Et Grove-relæ](../../../../../translated_images/da/grove-relay.d426958ca210fbd0.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på relæet. Det kan kun sættes i én vej.

1. Mens Wio Terminal er afbrudt fra computeren eller en anden strømforsyning, skal du tilslutte den anden ende af Grove-kablet til Grove-stikket i venstre side af Wio Terminal, når du ser på skærmen. Lad jordfugtighedssensoren være tilsluttet stikket i højre side.

![Grove-relæet tilsluttet stikket i venstre side, og jordfugtighedssensoren tilsluttet stikket i højre side](../../../../../translated_images/da/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Sæt jordfugtighedssensoren i jorden, hvis du ikke allerede gjorde det i den foregående lektion.

## Programmer relæet

Nu kan Wio Terminal programmeres til at bruge det tilsluttede relæ.

### Opgave

Programmer enheden.

1. Åbn `soil-moisture-sensor` projektet fra den forrige lektion i VS Code, hvis det ikke allerede er åbent. Du skal tilføje noget til dette projekt.

2. Der findes ikke et bibliotek til denne aktuator – det er en digital aktuator, der styres med et højt eller lavt signal. Hvis du vil tænde den, sender du et højt signal til benet (3,3 V), og hvis du vil slukke den, sender du et lavt signal (0 V). Du kan gøre dette ved hjælp af den indbyggede Arduino- [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funktion. Start med at tilføje følgende nederst i `setup` funktionen for at konfigurere den kombinerede I<sub>2</sub>C/digitale port som et udgangsben, der sender en spænding til relæet:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` er portnummeret for den kombinerede I<sub>2</sub>C/digitalport.

1. Hvis du vil teste, om relæet fungerer, skal du tilføje følgende til `loop` funktionen under den sidste `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Koden skriver et højt signal til det ben, relæet er tilsluttet, for at tænde det, venter 500 ms (et halvt sekund), og skriver derefter et lavt signal for at slukke relæet.

1. Byg og upload koden til Wio Terminal.

1. Når koden er uploadet, tænder og slukker relæet hvert 10. sekund med et halvt sekunds forsinkelse mellem tænding og slukning. Du vil høre relæet klikke til og derefter fra. En LED på Grove-kortet lyser, når relæet er tændt, og slukker, når relæet er slukket.

    ![Relæet tænder og slukker](../../../../../images/relay-turn-on-off.gif)

## Styr relæet med jordfugtigheden

Nu hvor relæet fungerer, kan det styres som reaktion på målinger af jordfugtigheden.

### Opgave

Styr relæet.

1. Slet de 3 kodelinjer, du tilføjede for at teste relæet. Erstat dem med følgende kode:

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

    Denne kode kontrollerer jordfugtighedsniveauet fra jordfugtighedssensoren. Hvis det er over 450, tænder den relæet, og slukker det, når niveauet kommer under 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Byg og upload koden til Wio Terminal.

1. Overvåg enheden via den serielle monitor. Du vil se relæet tænde eller slukke afhængigt af jordfugtighedsniveauet. Prøv i tør jord, og tilsæt derefter vand.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du kan finde denne kode i mappen [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Programmet, hvor din jordfugtighedssensor styrer et relæ, fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
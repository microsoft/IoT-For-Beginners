# Utløs registrering av fruktkvalitet fra en sensor

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introduksjon

En IoT-applikasjon er ikke bare én enkelt enhet som samler inn data og sender dem til skyen. Oftere består den av flere enheter som samarbeider om å samle inn data fra den fysiske verden ved hjelp av sensorer, ta beslutninger basert på disse dataene og samhandle med den fysiske verden igjen via aktuatorer eller visualiseringer.

I denne leksjonen lærer du mer om hvordan du utformer komplekse IoT-applikasjoner som inkluderer flere sensorer og flere skytjenester for å analysere og lagre data, og som viser et svar via en aktuator. Du lærer hvordan du utformer en prototype på et system for kvalitetskontroll av frukt, blant annet hvordan du bruker nærhetssensorer til å utløse IoT-applikasjonen, og hvordan arkitekturen til denne prototypen kan se ut.

I denne leksjonen skal vi gå gjennom:

* [Utforme komplekse IoT-applikasjoner](#architect-complex-iot-applications)
* [Utforme et system for kvalitetskontroll av frukt](#design-a-fruit-quality-control-system)
* [Utløse kontroll av fruktkvalitet fra en sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Data som brukes av en fruktkvalitetsdetektor](#data-used-for-a-fruit-quality-detector)
* [Bruke utviklerenheter til å simulere flere IoT-enheter](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Overgang til produksjon](#moving-to-production)

> 🗑 Dette er den siste leksjonen i dette prosjektet. Når du har fullført leksjonen og oppgaven, må du derfor huske å rydde opp i skytjenestene dine. Du trenger tjenestene for å fullføre oppgaven, så sørg for å gjøre det først.
>
> Se [veiledningen for å rydde opp i prosjektet](../../../clean-up.md) hvis du trenger instruksjoner om hvordan du gjør dette.

## Utforme komplekse IoT-applikasjoner

IoT-applikasjoner består av mange komponenter. Dette omfatter en rekke ulike ting og en rekke ulike internettjenester.

IoT-applikasjoner kan beskrives som *ting* (enheter) som sender data som gir *innsikt*. Denne *innsikten* skaper *handlinger* for å forbedre en virksomhet eller prosess. Et eksempel er en motor (tingen) som sender temperaturdata. Disse dataene brukes til å vurdere om motoren fungerer som forventet (innsikten). Innsikten brukes til å prioritere vedlikeholdsplanen for motoren proaktivt ((handlingen).).

* Ulike ting samler inn ulike typer data.
* IoT-tjenester gir innsikt i disse dataene, og supplerer dem noen ganger med data fra andre kilder.
* Denne innsikten fører til handlinger, blant annet styring av aktuatorer i enheter eller visualisering av data.

### Referansearkitektur for IoT

![En referansearkitektur for IoT](../../../../../translated_images/no/iot-reference-architecture.2278b98b55c6d4e8.webp)

Diagrammet ovenfor viser en referansearkitektur for IoT.

> 🎓 En *referansearkitektur* er en eksempelarkitektur du kan bruke som referanse når du utformer nye systemer. I dette tilfellet kan du følge referansearkitekturen hvis du skal bygge et nytt IoT-system, og bytte ut enhetene og tjenestene med dine egne der det passer.

* **Ting** er enheter som samler inn data fra sensorer, og som kanskje samhandler med edge-tjenester for å tolke disse dataene, for eksempel bildekklassifikatorer som tolker bildedata. Dataene fra enhetene sendes til en IoT-tjeneste.
* **Innsikt** kommer fra serverløse applikasjoner eller fra analyser av lagrede data.
* **Handlinger** kan være kommandoer som sendes til enheter, eller visualisering av data som gjør det mulig for mennesker å ta beslutninger.

![En referansearkitektur for IoT](../../../../../translated_images/no/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Diagrammet ovenfor viser noen av komponentene og tjenestene vi har gått gjennom i disse leksjonene, og hvordan de henger sammen i en referansearkitektur for IoT.

* **Ting** – du har skrevet enhetskode for å samle inn data fra sensorer og analysere bilder ved hjelp av Custom Vision, både i skyen og på en edge-enhet. Disse dataene ble sendt til IoT Hub.
* **Innsikt** – du har brukt Azure Functions til å reagere på meldinger som sendes til en IoT Hub, og lagret data for senere analyse i Azure Storage.
* **Handlinger** – du har styrt aktuatorer basert på beslutninger som er tatt i skyen og kommandoer som er sendt til enhetene, og du har visualisert data ved hjelp av Azure Maps.


✅ Tenk på andre IoT-enheter du har brukt, for eksempel smarte husholdningsapparater. Hvilke ting, hvilken innsikt og hvilke handlinger inngår i enheten og programvaren dens?

Dette mønsteret kan skaleres opp eller ned etter behov ved å legge til flere enheter og tjenester.

### Data og sikkerhet

Når du definerer arkitekturen til systemet ditt, må du hele tiden ta hensyn til data og sikkerhet.

* Hvilke data sender og mottar enheten din?
* Hvordan bør disse dataene sikres og beskyttes?
* Hvordan bør tilgangen til enheten og skytjenesten kontrolleres?

✅ Tenk på datasikkerheten til IoT-enhetene du eier. Hvor mye av disse dataene er personlige og bør holdes private, både under overføring og når de lagres? Hvilke data bør ikke lagres?

## Utforme et system for kvalitetskontroll av frukt

La oss nå ta ideen om ting, innsikt og handlinger og bruke den på fruktkvalitetsdetektoren vår for å utforme en større ende-til-ende-applikasjon.

Tenk deg at du har fått i oppgave å bygge en fruktkvalitetsdetektor som skal brukes på et foredlingsanlegg. Frukten beveger seg på et transportbånd, der ansatte nå bruker tid på å kontrollere frukten for hånd og fjerne umoden frukt etter hvert som den kommer. For å redusere kostnadene ønsker eieren av anlegget et automatisert system.

✅ En av trendene som følger med økningen i IoT (og teknologi generelt) er at manuelt arbeid blir erstattet av maskiner. Undersøk dette: Hvor mange arbeidsplasser anslås å gå tapt på grunn av IoT? Hvor mange nye arbeidsplasser vil bli skapt gjennom bygging av IoT-enheter?

Du må bygge et system der frukten oppdages når den kommer på transportbåndet, deretter fotograferes og kontrolleres ved hjelp av en AI-modell som kjører på edge-enheten. Resultatene sendes så til skyen for lagring. Hvis frukten er umoden, sendes det et varsel slik at den umodne frukten kan fjernes.

|   |   |
| - | - |
| **Ting** | Detektor for frukt som kommer på transportbåndet<br>Kamera for å fotografere og klassifisere frukten<br>Edge-enhet som kjører klassifikatoren<br>Enhet som varsler om umoden frukt |
| **Innsikt** | Avgjøre om fruktens modenhet skal kontrolleres<br>Lagre resultatene av modenhetsklassifiseringen<br>Avgjøre om det er nødvendig å varsle om umoden frukt |
| **Handlinger** | Sende en kommando til en enhet om å fotografere frukten og kontrollere den med en bildekklassifikator<br>Sende en kommando til en enhet om å varsle om at frukten er umoden |

### Prototyping av applikasjonen

![En referansearkitektur for IoT for kontroll av fruktkvalitet](../../../../../translated_images/no/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Diagrammet ovenfor viser en referansearkitektur for denne prototypeapplikasjonen.

* En IoT-enhet med en nærhetssensor oppdager at frukt kommer. Den sender en melding til skyen om at frukt er oppdaget.
* En serverløs applikasjon i skyen sender en kommando til en annen enhet om å ta et bilde og klassifisere det.
* En IoT-enhet med et kamera tar et bilde og sender det til en bildekklassifikator som kjører på edge-enheten. Resultatene sendes deretter til skyen.
* En serverløs applikasjon i skyen lagrer denne informasjonen, slik at den kan analyseres senere for å finne ut hvor stor andel av frukten som er umoden. Hvis frukten er umoden, sender applikasjonen en kommando til en annen IoT-enhet om å varsle fabrikkarbeiderne om den umodne frukten via en LED.

> 💁 Hele denne IoT-applikasjonen kan implementeres som én enkelt enhet, med all logikken for å starte bildeklassifiseringen og styre LED-en innebygd. Den kan bruke en IoT Hub bare til å holde oversikt over antallet umodne frukter som er oppdaget, og til å konfigurere enheten. I denne leksjonen er løsningen utvidet for å demonstrere konseptene for IoT-applikasjoner i stor skala.

I prototypen skal du implementere alt dette på én enkelt enhet. Hvis du bruker en mikrokontroller, bruker du en separat edge-enhet til å kjøre bildekklassifikatoren. Du har allerede lært det meste av det du trenger for å bygge dette.

## Utløse kontroll av fruktkvalitet fra en sensor

IoT-enheten trenger en form for utløser som angir når frukten er klar til å klassifiseres. Én mulig utløser er å måle når frukten befinner seg på riktig sted på transportbåndet, ved å måle avstanden til en sensor.

![Nærhetssensorer sender laserstråler mot gjenstander som bananer og måler hvor lang tid det tar før strålen reflekteres tilbake](../../../../../translated_images/no/proximity-sensor.f5cd752c77fb62fe.webp)

Nærhetssensorer kan brukes til å måle avstanden fra sensoren til en gjenstand. De sender vanligvis ut en stråle med elektromagnetisk stråling, for eksempel en laserstråle eller infrarødt lys, og registrerer deretter strålingen som reflekteres fra en gjenstand. Tiden mellom utsendingen av laserstrålen og signalets retur kan brukes til å beregne avstanden til sensoren.

> 💁 Du har sannsynligvis brukt nærhetssensorer uten å være klar over det. De fleste smarttelefoner slår av skjermen når du holder dem mot øret, slik at du ikke avslutter en samtale ved et uhell med øreflippen. Dette fungerer ved hjelp av en nærhetssensor, som registrerer en gjenstand nær skjermen under en samtale og deaktiverer berøringsfunksjonene til telefonen er på en viss avstand.

### Oppgave – utløs registrering av fruktkvalitet fra en avstandssensor

Følg den relevante veiledningen for å bruke en nærhetssensor til å oppdage en gjenstand med IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-proximity.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-proximity.md)

## Data som brukes av en fruktkvalitetsdetektor

Prototypefruktdetektoren består av flere komponenter som kommuniserer med hverandre.

![Komponentene som kommuniserer med hverandre](../../../../../translated_images/no/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* En nærhetssensor som måler avstanden til et fruktstykke og sender målingen til IoT Hub
* Kommandoen som kommer fra IoT Hub til kameraenheten for å styre kameraet
* Resultatene av bildekklassifiseringen som sendes til IoT Hub
* Kommandoen som sendes fra IoT Hub til enheten med LED-en for å styre LED-en og varsle om at frukten er umoden

Det er lurt å definere strukturen til disse meldingene på forhånd, før du bygger applikasjonen.

> 💁 Nesten alle erfarne utviklere har i løpet av karrieren brukt timer, dager eller til og med uker på å lete etter feil som skyldes forskjeller mellom dataene som sendes, og dataene som forventes.

Hvis du for eksempel sender temperaturinformasjon, hvordan ville du definert JSON-formatet? Du kan ha et felt som heter `temperature`, eller du kan bruke den vanlige forkortelsen `temp`.

```json
{
    "temperature": 20.7
}
```

sammenlignet med:

```json
{
    "temp": 20.7
}
```

Du må også ta hensyn til måleenheter – er temperaturen oppgitt i °C eller °F? Hvis du måler temperaturen med en forbrukerenhet og brukeren endrer visningsenhetene, må du sørge for at enhetene som sendes til skyen, forblir konsistente.

✅ Undersøk dette: Hvordan førte problemer med måleenheter til at $Mars Climate Orbiter, som kostet 125 millioner dollar, styrtet?

Tenk på dataene som sendes for fruktkvalitetsdetektoren. Hvordan ville du definert hver melding? Hvor ville du analysert dataene og tatt beslutninger om hvilke data som skal sendes?

Tenk for eksempel på å utløse bildeklassifisering ved hjelp av nærhetssensoren. IoT-enheten måler avstanden, men hvor tas beslutningen? Bestemmer enheten at frukten er nær nok, og sender en melding som ber IoT Hub om å utløse klassifiseringen? Eller sender den avstandsmålingene og lar IoT Hub bestemme?

Svaret på slike spørsmål er: Det kommer an på. Hvert bruksområde er forskjellig. Derfor må du som IoT-utvikler forstå systemet du bygger, hvordan det brukes, og hvilke data som registreres.

* Hvis beslutningen tas av IoT Hub, må du sende flere avstandsmålinger.
* Hvis du sender for mange meldinger, øker det kostnadene for IoT Hub og båndbreddebehovet til IoT-enhetene dine (særlig på en fabrikk med millioner av enheter). Det kan også gjøre enheten tregere.
* Hvis du tar beslutningen på enheten, må du sørge for en måte å konfigurere enheten på, slik at du kan finjustere maskinen.

## Bruke utviklerenheter til å simulere flere IoT-enheter

For å bygge prototypen må IoT-utviklingssettet ditt fungere som flere enheter, sende telemetri og reagere på kommandoer.

### Simulere flere IoT-enheter på en Raspberry Pi eller virtuell IoT-maskinvare

Når du bruker en enkortsdatamaskin som en Raspberry Pi, kan du kjøre flere applikasjoner samtidig. Det betyr at du kan simulere flere IoT-enheter ved å opprette flere applikasjoner, én for hver «IoT-enhet». Du kan for eksempel implementere hver enhet som en separat Python-fil og kjøre dem i ulike terminaløkter.

> 💁 Vær oppmerksom på at noe maskinvare ikke fungerer når flere applikasjoner bruker den samtidig.

### Simulere flere enheter på en mikrokontroller

Det er mer komplisert å simulere flere enheter på mikrokontrollere. I motsetning til enkortsdatamaskiner kan du ikke kjøre flere applikasjoner samtidig. Du må inkludere all logikken for alle de separate IoT-enhetene i én enkelt applikasjon.

Her er noen forslag som kan gjøre denne prosessen enklere:

* Opprett én eller flere klasser for hver IoT-enhet – for eksempel klasser kalt `DistanceSensor`, `ClassifierCamera`, `LEDController`. Hver av dem kan ha sitt eget `setup` og `loop` metoder som kalles av hoved `setup` og `loop` funksjoner.
* Håndter kommandoer på ett sted, og send dem videre til den relevante enhetsklassen etter behov.
* I hoved `loop` funksjonen må du ta hensyn til tidsplanen for hver enkelt enhet. Hvis du for eksempel har én enhetsklasse som må behandle data hvert 10. sekund, og en annen som må behandle data hvert sekund, bruker du en forsinkelse på 1 sekund i hoved `loop` funksjonen. Hvert `loop` kall utløser den relevante koden for enheten som må behandle data hvert sekund. Bruk en teller til å telle hver løkke, og behandle den andre enheten når telleren når 10 (før du nullstiller telleren etterpå).

## Overgang til produksjon

Prototypen vil danne grunnlaget for et endelig produksjonssystem. Noen av forskjellene når du går over til produksjon, kan være:

* Robuste komponenter – bruk maskinvare som er utviklet for å tåle støy, varme, vibrasjoner og belastninger i en fabrikk.
* Bruk av intern kommunikasjon – noen av komponentene vil kommunisere direkte, slik at dataene ikke trenger å gå via skyen, og bare sende data til skyen for lagring. Hvordan dette gjøres, avhenger av fabrikkens oppsett, enten med direkte kommunikasjon eller ved å kjøre deler av IoT-tjenesten lokalt på kanten ved hjelp av en gateway-enhet.
* Konfigurasjonsalternativer – hver fabrikk og hvert bruksområde er forskjellig, så maskinvaren må kunne konfigureres. Nærhetssensoren kan for eksempel måtte registrere ulike frukter på ulike avstander. I stedet for å hardkode avstanden som utløser klassifiseringen, bør du kunne konfigurere den via skyen, for eksempel ved å bruke en enhetstvilling
* Automatisk fjerning av frukt – i stedet for en LED-lampe som varsler om at frukten er umoden, vil automatiserte enheter fjerne den.

✅ Gjør litt research: På hvilke andre måter vil produksjonsenheter være forskjellige fra utviklersett?

---

## 🚀 Utfordring

I denne leksjonen har du lært noen av konseptene du trenger for å vite hvordan du utformer en IoT-systemarkitektur. Tenk tilbake på de tidligere prosjektene. Hvordan passer de inn i referansearkitekturen som vises ovenfor?

Velg ett av prosjektene så langt, og tenk på hvordan du kan utforme en mer komplisert løsning som kombinerer flere funksjoner utover det prosjektene dekket. Tegn arkitekturen, og tenk gjennom alle enhetene og tjenestene du trenger.

For eksempel en kjøretøysporingsenhet som kombinerer GPS med sensorer for å overvåke ting som temperaturen i en kjølebil, når motoren slås av og på, og førerens identitet. Hvilke enheter og tjenester inngår? Hvilke data overføres, og hvilke hensyn må tas til sikkerhet og personvern?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Gjennomgang og selvstudium

* Les mer om IoT-arkitektur i [dokumentasjonen om Azure IoT-referansearkitekturen på Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Les mer om enhetstvillinger i [dokumentasjonen om hvordan du forstår og bruker enhetstvillinger i IoT Hub på Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Les om OPC-UA, en maskin-til-maskin-kommunikasjonsprotokoll som brukes i industriell automatisering, på [OPC-UA-siden på Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Oppgave

[Bygg en fruktkvalitetsdetektor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
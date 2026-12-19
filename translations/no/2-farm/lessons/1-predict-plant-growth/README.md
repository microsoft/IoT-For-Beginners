# Forutsi plantevekst med IoT

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-5.42b234299279d263.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduksjon

Planter trenger visse ting for å vokse – vann, karbondioksid, næringsstoffer, lys og varme. I denne leksjonen lærer du hvordan du kan beregne plantenes vekst- og modningshastighet ved å måle lufttemperaturen.

I denne leksjonen skal vi gå gjennom:

* [Digitalt landbruk](#digital-agriculture)
* [Hvorfor er temperatur viktig i landbruket?](#why-is-temperature-important-when-farming)
* [Mål omgivelsestemperaturen](#measure-ambient-temperature)
* [Vekstgraddager (GDD)](#growing-degree-days)
* [Beregn GDD ved hjelp av data fra temperatursensorer](#calculate-gdd-using-temperature-sensor-data)

## Digitalt landbruk

Digitalt landbruk forandrer måten vi driver jordbruk på, ved å bruke verktøy til å samle inn, lagre og analysere data fra gårdsdriften. Vi befinner oss nå i en periode som Verdens økonomiske forum beskriver som den «fjerde industrielle revolusjonen», og fremveksten av digitalt landbruk har blitt kalt den «fjerde landbruksrevolusjonen», eller «Landbruk 4.0».

> 🎓 Begrepet digitalt landbruk omfatter også hele «verdikjeden for landbruket», det vil si hele veien fra gård til bord. Det innebærer å spore kvaliteten på produktene mens maten fraktes og bearbeides, systemer for lager og netthandel, og til og med apper for leie av traktorer!

Disse endringene gjør det mulig for bønder å øke avlingene, bruke mindre gjødsel og plantevernmidler og utnytte vann mer effektivt. Selv om teknologien hovedsakelig brukes i rikere land, blir sensorer og andre enheter gradvis billigere, noe som gjør dem mer tilgjengelige i utviklingsland.

Noen metoder som digitalt landbruk muliggjør, er:

* Temperaturmåling – temperaturmålinger gjør det mulig for bønder å forutsi planters vekst og modning.
* Automatisk vanning – mål jordfuktigheten og slå på vanningssystemene når jorden er for tørr, i stedet for å vanne etter en tidsplan. Tidsstyrt vanning kan føre til at avlingene får for lite vann i en varm, tørr periode, eller for mye vann når det regner. Ved å bare vanne når jorden trenger det, kan bøndene optimalisere vannforbruket.
* Skadedyrbekjempelse – bønder kan bruke kameraer på automatiserte roboter eller droner til å lete etter skadedyr, og deretter bruke plantevernmidler bare der det er nødvendig. Dette reduserer mengden plantevernmidler som brukes, og avrenningen av plantevernmidler til lokale vannkilder.

✅ Gjør litt research. Hvilke andre metoder brukes for å øke avlingene?

> 🎓 Begrepet «presisjonslandbruk» brukes om å observere, måle og reagere på avlinger for hvert enkelt jordstykke, eller til og med deler av et jordstykke. Dette innebærer å måle vann-, næringsstoff- og skadedyrnivåer og reagere nøyaktig, for eksempel ved bare å vanne en liten del av et jordstykke.

## Hvorfor er temperatur viktig i landbruket?

Når elever lærer om planter, lærer de fleste om hvor viktig vann, lys, karbondioksid (CO<sub>2</sub>) og næringsstoffer er. Planter trenger også varme for å vokse – derfor blomstrer de om våren når temperaturen stiger, derfor kan snøklokker eller påskeliljer spire tidlig etter en kort varm periode, og derfor er varmebenker og drivhus så gode til å få planter til å vokse.

> 🎓 Varmebenker og drivhus gjør en lignende jobb, men med en viktig forskjell. Varmebenker varmes opp kunstig og gjør det mulig for bønder å kontrollere temperaturen mer nøyaktig. Drivhus bruker solen som varmekilde, og vanligvis er vinduer eller andre åpninger den eneste måten å slippe ut varme på.

Planter har en basistemperatur eller minimumstemperatur, en optimaltemperatur og en maksimumstemperatur, alle basert på gjennomsnittstemperaturer per døgn.

* Basistemperatur – den laveste gjennomsnittstemperaturen per døgn som planten trenger for å vokse.
* Optimaltemperatur – den gjennomsnittlige temperaturen per døgn som gir best vekst.
* Maksimumstemperatur – den høyeste temperaturen en plante tåler. Over denne temperaturen stopper planten veksten for å forsøke å spare vann og holde seg i live.

> 💁 Dette er gjennomsnittstemperaturer beregnet ut fra temperaturene gjennom dagen og natten. Planter trenger også ulike temperaturer dag og natt for å fotosyntetisere mer effektivt og spare energi om natten.

Hver planteart har ulike verdier for basistemperatur, optimaltemperatur og maksimumstemperatur. Derfor trives noen planter i varme land, mens andre trives i kaldere land.

✅ Gjør litt research. Se om du kan finne basistemperaturen til noen av plantene du har i hagen, på skolen eller i en lokal park.

![En graf som viser at veksthastigheten øker med temperaturen, før den synker når temperaturen blir for høy](../../../../../translated_images/no/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Grafen over viser et eksempel på en graf over veksthastighet og temperatur. Under basistemperaturen skjer det ingen vekst. Veksthastigheten øker opp til optimaltemperaturen og synker deretter etter å ha nådd toppen. Ved maksimumstemperaturen stopper veksten.

Grafens form varierer mellom plantearter. Noen har et brattere fall over optimaltemperaturen, mens andre øker saktere fra basistemperaturen til optimaltemperaturen.

> 💁 For at en bonde skal oppnå best mulig vekst, må hen kjenne til de tre temperaturverdiene og forstå hvordan grafene for plantene som dyrkes, ser ut.

Hvis en bonde kan kontrollere temperaturen, for eksempel i et kommersielt veksthus, kan temperaturen tilpasses plantene. Et kommersielt veksthus som dyrker tomater, vil for eksempel ha temperaturen satt til rundt 25 °C om dagen og 20 °C om natten for å få raskest mulig vekst.

> 🍅 Ved å kombinere disse temperaturene med kunstig lys, gjødsel og kontrollerte CO<sub>2</sub> -nivåer kan kommersielle dyrkere dyrke og høste året rundt.

## Mål omgivelsestemperaturen

Temperatursensorer kan brukes sammen med IoT-enheter til å måle omgivelsestemperaturen.

### Oppgave – mål temperaturen

Følg den aktuelle veiledningen for å overvåke temperaturen med IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-temp.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-temp.md)

## Vekstgraddager

Vekstgraddager (også kjent som vekstenheter) er en måte å måle plantevekst på, basert på temperaturen. Hvis vi antar at planten har nok vann, næringsstoffer og CO<sub>2</sub>, er det temperaturen som bestemmer veksthastigheten.

Vekstgraddager, eller GDD, beregnes for hver dag som dagens gjennomsnittstemperatur i Celsius minus plantens basistemperatur. Hver plante trenger et bestemt antall GDD for å vokse, blomstre eller produsere og modne en avling. Jo flere GDD per dag, desto raskere vokser planten.

> 🇺🇸 I USA kan vekstgraddager også beregnes med Fahrenheit. 5 GDD<sup>C</sup> (vekstgraddager i Celsius) tilsvarer 9 GDD<sup>F</sup> (vekstgraddager i Fahrenheit).

Den fullstendige formelen for GDD er litt komplisert, men det finnes en forenklet ligning som ofte brukes som en god tilnærming:

![GDD = T maks + T min delt på 2, minus T base](../../../../../translated_images/no/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – dette er antallet vekstgraddager
* **T<sub>maks</sub>** – dette er dagens maksimumstemperatur i grader Celsius
* **T<sub>min</sub>** – dette er dagens minimumstemperatur i grader Celsius
* **T<sub>base</sub>** – dette er plantens basistemperatur i grader Celsius

> 💁 Det finnes varianter som tar hensyn til T<sub>maks</sub> over 30 °C eller T<sub>min</sub> under T<sub>base</sub>, men vi ser bort fra disse foreløpig.

### Eksempel – mais/Mais 🌽

Avhengig av sorten trenger mais (eller korn) mellom 800 og 2 700 GDD for å modnes, med en basistemperatur på 10 °C.

Den første dagen temperaturen var over basistemperaturen, ble følgende temperaturer målt:

| Måling | Temp. °C |
| :---------- | :-----: |
| Maksimum     | 16      |
| Minimum     | 12      |

Setter vi disse tallene inn i beregningen:

* T<sub>maks</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Da får vi følgende beregning:

![GDD = 16 + 12 delt på 2, minus 10, som gir svaret 4](../../../../../translated_images/no/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Maisen fikk 4 GDD den dagen. Hvis vi antar at maisen er av en sort som trenger 800 GDD for å modnes, trenger den ytterligere 796 GDD for å bli moden.

✅ Gjør litt research. Se om du kan finne ut hvor mange GDD noen av plantene du har i hagen, på skolen eller i en lokal park trenger for å modnes eller gi avling.

## Beregn GDD ved hjelp av data fra temperatursensorer

Planter vokser ikke etter en fast tidsplan – for eksempel kan du ikke plante et frø og vite at planten bærer frukt nøyaktig 100 dager senere. Som bonde kan du i stedet ha en omtrentlig idé om hvor lang tid en plante bruker på å vokse, og deretter sjekke daglig når avlingene er klare.

På en stor gård innebærer dette mye ekstra arbeid, og det er en risiko for at bonden overser avlinger som modnes uventet tidlig. Ved å måle temperaturer kan bonden beregne hvor mange GDD planten har fått, slik at det bare er nødvendig å sjekke når den nærmer seg forventet modningstid.

Ved å samle inn temperaturdata med en IoT-enhet kan en bonde få automatisk varsel når plantene nærmer seg modning. En typisk arkitektur for dette er at IoT-enhetene måler temperaturen og deretter publiserer disse telemetridataene over Internett ved hjelp av noe som MQTT. Serverkode lytter så etter disse dataene og lagrer dem et sted, for eksempel i en database. Da kan dataene analyseres senere, for eksempel ved at en nattlig jobb beregner dagens GDD, summerer GDD for hver avling så langt og varsler hvis en plante nærmer seg modning.

![Telemetridata sendes til en server og lagres deretter i en database](../../../../../translated_images/no/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Serverkoden kan også berike dataene ved å legge til mer informasjon. IoT-enheten kan for eksempel publisere en identifikator som angir hvilken enhet det er, og serverkoden kan bruke denne til å finne enhetens plassering og hvilke avlinger den overvåker. Den kan også legge til grunnleggende data som gjeldende tidspunkt, siden noen IoT-enheter ikke har nødvendig maskinvare for å holde oversikt over nøyaktig tid, eller trenger ekstra kode for å hente gjeldende tid over Internett.

✅ Hvorfor tror du ulike jordstykker kan ha forskjellige temperaturer?

### Oppgave – publiser temperaturinformasjon

Følg den aktuelle veiledningen for å publisere temperaturdata via MQTT med IoT-enheten din, slik at de kan analyseres senere:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-temp-publish.md)

### Oppgave – registrer og lagre temperaturinformasjonen

Når IoT-enheten publiserer telemetri, kan serverkoden skrives slik at den abonnerer på disse dataene og lagrer dem. I stedet for å lagre dataene i en database lagrer serverkoden dem i en kommaseparert verdifil (CSV) fil. CSV-filer lagrer data som tekstrader med verdier, der hver verdi skilles fra den neste med et komma, og hver post står på en ny linje. De er en praktisk, lettlest og godt støttet måte å lagre data i en fil på.

CSV-filen får to kolonner – *dato* og *temperatur*. Kolonnen *dato* angir datoen og klokkeslettet da serveren mottok meldingen, mens kolonnen *temperatur* hentes fra telemetrimeldingen.

1. Gjenta trinnene i leksjon 4 for å lage serverkode som abonnerer på telemetri. Du trenger ikke å legge til kode for å publisere kommandoer.

    Fremgangsmåten er:

    * Konfigurer og aktiver et virtuelt Python-miljø

    * Installer pip-pakken paho-mqtt

    * Skriv kode som lytter etter MQTT-meldinger publisert på telemetriemnet

      > ⚠️ Du kan se på [instruksjonene i leksjon 4 om hvordan du lager en Python-app som mottar telemetri, hvis du trenger det](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Gi mappen for dette prosjektet navnet `temperature-sensor-server`.

1. Sørg for at `client_name` gjenspeiler dette prosjektet:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Legg til følgende importer øverst i filen, under de eksisterende importene:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Dette importerer et bibliotek for å lese filer, et bibliotek for å arbeide med CSV-filer og et bibliotek som hjelper med datoer og klokkeslett.

1. Legg til følgende kode før `handle_telemetry` funksjonen:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Denne koden definerer noen konstanter for navnet på filen som skal skrives til, og navnene på kolonneoverskriftene i CSV-filen. Den første raden i en CSV-fil inneholder tradisjonelt kolonneoverskrifter atskilt med komma.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Legg til følgende kode på slutten av `handle_telemetry` funksjonen:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Denne koden åpner CSV-filen og legger deretter til en ny rad nederst. Raden inneholder gjeldende dato og klokkeslett i et lettlest format, etterfulgt av temperaturen mottatt fra IoT-enheten. Dataene lagres i [ISO 8601-format](https://wikipedia.org/wiki/ISO_8601) med tidssonen, men uten mikrosekunder.

1. Kjør denne koden på samme måte som før, og sørg for at IoT-enheten sender data. En CSV-fil kalt `temperature.csv` blir opprettet i samme mappe. Hvis du viser den, vil du se dato/klokkeslett og temperaturmålinger:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Kjør denne koden en stund for å samle inn data. Ideelt sett bør du kjøre den en hel dag for å samle inn nok data til GDD-beregninger.

    > 💁 Hvis du bruker Virtual IoT Device, velger du avmerkingsboksen for tilfeldige verdier og angir et intervall for å unngå at du får samme temperatur hver gang temperaturverdien hentes.
    ![Velg avmerkingsboksen for tilfeldige verdier og angi et intervall](../../../../../translated_images/no/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Hvis du vil kjøre dette en hel dag, må du sørge for at datamaskinen som serverkoden kjører på, ikke går i hvilemodus. Dette kan du gjøre ved å endre strøminnstillingene eller kjøre noe slikt som [dette Python-skriptet som holder systemet aktivt](https://github.com/jaqsparow/keep-system-active).
    
> Du finner denne koden i [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) mappen.

### Oppgave – beregn GDD ved hjelp av de lagrede dataene

Når serveren har samlet inn temperaturdata, kan du beregne GDD for en plante.

Slik gjør du det manuelt:

1. Finn grunntemperaturen for planten. For jordbær er grunntemperaturen for eksempel 10 °C.

1. Fra `temperature.csv`, finn dagens høyeste og laveste temperatur

1. Bruk GDD-beregningen som ble presentert tidligere, til å beregne GDD

Hvis dagens høyeste temperatur for eksempel er 25 °C, og den laveste er 12 °C:

![GDD = 25 + 12 delt på 2, og trekk deretter 10 fra resultatet, slik at du får 8,5](../../../../../translated_images/no/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jordbærene har altså fått **8.5** GDD. Jordbær trenger omtrent 250 GDD for å bære frukt, så det tar fortsatt en stund.

---

## 🚀 Utfordring

Planter trenger mer enn varme for å vokse. Hva annet trenger de?

Finn ut om det finnes sensorer som kan måle dette. Hva med aktuatorer som kan styre disse nivåene? Hvordan ville du satt sammen én eller flere IoT-enheter for å optimalisere planteveksten?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Gjennomgang og selvstudium

* Les mer om digitalt landbruk på [Wikipedia-siden om digitalt landbruk](https://wikipedia.org/wiki/Digital_agriculture). Les også mer om presisjonslandbruk på [Wikipedia-siden om presisjonslandbruk](https://wikipedia.org/wiki/Precision_agriculture).
* Den fullstendige beregningen av vekstgraddager er mer komplisert enn den forenklede beregningen som er gitt her. Les mer om den mer kompliserte ligningen og hvordan du håndterer temperaturer under grunnverdien på [Wikipedia-siden om vekstgraddager](https://wikipedia.org/wiki/Growing_degree-day).
* Mat kan bli mangelvare i fremtiden selv om vi fortsatt bruker de samme jordbruksmetodene. Lær mer om høyteknologiske jordbruksteknikker i denne [YouTube-videoen «Hi-Tech Farms of Future»](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Oppgave

[Visualiser GDD-data ved hjelp av en Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
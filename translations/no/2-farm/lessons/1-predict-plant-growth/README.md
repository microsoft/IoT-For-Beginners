# Forutsi plantevekst med IoT

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-5.42b234299279d263.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduksjon

Planter trenger visse ting for å vokse – vann, karbondioksid, næringsstoffer, lys og varme. I denne leksjonen lærer du hvordan du kan beregne plantenes vekst- og modningshastighet ved å måle lufttemperaturen.

I denne leksjonen skal vi gå gjennom:

* [Digitalt landbruk](#digital-agriculture)
* [Hvorfor er temperaturen viktig i landbruket?](#why-is-temperature-important-when-farming)
* [Måling av omgivelsestemperatur](#measure-ambient-temperature)
* [Vekstgraddager (GDD)](#growing-degree-days)
* [Beregn GDD ved hjelp av data fra temperatursensorer](#calculate-gdd-using-temperature-sensor-data)

## Digitalt landbruk

Digitalt landbruk endrer måten vi driver jordbruk på ved å bruke verktøy til å samle inn, lagre og analysere data fra gårdsdriften. Vi befinner oss nå i en periode som Verdens økonomiske forum beskriver som den «fjerde industrielle revolusjon», og fremveksten av digitalt landbruk har blitt kalt den «fjerde landbruksrevolusjon», eller «Landbruk 4.0».

> 🎓 Begrepet digitalt landbruk omfatter også hele «verdikjeden for landbruk», det vil si hele reisen fra gård til bord. Det omfatter sporing av kvaliteten på råvarer når mat fraktes og bearbeides, lager- og netthandelssystemer og til og med apper for utleie av traktorer!

Disse endringene gjør det mulig for bønder å øke avlingene, bruke mindre gjødsel og plantevernmidler og utnytte vannet mer effektivt. Selv om teknologien hovedsakelig brukes i rikere land, blir sensorer og andre enheter gradvis billigere, slik at de blir mer tilgjengelige i utviklingsland.

Noen teknikker som muliggjøres av digitalt landbruk, er:

* Temperaturmåling – ved å måle temperaturen kan bønder forutsi plantenes vekst og modning.
* Automatisk vanning – måling av jordfuktighet og aktivering av vanningssystemer når jorden er for tørr, i stedet for vanning etter en tidsplan. Tidsstyrt vanning kan føre til at avlingene får for lite vann i en varm, tørr periode, eller for mye vann når det regner. Ved å vanne bare når jorden trenger det kan bønder optimalisere vannforbruket.
* Skadedyrbekjempelse – bønder kan bruke kameraer på automatiserte roboter eller droner til å lete etter skadedyr, og deretter bruke plantevernmidler bare der det er nødvendig. Dette reduserer mengden plantevernmidler som brukes, og mengden som renner ut i lokale vannforsyninger.

✅ Gjør litt research. Hvilke andre teknikker brukes for å øke avlingene?

> 🎓 Begrepet «presisjonslandbruk» brukes om observasjon, måling og oppfølging av avlinger for hvert enkelt jorde, eller til og med for deler av et jorde. Dette omfatter måling av vann-, næringsstoff- og skadedyrnivåer og nøyaktige tiltak, for eksempel å vanne bare en liten del av et jorde.

## Hvorfor er temperaturen viktig i landbruket?

Når man lærer om planter, blir de fleste elever undervist i hvor viktig vann, lys, karbondioksid (CO<sub>2</sub>) og næringsstoffer er. Planter trenger også varme for å vokse – derfor blomstrer planter om våren når temperaturen stiger, derfor kan snøklokker og påskeliljer spire tidlig etter en kort varmeperiode, og derfor er drivhus så gode til å få planter til å vokse.

> 🎓 Oppvarmede veksthus og drivhus gjør omtrent den samme jobben, men med en viktig forskjell. Oppvarmede veksthus varmes opp kunstig og gjør det mulig for bønder å kontrollere temperaturen mer nøyaktig. Drivhus får varmen fra solen, og vanligvis er den eneste reguleringen vinduer eller andre åpninger som slipper ut varme.

Planter har en basistemperatur eller minimumstemperatur, en optimal temperatur og en maksimumstemperatur. Alle verdiene er basert på gjennomsnittlige døgntemperaturer.

* Basistemperatur – den laveste gjennomsnittlige døgntemperaturen planten trenger for å vokse.
* Optimal temperatur – den beste gjennomsnittlige døgntemperaturen for å oppnå størst vekst.
* Maksimumstemperatur – dette er den høyeste temperaturen en plante tåler. Over denne temperaturen stanser planten veksten i et forsøk på å spare vann og overleve.

> 💁 Dette er gjennomsnittstemperaturer beregnet ut fra temperaturen på dagtid og om natten. Planter trenger også ulike temperaturer dag og natt for å kunne drive fotosyntese mer effektivt og spare energi om natten.

Hver planteart har ulike verdier for basis-, optimal- og maksimumstemperatur. Derfor trives noen planter i varme land, mens andre trives i kaldere land.

✅ Gjør litt research. For planter du har i hagen, på skolen eller i en lokal park kan du prøve å finne basistemperaturen.

![En graf som viser at veksthastigheten øker med temperaturen, før den synker når temperaturen blir for høy](../../../../../translated_images/no/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Grafen ovenfor viser et eksempel på en graf over veksthastighet i forhold til temperatur. Under basistemperaturen skjer det ingen vekst. Veksthastigheten øker frem til den optimale temperaturen, og synker deretter etter å ha nådd toppen. Ved maksimumstemperaturen stanser veksten.

Grafens form varierer fra planteart til planteart. Noen arter har en brattere nedgang over den optimale temperaturen, mens andre har en langsommere økning fra basis- til optimaltemperaturen.

> 💁 For å oppnå best mulig vekst må en bonde kjenne til de tre temperaturverdiene og forstå hvordan grafene for plantene som dyrkes, ser ut.

Hvis en bonde kan kontrollere temperaturen, for eksempel i et kommersielt veksthus, kan temperaturen optimaliseres for plantene. Et kommersielt veksthus som dyrker tomater, kan for eksempel ha temperaturen satt til omtrent 25 °C om dagen og 20 °C om natten for å oppnå raskest mulig vekst.

> 🍅 Ved å kombinere disse temperaturene med kunstig lys, gjødsel og kontrollerte CO<sub>2</sub> -nivåer kan kommersielle dyrkere dyrke og høste året rundt.

## Måling av omgivelsestemperatur

Temperatursensorer kan brukes sammen med IoT-enheter til å måle omgivelsestemperaturen.

### Oppgave – mål temperaturen

Følg den relevante veiledningen for å overvåke temperaturen med IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-temp.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-temp.md)

## Vekstgraddager

Vekstgraddager (også kjent som vekstenheter) er en måte å måle plantevekst på ut fra temperaturen. Hvis vi antar at planten har nok vann, næringsstoffer og CO<sub>2</sub>, bestemmer temperaturen veksthastigheten.

Vekstgraddager, eller GDD, beregnes per dag som dagens gjennomsnittstemperatur i Celsius minus plantens basistemperatur. Hver plante trenger et visst antall GDD for å vokse, blomstre eller produsere og modne en avling. Jo flere GDD per dag, desto raskere vokser planten.

> 🇺🇸 For amerikanere kan vekstgraddager også beregnes med Fahrenheit. 5 GDD<sup>C</sup> (vekstgraddager i Celsius) tilsvarer 9 GDD<sup>F</sup> (vekstgraddager i Fahrenheit).

Den fullstendige formelen for GDD er litt komplisert, men en forenklet ligning brukes ofte som en god tilnærming:

![GDD = T maks + T min delt på 2, minus T basis](../../../../../translated_images/no/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – dette er antallet vekstgraddager
* **T<sub>maks</sub>** – dette er dagens maksimumstemperatur i grader Celsius
* **T<sub>min</sub>** – dette er dagens minimumstemperatur i grader Celsius
* **T<sub>basis</sub>** – dette er plantens basistemperatur i grader Celsius

> 💁 Det finnes varianter som tar hensyn til T<sub>maks</sub> over 30 °C eller T<sub>min</sub> under T<sub>basis</sub>, men vi ser bort fra dette foreløpig.

### Eksempel – mais/Mais 🌽

Avhengig av sorten trenger mais (eller mais) mellom 800 og 2700 GDD for å modnes, med en basistemperatur på 10 °C.

Den første dagen temperaturen var over basistemperaturen, ble følgende temperaturer målt:

| Måling | Temp. °C |
| :---------- | :-----: |
| Maksimum     | 16      |
| Minimum     | 12      |

Når vi setter disse tallene inn i beregningen:

* T<sub>maks</sub> = 16
* T<sub>min</sub> = 12
* T<sub>basis</sub> = 10

får vi følgende beregning:

![GDD = 16 + 12 delt på 2, minus 10, som gir svaret 4](../../../../../translated_images/no/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Maisen fikk 4 GDD den dagen. Hvis vi antar at maisen tilhører en sort som trenger 800 GDD for å modnes, trenger den 796 GDD til for å bli moden.

✅ Gjør litt research. For planter du har i hagen, på skolen eller i en lokal park kan du prøve å finne ut hvor mange GDD som kreves før de modnes eller gir avling.

## Beregn GDD ved hjelp av data fra temperatursensorer

Planter vokser ikke etter en fast tidsplan – du kan for eksempel ikke plante et frø og vite at planten kommer til å bære frukt nøyaktig 100 dager senere. Som bonde kan du i stedet få en omtrentlig idé om hvor lang tid det tar for en plante å vokse, og deretter sjekke hver dag for å se når avlingene er klare.

Dette har stor innvirkning på arbeidsmengden på en stor gård, og det er en risiko for at bonden overser avlinger som uventet blir klare tidlig. Ved å måle temperaturer kan bonden beregne hvor mange GDD planten har fått, slik at hen bare trenger å kontrollere avlingene når de nærmer seg forventet modningstid.

Ved å samle inn temperaturdata med en IoT-enhet kan en bonde få automatisk beskjed når plantene nærmer seg modning. En vanlig arkitektur for dette er at IoT-enhetene måler temperaturen og deretter publiserer disse telemetridataene over Internett ved hjelp av noe som MQTT. Kode på en server lytter deretter etter disse dataene og lagrer dem et sted, for eksempel i en database. Dermed kan dataene analyseres senere, for eksempel ved at en nattlig jobb beregner dagens GDD, summerer GDD for hver avling så langt og varsler hvis en plante nærmer seg modning.

![Telemetridata sendes til en server og lagres deretter i en database](../../../../../translated_images/no/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Serverkoden kan også berike dataene med ekstra informasjon. IoT-enheten kan for eksempel publisere en identifikator som angir hvilken enhet det er, og serverkoden kan bruke denne til å finne enhetens plassering og hvilke avlinger den overvåker. Den kan også legge til grunnleggende data, som gjeldende klokkeslett, siden enkelte IoT-enheter ikke har nødvendig maskinvare for å holde nøyaktig oversikt over tiden, eller trenger ekstra kode for å hente gjeldende klokkeslett fra Internett.

✅ Hvorfor tror du at ulike jorder kan ha forskjellige temperaturer?

### Oppgave – publiser temperaturinformasjon

Følg den relevante veiledningen for å publisere temperaturdata via MQTT med IoT-enheten din, slik at dataene kan analyseres senere:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-temp-publish.md)

### Oppgave – hent inn og lagre temperaturinformasjonen

Når IoT-enheten publiserer telemetri, kan du skrive serverkode som abonnerer på disse dataene og lagrer dem. I stedet for å lagre dem i en database lagrer serverkoden dem i en fil med kommaseparerte verdier (CSV) CSV-filer lagrer data som tekstrader med verdier, der hver verdi er atskilt med komma og hver post står på en ny linje. De er en praktisk, lettlest og godt støttet måte å lagre data i en fil på.

CSV-filen vil ha to kolonner – *dato* og *temperatur*. Kolonnen *dato* settes til datoen og klokkeslettet da serveren mottok meldingen, mens kolonnen *temperatur* henter verdien fra telemetrimeldingen.

1. Gjenta trinnene i leksjon 4 for å opprette serverkode som abonnerer på telemetri. Du trenger ikke å legge til kode for å publisere kommandoer.

    Trinnene er:

    * Konfigurer og aktiver et virtuelt Python-miljø

    * Installer pip-pakken paho-mqtt

    * Skriv koden som lytter etter MQTT-meldinger publisert på telemetriemnet

      > ⚠️ Du kan se på [instruksjonene i leksjon 4 for å opprette en Python-app som mottar telemetri, hvis du trenger det](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Gi mappen til dette prosjektet navnet `temperature-sensor-server`.

1. Kontroller at `client_name` gjenspeiler dette prosjektet:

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

    Denne koden angir noen konstanter for navnet på filen som skal skrives til, og navnene på kolonneoverskriftene i CSV-filen. Den første raden i en CSV-fil inneholder vanligvis kolonneoverskrifter atskilt med komma.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Legg til følgende kode på slutten av `handle_telemetry` funksjonen:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Denne koden åpner CSV-filen og legger deretter til en ny rad nederst. Raden inneholder gjeldende dato og klokkeslett formatert på en måte som er lett å lese, etterfulgt av temperaturen som IoT-enheten har registrert. Dataene lagres i [ISO 8601-format](https://wikipedia.org/wiki/ISO_8601) med tidssonen, men uten mikrosekunder.

1. Kjør denne koden på samme måte som før, og pass på at IoT-enheten sender data. En CSV-fil kalt `temperature.csv` blir opprettet i samme mappe. Hvis du åpner den, vil du se datoer/og klokkeslett samt temperaturmålinger:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Kjør denne koden en stund for å samle inn data. Ideelt sett bør du kjøre den en hel dag for å samle inn nok data til GDD-beregninger.

    > 💁 Hvis du bruker Virtual IoT Device, merker du av for tilfeldig verdi og angir et område for å unngå å få samme temperatur hver gang temperaturverdien returneres.
    ![Merk av for tilfeldig verdi og angi et område](../../../../../translated_images/no/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Hvis du vil kjøre dette en hel dag, må du passe på at datamaskinen som serverkoden kjører på, ikke går i hvilemodus. Dette kan du gjøre ved å endre strøminnstillingene eller kjøre noe slikt som [dette Python-skriptet som holder systemet aktivt](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Du finner denne koden i mappen [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Oppgave – beregn GDD ved hjelp av de lagrede dataene

Når serveren har samlet inn temperaturdata, kan GDD for en plante beregnes.

Slik gjør du det manuelt:

1. Finn plantens basistemperatur. For eksempel er basistemperaturen for jordbær 10 °C.

1. Fra `temperature.csv`, finn dagens høyeste og laveste temperatur

1. Bruk GDD-beregningen som ble presentert tidligere, til å beregne GDD

Hvis dagens høyeste temperatur for eksempel er 25 °C og den laveste er 12 °C:

![GDD = 25 + 12 delt på 2, og deretter trekker du 10 fra resultatet. Da får du 8,5](../../../../../translated_images/no/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jordbærene har derfor fått **8.5** GDD. Jordbær trenger omtrent 250 GDD for å bære frukt, så det er fortsatt en stund igjen.

---

## 🚀 Utfordring

Planter trenger mer enn varme for å vokse. Hva annet trenger de?

Finn ut om det finnes sensorer som kan måle dette. Hva med aktuatorer som kan styre disse nivåene? Hvordan ville du satt sammen én eller flere IoT-enheter for å optimalisere planteveksten?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Repetisjon og selvstudium

* Les mer om digitalt landbruk på [Wikipedia-siden om digitalt landbruk](https://wikipedia.org/wiki/Digital_agriculture). Les også mer om presisjonslandbruk på [Wikipedia-siden om presisjonslandbruk](https://wikipedia.org/wiki/Precision_agriculture).
* Den fullstendige beregningen av vekstgraddager er mer komplisert enn den forenklede beregningen som er presentert her. Les mer om den mer kompliserte ligningen og hvordan du håndterer temperaturer under basistemperaturen på [Wikipedia-siden om vekstgraddager](https://wikipedia.org/wiki/Growing_degree-day).
* Det kan bli mangel på mat i framtiden selv om vi fortsatt bruker de samme metodene i landbruket. Lær mer om høyteknologiske landbruksmetoder i denne [YouTube-videoen om framtidens høyteknologiske gårder](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Oppgave

[Visualiser GDD-data ved hjelp av en Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
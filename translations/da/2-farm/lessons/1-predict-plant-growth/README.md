# Forudsig planters vækst med IoT

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-5.42b234299279d263.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduktion

Planter har brug for bestemte ting for at vokse – vand, kuldioxid, næringsstoffer, lys og varme. I denne lektion lærer du, hvordan du beregner planters vækst- og modningshastighed ved at måle lufttemperaturen.

I denne lektion gennemgår vi:

* [Digitalt landbrug](#digital-agriculture)
* [Hvorfor er temperatur vigtig i landbruget?](#why-is-temperature-important-when-farming)
* [Mål omgivelsestemperaturen](#measure-ambient-temperature)
* [Vækstgraddage (GDD)](#growing-degree-days)
* [Beregn GDD ved hjælp af data fra temperatursensorer](#calculate-gdd-using-temperature-sensor-data)

## Digitalt landbrug

Digitalt landbrug forandrer måden, vi dyrker på, ved at bruge værktøjer til at indsamle, lagre og analysere data fra landbruget. Vi befinder os i øjeblikket i en periode, som World Economic Forum beskriver som den »fjerde industrielle revolution«, og fremkomsten af digitalt landbrug er blevet kaldt den »fjerde landbrugsrevolution« eller »Landbrug 4.0«.

> 🎓 Begrebet digitalt landbrug omfatter også hele »landbrugets værdikæde«, dvs. hele rejsen fra jord til bord. Det omfatter sporing af produkternes kvalitet under transport og forarbejdning, lager- og e-handelssystemer og endda apps til udlejning af traktorer!

Disse ændringer gør det muligt for landmænd at øge udbyttet, bruge mindre gødning og pesticider og udnytte vandet mere effektivt. Selvom teknologien primært bruges i rigere lande, bliver sensorer og andre enheder gradvist billigere og dermed mere tilgængelige i udviklingslande.

Nogle af de teknikker, som digitalt landbrug muliggør, er:

* Temperaturmåling – måling af temperaturen gør det muligt for landmænd at forudsige planters vækst og modning.
* Automatisk vanding – måling af jordens fugtighed og aktivering af vandingssystemer, når jorden er for tør, i stedet for vanding efter et fast tidsinterval. Tidsbestemt vanding kan føre til, at afgrøder får for lidt vand i en varm, tør periode eller for meget vand, når det regner. Ved kun at vande, når jorden har brug for det, kan landmænd optimere deres vandforbrug.
* Skadedyrsbekæmpelse – landmænd kan bruge kameraer på automatiserede robotter eller droner til at lede efter skadedyr og derefter kun anvende pesticider, hvor det er nødvendigt. Det mindsker både mængden af anvendte pesticider og afstrømningen af pesticider til lokale vandforsyninger.

✅ Undersøg sagen. Hvilke andre teknikker bruges til at øge udbyttet i landbruget?

> 🎓 Begrebet »præcisionslandbrug« bruges om at observere, måle og reagere på afgrøder på markniveau eller endda på dele af en mark. Det omfatter måling af vand, næringsstoffer og skadedyr samt præcise tiltag, såsom kun at vande en lille del af en mark.

## Hvorfor er temperatur vigtig i landbruget?

Når elever lærer om planter, får de fleste at vide, at vand, lys, kuldioxid (CO<sub>2</sub>) og næringsstoffer er nødvendige. Planter har også brug for varme for at vokse – derfor blomstrer planter om foråret, når temperaturen stiger, derfor kan vintergækker og påskeliljer spire tidligt efter en kort varm periode, og derfor er væksthuse og drivhuse så gode til at få planter til at vokse.

> 🎓 Væksthuse og drivhuse har lignende funktioner, men der er en vigtig forskel. Væksthuse opvarmes kunstigt, så landmænd kan styre temperaturen mere præcist. Drivhuse får varme fra solen, og normalt er den eneste regulering vinduer eller andre åbninger, der kan lukke varmen ud.

Planter har en basis- eller minimumstemperatur, en optimal temperatur og en maksimumstemperatur, som alle er baseret på de daglige gennemsnitstemperaturer.

* Basistemperatur – den laveste daglige gennemsnitstemperatur, som planten skal have for at vokse.
* Optimal temperatur – den bedste daglige gennemsnitstemperatur for at opnå størst vækst.
* Maksimumstemperatur – den højeste temperatur, en plante kan tåle. Over denne temperatur standser planten sin vækst i et forsøg på at spare på vandet og overleve.

> 💁 Det er gennemsnitstemperaturer beregnet ud fra dag- og nattemperaturerne. Planter har også brug for forskellige temperaturer dag og nat, så de kan fotosyntetisere mere effektivt og spare energi om natten.

Hver planteart har sine egne værdier for basis-, optimal- og maksimumtemperatur. Derfor trives nogle planter i varme lande, mens andre trives i koldere lande.

✅ Undersøg sagen. Se, om du kan finde basistemperaturen for nogle af de planter, du har i haven, på skolen eller i en nærliggende park.

![En graf, der viser, hvordan væksthastigheden stiger, når temperaturen stiger, og derefter falder, når temperaturen bliver for høj](../../../../../translated_images/da/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Grafen ovenfor viser et eksempel på sammenhængen mellem væksthastighed og temperatur. Under basistemperaturen sker der ingen vækst. Væksthastigheden stiger frem til den optimale temperatur og falder derefter, når toppen er nået. Ved maksimumtemperaturen stopper væksten.

Grafens form varierer fra planteart til planteart. Hos nogle arter falder væksthastigheden hurtigere efter den optimale temperatur, mens den hos andre stiger langsommere fra basis- til optimaltemperaturen.

> 💁 For at opnå den bedste vækst skal en landmand kende de tre temperaturværdier og forstå grafernes form for de planter, der dyrkes.

Hvis en landmand kan styre temperaturen, for eksempel i et kommercielt væksthus, kan temperaturen tilpasses planterne. Et kommercielt væksthus, der dyrker tomater, vil for eksempel have temperaturen indstillet til omkring 25 °C om dagen og 20 °C om natten for at opnå den hurtigste vækst.

> 🍅 Når disse temperaturer kombineres med kunstigt lys, gødning og kontrollerede CO<sub>2</sub> -niveauer kan kommercielle producenter dyrke og høste året rundt.

## Mål omgivelsestemperaturen

Temperatursensorer kan bruges sammen med IoT-enheder til at måle omgivelsestemperaturen.

### Opgave – mål temperaturen

Følg den relevante vejledning for at overvåge temperaturen med din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Enkeltkortscomputer – Raspberry Pi](pi-temp.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device-temp.md)

## Vækstgraddage

Vækstgraddage (også kendt som vækstenheder) er en måde at måle planters vækst på ud fra temperaturen. Hvis vi antager, at en plante har nok vand, næringsstoffer og CO<sub>2</sub>, bestemmer temperaturen væksthastigheden.

Vækstgraddage, eller GDD, beregnes for hver dag som dagens gennemsnitstemperatur i Celsius minus plantens basistemperatur. Hver plante har brug for et bestemt antal GDD for at vokse, blomstre eller danne og modne en afgrøde. Jo flere GDD planten får hver dag, desto hurtigere vokser den.

> 🇺🇸 I USA kan vækstgraddage også beregnes ved hjælp af Fahrenheit. 5 GDD<sup>C</sup> (vækstgraddage i Celsius) svarer til 9 GDD<sup>F</sup> (vækstgraddage i Fahrenheit).

Den fulde formel for GDD er lidt kompliceret, men der bruges ofte en forenklet ligning, som giver en god tilnærmelse:

![GDD = T max + T min divideret med 2, minus T base](../../../../../translated_images/da/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – dette er antallet af vækstgraddage
* **T<sub>max</sub>** – dette er dagens maksimumtemperatur i grader Celsius
* **T<sub>min</sub>** – dette er dagens minimumtemperatur i grader Celsius
* **T<sub>base</sub>** – dette er plantens basistemperatur i grader Celsius

> 💁 Der findes varianter, som tager højde for T<sub>max</sub> over 30 °C eller T<sub>min</sub> under T<sub>base</sub>, men det ser vi bort fra indtil videre.

### Eksempel – majs/Majs 🌽

Afhængigt af sorten har majs (eller majs) brug for mellem 800 og 2.700 GDD for at modne og har en basistemperatur på 10 °C.

Den første dag, hvor temperaturen var over basistemperaturen, blev følgende temperaturer målt:

| Måling | Temp. °C |
| :---------- | :-----: |
| Maksimum     | 16      |
| Minimum     | 12      |

Når vi indsætter disse tal i beregningen:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

får vi følgende beregning:

![GDD = 16 + 12 divideret med 2, minus 10, hvilket giver 4](../../../../../translated_images/da/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Majsen fik 4 GDD den dag. Hvis vi antager, at majssorten skal bruge 800 GDD for at modne, mangler den yderligere 796 GDD for at blive moden.

✅ Undersøg sagen. Se, om du kan finde antallet af GDD, der kræves for at modne eller danne afgrøder, for nogle af de planter, du har i haven, på skolen eller i en nærliggende park.

## Beregn GDD ved hjælp af data fra temperatursensorer

Planter vokser ikke efter en fast tidsplan – for eksempel kan du ikke plante et frø og vide, at planten vil bære frugt præcis 100 dage senere. Som landmand kan du i stedet have en omtrentlig idé om, hvor lang tid planten er om at vokse, og derefter tjekke dagligt, hvornår afgrøderne er klar.

Det kræver meget arbejde på en stor gård, og der er risiko for, at landmanden overser afgrøder, der bliver klar tidligere end forventet. Ved at måle temperaturen kan landmanden beregne, hvor mange GDD planten har fået, og dermed kun behøve at kontrollere den, når den nærmer sig forventet modning.

Ved at indsamle temperaturdata med en IoT-enhed kan en landmand automatisk få besked, når planterne nærmer sig modning. En typisk løsning er, at IoT-enhederne måler temperaturen og derefter publicerer disse telemetridata over internettet ved hjælp af noget i stil med MQTT. Serverkode lytter derefter efter dataene og gemmer dem et sted, for eksempel i en database. Det betyder, at dataene senere kan analyseres, f.eks. med et natligt job, der beregner dagens GDD, lægger GDD sammen for hver afgrøde indtil nu og sender en besked, hvis en plante nærmer sig modning.

![Telemetridata sendes til en server og gemmes derefter i en database](../../../../../translated_images/da/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Serverkoden kan også supplere dataene med ekstra oplysninger. IoT-enheden kan for eksempel publicere en identifikator, der angiver, hvilken enhed det er, og serverkoden kan bruge den til at finde enhedens placering og ud af, hvilke afgrøder den overvåger. Den kan også tilføje grundlæggende oplysninger som det aktuelle klokkeslæt, da nogle IoT-enheder ikke har den nødvendige hardware til at holde styr på tiden præcist eller kræver ekstra kode for at hente det aktuelle klokkeslæt over internettet.

✅ Hvorfor tror du, at temperaturen kan være forskellig på forskellige marker?

### Opgave – publicer temperaturdata

Følg den relevante vejledning for at publicere temperaturdata via MQTT med din IoT-enhed, så de senere kan analyseres:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Enkeltkortscomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-temp-publish.md)

### Opgave – indfang og gem temperaturdataene

Når IoT-enheden publicerer telemetri, kan serverkoden skrives, så den abonnerer på dataene og gemmer dem. Serverkoden gemmer dem ikke i en database, men i en kommasepareret værdi-fil (CSV) -fil. CSV-filer gemmer data som rækker med tekstværdier, hvor hver værdi er adskilt af et komma, og hver post står på en ny linje. De er en praktisk, menneskeligt læsbar og bredt understøttet måde at gemme data i en fil på.

CSV-filen har to kolonner – *dato* og *temperatur*. Kolonnen *dato* angiver den aktuelle dato og det aktuelle klokkeslæt, hvor serveren modtog meddelelsen, mens *temperatur* hentes fra telemetrimeddelelsen.

1. Gentag trinnene fra lektion 4 for at oprette serverkode, der abonnerer på telemetri. Du behøver ikke tilføje kode til at publicere kommandoer.

    Trinnene er:

    * Konfigurer og aktiver et virtuelt Python-miljø

    * Installer pip-pakken paho-mqtt

    * Skriv koden, der lytter efter MQTT-meddelelser, som publiceres på telemetriemnet

      > ⚠️ Du kan om nødvendigt se [vejledningen i lektion 4 til at oprette en Python-app, der modtager telemetri](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Navngiv mappen til dette projekt `temperature-sensor-server`.

1. Sørg for, at `client_name` afspejler dette projekt:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Tilføj følgende imports øverst i filen, under de eksisterende imports:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Dette importerer et bibliotek til læsning af filer, et bibliotek til at arbejde med CSV-filer og et bibliotek, der hjælper med datoer og klokkeslæt.

1. Tilføj følgende kode før `handle_telemetry` -funktionen:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Denne kode erklærer nogle konstanter for navnet på den fil, der skal skrives til, og navnene på kolonneoverskrifterne i CSV-filen. Den første række i en CSV-fil indeholder traditionelt kolonneoverskrifter adskilt af kommaer.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Tilføj følgende kode til slutningen af `handle_telemetry` funktionen:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Denne kode åbner CSV-filen og tilføjer derefter en ny række til sidst. Rækken indeholder den aktuelle dato og det aktuelle klokkeslæt i et menneskeligt læsbart format efterfulgt af den temperatur, der er modtaget fra IoT-enheden. Dataene gemmes i [ISO 8601-format](https://wikipedia.org/wiki/ISO_8601) med tidszonen, men uden mikrosekunder.

1. Kør denne kode på samme måde som før, og sørg for, at din IoT-enhed sender data. En CSV-fil med navnet `temperature.csv` oprettes i samme mappe. Hvis du åbner den, kan du se dato/er, klokkeslæt og temperaturmålinger:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Kør denne kode i et stykke tid for at indsamle data. Ideelt set bør du køre den en hel dag for at indsamle nok data til GDD-beregninger.

    > 💁 Hvis du bruger Virtual IoT Device, skal du markere afkrydsningsfeltet for tilfældige værdier og angive et interval, så du undgår at få den samme temperatur hver gang, temperaturværdien returneres.
    ![Markér afkrydsningsfeltet for tilfældige værdier, og angiv et interval](../../../../../translated_images/da/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Hvis du vil køre dette i en hel dag, skal du sørge for, at computeren, som din serverkode kører på, ikke går i dvale. Det kan du gøre ved at ændre strømindstillingerne eller køre noget i stil med [dette Python-script, der holder systemet aktivt](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Du kan finde denne kode i mappen [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Opgave – beregn GDD ud fra de gemte data

Når serveren har indsamlet temperaturdata, kan GDD for en plante beregnes.

Følg disse trin for at gøre det manuelt:

1. Find plantens grundtemperatur. For eksempel er grundtemperaturen for jordbær 10 °C.

1. Ud fra `temperature.csv`, find dagens højeste og laveste temperatur

1. Brug den tidligere angivne GDD-beregning til at beregne GDD

Hvis dagens højeste temperatur for eksempel er 25 °C, og den laveste er 12 °C:

![GDD = 25 plus 12 divideret med 2, hvorefter 10 trækkes fra resultatet, hvilket giver 8,5](../../../../../translated_images/da/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jordbærrene har derfor fået **8.5** GDD. Jordbær skal bruge omkring 250 GDD for at bære frugt, så der er stadig et stykke vej.

---

## 🚀 Udfordring

Planter har brug for mere end varme for at vokse. Hvad har de ellers brug for?

Find ud af, om der findes sensorer, der kan måle disse forhold. Hvad med aktuatorer, der kan styre niveauerne? Hvordan ville du sammensætte én eller flere IoT-enheder for at optimere planternes vækst?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Gennemgang og selvstudium

* Læs mere om digitalt landbrug på [Wikipedias side om digitalt landbrug](https://wikipedia.org/wiki/Digital_agriculture). Læs også mere om præcisionslandbrug på [Wikipedias side om præcisionslandbrug](https://wikipedia.org/wiki/Precision_agriculture).
* Den fulde beregning af vækstgraddage er mere kompliceret end den forenklede beregning, der er angivet her. Læs mere om den mere komplicerede ligning, og hvordan man håndterer temperaturer under grundtemperaturen, på [Wikipedias side om vækstgraddage](https://wikipedia.org/wiki/Growing_degree-day).
* Der kan blive mangel på fødevarer i fremtiden, selvom vi stadig bruger de samme metoder til landbrug. Lær mere om højteknologiske landbrugsteknikker i denne [video på YouTube om fremtidens højteknologiske landbrug](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Opgave

[Visualisér GDD-data ved hjælp af en Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
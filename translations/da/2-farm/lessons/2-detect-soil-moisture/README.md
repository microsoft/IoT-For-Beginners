# Registrer jordfugtighed

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-6.3e493b60eee85adc.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne lektion blev undervist som en del af [IoT for Beginners Project 2 - Digital Agriculture-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Jordfugtighedssensorer og digitalt landbrug](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz før undervisningen

[Quiz før undervisningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introduktion

I den sidste lektion så vi på at måle en omgivelsesegenskab og bruge den til at forudsige planters vækst. Temperaturen kan styres, men det er dyrt at gøre det, da det kræver kontrollerede miljøer. Den letteste omgivelsesegenskab at styre for planter er vand - noget, der styres hver dag, lige fra store vandingssystemer til små børn, der vander deres haver med vandkander.

![Et barn, der vander en have](../../../../../translated_images/da/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

I denne lektion lærer du om måling af jordfugtighed, og i den næste lektion lærer du, hvordan du styrer et automatiseret vandingssystem. Denne lektion introducerer en tredje sensor; du har allerede brugt en lyssensor og en temperatursensor, så i denne lektion lærer du også mere om, hvordan sensorer og aktuatorer kommunikerer med IoT-enheder, så du bedre kan forstå, hvordan en jordfugtighedssensor kan sende data til en IoT-enhed.

I denne lektion gennemgår vi:

* [Jordfugtighed](#soil-moisture)
* [Hvordan sensorer kommunikerer med IoT-enheder](#how-sensors-communicate-with-iot-devices)
* [Mål fugtighedsniveauet i jorden](#measure-the-moisture-levels-in-soil)
* [Sensorkalibrering](#sensor-calibration)

## Jordfugtighed

Planter har brug for vand for at vokse. De optager vand gennem hele planten, og størstedelen optages af rodsystemet. Planten bruger vand til tre ting:

* [Fotosyntese](https://wikipedia.org/wiki/Photosynthesis) - planter skaber en kemisk reaktion med vand, kuldioxid og lys for at producere kulhydrater og ilt.
* [Transpiration](https://wikipedia.org/wiki/Transpiration) - planter bruger vand til diffusion af kuldioxid fra luften ind i planten gennem porer i bladene. Denne proces transporterer også næringsstoffer rundt i planten og køler planten ned, på samme måde som mennesker sveder.
* Struktur - planter har også brug for vand for at bevare deres struktur - de består af 90 % vand (i modsætning til mennesker, som kun består af 60 % vand), og vandet holder cellerne stive. Hvis en plante ikke har nok vand, vil den visne og til sidst dø.

![Vand optages gennem planterødderne og transporteres derefter rundt i planten, hvor det bruges til fotosyntese og plantens struktur](../../../../../translated_images/da/transpiration.b735aa34e4372e65.webp)

✅ Undersøg: hvor meget vand går tabt gennem transpiration?

Rodsystemet får vand fra fugtigheden i den jord, hvor planten vokser. Hvis der er for lidt vand i jorden, kan planten ikke optage nok til at vokse; hvis der er for meget vand, kan rødderne ikke optage nok ilt til at fungere. Det får rødderne til at dø, og planten kan ikke få nok næringsstoffer til at overleve.

For at en landmand kan opnå den bedst mulige plantevækst, må jorden hverken være for våd eller for tør. IoT-enheder kan hjælpe med dette ved at måle jordfugtigheden, så landmanden kun vander, når der er behov for det.

### Måder at måle jordfugtighed på

Der findes en række forskellige sensortyper, du kan bruge til at måle jordfugtighed:

* Resistiv - en resistiv sensor har 2 sonder, der stikkes ned i jorden. En elektrisk strøm sendes til den ene sonde og modtages af den anden. Sensoren måler derefter jordens modstand - det vil sige, hvor meget strømmen falder ved den anden sonde. Vand leder elektricitet godt, så jo højere vandindholdet i jorden er, desto lavere er modstanden.

    ![En resistiv jordfugtighedssensor](../../../../../translated_images/da/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Du kan bygge en resistiv jordfugtighedssensor ved hjælp af to metalstykker, f.eks. søm, der er placeret et par centimeter fra hinanden, og måle modstanden mellem dem med et multimeter.

* Kapacitiv - en kapacitiv fugtighedssensor måler mængden af elektrisk ladning, der kan lagres mellem en positiv og en negativ elektrisk plade, eller [kapacitansen](https://wikipedia.org/wiki/Capacitance). Jordens kapacitans ændres, når fugtighedsniveauet ændres, og det kan omdannes til en spænding, der kan måles af en IoT-enhed. Jo vådere jorden er, desto lavere er den udgående spænding.

    ![En kapacitiv jordfugtighedssensor](../../../../../translated_images/da/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Begge er analoge sensorer, der returnerer en spænding for at angive jordfugtigheden. Hvordan når denne spænding så frem til din kode? Før vi går videre med disse sensorer, skal vi se på, hvordan sensorer og aktuatorer kommunikerer med IoT-enheder.

## Hvordan sensorer kommunikerer med IoT-enheder

Indtil videre i disse lektioner har du lært om en række sensorer og aktuatorer, og de har kommunikeret med dit IoT-udviklingssæt, hvis du har udført de fysiske hardwareøvelser. Men hvordan fungerer denne kommunikation? Hvordan bliver en modstandsmåling fra en jordfugtighedssensor til et tal, du kan bruge i kode?

For at kommunikere med de fleste sensorer og aktuatorer skal du bruge noget hardware og en kommunikationsprotokol - det vil sige en veldefineret måde at sende og modtage data på. Tag for eksempel en kapacitiv jordfugtighedssensor:

* Hvordan tilsluttes denne sensor til IoT-enheden?
* Hvis den måler en spænding, der er et analogt signal, skal den bruge en ADC til at oprette en digital repræsentation af værdien, og denne værdi sendes som en vekslende spænding for at sende 0'er og 1'er - men hvor længe sendes hver bit?
* Hvis sensoren returnerer en digital værdi, er det en strøm af 0'er og 1'er; igen, hvor længe sendes hver bit?
* Hvis spændingen er høj i 0.1s, er det så en enkelt 1-bit, eller 2 på hinanden følgende 1-bits, eller 10?
* Hvor begynder tallet? Er `00001101` 25, eller er de første 5 bits slutningen af den foregående værdi?

Hardwaren sørger for den fysiske forbindelse, som dataene sendes over, og de forskellige kommunikationsprotokoller sikrer, at dataene sendes eller modtages på den rigtige måde, så de kan fortolkes.

### General Purpose Input Output (GPIO)-ben

GPIO er et sæt ben, du kan bruge til at forbinde hardware med din IoT-enhed, og de findes ofte på IoT-udviklersæt som Raspberry Pi eller Wio Terminal. Du kan bruge de forskellige kommunikationsprotokoller, der gennemgås i dette afsnit, via GPIO-benene. Nogle GPIO-ben leverer en spænding, normalt 3.3V eller 5V, nogle ben er jord, og andre kan programmeres til enten at sende en spænding (output) eller modtage en spænding (input).

> 💁 Et elektrisk kredsløb skal forbinde en spænding til jord gennem det kredsløb, du bruger. Du kan tænke på spænding som batteriets positive (+ve) terminal og jord som den negative (-ve) terminal.

Du kan bruge GPIO-ben direkte med nogle digitale sensorer og aktuatorer, når du kun skal bruge værdierne tændt eller slukket - tændt kaldes høj, slukket kaldes lav. Her er nogle eksempler:

* Knap. Du kan forbinde en knap mellem et 5V-ben og et ben, der er indstillet til input. Når du trykker på knappen, fuldender den et kredsløb mellem 5V-benet og inputbenet gennem knappen. Fra kode kan du aflæse spændingen på inputbenet. Hvis den er høj (5V), er knappen trykket ned; hvis den er lav (0v), er knappen ikke trykket ned. Husk, at selve spændingen ikke aflæses; i stedet får du et digitalt signal på 1 eller 0, afhængigt af om spændingen ligger over en tærskel eller ej.

    ![En knap tilføres 5 volt. Når den ikke er trykket ned, returneres 0 volt, eller 0; når den trykkes ned, returneres 5 volt, eller 1](../../../../../translated_images/da/button-with-digital.3749edea8eb885af.webp)

* LED. Du kan forbinde en LED mellem et outputben og et jordben (ved hjælp af en modstand, ellers brænder LED'en ud). Fra kode kan du indstille outputbenet til høj, så det sender 3.3V og danner et kredsløb fra 3.3V-benet gennem LED'en til jordbenet. Det får LED'en til at lyse.

    ![En LED modtager et signal på 0 (3.3V), som får LED'en til at lyse. Hvis den modtager 0 (0v), lyser LED'en ikke.](../../../../../translated_images/da/led-digital-control.13b9be14077ea49f.webp)

Til mere avancerede sensorer kan du bruge GPIO-ben til at sende og modtage digitale data direkte med digitale sensorer og aktuatorer eller via styrekort med ADC'er og DAC'er til at kommunikere med analoge sensorer og aktuatorer.

> 💁 Hvis du bruger en Raspberry Pi til disse øvelser, har Grove Base Hat hardware til at konvertere analoge sensorsignaler til digitale signaler, som kan sendes via GPIO.

✅ Hvis du har en IoT-enhed med GPIO-ben, skal du finde disse ben og finde et diagram, der viser, hvilke ben der er spænding, jord eller programmerbare.

### Analoge ben

Nogle enheder, f.eks. Arduino-enheder, har analoge ben. De svarer til GPIO-ben, men i stedet for kun at understøtte et digitalt signal har de en ADC, der konverterer spændingsområder til talværdier. ADC'en har normalt en opløsning på 10 bit, hvilket betyder, at den konverterer spændinger til en værdi fra 0-1,023.

Hvis sensoren f.eks. returnerer 3.3V på et 3.3V-kort, vil den returnerede værdi være 1,023. Hvis den returnerede spænding var 1.65v, vil den returnerede værdi være 511.

![En jordfugtighedssensor, der tilføres 3.3V og returnerer 1.65v, eller en måling på 511](../../../../../translated_images/da/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Tilbage i natlys - lektion 3 returnerede lyssensoren en værdi fra 0-1,023. Hvis du bruger en Wio Terminal, var sensoren tilsluttet et analogt ben. Hvis du bruger en Raspberry Pi, var sensoren tilsluttet et analogt ben på base-hatten, der har en indbygget ADC til kommunikation via GPIO-benene. Den virtuelle enhed var indstillet til at sende en værdi fra 0-1,023 for at simulere et analogt ben.

Jordfugtighedssensorer er afhængige af spænding og bruger derfor analoge ben, som giver værdier fra 0-1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, udtalt *I-squared-C*, er en protokol med flere controllere og flere perifere enheder, hvor enhver tilsluttet enhed kan fungere som controller eller perifer enhed og kommunikere over I<sup>2</sup>C-bussen (navnet på et kommunikationssystem, der overfører data). Data sendes som adresserede pakker, hvor hver pakke indeholder adressen på den tilsluttede enhed, den er beregnet til.

> 💁 Denne model blev tidligere omtalt som master/slave, men denne terminologi udfases på grund af dens forbindelse til slaveri. [Open Source Hardware Association har taget betegnelserne controller/perifer enhed til sig](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), men du kan stadig støde på henvisninger til den gamle terminologi.

Enheder har en adresse, der bruges, når de tilsluttes I<sup>2</sup>C-bussen, og den er normalt fastkodet på enheden. For eksempel har hver type Grove-sensor fra Seeed den samme adresse, så alle lyssensorerne har den samme adresse, og alle knapperne har den samme adresse, som er forskellig fra lyssensorernes adresse. Nogle enheder har måder at ændre adressen på ved at ændre jumperindstillinger eller lodde ben sammen.

I<sup>2</sup>C har en bus, der består af 2 hovedledninger samt 2 strømledninger:

| Ledning | Navn | Beskrivelse |
| ---- | --------- | ----------- |
| SDA | Serielle data | Denne ledning bruges til at sende data mellem enheder. |
| SCL | Serielt ur | Denne ledning sender et ursignal med en hastighed, der indstilles af controlleren. |
| VCC | Fælles spændingskollektor | Strømforsyningen til enhederne. Denne forbindes til SDA- og SCL-ledningerne for at levere strøm via en pull-up-modstand, der slukker for signalet, når ingen enhed er controller. |
| GND | Jord | Dette giver et fælles jordpunkt for det elektriske kredsløb. |

![I2C-bus med 3 enheder forbundet til SDA- og SCL-ledningerne, der deler en fælles jordledning](../../../../../translated_images/da/i2c.83da845dde02256b.webp)

For at sende data udsender en enhed en startbetingelse for at vise, at den er klar til at sende data. Den bliver derefter controller. Controlleren sender så adressen på den enhed, den vil kommunikere med, samt om den vil læse eller skrive data. Når dataene er overført, sender controlleren en stopbetingelse for at angive, at den er færdig. Derefter kan en anden enhed blive controller og sende eller modtage data.

I<sup>2</sup>C har hastighedsgrænser med 3 forskellige tilstande, der kører ved faste hastigheder. Den hurtigste er High Speed-tilstanden med en maksimal hastighed på 3.4Mbps (megabit pr. sekund), selvom meget få enheder understøtter den hastighed. Raspberry Pi er for eksempel begrænset til fast mode ved 400Kbps (kilobit pr. sekund). Standard mode kører ved 100Kbps.

> 💁 Hvis du bruger en Raspberry Pi med et Grove Base-hat som din IoT-hardware, kan du se en række I<sup>2</sup>C-stik på kortet, som du kan bruge til at kommunikere med I<sup>2</sup>C-sensorer. Analoge Grove-sensorer bruger også I<sup>2</sup>C sammen med en ADC til at sende analoge værdier som digitale data, så den lyssensor, du brugte, simulerede en analog pin, hvor værdien blev sendt via I<sup>2</sup>C, da Raspberry Pi kun understøtter digitale pins.

### Universal asynchronous receiver-transmitter (UART)

UART involverer fysiske kredsløb, der gør det muligt for to enheder at kommunikere. Hver enhed har 2 kommunikationspins – transmit (Tx) og receive (Rx), hvor den første enheds Tx-pin er forbundet til den anden enheds Rx-pin, og den anden enheds Tx-pin er forbundet til den første enheds Rx-pin. Dette gør det muligt at sende data i begge retninger.

* Enhed 1 sender data fra sin Tx-pin, som modtages af enhed 2 på dens Rx-pin
* Enhed 1 modtager data på sin Rx-pin, som sendes af enhed 2 fra dens Tx-pin

![UART med Tx-pinnen på én chip forbundet til Rx-pinnen på en anden og omvendt](../../../../../translated_images/da/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Dataene sendes én bit ad gangen, og dette kaldes *seriel* kommunikation. De fleste operativsystemer og mikrokontrollere har *serielle porte*, dvs. forbindelser, der kan sende og modtage serielle data, og som din kode kan bruge.

UART-enheder har en [baudrate](https://wikipedia.org/wiki/Symbol_rate) (også kendt som symbolrate), som er den hastighed, data sendes og modtages med i bit pr. sekund. En almindelig baudrate er 9.600, hvilket betyder, at der sendes 9.600 databits (0'er og 1'er) hvert sekund.

UART bruger start- og stopbits – den sender altså en startbit for at angive, at den er ved at sende en byte (8 bits) data, og derefter en stopbit, når den har sendt de 8 bits.

UART-hastigheden afhænger af hardwaren, men selv de hurtigste implementeringer overstiger ikke 6,5 Mbps (megabit pr. sekund, eller millioner af bits, 0 eller 1, sendt pr. sekund).

Du kan bruge UART via GPIO-pins – du kan indstille én pin som Tx og en anden som Rx og derefter forbinde dem til en anden enhed.

> 💁 Hvis du bruger en Raspberry Pi med et Grove Base-hat som din IoT-hardware, kan du se et UART-stik på kortet, som du kan bruge til at kommunikere med sensorer, der bruger UART-protokollen.

### Serial Peripheral Interface (SPI)

SPI er designet til kommunikation over korte afstande, f.eks. når en mikrokontroller skal kommunikere med en lagerenhed som flashhukommelse. Det er baseret på en controller/periferi-model, hvor en enkelt controller (normalt IoT-enhedens processor) interagerer med flere perifere enheder. Controlleren styrer alt ved at vælge en perifer enhed og sende eller anmode om data.

> 💁 Ligesom med I<sup>2</sup>C er betegnelserne controller og periferienhed nyere ændringer, så du kan stadig støde på de ældre betegnelser.

SPI-controllere bruger 3 ledninger samt 1 ekstra ledning pr. periferienhed. Periferienheder bruger 4 ledninger. Disse ledninger er:

| Ledning | Navn | Beskrivelse |
| ---- | --------- | ----------- |
| COPI | Controller Output, Peripheral Input | Denne ledning bruges til at sende data fra controlleren til periferienheden. |
| CIPO | Controller Input, peripheral Output | Denne ledning bruges til at sende data fra periferienheden til controlleren. |
| SCLK | Serial Clock | Denne ledning sender et kloksignal med en hastighed, der bestemmes af controlleren. |
| CS   | Chip Select | Controlleren har flere ledninger, én pr. periferienhed, og hver ledning forbindes til CS-ledningen på den tilsvarende periferienhed. |

![SPI med én controller og to periferienheder](../../../../../translated_images/da/spi.297431d6f98b386b.webp)

CS-ledningen bruges til at aktivere én periferienhed ad gangen, som kommunikerer via COPI- og CIPO-ledningerne. Når controlleren skal skifte periferienhed, deaktiverer den CS-ledningen, der er forbundet til den aktuelt aktive periferienhed, og aktiverer derefter ledningen, der er forbundet til den periferienhed, den vil kommunikere med som den næste.

SPI er *full-duplex*, hvilket betyder, at controlleren kan sende og modtage data fra den samme periferienhed på samme tid via COPI- og CIPO-ledningerne. SPI bruger et kloksignal på SCLK-ledningen til at holde enhederne synkroniserede, så i modsætning til direkte overførsel via UART har det ikke brug for start- og stopbits.

Der er ingen fastsatte hastighedsgrænser for SPI, og implementeringer kan ofte overføre flere megabyte data pr. sekund.

IoT-udviklingssæt understøtter ofte SPI via nogle af GPIO-pinsene. På en Raspberry Pi kan du f.eks. bruge GPIO-pins 19, 21, 23, 24 og 26 til SPI.

### Trådløs kommunikation

Nogle sensorer kan kommunikere via almindelige trådløse protokoller som Bluetooth (primært Bluetooth Low Energy eller BLE), LoRaWAN (en netværksprotokol med lavt strømforbrug og **lo**ng **ra**nge) eller WiFi. Disse gør det muligt at bruge fjernsensorer, der ikke er fysisk forbundet med en IoT-enhed.

Et eksempel er kommercielle jordfugtighedssensorer. De måler jordfugtigheden på en mark og sender derefter dataene via LoRaWan til en hub-enhed, som behandler dataene eller sender dem videre via internettet. Det gør det muligt for sensoren at være adskilt fra den IoT-enhed, der håndterer dataene, hvilket reducerer strømforbruget og behovet for store WiFi-netværk eller lange kabler.

BLE er populært til avancerede sensorer såsom fitnessarmbånd, der bæres om håndleddet. Disse kombinerer flere sensorer og sender sensordataene til en IoT-enhed i form af din telefon via BLE.

✅ Har du Bluetooth-sensorer på dig, i dit hjem eller på din skole? Det kan være temperatursensorer, tilstedeværelsessensorer, enhedssporingsenheder eller fitnessenheder.

En populær måde for kommercielle enheder at oprette forbindelse på er Zigbee. Zigbee bruger WiFi til at danne mesh-netværk mellem enheder, hvor hver enhed opretter forbindelse til så mange enheder i nærheden som muligt og danner et stort antal forbindelser som et edderkoppespind. Når en enhed vil sende en besked til internettet, kan den sende den til de nærmeste enheder, som derefter videresender den til andre enheder i nærheden og så videre, indtil den når en koordinator og kan sendes til internettet.

> 🐝 Navnet Zigbee henviser til honningbiers svingdans, når de vender tilbage til bistadet.

## Mål fugtighedsniveauet i jorden

Du kan måle jordens fugtighedsniveau med en jordfugtighedssensor, en IoT-enhed og en stueplante eller et nærliggende jordstykke.

### Opgave - mål jordfugtighed

Følg den relevante vejledning for at måle jordfugtigheden med din IoT-enhed:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Single-board-computer - Raspberry Pi](pi-soil-moisture.md)
* [Single-board-computer - virtuel enhed](virtual-device-soil-moisture.md)

## Sensorkalibrering

Sensorer bygger på måling af elektriske egenskaber som modstand eller kapacitans.

> 🎓 Modstand, målt i ohm (Ω), angiver hvor stor modstand der er mod den elektriske strøm, som løber gennem noget. Når der påføres en spænding på et materiale, afhænger mængden af strøm, der løber gennem det, af materialets modstand. Du kan læse mere på [Wikipedias side om elektrisk modstand](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapacitans, målt i farad (F), er en komponents eller et kredsløbs evne til at opsamle og lagre elektrisk energi. Du kan læse mere om kapacitans på [Wikipedias side om kapacitans](https://wikipedia.org/wiki/Capacitance).

Disse målinger er ikke altid nyttige – forestil dig en temperatursensor, der gav dig en måling på 22,5 kΩ! I stedet skal den målte værdi omregnes til en nyttig enhed ved at blive kalibreret – det vil sige ved at tilpasse de målte værdier til den målte størrelse, så nye målinger kan omregnes til den korrekte enhed.

Nogle sensorer er forkalibrerede. For eksempel var temperatursensoren, du brugte i sidste lektion, allerede kalibreret, så den kan returnere en temperaturmåling i °C. På fabrikken ville den første sensor, der blev fremstillet, blive udsat for en række kendte temperaturer, og modstanden ville blive målt. Dette ville derefter blive brugt til at lave en beregning, der kan omregne den målte værdi i Ω (modstandsenheden) til °C.

> 💁 Formlen til beregning af modstand ud fra temperatur kaldes [Steinhart–Hart-ligningen](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibrering af jordfugtighedssensor

Jordfugtighed måles ved hjælp af gravimetrisk eller volumetrisk vandindhold.

* Gravimetrisk er vægten af vand i en målt vægtenhed jord, udtrykt som antal kilogram vand pr. kilogram tør jord
* Volumetrisk er vandmængden i en målt volumenenhed jord, udtrykt som antal kubikmeter vand pr. kubikmeter tør jord

> 🇺🇸 For amerikanere kan disse målinger på grund af enhedernes ensartethed foretages i pund i stedet for kilogram eller kubikfod i stedet for kubikmeter.

Jordfugtighedssensorer måler elektrisk modstand eller kapacitans – dette varierer ikke kun med jordfugtigheden, men også med jordtypen, da jordens bestanddele kan ændre dens elektriske egenskaber. Ideelt set bør sensorer kalibreres – det vil sige, at man aflæser sensoren og sammenligner aflæsningerne med målinger, der er foretaget ved hjælp af en mere videnskabelig metode. Et laboratorium kan f.eks. beregne den gravimetriske jordfugtighed ved hjælp af prøver fra et bestemt markstykke, der udtages nogle gange om året, og disse tal kan bruges til at kalibrere sensoren ved at tilpasse sensorens aflæsning til den gravimetriske jordfugtighed.

![En graf over spænding i forhold til jordens fugtindhold](../../../../../translated_images/da/soil-moisture-to-voltage.df86d80cda158700.webp)

Grafen ovenfor viser, hvordan en sensor kalibreres. Spændingen registreres for en jordprøve, som derefter måles på et laboratorium ved at sammenligne den fugtige vægt med tørvægten (ved først at veje prøven fugtig og derefter tørre den i en ovn og veje den tør). Når der er foretaget nogle aflæsninger, kan de indtegnes i en graf, og en linje kan tilpasses punkterne. Denne linje kan derefter bruges til at omregne jordfugtighedssensorens aflæsninger fra en IoT-enhed til faktiske jordfugtighedsmålinger.

💁 For resistive jordfugtighedssensorer stiger spændingen, når jordfugtigheden stiger. For kapacitive jordfugtighedssensorer falder spændingen, når jordfugtigheden stiger, så graferne for disse sensorer vil hælde nedad i stedet for opad.

![En jordfugtighedsværdi interpoleret ud fra grafen](../../../../../translated_images/da/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Grafen ovenfor viser en spændingsaflæsning fra en jordfugtighedssensor. Ved at følge den til linjen i grafen kan den faktiske jordfugtighed beregnes.

Med denne metode behøver landmanden kun at få foretaget nogle få laboratoriemålinger for en mark, hvorefter IoT-enheder kan bruges til at måle jordfugtigheden – hvilket drastisk forkorter den tid, det tager at foretage målinger.

---

## 🚀 Udfordring

Resistive og kapacitive jordfugtighedssensorer har en række forskelle. Hvad er disse forskelle, og hvilken type (hvis nogen) er bedst for en landmand at bruge? Ændrer svaret sig mellem udviklingslande og udviklede lande?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Gennemgang og selvstudium

Læs om den hardware og de protokoller, der bruges af sensorer og aktuatorer:

* [Wikipedias GPIO-side](https://wikipedia.org/wiki/General-purpose_input/output)
* [Wikipedias UART-side](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Wikipedias SPI-side](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Wikipedias I<sup>2</sup>C-side](https://wikipedia.org/wiki/I²C)
* [Wikipedias Zigbee-side](https://wikipedia.org/wiki/Zigbee)

## Opgave

[Kalibrer din sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
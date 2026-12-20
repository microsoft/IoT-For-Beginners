# Udløs registrering af frugtkvalitet fra en sensor

![En sketchnoteoversigt over denne lektion](../../../../../translated_images/da/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introduktion

En IoT-applikation er ikke blot en enkelt enhed, der indsamler data og sender dem til skyen. Oftest er der tale om flere enheder, som arbejder sammen om at indsamle data fra den fysiske verden ved hjælp af sensorer, træffe beslutninger på grundlag af dataene og påvirke den fysiske verden igen via aktuatorer eller visualiseringer.

I denne lektion lærer du mere om at designe komplekse IoT-applikationer, der omfatter flere sensorer og flere skytjenester til at analysere og lagre data samt vise et svar via en aktuator. Du lærer at designe en prototype på et system til kvalitetskontrol af frugt, herunder hvordan nærhedssensorer kan udløse IoT-applikationen, og hvordan prototypens arkitektur kan se ud.

I denne lektion gennemgår vi:

* [Design komplekse IoT-applikationer](#architect-complex-iot-applications)
* [Design et system til kvalitetskontrol af frugt](#design-a-fruit-quality-control-system)
* [Udløs kontrol af frugtkvalitet fra en sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Data, der bruges til en frugtkvalitetsdetektor](#data-used-for-a-fruit-quality-detector)
* [Brug udviklerenheder til at simulere flere IoT-enheder](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Overgang til produktion](#moving-to-production)

> 🗑 Dette er den sidste lektion i dette projekt. Når du har gennemført lektionen og opgaven, skal du derfor huske at rydde op i dine skytjenester. Du skal bruge tjenesterne for at gennemføre opgaven, så sørg for at gøre det først.
>
> Se [vejledningen til oprydning i dit projekt](../../../clean-up.md) for at få instruktioner, hvis det er nødvendigt.

## Design komplekse IoT-applikationer

IoT-applikationer består af mange komponenter. Det omfatter en række forskellige ting og en række forskellige internettjenester.

IoT-applikationer kan beskrives som *ting* (enheder) der sender data, som skaber *indsigter*. Disse *indsigter* skaber *handlinger* for at forbedre en virksomhed eller proces. Et eksempel er en motor (tingen) der sender temperaturdata. Disse data bruges til at vurdere, om motoren fungerer som forventet (indsigten). Indsigten bruges til proaktivt at prioritere motorens vedligeholdelsesplan (handlingen).

* Forskellige ting indsamler forskellige data.
* IoT-tjenester udleder indsigter af disse data og supplerer dem undertiden med data fra andre kilder.
* Disse indsigter fører til handlinger, herunder styring af aktuatorer i enheder eller visualisering af data.

### Referencearkitektur for IoT

![En referencearkitektur for IoT](../../../../../translated_images/da/iot-reference-architecture.2278b98b55c6d4e8.webp)

Diagrammet ovenfor viser en referencearkitektur for IoT.

> 🎓 En *referencearkitektur* er en eksempelarkitektur, du kan bruge som reference, når du designer nye systemer. Hvis du bygger et nyt IoT-system, kan du i dette tilfælde følge referencearkitekturen og erstatte enheder og tjenester med dine egne, hvor det er relevant.

* **Ting** er enheder, der indsamler data fra sensorer og muligvis interagerer med edge-tjenester for at fortolke dataene, f.eks. billedklassifikatorer til fortolkning af billeddata. Dataene fra enhederne sendes til en IoT-tjeneste.
* **Indsigter** kommer fra serverløse applikationer eller analyser, der køres på lagrede data.
* **Handlinger** kan være kommandoer, der sendes til enheder, eller visualisering af data, som gør det muligt for mennesker at træffe beslutninger.

![En referencearkitektur for IoT](../../../../../translated_images/da/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Diagrammet ovenfor viser nogle af de komponenter og tjenester, vi har gennemgået i disse lektioner, og hvordan de hænger sammen i en referencearkitektur for IoT.

* **Ting** – du har skrevet enhedskode til at indsamle data fra sensorer og analysere billeder ved hjælp af Custom Vision, der kører både i skyen og på en edge-enhed. Disse data blev sendt til IoT Hub.
* **Indsigter** – du har brugt Azure Functions til at reagere på meddelelser, der sendes til en IoT Hub, og lagret data til senere analyse i Azure Storage.
* **Handlinger** – du har styret aktuatorer på grundlag af beslutninger truffet i skyen og kommandoer sendt til enhederne, og du har visualiseret data ved hjælp af Azure Maps.


✅ Tænk på andre IoT-enheder, du har brugt, f.eks. smarte husholdningsapparater. Hvilke ting, indsigter og handlinger indgår i den pågældende enhed og dens software?

Dette mønster kan skaleres op eller ned efter behov ved at tilføje flere enheder og flere tjenester.

### Data og sikkerhed

Når du definerer arkitekturen for dit system, skal du hele tiden tage højde for data og sikkerhed.

* Hvilke data sender og modtager din enhed?
* Hvordan skal disse data sikres og beskyttes?
* Hvordan skal adgangen til enheden og skytjenesten styres?

✅ Tænk på datasikkerheden for de IoT-enheder, du ejer. Hvor mange af disse data er personlige og bør holdes private, både under overførsel og ved lagring? Hvilke data bør ikke lagres?

## Design et system til kvalitetskontrol af frugt

Lad os nu tage idéen om ting, indsigter og handlinger og anvende den på vores frugtkvalitetsdetektor for at designe en større applikation fra ende til anden.

Forestil dig, at du har fået til opgave at bygge en frugtkvalitetsdetektor til brug på et forarbejdningsanlæg. Frugten transporteres på et transportbånd, hvor medarbejderne i øjeblikket bruger tid på at kontrollere frugten manuelt og fjerne umoden frugt, når den ankommer. For at reducere omkostningerne ønsker ejeren af anlægget et automatiseret system.

✅ En af tendenserne i takt med IoT's fremgang (og teknologi generelt) er, at manuelt arbejde erstattes af maskiner. Undersøg følgende: Hvor mange job forventes at gå tabt på grund af IoT? Hvor mange nye job vil blive skabt ved udvikling af IoT-enheder?

Du skal bygge et system, hvor frugten registreres, når den ankommer på transportbåndet, hvorefter den fotograferes og kontrolleres ved hjælp af en AI-model, der kører på edge-enheden. Resultaterne sendes derefter til skyen, hvor de lagres. Hvis frugten er umoden, sendes der en meddelelse, så den umodne frugt kan fjernes.

|   |   |
| - | - |
| **Ting** | Detektor for frugt, der ankommer på transportbåndet<br>Kamera til at fotografere og klassificere frugten<br>Edge-enhed, der kører klassifikatoren<br>Enhed, der giver besked om umoden frugt |
| **Indsigter** | Beslut, om frugtens modenhed skal kontrolleres<br>Gem resultaterne af modenhedsklassifikationen<br>Afgør, om der er behov for at advare om umoden frugt |
| **Handlinger** | Send en kommando til en enhed om at fotografere frugten og kontrollere den med en billedklassifikator<br>Send en kommando til en enhed om at advare om, at frugten er umoden |

### Prototyping af din applikation

![En referencearkitektur for IoT til kontrol af frugtkvalitet](../../../../../translated_images/da/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Diagrammet ovenfor viser en referencearkitektur for denne prototypeapplikation.

* En IoT-enhed med en nærhedssensor registrerer, at frugten ankommer. Den sender en meddelelse til skyen om, at der er registreret frugt.
* En serverløs applikation i skyen sender en kommando til en anden enhed om at tage et billede og klassificere det.
* En IoT-enhed med et kamera tager et billede og sender det til en billedklassifikator, der kører på edge-enheden. Resultaterne sendes derefter til skyen.
* En serverløs applikation i skyen gemmer disse oplysninger, så de senere kan analyseres for at se, hvor stor en andel af frugten der er umoden. Hvis frugten er umoden, sender den en kommando til en anden IoT-enhed om at advare fabriksarbejderne via en LED.

> 💁 Hele denne IoT-applikation kunne implementeres som én enkelt enhed med al logikken til at starte billedklassifikationen og styre LED'en indbygget. Den kunne bruge en IoT Hub udelukkende til at holde styr på antallet af registrerede umodne frugter og konfigurere enheden. I denne lektion er løsningen udvidet for at demonstrere koncepterne bag IoT-applikationer i stor skala.

I prototypen implementerer du det hele på én enkelt enhed. Hvis du bruger en mikrokontroller, skal du bruge en separat edge-enhed til at køre billedklassifikatoren. Du har allerede lært det meste af det, du skal bruge for at kunne bygge dette.

## Udløs kontrol af frugtkvalitet fra en sensor

IoT-enheden skal have en form for udløser, der angiver, hvornår frugten er klar til at blive klassificeret. En måde at udløse det på er at måle, hvornår frugten er på det rigtige sted på transportbåndet, ved at måle afstanden til en sensor.

![Nærhedssensorer sender laserstråler mod genstande som bananer og måler, hvor lang tid der går, før strålen reflekteres tilbage](../../../../../translated_images/da/proximity-sensor.f5cd752c77fb62fe.webp)

Nærhedssensorer kan bruges til at måle afstanden fra sensoren til en genstand. De udsender typisk en stråle af elektromagnetisk stråling, f.eks. en laserstråle eller infrarødt lys, og registrerer derefter strålingen, der reflekteres fra en genstand. Tiden mellem udsendelsen af laserstrålen og det tidspunkt, hvor signalet reflekteres tilbage, kan bruges til at beregne afstanden til sensoren.

> 💁 Du har sandsynligvis brugt nærhedssensorer uden at vide det. De fleste smartphones slukker skærmen, når du holder telefonen op til øret, så du ikke ved et uheld afslutter et opkald med øreflippen. Det fungerer ved hjælp af en nærhedssensor, som registrerer en genstand tæt på skærmen under et opkald og deaktiverer berøringsfunktionerne, indtil telefonen er en vis afstand væk.

### Opgave – udløs registrering af frugtkvalitet med en afstandssensor

Følg den relevante vejledning for at bruge en nærhedssensor til at registrere en genstand med din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Singleboardcomputer – Raspberry Pi](pi-proximity.md)
* [Singleboardcomputer – virtuel enhed](virtual-device-proximity.md)

## Data, der bruges til en frugtkvalitetsdetektor

Prototypefrugtdetektoren består af flere komponenter, der kommunikerer med hinanden.

![Komponenterne kommunikerer med hinanden](../../../../../translated_images/da/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* En nærhedssensor måler afstanden til et stykke frugt og sender målingen til IoT Hub
* Kommandoen til styring af kameraet sendes fra IoT Hub til kameraenheden
* Resultaterne af billedklassifikationen sendes til IoT Hub
* Kommandoen til styring af en LED, der advarer om umoden frugt, sendes fra IoT Hub til enheden med LED'en

Det er en god idé at definere strukturen af disse meddelelser på forhånd, før du bygger applikationen.

> 💁 Næsten alle erfarne udviklere har på et tidspunkt i deres karriere brugt timer, dage eller endda uger på at finde fejl, der skyldes forskelle mellem de data, der sendes, og det, der forventes.

Hvis du f.eks. sender temperaturdata, hvordan vil du så definere JSON-formatet? Du kan have et felt, der hedder `temperature`, eller du kan bruge den almindelige forkortelse `temp`.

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

Du skal også tage højde for måleenheder – er temperaturen angivet i °C eller °F? Hvis du måler temperaturen med en forbrugerenhed, og enheden ændrer visningsenheder, skal du sørge for, at de enheder, der sendes til skyen, forbliver ensartede.

✅ Undersøg følgende: Hvordan fik problemer med måleenheder $125 millioner Mars Climate Orbiter til at styrte ned?

Tænk over de data, der sendes til frugtkvalitetsdetektoren. Hvordan vil du definere hver meddelelse? Hvor vil du analysere dataene og beslutte, hvilke data der skal sendes?

Et eksempel er at udløse billedklassifikationen ved hjælp af nærhedssensoren. IoT-enheden måler afstanden, men hvor træffes beslutningen? Beslutter enheden, at frugten er tæt nok på, og sender en meddelelse til IoT Hub om at udløse klassifikationen? Eller sender den afstandsmålinger og lader IoT Hub træffe beslutningen?

Svaret på spørgsmål som dette er: Det afhænger af situationen. Hvert anvendelsestilfælde er forskelligt, og derfor skal du som IoT-udvikler forstå det system, du bygger, hvordan det bruges, og hvilke data der registreres.

* Hvis beslutningen træffes af IoT Hub, skal du sende flere afstandsmålinger.
* Hvis du sender for mange meddelelser, øger det omkostningerne ved IoT Hub og den nødvendige båndbredde for dine IoT-enheder (især på en fabrik med millioner af enheder). Det kan også gøre din enhed langsommere.
* Hvis du træffer beslutningen på enheden, skal du sørge for at kunne konfigurere enheden, så maskinen kan finjusteres.

## Brug udviklerenheder til at simulere flere IoT-enheder

For at bygge din prototype skal dit IoT-udviklingskit fungere som flere enheder, der sender telemetri og reagerer på kommandoer.

### Simulering af flere IoT-enheder på en Raspberry Pi eller virtuel IoT-hardware

Når du bruger en singleboardcomputer som en Raspberry Pi, kan du køre flere applikationer på én gang. Det betyder, at du kan simulere flere IoT-enheder ved at oprette flere applikationer, én pr. 'IoT-enhed'. Du kan f.eks. implementere hver enhed som en separat Python-fil og køre dem i forskellige terminalsessioner.

> 💁 Vær opmærksom på, at visse typer hardware ikke fungerer, når flere applikationer tilgår den samtidigt.

### Simulering af flere enheder på en mikrokontroller

Det er mere kompliceret at simulere flere enheder med mikrokontrollere. I modsætning til singleboardcomputere kan du ikke køre flere applikationer på én gang. Du skal inkludere al logikken for alle de separate IoT-enheder i én enkelt applikation.

Her er nogle forslag til at gøre processen nemmere:

* Opret en eller flere klasser for hver IoT-enhed – for eksempel klasser kaldet `DistanceSensor`, `ClassifierCamera`, `LEDController`. Hver af dem kan have sin egen `setup` og `loop` metoder, der kaldes af hovedprogrammets `setup` og `loop` funktioner.
* Håndter kommandoer ét sted, og send dem efter behov videre til den relevante enhedsklasse.
* I hovedprogrammets `loop` funktion skal du tage højde for timingen for hver enkelt enhed. Hvis du for eksempel har én enhedsklasse, der skal behandle data hvert 10. sekund, og en anden, der skal behandle data hvert sekund, skal du i hovedprogrammets `loop` funktion bruge en forsinkelse på 1 sekund. Hvert `loop` kald udløser den relevante kode for enheden, der skal behandle data hvert sekund. Brug en tæller til at tælle hver løkke, og behandl den anden enhed, når tælleren når 10 (hvorefter tælleren nulstilles).

## Overgang til produktion

Prototypen danner grundlag for det endelige produktionssystem. Nogle af forskellene, når du går over til produktion, kan være:

* Robuste komponenter – brug hardware, der er designet til at modstå støj, varme, vibrationer og belastning på en fabrik.
* Brug af intern kommunikation – nogle af komponenterne kommunikerer direkte og springer dermed turen via skyen over. Data sendes kun til skyen for at blive gemt. Hvordan dette gøres, afhænger af fabrikkens opsætning, enten med direkte kommunikation eller ved at køre en del af IoT-tjenesten på kanten via en gateway-enhed.
* Konfigurationsmuligheder – hver fabrik og hvert anvendelsestilfælde er forskelligt, så hardwaren skal kunne konfigureres. Nærhedssensoren skal for eksempel muligvis registrere forskellige frugter på forskellige afstande. I stedet for at hardkode den afstand, der udløser klassificeringen, bør du kunne konfigurere den via skyen, for eksempel ved hjælp af en enhedstvilling
* Automatisk fjernelse af frugt – i stedet for en LED, der angiver, at frugten er umoden, ville automatiske enheder fjerne den.

✅ Undersøg sagen: På hvilke andre måder ville produktionsenheder adskille sig fra udviklingssæt?

---

## 🚀 Udfordring

I denne lektion har du lært nogle af de begreber, du skal kende for at kunne designe arkitekturen i et IoT-system. Tænk tilbage på de tidligere projekter. Hvordan passer de ind i referencearkitekturen ovenfor?

Vælg et af de projekter, du har arbejdet med indtil videre, og overvej, hvordan en mere kompleks løsning kunne udformes ved at kombinere flere funktioner end dem, der blev dækket i projekterne. Tegn arkitekturen, og tænk på alle de enheder og tjenester, du ville få brug for.

For eksempel en enhed til sporing af køretøjer, der kombinerer GPS med sensorer til at overvåge ting som temperaturen i en kølebil, hvornår motoren tændes og slukkes, og førerens identitet. Hvilke enheder indgår? Hvilke tjenester indgår? Hvilke data overføres, og hvilke overvejelser om sikkerhed og privatliv skal der gøres?

## Quiz efter forelæsningen

[Quiz efter forelæsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Gennemgang og selvstudium

* Læs mere om IoT-arkitektur i [dokumentationen om Azure IoT-referencearkitektur på Microsoft Learn](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Læs mere om enhedstvillinger i [dokumentationen om forståelse og brug af enhedstvillinger i IoT Hub på Microsoft Learn](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Læs om OPC-UA, en maskine-til-maskine-kommunikationsprotokol, der bruges til industriel automatisering, på [OPC-UA-siden på Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Opgave

[Byg en frugtkvalitetsdetektor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
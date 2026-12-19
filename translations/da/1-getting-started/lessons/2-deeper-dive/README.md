# Et dybere dyk ned i IoT

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-2.324b0580d620c25e.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne lektion blev undervist som en del af [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen blev undervist i form af 2 videoer – en lektion på 1 time og en spørgetime på 1 time, hvor vi gik mere i dybden med dele af lektionen og besvarede spørgsmål.

[![Lektion 2: Et dybere dyk ned i IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lektion 2: Et dybere dyk ned i IoT – spørgetime](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Klik på billederne ovenfor for at se videoerne

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introduktion

I denne lektion går vi mere i dybden med nogle af de begreber, der blev gennemgået i den sidste lektion.

I denne lektion gennemgår vi:

* [Komponenter i en IoT-applikation](#components-of-an-iot-application)
* [Et dybere dyk ned i mikrokontrollere](#deeper-dive-into-microcontrollers)
* [Et dybere dyk ned i singleboard-computere](#deeper-dive-into-single-board-computers)

## Komponenter i en IoT-applikation

De to komponenter i en IoT-applikation er *internettet* og *tingen*. Lad os se lidt nærmere på disse to komponenter.

### Tingen

![En Raspberry Pi 4](../../../../../translated_images/da/raspberry-pi-4.fd4590d308c3d456.webp)

Ting- **delen** af IoT henviser til en enhed, der kan interagere med den fysiske verden. Disse enheder er som regel små, billige computere, der kører ved lave hastigheder og bruger lidt strøm – for eksempel simple mikrokontrollere med kilobytes RAM (i modsætning til gigabytes i en pc) der kun kører ved nogle få hundrede megahertz (i modsætning til gigahertz i en pc), men sommetider bruger så lidt strøm, at de kan køre i ugevis, månedsvis eller endda årevis på batterier.

Disse enheder interagerer med den fysiske verden, enten ved at bruge sensorer til at indsamle data fra deres omgivelser eller ved at styre udgange eller aktuatorer for at skabe fysiske ændringer. Et typisk eksempel er en smart termostat – en enhed med en temperatursensor, en måde at indstille den ønskede temperatur på, f.eks. en drejeknap eller berøringsskærm, og en forbindelse til et varme- eller kølesystem, der kan tændes, når den målte temperatur ligger uden for det ønskede interval. Temperatursensoren registrerer, at rummet er for koldt, og en aktuator tænder for varmen.

![Et diagram, der viser temperatur og en drejeknap som input til en IoT-enhed samt styring af en varmeovn som output](../../../../../translated_images/da/basic-thermostat.a923217fd1f37e5a.webp)

Der findes et væld af forskellige ting, der kan fungere som IoT-enheder, lige fra dedikeret hardware, der registrerer én bestemt ting, til enheder til almindelige formål – selv din smartphone! En smartphone kan bruge sensorer til at registrere verden omkring sig og aktuatorer til at interagere med verden – for eksempel ved at bruge en GPS-sensor til at registrere din placering og en højttaler til at give dig navigationsanvisninger til en destination.

✅ Tænk på andre systemer omkring dig, der aflæser data fra en sensor og bruger dem til at træffe beslutninger. Et eksempel kunne være termostaten i en ovn. Kan du finde flere?

### Internettet

IoT-applikationens **internet** side består af applikationer, som IoT-enheden kan oprette forbindelse til for at sende og modtage data, samt andre applikationer, der kan behandle dataene fra IoT-enheden og hjælpe med at beslutte, hvilke anmodninger der skal sendes til IoT-enhedens aktuatorer.

En typisk opsætning kunne være en eller anden form for cloudtjeneste, som IoT-enheden opretter forbindelse til. Denne cloudtjeneste håndterer blandt andet sikkerhed, modtager beskeder fra IoT-enheden og sender beskeder tilbage til enheden. Cloudtjenesten opretter derefter forbindelse til andre applikationer, der kan behandle eller gemme sensordata eller bruge sensordata sammen med data fra andre systemer til at træffe beslutninger.

Enheder opretter heller ikke altid selv direkte forbindelse til internettet via Wi-Fi eller kabelforbindelser. Nogle enheder bruger mesh-netværk til at kommunikere med hinanden via teknologier som Bluetooth og opretter forbindelse gennem en hub-enhed, der har internetforbindelse.

Med en smart termostat ville termostaten oprette forbindelse til en cloudtjeneste via hjemmets Wi-Fi. Den ville sende temperaturdataene til denne cloudtjeneste, hvorfra de ville blive skrevet til en eller anden form for database. Det gør det muligt for boligejeren at se de aktuelle og tidligere temperaturer i en app på telefonen. En anden tjeneste i skyen ville vide, hvilken temperatur boligejeren ønsker, og sende beskeder tilbage til IoT-enheden via cloudtjenesten for at fortælle varmesystemet, om det skal tændes eller slukkes.

![Et diagram, der viser temperatur og en drejeknap som input til en IoT-enhed, IoT-enheden med tovejskommunikation med skyen, som igen har tovejskommunikation med en telefon, samt styring af en varmeovn som output fra IoT-enheden](../../../../../translated_images/da/mobile-controlled-thermostat.4a994010473d8d6a.webp)

En endnu smartere version kunne bruge AI i skyen sammen med data fra andre sensorer, der er forbundet til andre IoT-enheder, såsom tilstedeværelsessensorer, der registrerer, hvilke rum der er i brug, samt data som vejret og endda din kalender til at beslutte, hvordan temperaturen skal indstilles på en intelligent måde. Den kunne for eksempel slukke for varmen, hvis den ud fra din kalender kan se, at du er på ferie, eller slukke for varmen i enkelte rum afhængigt af, hvilke rum du bruger, og lære af dataene, så den bliver mere og mere præcis med tiden.

![Et diagram, der viser flere temperatursensorer og en drejeknap som input til en IoT-enhed, IoT-enheden med tovejskommunikation med skyen, som igen har tovejskommunikation med en telefon, en kalender og en vejrtjeneste, samt styring af en varmeovn som output fra IoT-enheden](../../../../../translated_images/da/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Hvilke andre data kunne gøre en internettilsluttet termostat smartere?

### IoT på kanten

Selvom I'et i IoT står for internet, behøver disse enheder ikke at oprette forbindelse til internettet. I nogle tilfælde kan enheder oprette forbindelse til edge-enheder – gateway-enheder, der kører på dit lokale netværk, så du kan behandle data uden at sende en anmodning over internettet. Det kan være hurtigere, når du har mange data eller en langsom internetforbindelse. Det gør det muligt at arbejde offline, når internetforbindelse ikke er mulig, f.eks. på et skib eller i et katastrofeområde under en humanitær krise, og det gør det muligt at holde data private. Nogle enheder indeholder behandlingskode, der er udviklet ved hjælp af cloudværktøjer, og kører den lokalt for at indsamle data og reagere på dem uden at bruge en internetforbindelse til at træffe en beslutning.

Et eksempel på dette er en smart home-enhed som Apple HomePod, Amazon Alexa eller Google Home, der lytter til din stemme ved hjælp af AI-modeller, som er trænet i skyen, men kører lokalt på enheden. Disse enheder 'vågner', når et bestemt ord eller en bestemt sætning bliver sagt, og sender først derefter din tale over internettet til behandling. Enheden holder op med at sende tale på et passende tidspunkt, f.eks. når den registrerer en pause i din tale. Alt, hvad du siger, før du vækker enheden med aktiveringsordet, og alt, hvad du siger, efter at enheden er holdt op med at lytte, sendes ikke over internettet til enhedsudbyderen og forbliver derfor privat.

✅ Tænk på andre situationer, hvor privatliv er vigtigt, så det ville være bedre at behandle data lokalt på kanten i stedet for i skyen. Et tip: Tænk på IoT-enheder med kameraer eller andre billedbehandlingsenheder.

### IoT-sikkerhed

Ved enhver internetforbindelse er sikkerhed en vigtig overvejelse. Der findes en gammel vittighed om, at 'S'et i IoT står for sikkerhed' – der er ikke noget 'S' i IoT, hvilket antyder, at det ikke er sikkert.

IoT-enheder opretter forbindelse til en cloudtjeneste og er derfor kun lige så sikre som den cloudtjeneste. Hvis din cloudtjeneste tillader enhver enhed at oprette forbindelse, kan der sendes ondsindede data, eller der kan finde virusangreb sted. Det kan få meget reelle konsekvenser, fordi IoT-enheder interagerer med og styrer andre enheder. For eksempel [Stuxnet-ormen](https://wikipedia.org/wiki/Stuxnet) manipulerede ventiler i centrifuger for at beskadige dem. Hackere har også udnyttet [dårlig sikkerhed til at få adgang til babyalarmer](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) og andre overvågningsenheder i hjemmet.

> 💁 Nogle gange kører IoT-enheder og edge-enheder på et netværk, der er helt isoleret fra internettet, for at holde dataene private og sikre. Dette kaldes [luftgab](https://wikipedia.org/wiki/Air_gap_(networking)).

## Et dybere dyk ned i mikrokontrollere

I den sidste lektion introducerede vi mikrokontrollere. Lad os nu se nærmere på dem.

### CPU

CPU'en er mikrokontrollerens 'hjerne'. Det er processoren, der kører din kode og kan sende data til og modtage data fra alle tilsluttede enheder. CPU'er kan indeholde én eller flere kerner – i bund og grund én eller flere CPU'er, der kan arbejde sammen om at køre din kode.

CPU'er er afhængige af et ur, der tikker mange millioner eller milliarder gange i sekundet. Hvert tick, eller hver cyklus, synkroniserer de handlinger, som CPU'en kan udføre. Ved hvert tick kan CPU'en udføre en instruktion fra et program, f.eks. hente data fra en ekstern enhed eller udføre en matematisk beregning. Denne regelmæssige cyklus gør det muligt at fuldføre alle handlinger, før den næste instruktion behandles.

Jo hurtigere urcyklussen er, desto flere instruktioner kan behandles hvert sekund, og dermed er CPU'en hurtigere. CPU-hastigheder måles i [hertz (Hz)](https://wikipedia.org/wiki/Hertz), en standardenhed, hvor 1 Hz betyder én cyklus eller ét urtick i sekundet.

> 🎓 CPU-hastigheder angives ofte i MHz eller GHz. 1 MHz er 1 million Hz, og 1 GHz er 1 milliard Hz.

> 💁 CPU'er udfører programmer ved hjælp af [hent-afkod-udfør-cyklussen](https://wikipedia.org/wiki/Instruction_cycle). Ved hvert urtick henter CPU'en den næste instruktion fra hukommelsen, afkoder den og udfører den, f.eks. ved hjælp af en aritmetisk-logisk enhed (ALU) til at lægge 2 tal sammen. Nogle instruktioner kræver flere ticks, så den næste cyklus starter ved det næste tick, efter at instruktionen er fuldført.

![Hent-afkod-udfør-cyklusserne viser, hvordan en instruktion hentes fra programmet, der er gemt i RAM, og derefter afkodes og udføres på en CPU](../../../../../translated_images/da/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontrollere har meget lavere urhastigheder end stationære eller bærbare computere og endda de fleste smartphones. Wio Terminal har for eksempel en CPU, der kører ved 120 MHz eller 120.000.000 cyklusser i sekundet.

✅ En gennemsnitlig pc eller Mac har en CPU med flere kerner, der kører ved flere gigahertz, hvilket betyder, at uret tikker milliarder af gange i sekundet. Undersøg din computers urhastighed, og sammenlign, hvor mange gange hurtigere den er end Wio Terminal.

Hver urcyklus bruger strøm og genererer varme. Jo hurtigere tickene er, desto mere strøm bruges der, og desto mere varme genereres. Pc'er har køleplader og blæsere til at fjerne varme; uden dem ville de overophede og lukke ned i løbet af få sekunder. Mikrokontrollere har ofte ingen af delene, fordi de kører meget køligere og derfor meget langsommere. Pc'er kører på strøm fra elnettet eller store batterier i nogle få timer, mens mikrokontrollere kan køre i dagevis, månedsvis eller endda årevis på små batterier. Mikrokontrollere kan også have kerner, der kører ved forskellige hastigheder, og skifte til langsommere kerner med lavt strømforbrug, når belastningen på CPU'en er lav, for at reducere strømforbruget.

> 💁 Nogle pc'er og Mac-computere tager samme blanding af hurtige kerner med højt strømforbrug og langsommere kerner med lavt strømforbrug i brug og skifter mellem dem for at spare på batteriet. M1-chippen i de nyeste Apple-bærbare computere kan for eksempel skifte mellem 4 ydeevnekerner og 4 effektivitetskerner for at optimere batteritiden eller hastigheden afhængigt af den opgave, der udføres.

✅ Lav lidt research: Læs om CPU'er i [Wikipedia-artiklen om CPU'er](https://wikipedia.org/wiki/Central_processing_unit)

#### Opgave

Undersøg Wio Terminal.

Hvis du bruger en Wio Terminal til disse lektioner, kan du prøve at finde CPU'en. Find afsnittet *Hardware Overview* på [Wio Terminals produktside](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) et billede af de indvendige dele, og prøv at finde CPU'en gennem det gennemsigtige plastvindue på bagsiden.

### Hukommelse

Mikrokontrollere har som regel to typer hukommelse – programhukommelse og RAM (RAM).

Programhukommelse er ikke-flygtig, hvilket betyder, at det, der skrives til den, bevares, når enheden ikke får strøm. Det er denne hukommelse, der lagrer din programkode.

RAM er den hukommelse, programmet bruger, når det kører. Den indeholder variabler, der er allokeret af programmet, og data indsamlet fra perifere enheder. RAM er flygtig; når strømmen afbrydes, går indholdet tabt, og programmet nulstilles i praksis.

> 🎓 Programhukommelsen gemmer din kode og bevarer den, når der ikke er strøm.

> 🎓 RAM bruges til at køre dit program og nulstilles, når der ikke er strøm.

Ligesom CPU'en er hukommelsen i en mikrokontroller mange størrelsesordener mindre end i en pc eller Mac. En typisk pc har måske 8 gigabyte (GB) RAM, eller 8.000.000.000 byte, hvor hver byte har plads til et enkelt bogstav eller et tal fra 0 til 255. En mikrokontroller har kun kilobyte (KB) RAM, hvor en kilobyte er 1.000 byte. Wio Terminal, som blev nævnt ovenfor, har 192 KB RAM, eller 192.000 byte – mere end 40.000 gange mindre end en gennemsnitlig pc!

Diagrammet nedenfor viser den relative størrelsesforskel mellem 192 KB og 8 GB – den lille prik i midten repræsenterer 192 KB.

![En sammenligning mellem 192 KB og 8 GB – mere end 40.000 gange større](../../../../../translated_images/da/ram-comparison.6beb73541b42ac6f.webp)

Programlageret er også mindre end i en pc. En typisk pc har måske en harddisk på 500 GB til programmer, mens en mikrokontroller måske kun har kilobyte eller nogle få megabyte (MB) lagerplads (1 MB er 1.000 KB eller 1.000.000 byte). Wio Terminal har 4 MB programlager.

✅ Undersøg lidt: Hvor meget RAM og lagerplads har den computer, du bruger til at læse dette? Hvordan er det sammenlignet med en mikrokontroller?

### Input/Output

Mikrokontrollere har brug for input- og output (I/O) forbindelser til at læse data fra sensorer og sende styresignaler til aktuatorer. De har normalt en række generelle input/output (GPIO) ben. Disse ben kan konfigureres i software som input (det vil sige, at de modtager et signal)eller output (de sender et signal).

🧠⬅️ Inputben bruges til at aflæse værdier fra sensorer

🧠➡️ Outputben sender instruktioner til aktuatorer

✅ Du lærer mere om dette i en senere lektion.

#### Opgave

Undersøg Wio Terminal.

Hvis du bruger en Wio Terminal til disse lektioner, skal du finde GPIO-benene. Find afsnittet *Benlayoutdiagram* på [produktsiden for Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) for at finde ud af, hvilke ben der er hvilke. Wio Terminal leveres med et klistermærke, som du kan sætte på bagsiden for at vise bennumrene, så sæt det på nu, hvis du ikke allerede har gjort det.

### Fysisk størrelse

Mikrokontrollere er typisk små. Den mindste, en [Freescale Kinetis KL03 MCU, er lille nok til at passe i fordybningen på en golfbold](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Alene CPU'en i en pc kan måle 40 mm x 40 mm, og det er uden køleplader og blæsere, der skal til for at sikre, at CPU'en kan køre i mere end et par sekunder uden at blive overophedet. Det er væsentligt større end en hel mikrokontroller. Wio Terminal-udviklingssættet med en mikrokontroller, kabinet, skærm og en række forbindelser og komponenter er ikke meget større end en bar Intel i9 CPU og er væsentligt mindre end CPU'en med køleplade og blæser!

| Enhed                          | Størrelse                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| Intel i9 CPU, køleplade og blæser | 136 mm x 145 mm x 103 mm |

### Frameworks og operativsystemer

På grund af deres lave hastighed og lille hukommelse kører mikrokontrollere ikke et operativsystem (OS) i ordets betydning fra stationære computere. Det operativsystem, der får din computer til at køre (Windows, Linux eller macOS) kræver meget hukommelse og regnekraft til opgaver, som er helt unødvendige for en mikrokontroller. Husk, at mikrokontrollere normalt programmeres til at udføre en eller flere meget specifikke opgaver, i modsætning til en computer til generelle formål som en pc eller Mac, der skal kunne understøtte en brugergrænseflade, afspille musik eller film, levere værktøjer til at skrive dokumenter eller kode, spille spil eller gå på internettet.

Hvis du vil programmere en mikrokontroller uden et OS, skal du bruge værktøjer, der gør det muligt at bygge din kode, så mikrokontrolleren kan køre den, ved hjælp af API'er, der kan kommunikere med eksterne enheder. Alle mikrokontrollere er forskellige, så producenterne understøtter normalt standardframeworks, der gør det muligt at følge en standardopskrift til at bygge din kode og få den til at køre på enhver mikrokontroller, der understøtter det pågældende framework.

Du kan programmere mikrokontrollere med et OS – ofte kaldet et realtidsoperativsystem (RTOS), da disse er udviklet til at håndtere afsendelse og modtagelse af data til og fra eksterne enheder i realtid. Disse operativsystemer er meget lette og indeholder funktioner som:

* Multitrådning, så din kode kan køre mere end én kodeblok på samme tid, enten på flere kerner eller ved at skiftes på én kerne
* Netværk, så der kan kommunikeres sikkert over internettet
* Grafisk brugergrænseflade (GUI) komponenter til at opbygge brugergrænseflader (UI) på enheder med skærme.

✅ Læs om nogle forskellige RTOS'er: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino-logoet](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) er sandsynligvis det mest populære framework til mikrokontrollere, især blandt studerende, hobbyfolk og gør-det-selv-entusiaster. Arduino er en open source-elektronikplatform, der kombinerer software og hardware. Du kan købe Arduino-kompatible kort direkte fra Arduino eller fra andre producenter og derefter skrive kode med Arduino-frameworket.

Arduino-kort programmeres i C eller C++. Med C/C++ kan din kode kompileres til en meget lille størrelse og køre hurtigt, hvilket er nødvendigt på en enhed med begrænsede ressourcer som en mikrokontroller. Kernen i et Arduino-program kaldes en sketch og består af C/C++-kode med 2 funktioner – `setup` og `loop`. Når kortet starter, kører Arduino-frameworkets kode `setup` funktionen én gang, hvorefter den kører `loop` funktionen igen og igen, kontinuerligt, indtil strømmen slukkes.

Du skriver din opsætningskode i `setup` funktionen, for eksempel til at oprette forbindelse til WiFi og cloudtjenester eller initialisere ben til input og output. Din loop-kode indeholder derefter behandlingskode, for eksempel til at aflæse en sensor og sende værdien til skyen. Normalt indsætter du en forsinkelse i hver løkke. Hvis du for eksempel kun vil sende sensordata hvert 10. sekund, tilføjer du en forsinkelse på 10 sekunder til sidst i løkken, så mikrokontrolleren kan gå i dvale og spare strøm. Derefter kører løkken igen, når der er gået 10 sekunder.

![En Arduino-sketch, der først kører setup og derefter kører loop gentagne gange](../../../../../translated_images/da/arduino-sketch.79590cb837ff7a7c.webp)

✅ Denne programarkitektur kaldes en *hændelsesløkke* eller *meddelelsesløkke*. Mange programmer bruger dette i baggrunden, og det er standarden for de fleste programmer til stationære computere, der kører på operativsystemer som Windows, macOS eller Linux. Den `loop` lytter efter meddelelser fra brugergrænsefladens komponenter, f.eks. knapper, eller enheder som tastaturet, og reagerer på dem. Du kan læse mere i denne [artikel om hændelsesløkken](https://wikipedia.org/wiki/Event_loop).

Arduino leverer standardbiblioteker til at arbejde med mikrokontrollere og I/O-ben, med forskellige implementeringer i baggrunden, så de kan køre på forskellige mikrokontrollere. For eksempel [`delay` funktionen](https://www.arduino.cc/reference/en/language/functions/time/delay/) sætter programmet på pause i et bestemt tidsrum, [`digitalRead` funktionen](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) aflæser en værdi på `HIGH` eller `LOW` fra det angivne ben, uanset hvilket kort koden køres på. Disse standardbiblioteker betyder, at Arduino-kode, der er skrevet til ét kort, kan kompileres igen til et hvilket som helst andet Arduino-kort og køre dér, forudsat at benene er de samme, og kortene understøtter de samme funktioner.

Der findes et stort økosystem af Arduino-biblioteker fra tredjeparter, som giver dig mulighed for at føje ekstra funktioner til dine Arduino-projekter, f.eks. brug af sensorer og aktuatorer eller forbindelse til IoT-tjenester i skyen.

##### Opgave

Undersøg Wio Terminal.

Hvis du bruger en Wio Terminal til disse lektioner, skal du læse den kode, du skrev i den forrige lektion, igen. Find `setup` og `loop` funktionen. Hold øje med det serielle output for at se, at loop-funktionen kaldes gentagne gange. Prøv at tilføje kode til `setup` funktionen for at skrive til den serielle port, og se, at denne kode kun kaldes én gang, hver gang du genstarter. Prøv at genstarte enheden med afbryderen på siden for at se, at funktionen kaldes, hver gang enheden genstarter.

## Dyk dybere ned i enkeltkortcomputere

I den forrige lektion introducerede vi enkeltkortcomputere. Lad os nu se nærmere på dem.

### Raspberry Pi

![Raspberry Pi-logoet](../../../../../translated_images/da/raspberry-pi-logo.4efaa16605cee054.webp)

Stiftelsen [Raspberry Pi Foundation](https://www.raspberrypi.org) er en velgørenhedsorganisation fra Storbritannien, der blev grundlagt i 2009 for at fremme studiet af datalogi, især på skoleniveau. Som en del af denne mission udviklede de en enkeltkortcomputer, kaldet Raspberry Pi. Raspberry Pi fås i øjeblikket i 3 varianter – en version i fuld størrelse, den mindre Pi Zero og et computermodul, der kan bygges ind i din færdige IoT-enhed.

![En Raspberry Pi 4](../../../../../translated_images/da/raspberry-pi-4.fd4590d308c3d456.webp)

Den nyeste version af Raspberry Pi i fuld størrelse er Raspberry Pi 4B. Den har en quad-core (4-kernet) CPU, der kører ved 1,5 GHz, 2, 4 eller 8 GB RAM, gigabit Ethernet, WiFi, 2 HDMI-porte med understøttelse af 4K-skærme, en lyd- og kompositvideoudgang, USB-porte (2 USB 2.0, 2 USB 3.0), 40 GPIO-ben, et kamerastik til et Raspberry Pi-kameramodul og et SD-kortslot. Alt dette sidder på et kort, der måler 88 mm x 58 mm x 19,5 mm og får strøm fra en 3 A USB-C-strømforsyning. Prisen starter ved US$35, hvilket er meget billigere end en pc eller Mac.

> 💁 Der findes også en Pi400, en alt-i-en-computer med en Pi4 indbygget i et tastatur.

![En Raspberry Pi Zero](../../../../../translated_images/da/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero er meget mindre og bruger mindre strøm. Den har en 1 GHz-CPU med én kerne, 512 MB RAM, WiFi (i Zero W-modellen), en enkelt HDMI-port, en micro-USB-port, 40 GPIO-ben, et kamerastik til et Raspberry Pi-kameramodul og et SD-kortslot. Den måler 65 mm x 30 mm x 5 mm og bruger meget lidt strøm. Zero koster US$5, mens W-versionen med WiFi koster US$10.

> 🎓 CPU'erne i begge disse modeller er ARM-processorer, i modsætning til Intel-/eller AMD x86- eller x64-processorer, som findes i de fleste pc'er og Mac-computere. De minder om de CPU'er, der findes i nogle mikrokontrollere og næsten alle mobiltelefoner, Microsoft Surface X samt de nye Apple Mac-computere med Apple Silicon.

Alle varianter af Raspberry Pi kører en version af Debian Linux, der hedder Raspberry Pi OS. Det fås i en Lite-version uden skrivebordsmiljø, som er perfekt til projekter uden skærm, eller i en fuld version med et komplet skrivebordsmiljø med webbrowser, kontorprogrammer, programmeringsværktøjer og spil. Da operativsystemet er en version af Debian Linux, kan du installere ethvert program eller værktøj, der kører på Debian og er lavet til ARM-processoren i Pi'en.

#### Opgave

Undersøg Raspberry Pi.

Hvis du bruger en Raspberry Pi til disse lektioner, skal du læse om de forskellige hardwarekomponenter på kortet.

* Du kan finde oplysninger om de processorer, der bruges, på [Raspberry Pi's hardwaredokumentationsside](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Læs om den processor, der bruges i den Pi, du benytter.
* Find GPIO-benene. Læs mere om dem i [Raspberry Pi's GPIO-dokumentation](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Brug [vejledningen til brug af GPIO-ben](https://www.raspberrypi.org/documentation/usage/gpio/README.md) til at identificere de forskellige ben på din Pi.

### Programmering af enkeltkortcomputere

Enkeltkortcomputere er komplette computere, der kører et fuldt operativsystem. Det betyder, at der findes et bredt udvalg af programmeringssprog, frameworks og værktøjer, du kan bruge til at programmere dem, i modsætning til mikrokontrollere, som er afhængige af understøttelse i frameworks som Arduino. De fleste programmeringssprog har biblioteker, der kan få adgang til GPIO-benene for at sende og modtage data fra sensorer og aktuatorer.

✅ Hvilke programmeringssprog kender du? Understøttes de på Linux?

Det mest almindelige programmeringssprog til udvikling af IoT-programmer på en Raspberry Pi er Python. Der findes et enormt økosystem af hardware, der er udviklet til Pi, og næsten alt dette omfatter den relevante kode, så det kan bruges som Python-biblioteker. Nogle dele af dette økosystem er baseret på såkaldte 'hats' – de kaldes sådan, fordi de sidder oven på Pi'en som en hat og forbindes via et stort stik til de 40 GPIO-ben. Disse hats giver ekstra funktioner, f.eks. skærme, sensorer, fjernstyrede biler eller adaptere, så du kan tilslutte sensorer med standardiserede kabler

### Brug af enkeltkortcomputere i professionelle IoT-implementeringer

Enkeltkortcomputere bruges til professionelle IoT-implementeringer, ikke kun som udviklersæt. De kan være en effektiv måde at styre hardware på og udføre komplekse opgaver som at køre maskinlæringsmodeller. Der findes for eksempel et [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) som har al kraften fra en Raspberry Pi 4, men i en kompakt og billigere formfaktor uden de fleste porte, og som er designet til at blive installeret i specialbygget hardware.

---

## 🚀 Udfordring

Udfordringen i den sidste lektion var at opremse så mange IoT-enheder, som du kunne, der findes i dit hjem, på din skole eller på din arbejdsplads. Tror du, at hver enhed på listen er bygget omkring mikrokontrollere eller enkeltkortcomputere, eller måske en blanding af begge dele?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Gennemgang og selvstudium

* Læs [Arduinos introduktionsvejledning](https://www.arduino.cc/en/Guide/Introduction) for at få mere at vide om Arduino-platformen.
* Læs [introduktionen til Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) for at lære mere om Raspberry Pi-computere.
* Læs mere om nogle af begreberne og forkortelserne i artiklen [»What the FAQ are CPUs, MPUs, MCUs, and GPUs« i Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Brug disse vejledninger sammen med priserne, der vises, når du følger linkene i [hardwarevejledningen](../../../hardware.md) til at vælge, hvilken hardwareplatform du vil bruge, eller om du hellere vil bruge en virtuel enhed.

## Opgave

[Sammenlign mikrokontrollere og enkeltkortcomputere, og beskriv forskellene mellem dem](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
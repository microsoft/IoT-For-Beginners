# Introduktion til IoT

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-1.2606670fa61ee904.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne lektion blev afholdt som en del af [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen blev afholdt som 2 videoer – en lektion på 1 time og en spørgetime på 1 time, hvor vi gik mere i dybden med dele af lektionen og besvarede spørgsmål.

[![Lektion 1: Introduktion til IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lektion 1: Introduktion til IoT – spørgetime](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Klik på billederne ovenfor for at se videoerne

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introduktion

Denne lektion dækker nogle af de grundlæggende emner inden for tingenes internet og hjælper dig i gang med at konfigurere din hardware.

I denne lektion gennemgår vi:

* [Hvad er tingenes internet?](#what-is-the-internet-of-things)
* [IoT-enheder](#iot-devices)
* [Konfigurer din enhed](#set-up-your-device)
* [Anvendelser af IoT](#applications-of-iot)
* [Eksempler på IoT-enheder, du måske har omkring dig](#examples-of-iot-devices-you-may-have-around-you)

## Hvad er tingenes internet?

Udtrykket »tingenes internet« blev opfundet af [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) i 1999 for at beskrive forbindelsen mellem internettet og den fysiske verden via sensorer. Siden da er udtrykket blevet brugt om enhver enhed, der interagerer med den fysiske verden omkring sig, enten ved at indsamle data fra sensorer eller ved at skabe interaktioner i den virkelige verden via aktuatorer (enheder, der udfører handlinger som at tænde en kontakt eller en LED-lampe), typisk forbundet med andre enheder eller internettet.

> **Sensorer** indsamler oplysninger fra verden, f.eks. målinger af hastighed, temperatur eller placering.
>
> **Aktuatorer** omdanner elektriske signaler til handlinger i den virkelige verden, f.eks. ved at aktivere en kontakt, tænde lys, frembringe lyde eller sende styresignaler til anden hardware, f.eks. for at tænde en stikkontakt.

IoT som teknologiområde omfatter mere end blot enheder – det omfatter også cloudbaserede tjenester, der kan behandle sensordata eller sende anmodninger til aktuatorer, der er tilsluttet IoT-enheder. Det omfatter også enheder, der ikke har eller ikke behøver internetforbindelse, ofte kaldet edge-enheder. Det er enheder, der selv kan behandle og reagere på sensordata, som regel ved hjælp af AI-modeller, der er trænet i skyen.

IoT er et hastigt voksende teknologiområde. Det anslås, at der ved udgangen af 2020 var 30 milliarder IoT-enheder installeret og forbundet til internettet. Frem mod 2025 anslås det, at IoT-enheder vil indsamle næsten 80 zettabyte data eller 80 billioner gigabyte. Det er rigtig mange data!

![En graf, der viser aktive IoT-enheder over tid med en stigende tendens fra under 5 milliarder i 2015 til over 30 milliarder i 2025](../../../../../images/connected-iot-devices.svg)

✅ Undersøg det: Hvor stor en del af de data, som IoT-enheder genererer, bliver faktisk brugt, og hvor meget går til spilde? Hvorfor bliver så mange data ignoreret?

Disse data er nøglen til IoT's succes. For at blive en succesfuld IoT-udvikler skal du forstå, hvilke data du skal indsamle, hvordan du indsamler dem, hvordan du træffer beslutninger på baggrund af dem, og hvordan du bruger disse beslutninger til at interagere med den fysiske verden, hvis det er nødvendigt.

## IoT-enheder

Bogstavet **T** i IoT står for **Things** – enheder, der interagerer med den fysiske verden omkring sig enten ved at indsamle data fra sensorer eller ved at skabe interaktioner i den virkelige verden via aktuatorer.

Enheder til produktions- eller kommerciel brug, f.eks. fitnessarmbånd til forbrugere eller industrielle maskinstyringer, er som regel specialfremstillede. De bruger specialdesignede kredsløbskort og måske endda specialdesignede processorer, der er udviklet til at opfylde behovene for en bestemt opgave, hvad enten det handler om at være lille nok til at sidde på et håndled eller robust nok til at fungere i et fabriksmiljø med høje temperaturer, store belastninger eller kraftige vibrationer.

Som udvikler, der enten er ved at lære om IoT eller skabe en prototype på en enhed, skal du begynde med et udviklersæt. Det er IoT-enheder til generelle formål, der er designet til udviklere, og som ofte har funktioner, man ikke ville finde på en produktionsenhed, f.eks. et sæt eksterne ben til tilslutning af sensorer eller aktuatorer, hardware til fejlfinding eller ekstra ressourcer, der ville medføre unødige omkostninger ved en stor produktionsserie.

Disse udviklersæt falder typisk i to kategorier – mikrokontrollere og enkeltkortscomputere. De introduceres her, og vi går mere i detaljer i næste lektion.

> 💁 Din telefon kan også betragtes som en IoT-enhed til generelle formål med indbyggede sensorer og aktuatorer. Forskellige apps bruger sensorerne og aktuatorerne på forskellige måder sammen med forskellige cloudtjenester. Du kan endda finde nogle IoT-vejledninger, der bruger en telefonapp som IoT-enhed.

### Mikrokontrollere

En mikrokontroller (også kaldet en MCU, en forkortelse for microcontroller unit) er en lille computer, der består af:

🧠 En eller flere centrale processorenheder (CPU'er) – mikrokontrollerens »hjerne«, der kører dit program

💾 Hukommelse (RAM og programhukommelse) – her gemmes dit program, dine data og dine variabler

🔌 Programmerbare ind-/udgangs (I/O) forbindelser – til kommunikation med eksterne eksterne enheder (tilsluttede enheder) såsom sensorer og aktuatorer

Mikrokontrollere er typisk billige computerenheder. Gennemsnitsprisen for dem, der bruges i specialfremstillet hardware, er faldet til omkring US$0,50, og nogle enheder koster helt ned til US$0,03. Udviklersæt kan fås fra så lidt som US$4, og prisen stiger, når du tilføjer flere funktioner. Et [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), et udviklersæt med en mikrokontroller fra [Seeed studios](https://www.seeedstudio.com) med sensorer, aktuatorer, WiFi og en skærm koster omkring US$30.

![En Wio Terminal](../../../../../translated_images/da/wio-terminal.b8299ee16587db9a.webp)

> 💁 Når du søger på internettet efter mikrokontrollere, skal du passe på med at søge efter udtrykket **MCU** da du så får mange resultater om Marvel Cinematic Universe i stedet for mikrokontrollere.

Mikrokontrollere er designet til at blive programmeret til et begrænset antal meget specifikke opgaver i stedet for at være computere til generelle formål som pc'er eller Mac-computere. Bortset fra i helt særlige situationer kan du ikke tilslutte en skærm, et tastatur og en mus og bruge dem til almindelige opgaver.

Udviklersæt med mikrokontrollere leveres normalt med ekstra sensorer og aktuatorer om bord. De fleste kort har en eller flere LED'er, du kan programmere, sammen med andre enheder, f.eks. standardstik til tilføjelse af flere sensorer eller aktuatorer via forskellige producenters økosystemer eller indbyggede sensorer (som regel de mest populære typer, f.eks. temperatursensorer). Nogle mikrokontrollere har indbygget trådløs forbindelse som Bluetooth eller WiFi, eller har ekstra mikrokontrollere på kortet, der giver denne forbindelse.

> 💁 Mikrokontrollere programmeres som regel i C/C++.

### Enkeltkortscomputere

En enkeltkortscomputer er en lille computerenhed, hvor alle elementerne i en komplet computer er samlet på ét lille kort. Det er enheder med specifikationer, der ligger tæt på en stationær eller bærbar pc eller Mac. De kører et fuldt operativsystem, men er små, bruger mindre strøm og er betydeligt billigere.

![En Raspberry Pi 4](../../../../../translated_images/da/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi er en af de mest populære enkeltkortscomputere.

Ligesom en mikrokontroller har en enkeltkortscomputer en CPU, hukommelse og ind-/udgangsben, men den har også ekstra funktioner som en grafikchip, så du kan tilslutte skærme, lydudgange og USB-porte til tastaturer, mus og andre almindelige USB-enheder som webkameraer eller eksterne lagermedier. Programmer gemmes på SD-kort eller harddiske sammen med et operativsystem i stedet for på en hukommelseschip, der er indbygget i kortet.

> 🎓 Du kan betragte en enkeltkortscomputer som en mindre og billigere version af den pc eller Mac, du læser dette på, med tilføjelse af GPIO- (generelle indgangs-/udgangs) ben til interaktion med sensorer og aktuatorer.

Enkeltkortscomputere er fuldt udstyrede computere og kan derfor programmeres i alle sprog. IoT-enheder programmeres typisk i Python.

### Valg af hardware til resten af lektionerne

Alle de efterfølgende lektioner indeholder opgaver, hvor du bruger en IoT-enhed til at interagere med den fysiske verden og kommunikere med skyen. Hver lektion understøtter 3 valg af enhed – Arduino (med en Wio Terminal fra Seeed Studios), eller en enkeltkortscomputer, enten en fysisk enhed (en Raspberry Pi 4) eller en virtuel enkeltkortscomputer, der kører på din pc eller Mac.

Du kan læse om den hardware, der skal bruges til at gennemføre alle opgaverne, i [hardwarevejledningen](../../../hardware.md).

> 💁 Du behøver ikke at købe IoT-hardware for at gennemføre opgaverne. Du kan klare det hele med en virtuel enkeltkortscomputer.

Hvilken hardware du vælger, er op til dig – det afhænger af, hvad du har til rådighed derhjemme eller på din skole, og hvilket programmeringssprog du kender eller planlægger at lære. Begge hardwarevarianter bruger det samme sensorekosystem, så hvis du begynder med den ene, kan du skifte til den anden uden at skulle udskifte det meste af udstyret. Den virtuelle enkeltkortscomputer svarer til at lære på en Raspberry Pi, og det meste af koden kan overføres til Pi'en, hvis du senere får en enhed og sensorer.

### Arduino-udviklersæt

Hvis du er interesseret i at lære at udvikle til mikrokontrollere, kan du gennemføre opgaverne med en Arduino-enhed. Du skal have en grundlæggende forståelse af C/C++-programmering, da lektionerne kun gennemgår kode, der er relevant for Arduino-frameworket, de anvendte sensorer og aktuatorer samt de biblioteker, der kommunikerer med skyen.

Opgaverne bruger [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) med [PlatformIO-udvidelsen til udvikling af mikrokontrollere](https://platformio.org). Du kan også bruge Arduino IDE, hvis du er vant til dette værktøj, da der ikke bliver givet vejledning i det.

### Udviklersæt med enkeltkortscomputer

Hvis du er interesseret i at lære IoT-udvikling med enkeltkortscomputere, kan du gennemføre opgaverne med en Raspberry Pi eller en virtuel enhed, der kører på din pc eller Mac.

Du skal have en grundlæggende forståelse af Python-programmering, da lektionerne kun gennemgår kode, der er relevant for de anvendte sensorer og aktuatorer samt de biblioteker, der kommunikerer med skyen.

> 💁 Hvis du vil lære at programmere i Python, kan du se disse to videoserier:
>
> * [Python for begyndere](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Mere Python for begyndere](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Opgaverne bruger [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Hvis du bruger en Raspberry Pi, kan du enten køre Pi'en med den fulde desktopversion af Raspberry Pi OS og programmere direkte på Pi'en med [Raspberry Pi OS-versionen af VS Code](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), eller køre Pi'en som en headless-enhed og programmere fra din pc eller Mac ved hjælp af VS Code med [Remote SSH-udvidelsen](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , som gør det muligt at oprette forbindelse til din Pi og redigere, fejlfinde og køre kode, som om du arbejdede direkte på den.

Hvis du vælger den virtuelle enhed, programmerer du direkte på din computer. I stedet for at få adgang til sensorer og aktuatorer bruger du et værktøj til at simulere denne hardware, angive de sensorværdier, den leverer, og vise aktuatorernes resultater på skærmen.

## Konfigurer din enhed

Før du kan begynde at programmere din IoT-enhed, skal du foretage en mindre konfiguration. Følg den relevante vejledning nedenfor, afhængigt af hvilken enhed du skal bruge.

> 💁 Hvis du endnu ikke har en enhed, kan du se [hardwarevejledningen](../../../hardware.md) for at få hjælp til at beslutte, hvilken enhed du vil bruge, og hvilken ekstra hardware du skal købe. Du behøver ikke at købe hardware, da alle projekterne kan køres på virtuel hardware.

Disse vejledninger indeholder links til tredjepartswebsteder fra producenterne af den hardware eller de værktøjer, du skal bruge. Det sikrer, at du altid følger de nyeste vejledninger til de forskellige værktøjer og den forskellige hardware.

Følg den relevante vejledning for at konfigurere din enhed og gennemføre et »Hello World«-projekt. Det er det første skridt på vejen til at skabe en IoT-natlampe i løbet af de 4 lektioner i denne introduktionsdel.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Enkeltkortscomputer – Raspberry Pi](pi.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device.md)

✅ Du skal bruge VS Code til både Arduino og enkeltkortscomputere. Hvis du ikke har brugt det før, kan du læse mere på [VS Code-webstedet](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Anvendelser af IoT

IoT dækker over et stort antal anvendelsesområder inden for nogle få brede grupper:

* IoT til forbrugere
* IoT til erhverv
* Industriel IoT
* Infrastruktur-IoT

✅ Lav lidt research: Find ét konkret eksempel for hvert af de nedenstående områder, som ikke er nævnt i teksten.

### IoT til forbrugere

IoT til forbrugere omfatter IoT-enheder, som forbrugerne køber og bruger i hjemmet. Nogle af disse enheder er utroligt nyttige, f.eks. smarthøjttalere, intelligente varmesystemer og robotstøvsugere. Andre er mere tvivlsomme, hvad angår deres nytteværdi, f.eks. stemmestyrede vandhaner, som man så ikke kan slukke for, fordi stemmestyringen ikke kan høre én på grund af lyden af rindende vand.

IoT-enheder til forbrugere gør folk i stand til at udrette mere i deres omgivelser, især de 1 milliard mennesker, der har et handicap. Robotstøvsugere kan give rene gulve til mennesker med bevægelsesproblemer, som ikke selv kan støvsuge. Stemmestyrede ovne gør det muligt for mennesker med begrænset syn eller motorisk kontrol at varme ovnen op alene med stemmen. Sundhedsmonitorer kan gøre det muligt for patienter selv at overvåge kroniske lidelser med hyppigere og mere detaljerede opdateringer om deres tilstand. Disse enheder bliver så udbredte, at selv små børn bruger dem som en del af deres hverdag. For eksempel indstillede elever, der fulgte virtuel undervisning under COVID-pandemien, timere på smarte hjemmeenheder for at holde styr på skolearbejdet eller alarmer, der mindede dem om kommende undervisning.

✅ Hvilke IoT-enheder til forbrugere har du på dig eller i dit hjem?

### IoT i erhvervslivet

IoT i erhvervslivet dækker brugen af IoT på arbejdspladsen. På et kontor kan der være tilstedeværelsessensorer og bevægelsesdetektorer, som styrer belysning og varme, så lys og varme kun er tændt, når der er behov for det, hvilket reducerer omkostninger og CO2-udledning. På en fabrik kan IoT-enheder overvåge sikkerhedsrisici, f.eks. hvis medarbejdere ikke har hjelm på, eller hvis støjniveauet når farlige højder. I detailhandlen kan IoT-enheder måle temperaturen i kølelagre og advare butiksejeren, hvis et køleskab eller en fryser ligger uden for det krævede temperaturområde. De kan også overvåge varer på hylderne og fortælle medarbejderne, hvilke varer der skal fyldes op. Transportbranchen bruger i stigende grad IoT til at overvåge køretøjers placering, registrere kilometertal på vejene med henblik på vejafgifter, holde styr på chaufførers arbejdstid og pauser eller give personalet besked, når et køretøj nærmer sig et depot, så de kan gøre klar til på- eller aflæsning.

✅ Hvilke IoT-enheder til erhvervsbrug har I på din skole eller arbejdsplads?

### Industriel IoT (IIoT)

Industriel IoT, eller IIoT, er brugen af IoT-enheder til at styre og administrere maskiner i stor skala. Det dækker en bred vifte af anvendelsesområder, fra fabrikker til digitalt landbrug.

Fabrikker bruger IoT-enheder på mange forskellige måder. Maskiner kan overvåges med flere sensorer, der måler f.eks. temperatur, vibrationer og rotationshastighed. Disse data kan derefter overvåges, så maskinen kan stoppes, hvis den overskrider bestemte grænseværdier – for eksempel hvis den bliver for varm og derfor slukkes. Dataene kan også indsamles og analyseres over tid med henblik på forudsigende vedligeholdelse. Her undersøger AI-modeller de data, der går forud for et nedbrud, og bruger dem til at forudsige andre nedbrud, før de sker.

Digitalt landbrug er vigtigt, hvis planeten skal kunne brødføde den voksende befolkning, især de 2 milliarder mennesker i 500 millioner husholdninger, der lever af [subsistenslandbrug](https://wikipedia.org/wiki/Subsistence_agriculture). Digitalt landbrug kan spænde fra nogle få sensorer til en pris på et par dollars stykket til enorme kommercielle anlæg. En landmand kan begynde med at overvåge temperaturer og bruge [vækstgraddage](https://wikipedia.org/wiki/Growing_degree-day) til at forudsige, hvornår en afgrøde er klar til høst. De kan forbinde overvågning af jordfugtighed med automatiske vandingssystemer, så planterne får præcis så meget vand, som de har brug for – men ikke mere – og afgrøderne ikke tørrer ud, uden at vand går til spilde. Landmænd går endda skridtet videre og bruger droner, satellitdata og AI til at overvåge afgrødevækst, sygdomme og jordkvalitet på enorme landbrugsarealer.

✅ Hvilke andre IoT-enheder kunne hjælpe landmænd?

### IoT i infrastruktur

IoT i infrastruktur handler om at overvåge og styre den lokale og globale infrastruktur, som mennesker bruger hver dag.

[Smarte byer](https://wikipedia.org/wiki/Smart_city) er byområder, der bruger IoT-enheder til at indsamle data om byen og bruge dem til at forbedre byens drift. Disse byer drives som regel gennem samarbejde mellem lokale myndigheder, akademiske institutioner og lokale virksomheder, og der holdes styr på alt fra transport til parkering og forurening. I København er luftforurening f.eks. vigtig for de lokale beboere, så den måles, og dataene bruges til at vise de reneste ruter til cykling og jogging.

[Smarte elnet](https://wikipedia.org/wiki/Smart_grid) giver mulighed for bedre analyser af elforbruget ved at indsamle forbrugsdata fra de enkelte hjem. Disse data kan bruges til at træffe beslutninger på nationalt niveau, bl.a. om hvor der skal bygges nye kraftværker, og på individuelt niveau ved at give brugerne indsigt i, hvor meget strøm de bruger, hvornår de bruger den, og endda forslag til, hvordan de kan reducere omkostningerne, f.eks. ved at oplade elbiler om natten.

✅ Hvis du kunne tilføje IoT-enheder til at måle hvad som helst dér, hvor du bor, hvad skulle det så være?

## Eksempler på IoT-enheder, du måske har omkring dig

Du ville blive overrasket over, hvor mange IoT-enheder du har omkring dig. Jeg skriver dette hjemmefra, og jeg har følgende enheder forbundet til internettet med smarte funktioner som appstyring, stemmestyring eller mulighed for at sende data til mig via min telefon:

* Flere smarthøjttalere
* Køleskab, opvaskemaskine, ovn og mikrobølgeovn
* Elmåler til solpaneler
* Smartere stikkontakter
* Videodørklokke og overvågningskameraer
* Smart termostat med flere smarte rumfølere
* Garageportåbner
* Underholdningssystemer til hjemmet og stemmestyrede tv'er
* Lys
* Fitness- og sundhedstrackere

Alle disse typer enheder har sensorer og/eller aktuatorer og kommunikerer med internettet. Jeg kan se på min telefon, om garageporten er åben, og bede min smarthøjttaler om at lukke den. Jeg kan endda indstille en timer, så porten lukkes automatisk, hvis den stadig er åben om aftenen. Når det ringer på døren, kan jeg se på min telefon, hvem der står der, uanset hvor i verden jeg befinder mig, og tale med dem via en højttaler og mikrofon, der er indbygget i dørklokken. Jeg kan overvåge mit blodsukker, min puls og mine søvnmønstre og lede efter mønstre i dataene, der kan forbedre mit helbred. Jeg kan styre lyset via skyen og sidde i mørke, når min internetforbindelse går ned.

---

## 🚀 Udfordring

Lav en liste over så mange IoT-enheder, du kan, som findes i dit hjem, på din skole eller på din arbejdsplads – der er måske flere, end du tror!

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Gennemgang og selvstudium

Læs om fordele og fiaskoer ved IoT-projekter for forbrugere. Se efter artikler på nyhedssider om tilfælde, hvor det er gået galt, f.eks. problemer med privatlivets fred, hardwareproblemer eller problemer som følge af manglende forbindelse.

Nogle eksempler:

* Se Twitter-kontoen **[Internet of Sh*t](https://twitter.com/internetofshit)** *(advarsel om groft sprog)* for gode eksempler på fiaskoer med IoT til forbrugere.
* [C|NET – Mit Apple Watch reddede mit liv: 5 personer fortæller deres historier](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [C|NET – ADT-tekniker erkender sig skyldig i at have spioneret på kunders kamerafeeds i årevis](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(advarsel: voyeurisme uden samtykke)*

## Opgave

[Undersøg et IoT-projekt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
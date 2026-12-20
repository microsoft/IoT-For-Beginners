# Et dypdykk i IoT

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-2.324b0580d620c25e.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne leksjonen ble holdt som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Leksjonen ble holdt som to videoer – en leksjon på én time og en kontortime på én time med et dypdykk i deler av leksjonen og svar på spørsmål.

[![Leksjon 2: Et dypdykk i IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Leksjon 2: Et dypdykk i IoT – kontortime](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Klikk på bildene ovenfor for å se videoene

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introduksjon

I denne leksjonen går vi dypere inn i noen av konseptene vi tok for oss i forrige leksjon.

I denne leksjonen skal vi gå gjennom:

* [Komponenter i en IoT-applikasjon](#components-of-an-iot-application)
* [Dypdykk i mikrokontrollere](#deeper-dive-into-microcontrollers)
* [Dypdykk i enkeltkortsdatamaskiner](#deeper-dive-into-single-board-computers)

## Komponenter i en IoT-applikasjon

De to komponentene i en IoT-applikasjon er *Internett* og *tingen*. La oss se nærmere på disse to komponentene.

### Tingen

![En Raspberry Pi 4](../../../../../translated_images/no/raspberry-pi-4.fd4590d308c3d456.webp)

« **tingen** »-delen av IoT viser til en enhet som kan samhandle med den fysiske verden. Disse enhetene er vanligvis små, rimelige datamaskiner som kjører med lav hastighet og bruker lite strøm – for eksempel enkle mikrokontrollere med kilobytevis med RAM (i motsetning til gigabyte i en PC) som kjører på bare noen få hundre megahertz (i motsetning til gigahertz i en PC), men som noen ganger bruker så lite strøm at de kan gå i uker, måneder eller til og med år på batterier.

Disse enhetene samhandler med den fysiske verden, enten ved å bruke sensorer til å samle inn data fra omgivelsene eller ved å styre utganger eller aktuatorer for å gjøre fysiske endringer. En typisk illustrasjon på dette er en smart termostat – en enhet med en temperatursensor, en måte å stille inn ønsket temperatur på, for eksempel en dreieknapp eller berøringsskjerm, og en tilkobling til et varme- eller kjølesystem som kan slås på når temperaturen som måles, er utenfor det ønskede området. Temperatursensoren registrerer at rommet er for kaldt, og en aktuator slår på varmen.

![Et diagram som viser temperatur og en dreieknapp som innganger til en IoT-enhet, og styring av en varmeovn som utgang](../../../../../translated_images/no/basic-thermostat.a923217fd1f37e5a.webp)

Det finnes et stort utvalg av ting som kan fungere som IoT-enheter, fra spesialutviklet maskinvare som registrerer én bestemt ting, til enheter for generell bruk – til og med smarttelefonen din! En smarttelefon kan bruke sensorer til å registrere verden rundt seg og aktuatorer til å samhandle med verden – for eksempel ved å bruke en GPS-sensor til å finne ut hvor du er og en høyttaler til å gi deg veibeskrivelser til et reisemål.

✅ Tenk på andre systemer rundt deg som leser data fra en sensor og bruker dem til å ta beslutninger. Et eksempel kan være termostaten i en stekeovn. Finner du flere?

### Internett

« **Internett** »-siden av en IoT-applikasjon består av applikasjoner som IoT-enheten kan koble seg til for å sende og motta data, samt andre applikasjoner som kan behandle dataene fra IoT-enheten og bidra til å avgjøre hvilke forespørsler som skal sendes til aktuatorene i IoT-enheten.

Et typisk oppsett kan være en eller annen form for skytjeneste som IoT-enheten kobler seg til. Denne skytjenesten håndterer blant annet sikkerhet, mottar meldinger fra IoT-enheten og sender meldinger tilbake til den. Skytjenesten kobles deretter til andre applikasjoner som kan behandle eller lagre sensordata, eller bruke sensordata sammen med data fra andre systemer til å ta beslutninger.

Enheter kobler seg heller ikke alltid direkte til Internett via Wi-Fi eller kablede forbindelser. Noen enheter bruker mesh-nettverk for å kommunisere med hverandre via teknologier som Bluetooth, gjennom en hub-enhet som har Internett-tilkobling.

I eksempelet med en smart termostat kobler termostaten seg til en skytjeneste via Wi-Fi i hjemmet. Den sender temperaturdataene til denne skytjenesten, som deretter skriver dem til en database av et eller annet slag. Dermed kan huseieren sjekke nåværende og tidligere temperaturer ved hjelp av en mobilapp. En annen tjeneste i skyen vet hvilken temperatur huseieren ønsker, og sender meldinger tilbake til IoT-enheten via skytjenesten for å fortelle varmesystemet at det skal slås av eller på.

![Et diagram som viser temperatur og en dreieknapp som innganger til en IoT-enhet, IoT-enheten med toveis kommunikasjon med skyen, som igjen har toveis kommunikasjon med en telefon, og styring av en varmeovn som utgang fra IoT-enheten](../../../../../translated_images/no/mobile-controlled-thermostat.4a994010473d8d6a.webp)

En enda smartere versjon kan bruke KI i skyen sammen med data fra andre sensorer som er koblet til andre IoT-enheter, for eksempel tilstedeværelsessensorer som registrerer hvilke rom som er i bruk, samt data som vær og til og med kalenderen din, for å avgjøre hvordan temperaturen skal stilles inn på en smart måte. Den kan for eksempel slå av varmen hvis den leser i kalenderen din at du er på ferie, eller slå av varmen i bestemte rom ut fra hvilke rom du bruker. Den lærer av dataene og blir stadig mer presis over tid.

![Et diagram som viser flere temperatursensorer og en dreieknapp som innganger til en IoT-enhet, IoT-enheten med toveis kommunikasjon med skyen, som igjen har toveis kommunikasjon med en telefon, en kalender og en værtjeneste, og styring av en varmeovn som utgang fra IoT-enheten](../../../../../translated_images/no/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Hvilke andre data kan bidra til å gjøre en Internett-tilkoblet termostat smartere?

### IoT ved kanten

Selv om I-en i IoT står for Internett, trenger ikke disse enhetene å koble seg til Internett. I noen tilfeller kan enheter koble seg til «kant»-enheter – gateway-enheter som kjører på det lokale nettverket ditt. Dermed kan du behandle data uten å sende en forespørsel over Internett. Dette kan gå raskere når du har mye data eller en treg Internett-tilkobling. Det gjør det mulig å kjøre frakoblet når Internett-tilkobling ikke er mulig, for eksempel på et skip eller i et katastrofeområde under en humanitær krise, og lar deg holde data private. Noen enheter inneholder behandlingskode som er laget ved hjelp av skyverktøy, men som kjøres lokalt for å samle inn data og reagere på dem uten å bruke en Internett-tilkobling til å ta en beslutning.

Et eksempel er en smarthjemenhet som Apple HomePod, Amazon Alexa eller Google Home. Den lytter til stemmen din ved hjelp av KI-modeller som er trent i skyen, men kjøres lokalt på enheten. Disse enhetene «våkner» når et bestemt ord eller en bestemt frase blir sagt, og sender først da talen din over Internett for behandling. Enheten slutter å sende tale når det passer, for eksempel når den registrerer en pause i det du sier. Alt du sier før du vekker enheten med aktiveringsordet, og alt du sier etter at enheten har sluttet å lytte, sendes ikke over Internett til enhetens leverandør og forblir derfor privat.

✅ Tenk på andre situasjoner der personvern er viktig, slik at det er bedre å behandle data lokalt ved kanten enn i skyen. Et hint: Tenk på IoT-enheter med kameraer eller andre bildeenheter.

### IoT-sikkerhet

Sikkerhet er en viktig faktor ved enhver Internett-tilkobling. Det finnes en gammel vits om at S-en i IoT står for Security (sikkerhet) – men IoT har ingen S, noe som antyder at det ikke er sikkert.

IoT-enheter kobler seg til en skytjeneste, og er derfor bare så sikre som den skytjenesten – hvis skytjenesten din lar hvilken som helst enhet koble seg til, kan ondsinnede data sendes, eller virusangrep finne sted. Dette kan få svært reelle konsekvenser, siden IoT-enheter samhandler med og styrer andre enheter. For eksempel [Stuxnet-ormen](https://wikipedia.org/wiki/Stuxnet) manipulerte ventiler i sentrifuger for å skade dem. Hackere har også utnyttet [dårlig sikkerhet for å få tilgang til babymonitorer](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) og andre overvåkingsenheter i hjemmet.

> 💁 Noen ganger kjører IoT-enheter og kantenheter på et nettverk som er fullstendig isolert fra Internett, for å holde dataene private og sikre. Dette kalles [luftgap](https://wikipedia.org/wiki/Air_gap_(networking)).

## Dypdykk i mikrokontrollere

I forrige leksjon introduserte vi mikrokontrollere. La oss nå se nærmere på dem.

### CPU

CPU-en er «hjernen» i mikrokontrolleren. Det er prosessoren som kjører koden din og kan sende data til og motta data fra alle tilkoblede enheter. CPU-er kan ha én eller flere kjerner – i praksis én eller flere CPU-er som kan samarbeide om å kjøre koden din.

CPU-er er avhengige av en klokke som tikker mange millioner eller milliarder ganger i sekundet. Hvert klokkeslag, eller hver syklus, synkroniserer handlingene CPU-en kan utføre. For hvert klokkeslag kan CPU-en utføre en instruksjon fra et program, for eksempel hente data fra en ekstern enhet eller utføre en matematisk beregning. Denne regelmessige syklusen gjør at alle handlinger kan fullføres før neste instruksjon behandles.

Jo raskere klokkesyklusen er, desto flere instruksjoner kan behandles hvert sekund, og desto raskere er dermed CPU-en. CPU-hastigheter måles i [hertz (Hz)](https://wikipedia.org/wiki/Hertz), en standardenhet der 1 Hz betyr én syklus eller ett klokkeslag per sekund.

> 🎓 CPU-hastigheter oppgis ofte i MHz eller GHz. 1 MHz er 1 million Hz, og 1 GHz er 1 milliard Hz.

> 💁 CPU-er utfører programmer ved hjelp av [hent-dekodér-utfør-syklusen](https://wikipedia.org/wiki/Instruction_cycle). For hvert klokkeslag henter CPU-en den neste instruksjonen fra minnet, dekoder den og utfører den, for eksempel ved å bruke en aritmetisk logikkenhet (ALU) til å legge sammen to tall. Noen operasjoner tar flere klokkeslag, så neste syklus starter først ved klokkeslaget etter at instruksjonen er fullført.

![Hent-dekodér-utfør-syklusene viser hvordan instruksjonen hentes fra programmet som er lagret i RAM, og deretter dekodes og utføres av en CPU](../../../../../translated_images/no/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontrollere har mye lavere klokkehastighet enn stasjonære og bærbare datamaskiner, og til og med de fleste smarttelefoner. Wio Terminal har for eksempel en CPU som kjører på 120 MHz, eller 120 000 000 sykluser per sekund.

✅ En gjennomsnittlig PC eller Mac har en CPU med flere kjerner som kjører på flere gigahertz, noe som betyr at klokken tikker milliarder av ganger i sekundet. Undersøk klokkehastigheten til datamaskinen din, og sammenlign hvor mange ganger raskere den er enn Wio Terminal.

Hver klokkesyklus bruker strøm og genererer varme. Jo raskere klokkeslagene kommer, desto mer strøm brukes og desto mer varme genereres. PC-er har kjøleribber og vifter som fjerner varme. Uten dem ville de blitt overopphetet og slått seg av i løpet av sekunder. Mikrokontrollere har ofte ingen av delene, siden de kjøres mye kjøligere og dermed mye langsommere. PC-er bruker strøm fra stikkontakten eller store batterier som varer noen timer, mens mikrokontrollere kan gå i dager, måneder eller til og med år på små batterier. Mikrokontrollere kan også ha kjerner som kjører med ulike hastigheter, og bytte til langsommere kjerner med lavt strømforbruk når belastningen på CPU-en er lav, for å redusere strømforbruket.

> 💁 Noen PC-er og Mac-er tar i bruk den samme blandingen av raske kjerner med høyt strømforbruk og langsommere kjerner med lavt strømforbruk, og bytter mellom dem for å spare batteri. For eksempel kan M1-brikken i de nyeste bærbare Apple-maskinene bytte mellom fire ytelseskjerner og fire effektivitetskjerner for å optimalisere batterilevetiden eller hastigheten, avhengig av oppgaven som kjøres.

✅ Gjør litt research: Les om CPU-er i [Wikipedia-artikkelen om CPU-er](https://wikipedia.org/wiki/Central_processing_unit)

#### Oppgave

Undersøk Wio Terminal.

Hvis du bruker en Wio Terminal i disse leksjonene, kan du prøve å finne CPU-en. Finn delen *Maskinvareoversikt* på [produktsiden for Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) for å se et bilde av innsiden, og prøv å finne CPU-en gjennom det gjennomsiktige plastvinduet på baksiden.

### Minne

Mikrokontrollere har vanligvis to typer minne – programminne og tilfeldig aksessminne (RAM).

Programminnet er ikke-flyktig, noe som betyr at det som skrives til det, blir værende selv når enheten ikke har strøm. Dette minnet lagrer programkoden din.

RAM er minnet programmet bruker til å kjøre, og inneholder variabler som programmet har opprettet, samt data som er samlet inn fra eksterne enheter. RAM er flyktig. Når strømmen går, går innholdet tapt, og programmet tilbakestilles i praksis.

> 🎓 Programminnet lagrer koden din og beholder den når enheten ikke har strøm.

> 🎓 RAM brukes til å kjøre programmet ditt og tømmes når enheten ikke har strøm.

I likhet med CPU-en er minnet på en mikrokontroller flere størrelsesordener mindre enn på en PC eller Mac. En typisk PC kan ha 8 gigabyte (GB) RAM, eller 8 000 000 000 byte, der hver byte har nok plass til å lagre én bokstav eller et tall fra 0 til 255. En mikrokontroller har bare kilobyte (KB) RAM, der én kilobyte er 1 000 byte. Wio Terminal-enheten som ble nevnt ovenfor, har 192 KB RAM, eller 192 000 byte – mer enn 40 000 ganger mindre enn en gjennomsnittlig PC!

Diagrammet nedenfor viser den relative størrelsesforskjellen mellom 192 KB og 8 GB – den lille prikken i midten representerer 192 KB.

![En sammenligning av 192 KB og 8 GB – mer enn 40 000 ganger større](../../../../../translated_images/no/ram-comparison.6beb73541b42ac6f.webp)

Programlagringen er også mindre enn på en PC. En typisk PC kan ha en harddisk på 500 GB til programlagring, mens en mikrokontroller kanskje bare har kilobyte eller noen få megabyte (MB) lagringsplass (1 MB er 1 000 KB, eller 1 000 000 byte). Wio Terminal har 4 MB programlagring.

✅ Gjør litt research: Hvor mye RAM og lagringsplass har datamaskinen du bruker til å lese dette? Hvordan sammenlignes dette med en mikrokontroller?

### Inndata/Utdata

Mikrokontrollere trenger tilkoblinger for inndata og utdata (I/O) for å lese data fra sensorer og sende styresignaler til aktuatorer. De har vanligvis flere generelle inndata-/utdata- (GPIO) pinner. Disse pinnene kan konfigureres i programvaren som inndata (det vil si at de mottar et signal)eller utdata (de sender et signal).

🧠⬅️ Inndatapinner brukes til å lese verdier fra sensorer

🧠➡️ Utdatapinner sender instruksjoner til aktuatorer

✅ Du lærer mer om dette i en senere leksjon.

#### Oppgave

Undersøk Wio Terminal.

Hvis du bruker en Wio Terminal i disse leksjonene, finner du GPIO-pinnene. Finn delen *Pinout-diagram* på [produktsiden for Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) for å finne ut hvilke pinner som er hvilke. Wio Terminal leveres med et klistremerke som du kan feste på baksiden, med pinnenumrene. Fest det nå hvis du ikke allerede har gjort det.

### Fysisk størrelse

Mikrokontrollere er vanligvis små, og den minste, en [Freescale Kinetis KL03 MCU, er liten nok til å få plass i fordypningen på en golfball](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Bare CPU-en i en PC kan måle 40 mm x 40 mm, og det er uten å regne med kjøleribber og vifter som trengs for å hindre at CPU-en overopphetes etter noen sekunder. Den er dermed betydelig større enn en komplett mikrokontroller. Wio Terminal-utviklersettet, med mikrokontroller, kabinett, skjerm og en rekke tilkoblinger og komponenter, er ikke mye større enn en ubeskyttet Intel i9-CPU, og betydelig mindre enn CPU-en med kjøleribbe og vifte!

| Enhet                          | Størrelse                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| Intel i9-CPU, kjøleribbe og vifte | 136 mm x 145 mm x 103 mm |

### Rammeverk og operativsystemer

På grunn av den lave hastigheten og den begrensede minnestørrelsen kjører mikrokontrollere ikke et operativsystem (OS) i vanlig forstand. Operativsystemet som får datamaskinen din til å kjøre (Windows, Linux eller macOS) krever mye minne og prosessorkraft for å utføre oppgaver som er helt unødvendige for en mikrokontroller. Husk at mikrokontrollere vanligvis programmeres til å utføre én eller flere helt spesifikke oppgaver, i motsetning til en datamaskin til generell bruk, som en PC eller Mac, som må støtte et brukergrensesnitt, spille musikk eller filmer, tilby verktøy for å skrive dokumenter eller kode, spille spill eller surfe på Internett.

For å programmere en mikrokontroller uten et OS trenger du verktøy som lar deg bygge koden slik at mikrokontrolleren kan kjøre den, ved hjelp av API-er som kan kommunisere med eksterne enheter. Alle mikrokontrollere er forskjellige, så produsentene støtter vanligvis standardiserte rammeverk. Disse lar deg følge en standard «oppskrift» for å bygge koden og kjøre den på alle mikrokontrollere som støtter rammeverket.

Du kan programmere mikrokontrollere ved hjelp av et OS – ofte kalt et sanntidsoperativsystem (RTOS), siden disse er laget for å håndtere sending av data til og fra eksterne enheter i sanntid. Disse operativsystemene er svært lette og tilbyr funksjoner som:

* Flertråding, som gjør at koden kan kjøre mer enn én kodeblokk samtidig, enten på flere kjerner eller ved å veksle mellom dem på én kjerne
* Nettverkstilkobling for sikker kommunikasjon over Internett
* Grafisk brukergrensesnitt (GUI) komponenter for å bygge brukergrensesnitt (UI) på enheter med skjermer.

✅ Les om noen forskjellige RTOS-er: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino-logoen](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) er trolig det mest populære rammeverket for mikrokontrollere, særlig blant studenter, hobbyister og skapere. Arduino er en åpen elektronikkplattform som kombinerer programvare og maskinvare. Du kan kjøpe Arduino-kompatible kort fra Arduino selv eller fra andre produsenter og deretter skrive kode med Arduino-rammeverket.

Arduino-kort programmeres i C eller C++. C/C++ lar deg kompilere koden til svært liten størrelse og få den til å kjøre raskt, noe som er nødvendig på en enhet med begrensede ressurser, som en mikrokontroller. Kjernen i et Arduino-program kalles en skisse og er C/C++-kode med to funksjoner – `setup` og `loop`. Når kortet starter, kjører Arduino-rammeverkskoden `setup` funksjonen én gang, og deretter kjører den `loop` funksjonen om og om igjen, helt til strømmen slås av.

Du skriver oppstartskoden i `setup` funksjonen, for eksempel for å koble til Wi-Fi og skytjenester eller initialisere pinner for inndata og utdata. Koden i løkken inneholder deretter behandlingskode, for eksempel for å lese fra en sensor og sende verdien til skyen. Vanligvis legger du inn en forsinkelse i hver løkke. Hvis du for eksempel bare vil sende sensordata hvert tiende sekund, legger du inn en forsinkelse på ti sekunder på slutten av løkken, slik at mikrokontrolleren kan gå i hvilemodus og spare strøm. Deretter kjører løkken igjen når det har gått ti sekunder.

![En Arduino-skisse som først kjører setup og deretter kjører loop gjentatte ganger](../../../../../translated_images/no/arduino-sketch.79590cb837ff7a7c.webp)

✅ Denne programarkitekturen kalles en *hendelsesløkke* eller *meldingsløkke*. Mange applikasjoner bruker dette under panseret, og det er standarden for de fleste skrivebordsapplikasjoner som kjører på operativsystemer som Windows, macOS eller Linux. Den `loop` lytter etter meldinger fra brukergrensesnittkomponenter, som knapper, eller enheter som tastaturet, og reagerer på dem. Du kan lese mer i denne [artikkelen om hendelsesløkker](https://wikipedia.org/wiki/Event_loop).

Arduino tilbyr standardbiblioteker for samhandling med mikrokontrollere og I/O-pinnene. Disse har ulike implementasjoner under panseret for å fungere på forskjellige mikrokontrollere. For eksempel vil [`delay` funksjonen](https://www.arduino.cc/reference/en/language/functions/time/delay/) sette programmet på pause i en bestemt tidsperiode, mens [`digitalRead` funksjonen](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) leser en verdi på `HIGH` eller `LOW` fra den angitte pinnen, uansett hvilket kort koden kjøres på. Disse standardbibliotekene gjør at Arduino-kode som er skrevet for ett kort, kan kompileres på nytt for et hvilket som helst annet Arduino-kort og kjøres der, forutsatt at pinnene er de samme og kortene støtter de samme funksjonene.

Det finnes et stort økosystem av Arduino-biblioteker fra tredjeparter som lar deg legge til ekstra funksjoner i Arduino-prosjektene dine, for eksempel bruk av sensorer og aktuatorer eller tilkobling til IoT-tjenester i skyen.

##### Oppgave

Undersøk Wio Terminal.

Hvis du bruker en Wio Terminal i disse leksjonene, les gjennom koden du skrev i forrige leksjon. Finn funksjonene `setup` og `loop` Monitorer seriellutdataene for å se at loop-funksjonen kalles gjentatte ganger. Prøv å legge til kode i funksjonen `setup` som skriver til serieporten, og se at denne koden bare kalles én gang hver gang du starter enheten på nytt. Prøv å starte enheten på nytt med strømbryteren på siden for å se at dette skjer hver gang enheten startes på nytt.

## Dypdykk i enkortsdatamaskiner

I forrige leksjon introduserte vi enkortsdatamaskiner. La oss nå se nærmere på dem.

### Raspberry Pi

![Raspberry Pi-logoen](../../../../../translated_images/no/raspberry-pi-logo.4efaa16605cee054.webp)

The [Raspberry Pi Foundation](https://www.raspberrypi.org) er en britisk veldedig organisasjon som ble grunnlagt i 2009 for å fremme studiet av informatikk, særlig på skolenivå. Som en del av dette oppdraget utviklet de en enkortsdatamaskin kalt Raspberry Pi. Raspberry Pi finnes nå i tre varianter – en versjon i full størrelse, den mindre Pi Zero og en datamodul som kan bygges inn i den ferdige IoT-enheten din.

![En Raspberry Pi 4](../../../../../translated_images/no/raspberry-pi-4.fd4590d308c3d456.webp)

Den nyeste versjonen av Raspberry Pi i full størrelse er Raspberry Pi 4B. Den har en firekjerners (firekjerners) CPU som kjører på 1,5 GHz, 2, 4 eller 8 GB RAM, gigabit Ethernet, Wi-Fi, to HDMI-porter med støtte for 4K-skjermer, en port for lyd- og komposittvideoutgang, USB-porter (2 USB 2.0, 2 USB 3.0), 40 GPIO-pinner, en kameratilkobling for en Raspberry Pi-kameramodul og et SD-kortspor. Alt dette på et kort som måler 88 mm x 58 mm x 19,5 mm og får strøm fra en USB-C-strømforsyning på 3 A. Prisene starter på 35 amerikanske dollar$35, mye billigere enn en PC eller Mac.

> 💁 Det finnes også en Pi400, en alt-i-ett-datamaskin med en Pi4 innebygd i et tastatur.

![En Raspberry Pi Zero](../../../../../translated_images/no/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero er mye mindre og bruker mindre strøm. Den har en enkeltkjernet 1 GHz CPU, 512 MB RAM, Wi-Fi (i Zero W-modellen), én HDMI-port, en micro-USB-port, 40 GPIO-pinner, en kameratilkobling for en Raspberry Pi-kameramodul og et SD-kortspor. Den måler 65 mm x 30 mm x 5 mm og bruker svært lite strøm. Zero koster 5 amerikanske dollar$5, mens W-versjonen med Wi-Fi koster$10.

> 🎓 CPU-ene i begge disse enhetene er ARM-prosessorer, i motsetning til Intel/AMD x86- eller x64-prosessorene som finnes i de fleste PC-er og Mac-er. Disse ligner CPU-ene i noen mikrokontrollere, samt i nesten alle mobiltelefoner, Microsoft Surface X og de nye Apple Mac-ene med Apple Silicon.

Alle variantene av Raspberry Pi kjører en versjon av Debian Linux som kalles Raspberry Pi OS. Den finnes som en Lite-versjon uten skrivebordsmiljø, perfekt for «headless»-prosjekter der du ikke trenger en skjerm, eller en fullversjon med et komplett skrivebordsmiljø med nettleser, kontorprogrammer, kodeverktøy og spill. Siden operativsystemet er en versjon av Debian Linux, kan du installere alle programmer og verktøy som kjører på Debian og er laget for ARM-prosessoren i Pi-en.

#### Oppgave

Undersøk Raspberry Pi.

Hvis du bruker en Raspberry Pi i disse leksjonene, kan du lese om de ulike maskinvarekomponentene på kortet.

* Du finner informasjon om prosessorene som brukes på [Raspberry Pi-siden med maskinvaredokumentasjon](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Les om prosessoren i Pi-en du bruker.
* Finn GPIO-pinnene. Les mer om dem i [Raspberry Pi-dokumentasjonen for GPIO](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Bruk [veiledningen for bruk av GPIO-pinner](https://www.raspberrypi.org/documentation/usage/gpio/README.md) for å identifisere de ulike pinnene på Pi-en din.

### Programmering av enkortsdatamaskiner

Enkortsdatamaskiner er komplette datamaskiner som kjører et fullverdig operativsystem. Det betyr at du kan bruke et stort utvalg programmeringsspråk, rammeverk og verktøy til å programmere dem, i motsetning til mikrokontrollere, som er avhengige av støtte fra rammeverk som Arduino. De fleste programmeringsspråk har biblioteker som gir tilgang til GPIO-pinnene, slik at du kan sende og motta data fra sensorer og aktuatorer.

✅ Hvilke programmeringsspråk kjenner du til? Støttes de på Linux?

Det vanligste programmeringsspråket for å lage IoT-applikasjoner på en Raspberry Pi er Python. Det finnes et enormt utvalg maskinvare som er laget for Pi, og nesten alt dette inkluderer koden som trengs for å bruke maskinvaren som Python-biblioteker. Noen av disse maskinvareøkosystemene er basert på «hatter» – de kalles det fordi de sitter oppå Pi-en som en hatt og kobles til en stor kontakt for de 40 GPIO-pinnene. Disse hattene gir ekstra funksjoner, som skjermer, sensorer, fjernstyrte biler eller adaptere som gjør det mulig å koble til sensorer med standardiserte kabler

### Bruk av enkortsdatamaskiner i profesjonelle IoT-installasjoner

Enkeltkortdatamaskiner brukes i profesjonelle IoT-installasjoner, ikke bare som utviklersett. De kan være en kraftig løsning for å styre maskinvare og kjøre komplekse oppgaver, for eksempel maskinlæringsmodeller. For eksempel finnes det en [Raspberry Pi 4 Compute Module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) som har all kraften til en Raspberry Pi 4, men i en kompakt og rimeligere formfaktor uten de fleste portene, og som er laget for å bygges inn i spesialtilpasset maskinvare.

---

## 🚀 Utfordring

Utfordringen i forrige leksjon var å føre opp så mange IoT-enheter som mulig som finnes hjemme, på skolen eller på arbeidsplassen din. For hver enhet på denne listen, tror du at den er bygget rundt en mikrokontroller eller en enkeltkortdatamaskin, eller kanskje en blanding av begge?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Repetisjon og selvstudium

* Les [Arduinos introduksjonsveiledning](https://www.arduino.cc/en/Guide/Introduction) for å forstå mer om Arduino-plattformen.
* Les [introduksjonen til Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) for å lære mer om Raspberry Pi-enheter.
* Lær mer om noen av begrepene og forkortelsene i artikkelen [Hva i all verden er CPU-er, MPU-er, MCU-er og GPU-er? i Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Bruk disse veiledningene, sammen med kostnadene som vises når du følger lenkene i [maskinvareveiledningen](../../../hardware.md) for å avgjøre hvilken maskinvareplattform du vil bruke, eller om du heller vil bruke en virtuell enhet.

## Oppgave

[Sammenlign og sett opp mikrokontrollere og enkeltkortdatamaskiner](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
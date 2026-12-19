# Introduksjon til IoT

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-1.2606670fa61ee904.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne leksjonen ble holdt som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Leksjonen ble holdt som to videoer – en leksjon på én time og en kontortime på én time, der vi gikk dypere inn på deler av leksjonen og svarte på spørsmål.

[![Leksjon 1: Introduksjon til IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Leksjon 1: Introduksjon til IoT – kontortime](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Klikk på bildene ovenfor for å se videoene

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introduksjon

Denne leksjonen tar for seg noen innledende emner om tingenes internett og hjelper deg med å komme i gang med å sette opp maskinvaren din.

I denne leksjonen skal vi gå gjennom:

* [Hva er «tingenes internett»?](#what-is-the-internet-of-things)
* [IoT-enheter](#iot-devices)
* [Sett opp enheten din](#set-up-your-device)
* [Bruksområder for IoT](#applications-of-iot)
* [Eksempler på IoT-enheter du kanskje har rundt deg](#examples-of-iot-devices-you-may-have-around-you)

## Hva er «tingenes internett»?

Begrepet «tingenes internett» ble lansert av [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) i 1999, for å beskrive hvordan internett kunne kobles til den fysiske verden ved hjelp av sensorer. Siden den gang har begrepet blitt brukt om alle enheter som samhandler med den fysiske verden rundt seg, enten ved å samle inn data fra sensorer eller ved å påvirke den virkelige verden gjennom aktuatorer (enheter som gjør noe, for eksempel slår på en bryter eller tenner en LED), vanligvis koblet til andre enheter eller internett.

> **Sensorer** samler inn informasjon fra omgivelsene, for eksempel målinger av hastighet, temperatur eller posisjon.
>
> **Aktuatorer** omdanner elektriske signaler til handlinger i den virkelige verden, for eksempel ved å aktivere en bryter, slå på lys, lage lyder eller sende styresignaler til annen maskinvare, for eksempel for å slå på en stikkontakt.

IoT som teknologiområde handler om mer enn bare enheter – det omfatter skybaserte tjenester som kan behandle sensordata eller sende forespørsler til aktuatorer som er koblet til IoT-enheter. Det omfatter også enheter som ikke har eller ikke trenger internettilkobling, ofte kalt edge-enheter. Dette er enheter som kan behandle sensordata og reagere på dem selv, vanligvis ved hjelp av KI-modeller som er trent i skyen.

IoT er et raskt voksende teknologiområde. Det anslås at 30 milliarder IoT-enheter var satt i drift og koblet til internett innen utgangen av 2020. Ser vi fremover, anslås det at IoT-enheter innen 2025 vil samle inn nesten 80 zettabyte data, eller 80 billioner gigabyte. Det er mye data!

![En graf som viser antallet aktive IoT-enheter over tid, med en økende trend fra under 5 milliarder i 2015 til over 30 milliarder i 2025](../../../../../images/connected-iot-devices.svg)

✅ Gjør litt research: Hvor mye av dataene som genereres av IoT-enheter, blir faktisk brukt, og hvor mye går til spille? Hvorfor blir så mye data ignorert?

Disse dataene er nøkkelen til IoTs suksess. For å lykkes som IoT-utvikler må du forstå hvilke data du trenger å samle inn, hvordan du samler dem inn, hvordan du tar beslutninger basert på dem, og hvordan du bruker beslutningene til å påvirke den fysiske verden ved behov.

## IoT-enheter

Bokstaven **T** i IoT står for **ting** – enheter som samhandler med den fysiske verden rundt seg, enten ved å samle inn data fra sensorer eller ved å påvirke den virkelige verden gjennom aktuatorer.

Enheter for produksjon eller kommersiell bruk, for eksempel aktivitetsmålere for forbrukere eller industrielle maskinstyringer, er vanligvis spesiallaget. De bruker spesiallagde kretskort, kanskje til og med spesiallagde prosessorer, som er utformet for å dekke behovene til en bestemt oppgave – enten det er å være liten nok til å passe på håndleddet eller robust nok til å fungere i et fabrikklokale med høy temperatur, høyt trykk eller sterke vibrasjoner.

Som utvikler som enten lærer om IoT eller lager en prototyp på en enhet, må du begynne med et utviklersett. Dette er IoT-enheter til allmenn bruk som er laget for utviklere, ofte med funksjoner man ikke finner på produksjonsenheter, for eksempel et sett med eksterne pinner for tilkobling av sensorer eller aktuatorer, maskinvare for feilsøking eller ekstra ressurser som ville medført unødvendige kostnader ved storskala produksjon.

Disse utviklersettene deles vanligvis inn i to kategorier – mikrokontrollere og enkortsdatamaskiner. De blir introdusert her, og vi går nærmere inn på dem i neste leksjon.

> 💁 Telefonen din kan også regnes som en IoT-enhet til allmenn bruk, med innebygde sensorer og aktuatorer. Ulike apper bruker sensorene og aktuatorene på forskjellige måter sammen med ulike skytjenester. Du kan også finne noen IoT-veiledninger som bruker en telefonapp som IoT-enhet.

### Mikrokontrollere

En mikrokontroller (også kalt en MCU, forkortelse for microcontroller unit) er en liten datamaskin som består av:

🧠 Én eller flere sentrale prosessorenheter (CPU-er) – «hjernen» i mikrokontrolleren som kjører programmet ditt

💾 Minne (RAM og programminne) – der programmet, dataene og variablene dine lagres

🔌 Programmerbare inn-/utganger (I/O) tilkoblinger – for kommunikasjon med eksternt tilleggsutstyr (tilkoblede enheter) som sensorer og aktuatorer

Mikrokontrollere er vanligvis rimelige dataenheter. Gjennomsnittsprisen på dem som brukes i spesiallaget maskinvare, har sunket til rundt US$0,50, og enkelte enheter koster så lite som US$4, og kostnadene øker etter hvert som du legger til flere funksjoner.$Utviklersett kan koste så lite som US [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), et utviklersett for mikrokontrollere fra [Seeed studios](https://www.seeedstudio.com) som har sensorer, aktuatorer, Wi-Fi og en skjerm, koster rundt US$30.

![En Wio Terminal](../../../../../translated_images/no/wio-terminal.b8299ee16587db9a.webp)

> 💁 Når du søker på internett etter mikrokontrollere, bør du være forsiktig med å søke etter begrepet **MCU** fordi du da får mange treff om Marvel Cinematic Universe i stedet for mikrokontrollere.

Mikrokontrollere er laget for å programmeres til å utføre et begrenset antall helt bestemte oppgaver, og ikke for å være datamaskiner til allmenn bruk som PC-er eller Mac-er. Med unntak av helt spesielle tilfeller kan du ikke koble til en skjerm, et tastatur og en mus og bruke dem til generelle oppgaver.

Utviklersett for mikrokontrollere leveres vanligvis med ekstra sensorer og aktuatorer om bord. De fleste kort har én eller flere LED-er som du kan programmere, samt annet utstyr, for eksempel standardkontakter for tilkobling av flere sensorer eller aktuatorer ved hjelp av ulike produsenters økosystemer, eller innebygde sensorer (vanligvis de mest populære, som temperatursensorer). Noen mikrokontrollere har innebygd trådløs tilkobling som Bluetooth eller Wi-Fi, eller har ekstra mikrokontrollere på kortet for å legge til slik tilkobling.

> 💁 Mikrokontrollere programmeres vanligvis i C/C++.

### Enkortsdatamaskiner

En enkortsdatamaskin er en liten dataenhet der alle delene av en komplett datamaskin er samlet på ett lite kort. Spesifikasjonene til disse enhetene ligner på dem til en stasjonær eller bærbar PC eller Mac. De kjører et fullverdig operativsystem, men er små, bruker mindre strøm og er betydelig rimeligere.

![En Raspberry Pi 4](../../../../../translated_images/no/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi er en av de mest populære enkortsdatamaskinene.

I likhet med en mikrokontroller har en enkortsdatamaskin en CPU, minne og inn-/og utgangspinner, men den har også flere funksjoner, som en grafikkbrikke som gjør det mulig å koble til skjermer, lydutganger og USB-porter for tilkobling av tastaturer, mus og andre standard USB-enheter, som webkameraer eller ekstern lagring. Programmer lagres på SD-kort eller harddisker sammen med et operativsystem, i stedet for på en minnebrikke som er innebygd i kortet.

> 🎓 Du kan tenke på en enkortsdatamaskin som en mindre og rimeligere versjon av PC-en eller Mac-en du leser dette på, med GPIO-pinner i tillegg (generelle inngangs-/utgangs-) pinner for kommunikasjon med sensorer og aktuatorer.

Enkortsdatamaskiner er fullverdige datamaskiner og kan derfor programmeres i alle språk. IoT-enheter programmeres vanligvis i Python.

### Valg av maskinvare for resten av leksjonene

Alle de påfølgende leksjonene inneholder oppgaver der du bruker en IoT-enhet til å samhandle med den fysiske verden og kommunisere med skyen. Hver leksjon støtter tre valg av enhet – Arduino (med en Seeed Studios Wio Terminal), eller en enkortsdatamaskin, enten en fysisk enhet (en Raspberry Pi 4) eller en virtuell enkortsdatamaskin som kjører på PC-en eller Mac-en din.

Du kan lese om maskinvaren du trenger for å fullføre alle oppgavene, i [maskinvareveiledningen](../../../hardware.md).

> 💁 Du trenger ikke å kjøpe IoT-maskinvare for å fullføre oppgavene. Du kan gjøre alt ved hjelp av en virtuell enkortsdatamaskin.

Hvilken maskinvare du velger, er opp til deg – det kommer an på hva du har tilgjengelig hjemme eller på skolen, og hvilket programmeringsspråk du kan eller planlegger å lære. Begge maskinvarevariantene bruker det samme økosystemet av sensorer, så hvis du begynner med den ene, kan du bytte til den andre uten å måtte erstatte det meste av utstyret. Den virtuelle enkortsdatamaskinen tilsvarer det å lære på en Raspberry Pi, og mesteparten av koden kan overføres til en Pi hvis du senere skaffer deg en enhet og sensorer.

### Utviklersett for Arduino

Hvis du er interessert i å lære om utvikling for mikrokontrollere, kan du gjøre oppgavene med en Arduino-enhet. Du trenger grunnleggende kunnskaper i C/og C++-programmering, siden leksjonene bare lærer bort kode som er relevant for Arduino-rammeverket, sensorene og aktuatorene som brukes, og bibliotekene som kommuniserer med skyen.

Oppgavene bruker [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) med [PlatformIO-utvidelsen for utvikling av mikrokontrollere](https://platformio.org). Du kan også bruke Arduino IDE hvis du har erfaring med dette verktøyet, men det blir ikke gitt instruksjoner for det.

### Utviklersett for enkortsdatamaskiner

Hvis du er interessert i å lære om IoT-utvikling med enkortsdatamaskiner, kan du gjøre oppgavene med en Raspberry Pi eller en virtuell enhet som kjører på PC-en eller Mac-en din.

Du trenger grunnleggende kunnskaper i Python-programmering, siden leksjonene bare lærer bort kode som er relevant for sensorene og aktuatorene som brukes, og bibliotekene som kommuniserer med skyen.

> 💁 Hvis du vil lære å kode i Python, kan du ta en titt på disse to videoseriene:
>
> * [Python for nybegynnere](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Mer Python for nybegynnere](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Oppgavene bruker [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Hvis du bruker en Raspberry Pi, kan du enten kjøre den fullstendige skrivebordsversjonen av Raspberry Pi OS og gjøre all programmeringen direkte på Pi-en ved hjelp av [VS Code-versjonen for Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), eller kjøre Pi-en uten skjerm og programmere fra PC-en eller Mac-en din med VS Code og [Remote SSH-utvidelsen](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) som lar deg koble til Pi-en og redigere, feilsøke og kjøre kode som om du programmerte direkte på den.

Hvis du velger den virtuelle enheten, programmerer du direkte på datamaskinen din. I stedet for å bruke sensorer og aktuatorer bruker du et verktøy som simulerer denne maskinvaren, viser sensorverdier du kan angi, og viser resultatene fra aktuatorene på skjermen.

## Sett opp enheten din

Før du kan begynne å programmere IoT-enheten din, må du gjøre noen enkle forberedelser. Følg de relevante instruksjonene nedenfor, avhengig av hvilken enhet du skal bruke.

> 💁 Hvis du ikke har en enhet ennå, kan du se [maskinvareveiledningen](../../../hardware.md) for å få hjelp til å velge hvilken enhet du skal bruke, og hvilken ekstra maskinvare du trenger å kjøpe. Du trenger ikke å kjøpe maskinvare, siden alle prosjektene kan kjøres på virtuell maskinvare.

Disse instruksjonene inneholder lenker til tredjepartsnettsteder fra produsentene av maskinvaren eller verktøyene du skal bruke. Dette sikrer at du alltid bruker de mest oppdaterte instruksjonene for de ulike verktøyene og den aktuelle maskinvaren.

Følg den relevante veiledningen for å sette opp enheten og fullføre et «Hello World»-prosjekt. Dette blir det første steget på veien mot å lage en IoT-nattlampe i løpet av de fire leksjonene i denne introduksjonsdelen.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Enkortsdatamaskin – Raspberry Pi](pi.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device.md)

✅ Du skal bruke VS Code både for Arduino og enkortsdatamaskiner. Hvis du ikke har brukt dette før, kan du lese mer på [VS Code-nettstedet](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Bruksområder for IoT

IoT dekker svært mange bruksområder innenfor noen få brede kategorier:

* IoT for forbrukere
* Kommersiell IoT
* Industriell IoT
* IoT for infrastruktur

✅ Gjør litt research: Finn ett konkret eksempel for hvert av områdene som beskrives nedenfor, som ikke er nevnt i teksten.

### Forbruker-IoT

Forbruker-IoT viser til IoT-enheter som forbrukere kjøper og bruker hjemme. Noen av disse enhetene er svært nyttige, for eksempel smarthøyttalere, smarte varmesystemer og robotstøvsugere. Andre har mer tvilsom nytteverdi, for eksempel stemmestyrte kraner som gjør at du ikke kan skru av vannet fordi stemmestyringen ikke hører deg over lyden av rennende vann.

Forbruker-IoT-enheter gjør det mulig for folk å få til mer i omgivelsene sine, særlig for de 1 milliard menneskene som har en funksjonsnedsettelse. Robotstøvsugere kan sørge for rene gulv for personer med bevegelsesvansker som ikke kan støvsuge selv. Stemmestyrte ovner gjør det mulig for personer med nedsatt syn eller motorisk kontroll å varme opp ovnen bare ved hjelp av stemmen. Helsemålere kan gjøre det mulig for pasienter å følge med på kroniske lidelser selv, med hyppigere og mer detaljerte oppdateringer om tilstanden. Disse enhetene blir så vanlige at selv små barn bruker dem i hverdagen. For eksempel stilte elever som hadde digital undervisning under covid-pandemien, inn tidtakere på smarthjemenheter for å holde oversikt over skolearbeidet eller alarmer for å bli minnet på kommende klassemøter.

✅ Hvilke forbruker-IoT-enheter har du på deg eller hjemme?

### Kommersiell IoT

Kommersiell IoT omfatter bruk av IoT på arbeidsplassen. På et kontor kan tilstedeværelsessensorer og bevegelsesdetektorer styre belysning og oppvarming, slik at lys og varme bare er på når det trengs. Dette reduserer kostnader og karbonutslipp. På en fabrikk kan IoT-enheter overvåke sikkerhetsfarer, for eksempel om arbeidere ikke bruker vernehjelm, eller om støynivået har blitt farlig høyt. I varehandelen kan IoT-enheter måle temperaturen i kjølelager og varsle butikkinnehaveren hvis et kjøleskap eller en fryser har en temperatur utenfor det påkrevde området. De kan også overvåke varer i hyllene og vise ansatte hvor de må fylle på varer som er solgt. Transportbransjen bruker IoT stadig mer til å overvåke hvor kjøretøy befinner seg, registrere kjørelengde på vei med tanke på veibruksavgifter, følge med på sjåførenes arbeidstid og pauser, eller varsle ansatte når et kjøretøy nærmer seg et depot, slik at de kan gjøre klart for lasting eller lossing.

✅ Hvilke kommersielle IoT-enheter har dere på skolen eller arbeidsplassen din?

### Industriell IoT (IIoT)

Industriell IoT, eller IIoT, er bruk av IoT-enheter til å styre og administrere maskiner i stor skala. Dette omfatter mange ulike bruksområder, fra fabrikker til digitalt landbruk.

Fabrikker bruker IoT-enheter på mange forskjellige måter. Maskiner kan overvåkes med flere sensorer som måler ting som temperatur, vibrasjon og rotasjonshastighet. Dataene kan overvåkes slik at maskinen kan stanses hvis verdiene går utenfor bestemte grenseverdier – for eksempel hvis den blir for varm og må slås av. Dataene kan også samles inn og analyseres over tid for å utføre prediktivt vedlikehold. Da undersøker KI-modeller dataene som ledet fram til en feil, og bruker dem til å forutsi andre feil før de oppstår.

Digitalt landbruk er viktig hvis planeten skal kunne brødfø den voksende befolkningen, særlig de 2 milliardene menneskene i 500 millioner husholdninger som livnærer seg på [selvbergingsjordbruk](https://wikipedia.org/wiki/Subsistence_agriculture). Digitalt landbruk kan omfatte alt fra noen få sensorer som koster noen få dollar hver, til enorme kommersielle anlegg. En bonde kan begynne med å overvåke temperaturer og bruke [vekstgraddager](https://wikipedia.org/wiki/Growing_degree-day) til å forutsi når en avling er klar for innhøsting. De kan koble overvåking av jordfuktighet til automatiske vanningssystemer, slik at plantene får så mye vann som nødvendig, men ikke mer, for å sikre at avlingene ikke tørker ut uten at vann sløses bort. Bønder går enda lenger og bruker droner, satellittdata og KI til å overvåke avlingsvekst, sykdommer og jordkvalitet over enorme jordbruksområder.

✅ Hvilke andre IoT-enheter kan være til hjelp for bønder?

### Infrastruktur-IoT

Infrastruktur-IoT handler om å overvåke og styre den lokale og globale infrastrukturen folk bruker hver dag.

[Smarte byer](https://wikipedia.org/wiki/Smart_city) er byområder som bruker IoT-enheter til å samle inn data om byen og bruke dem til å forbedre hvordan byen fungerer. Disse byene drives vanligvis gjennom samarbeid mellom lokale myndigheter, akademia og lokale bedrifter. De sporer og administrerer alt fra transport til parkering og forurensning. I København er for eksempel luftforurensning viktig for innbyggerne, så den måles, og dataene brukes til å vise de reneste sykkel- og joggerutene.

[Smarte strømnett](https://wikipedia.org/wiki/Smart_grid) gir bedre analyser av strømbehovet ved å samle inn forbruksdata fra individuelle hjem. Disse dataene kan danne grunnlag for beslutninger på nasjonalt nivå, blant annet om hvor nye kraftverk skal bygges, og på individnivå ved å gi brukerne innsikt i hvor mye strøm de bruker, når de bruker den, og til og med forslag til hvordan de kan redusere kostnadene, for eksempel ved å lade elbiler om natten.

✅ Hvis du kunne legge til IoT-enheter for å måle hva som helst der du bor, hva ville du målt?

## Eksempler på IoT-enheter du kanskje har rundt deg

Du ville blitt overrasket over hvor mange IoT-enheter du har rundt deg. Jeg skriver dette hjemmefra, og jeg har følgende enheter koblet til Internett med smarte funksjoner som appstyring, stemmestyring eller muligheten til å sende data til meg via telefonen:

* Flere smarthøyttalere
* Kjøleskap, oppvaskmaskin, stekeovn og mikrobølgeovn
* Strømmåler for solcellepaneler
* Smarte stikkontakter
* Videoringeklokke og sikkerhetskameraer
* Smart termostat med flere smarte romsensorer
* Garasjeportåpner
* Underholdningssystemer for hjemmet og stemmestyrte TV-er
* Lys
* Trenings- og helsearmbånd

Alle disse typene enheter har sensorer og/eller aktuatorer og kommuniserer med Internett. Jeg kan se på telefonen om garasjeporten min er åpen, og be smarthøyttaleren om å lukke den. Jeg kan til og med stille inn en tidsstyring, slik at den lukkes automatisk hvis den fortsatt er åpen om natten. Når det ringer på døren, kan jeg se på telefonen hvem som står der, uansett hvor i verden jeg befinner meg, og snakke med dem via en høyttaler og mikrofon som er innebygd i ringeklokken. Jeg kan følge med på blodsukker, puls og søvnmønstre og lete etter mønstre i dataene for å forbedre helsen min. Jeg kan styre lysene via skyen og sitte i mørket hvis Internett-forbindelsen går ned.

---

## 🚀 Utfordring

Lag en liste over så mange IoT-enheter du kan som finnes hjemme, på skolen eller på arbeidsplassen – det kan være flere enn du tror!

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Gjennomgang og selvstudium

Les om fordelene og feilene ved forbruker-IoT-prosjekter. Se etter artikler på nyhetssider om tilfeller der det har gått galt, for eksempel personvernproblemer, maskinvareproblemer eller problemer som skyldes manglende tilkobling.

Noen eksempler:

* Ta en titt på Twitter-kontoen **[Internet of Sh*t](https://twitter.com/internetofshit)** *(advarsel om banning)* for noen gode eksempler på mislykkede forbruker-IoT-prosjekter.
* [c|net – Apple Watch reddet livet mitt: 5 personer deler historiene sine](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net – ADT-tekniker erkjenner skyld i å ha spionert på kunders kamerafeeder i årevis](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(innholdsadvarsel – kikking uten samtykke)*

## Oppgave

[Undersøk et IoT-prosjekt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
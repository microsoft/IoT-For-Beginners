# Posisjonssporing

![En oversikt over denne leksjonen i sketchnote-format](../../../../../translated_images/no/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introduksjon

Den viktigste prosessen for å få mat fra en bonde til en forbruker innebærer å laste kasser med råvarer på lastebiler, skip, fly eller andre kommersielle transportkjøretøy, og levere maten et sted – enten direkte til en kunde eller til et sentralt knutepunkt eller lager for videre behandling. Hele prosessen fra gård til forbruker er en del av en prosess som kalles *forsyningskjeden*. Videoen nedenfor fra W. P. Carey School of Business ved Arizona State University handler mer inngående om forsyningskjeden og hvordan den administreres.

[![Hva er forsyningskjedeadministrasjon? En video fra W. P. Carey School of Business ved Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klikk på bildet ovenfor for å se en video

Ved å legge til IoT-enheter kan du forbedre forsyningskjeden betraktelig, slik at du kan holde oversikt over hvor varene befinner seg, planlegge transport og håndtering av varer bedre og reagere raskere på problemer.

Når du administrerer en flåte av kjøretøy, for eksempel lastebiler, er det nyttig å vite hvor hvert kjøretøy befinner seg til enhver tid. Kjøretøy kan utstyres med GPS-sensorer som sender posisjonen sin til IoT-systemer. Da kan eierne fastslå nøyaktig hvor kjøretøyene befinner seg, se hvilken rute de har kjørt, og vite når de ankommer bestemmelsesstedet. De fleste kjøretøy kjører utenfor Wi-Fi-dekning, så de bruker mobilnett til å sende denne typen data. Noen ganger er GPS-sensoren innebygd i mer avanserte IoT-enheter, for eksempel elektroniske kjørebøker. Disse enhetene registrerer hvor lenge en lastebil har vært på veien, for å sikre at sjåførene overholder lokale regler for arbeidstid.

I denne leksjonen lærer du hvordan du sporer posisjonen til et kjøretøy ved hjelp av et Global Positioning System (GPS) -sensor.

I denne leksjonen går vi gjennom:

* [Tilkoblede kjøretøy](#connected-vehicles)
* [Geospatiale koordinater](#geospatial-coordinates)
* [Globale posisjoneringssystemer (GPS)](#global-positioning-systems-gps)
* [Lesing av data fra GPS-sensorer](#read-gps-sensor-data)
* [NMEA-GPS-data](#nmea-gps-data)
* [Dekoding av data fra GPS-sensorer](#decode-gps-sensor-data)

## Tilkoblede kjøretøy

IoT forandrer måten varer transporteres på ved å opprette flåter av *tilkoblede kjøretøy*. Disse kjøretøyene er koblet til sentrale IT-systemer som rapporterer informasjon om posisjonen deres og andre sensordata. En flåte av tilkoblede kjøretøy har mange fordeler:

* Posisjonssporing – du kan fastslå hvor et kjøretøy befinner seg til enhver tid. Det gjør det mulig å:

  * Få varsler når et kjøretøy snart ankommer bestemmelsesstedet, slik at du kan gjøre et mannskap klart til å losse
  * Finne stjålne kjøretøy
  * Kombinere posisjons- og rutedata med trafikkinformasjon for å kunne legge om ruten til kjøretøy underveis
  * Overholde skatteregler. Noen land krever at kjøretøy betaler avgift basert på hvor mange kilometer de kjører på offentlige veier, (for eksempel [New Zealands RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)). Hvis man vet når et kjøretøy kjører på offentlige veier i stedet for private veier, blir det enklere å beregne avgiften som skal betales.
  * Vite hvor vedlikeholdsmannskaper skal sendes hvis et kjøretøy bryter sammen

* Sjåførtelemetri – muligheten til å sikre at sjåførene overholder fartsgrensene, kjører gjennom svinger i passende hastigheter, bremser tidlig og effektivt og kjører trygt. Tilkoblede kjøretøy kan også ha kameraer som tar opp hendelser. Dette kan kobles til forsikringen, slik at flinke sjåfører får lavere forsikringspremier.

* Overholdelse av reglene for sjåførenes arbeidstid – å sikre at sjåførene bare kjører innenfor det lovlige antallet timer, basert på når de starter og stanser motoren.

Disse fordelene kan kombineres. For eksempel kan man kombinere kontroll av sjåførenes arbeidstid med posisjonssporing for å legge om ruten hvis sjåførene ikke rekker fram til bestemmelsesstedet innenfor den tillatte kjøretiden. Dette kan også kombineres med andre kjøretøyspesifikke telemetridata, for eksempel temperaturdata fra temperaturregulerte lastebiler. Da kan kjøretøyene få ny rute hvis den nåværende ruten gjør at varene ikke kan holdes ved riktig temperatur.

> 🎓 Logistikk er prosessen med å transportere varer fra ett sted til et annet, for eksempel fra en gård til et supermarked via ett eller flere lagre. En bonde pakker kasser med tomater, som lastes på en lastebil og leveres til et sentrallager. Der lastes de over på en annen lastebil, som kan inneholde en blanding av ulike typer råvarer. Deretter leveres varene til et supermarked.

Kjernekomponenten i sporing av kjøretøy er GPS – sensorer som kan fastslå nøyaktig hvor de befinner seg, hvor som helst på jorden. I denne leksjonen lærer du hvordan du bruker en GPS-sensor, og begynner med å lære hvordan man angir en posisjon på jorden.

## Geospatiale koordinater

Geospatiale koordinater brukes til å angi punkter på jordoverflaten, omtrent som koordinater kan brukes til å tegne en piksel på en dataskjerm eller plassere sting i korssting. Et enkelt punkt angis med et koordinatpar. For eksempel ligger Microsoft Campus i Redmond, Washington, USA, på 47.6423109, -122.1390293.

### Breddegrad og lengdegrad

Jorden er en kule – en tredimensjonal sirkel. Derfor angis punkter ved å dele den inn i 360 grader, slik som i sirkelgeometri. Breddegrad angir antall grader nord eller sør, mens lengdegrad angir antall grader øst eller vest.

> 💁 Ingen vet egentlig hvorfor sirkler opprinnelig ble delt inn i 360 grader. Siden om [grad (vinkel) på Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) omtaler noen av de mulige grunnene.

![Breddegradslinjer fra 90° ved Nordpolen, 45° halvveis mellom Nordpolen og ekvator, 0° ved ekvator, -45° halvveis mellom ekvator og Sydpolen og -90° ved Sydpolen](../../../../../translated_images/no/latitude-lines.11d8d91dfb2014a5.webp)

Breddegrad måles ved hjelp av linjer som går rundt jorden parallelt med ekvator, og som deler den nordlige og sørlige halvkule i 90° hver. Ekvator ligger på 0°, Nordpolen på 90°, også kalt 90° nord, og Sydpolen på -90°, eller 90° sør.

Lengdegrad måles som antall grader øst og vest. Lengdegradens 0°-meridian kalles *nullmeridianen*, og ble definert i 1884 som en linje fra Nordpolen til Sydpolen som går gjennom [Det kongelige observatoriet i Greenwich i England](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Lengdegradslinjer som går fra -180° vest for nullmeridianen, til 0° på nullmeridianen, og videre til 180° øst for nullmeridianen](../../../../../translated_images/no/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 En meridian er en tenkt, rett linje som går fra Nordpolen til Sydpolen og danner en halvsirkel.

For å måle lengdegraden til et punkt måler du antall grader rundt ekvator fra nullmeridianen til en meridian som går gjennom punktet. Lengdegrad går fra -180°, eller 180° vest, via 0° på nullmeridianen til 180°, eller 180° øst. 180° og -180° viser til samme punkt, antimeridianen eller den 180. meridianen. Dette er en meridian på motsatt side av jorden fra nullmeridianen.

> 💁 Antimeridianen må ikke forveksles med den internasjonale datolinjen. De ligger omtrent på samme sted, men datolinjen er ikke rett og går i sikksakk for å følge geopolitiske grenser.

✅ Gjør litt research: Prøv å finne breddegraden og lengdegraden der du befinner deg nå.

### Grader, minutter og sekunder kontra desimalgrader

Tradisjonelt ble breddegrad og lengdegrad målt ved hjelp av sekstallsystemet, eller base 60, et tallsystem brukt av oldtidens babylonere, som utførte de første målingene og registreringene av tid og avstand. Du bruker sannsynligvis sekstallsystemet hver dag uten å være klar over det – timer deles inn i 60 minutter og minutter i 60 sekunder.

Lengdegrad og breddegrad måles i grader, minutter og sekunder. Ett minutt er/60 av en grad, og ett sekund er/60 av et minutt.

For eksempel ved ekvator:

* 1° breddegrad er **111,3 kilometer**
* 1 breddegradminutt er 111,3/60 = **1,855 kilometer**
* 1 breddegradsekund er 1,855/60 = **0,031 kilometer**

Minutt angis med en apostrof, og sekund med doble anførselstegn. For eksempel skrives 2 grader, 17 minutter og 43 sekunder som 2°17'43". Deler av sekunder angis som desimaltall. Et halvt sekund skrives for eksempel som 0°0'0.5".

Datamaskiner bruker ikke base 60, så når GPS-data brukes i de fleste datasystemer, angis koordinatene som desimalgrader. For eksempel er 2°17'43" lik 2.295277. Gradetegnet utelates vanligvis.

Koordinater for et punkt oppgis alltid som `latitude, longitude`, så det tidligere eksempelet med Microsoft Campus, 47.6423109,-122.117198, har:

* En breddegrad på 47.6423109 (47.6423109 grader nord for ekvator)
* En lengdegrad på -122.1390293 (122.1390293 grader vest for nullmeridianen).

![Microsoft Campus på 47.6423109,-122.117198](../../../../../translated_images/no/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Globale posisjoneringssystemer (GPS)

GPS-systemer bruker flere satellitter som går i bane rundt jorden, til å finne posisjonen din. Du har sannsynligvis brukt GPS-systemer uten å være klar over det – for å finne posisjonen din i en kartapp på telefonen, for eksempel Apple Maps eller Google Maps, for å se hvor bilen din befinner seg i en samkjøringsapp som Uber eller Lyft, eller når du bruker satellittnavigasjon (satellittnavigasjon) i bilen.

> 🎓 Satellittene i «satellittnavigasjon» er GPS-satellitter!

GPS-systemer fungerer ved at en rekke satellitter sender ut et signal med hver satellitts nåværende posisjon og et nøyaktig tidsstempel. Signalene sendes via radiobølger og fanges opp av en antenne i GPS-sensoren. GPS-sensoren mottar signalene og bruker gjeldende klokkeslett til å måle hvor lang tid signalet brukte på å nå sensoren fra satellitten. Siden radiobølger har konstant hastighet, kan GPS-sensoren bruke tidsstempelet som ble sendt, til å beregne avstanden mellom sensoren og satellitten. Ved å kombinere posisjonsdata fra minst tre satellitter kan GPS-sensoren fastslå nøyaktig hvor den befinner seg på jorden.

> 💁 GPS-sensorer trenger antenner for å fange opp radiobølger. Antennene som er innebygd i lastebiler og biler med GPS om bord, er plassert slik at de får godt signal, vanligvis på frontruten eller taket. Hvis du bruker et separat GPS-system, for eksempel en smarttelefon eller en IoT-enhet, må du sørge for at antennen som er innebygd i GPS-systemet eller telefonen, har fri sikt mot himmelen. Du kan for eksempel montere den på frontruten.

![Ved å kjenne avstanden fra sensoren til flere satellitter kan posisjonen beregnes](../../../../../translated_images/no/gps-satellites.04acf1148fe25fbf.webp)

GPS-satellittene går i bane rundt jorden og befinner seg ikke på et fast punkt over sensoren. Derfor omfatter posisjonsdata høyde over havet i tillegg til breddegrad og lengdegrad.

GPS-nøyaktigheten var tidligere begrenset av det amerikanske militæret til rundt 5 meter. Denne begrensningen ble fjernet i 2000, slik at nøyaktigheten kunne komme ned i 30 centimeter. Det er ikke alltid mulig å oppnå denne nøyaktigheten på grunn av forstyrrelser i signalene.

✅ Hvis du har en smarttelefon, åpner du kartappen og ser hvor nøyaktig posisjonen din er. Det kan ta litt tid før telefonen finner flere satellitter og kan fastslå posisjonen mer nøyaktig.

> 💁 Satellittene har atomklokker som er utrolig nøyaktige, men de går 38 mikrosekunder (0,0000038 sekunder) foran atomklokker på jorden hver dag, fordi tiden går langsommere når hastigheten øker, slik Einstein forutsa i teoriene om spesiell og generell relativitet. Satellittene beveger seg raskere enn jordens rotasjon. Dette avviket er blitt brukt til å bekrefte forutsigelsene i teoriene om spesiell og generell relativitet, og det må tas høyde for når GPS-systemer utformes. Tiden går faktisk langsommere på en GPS-satellitt.

GPS-systemer er utviklet og tatt i bruk av en rekke land og politiske unioner, blant annet USA, Russland, Japan, India, EU og Kina. Moderne GPS-sensorer kan koble seg til de fleste av disse systemene for å finne posisjonen raskere og mer nøyaktig.

> 🎓 Gruppene av satellitter i hvert system kalles konstellasjoner.

## Lesing av data fra GPS-sensorer

De fleste GPS-sensorer sender GPS-data via UART.

> ⚠️ UART ble gjennomgått i [prosjekt 2, leksjon 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Gå tilbake til den leksjonen hvis du trenger det.

Du kan bruke en GPS-sensor på IoT-enheten din til å hente GPS-data.

### Oppgave – koble til en GPS-sensor og les GPS-data

Følg den aktuelle veiledningen for å lese GPS-data ved hjelp av IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-gps-sensor.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-gps-sensor.md)

## NMEA-GPS-data

Da du kjørte koden, så du kanskje noe som kunne se ut som uforståelig tekst i utdataene. Dette er faktisk standard GPS-data, og alt har en betydning.

GPS-sensorer sender ut data ved hjelp av NMEA-meldinger og standarden NMEA 0183. NMEA er et akronym for [National Marine Electronics Association](https://www.nmea.org), en USA-basert bransjeorganisasjon som fastsetter standarder for kommunikasjon mellom elektronisk utstyr til bruk på sjøen.

> 💁 Denne standarden er proprietær og koster minst$2 000 amerikanske dollar, men så mye informasjon om den er offentlig tilgjengelig at det meste av standarden er blitt omvendt utviklet og kan brukes i åpen kildekode og annen ikke-kommersiell kode.

Disse meldingene er tekstbaserte. Hver melding består av en *setning* som begynner med et `$` tegn, etterfulgt av to tegn som angir kilden til meldingen (f.eks. GP for det amerikanske GPS-systemet, GN for GLONASS, det russiske GPS-systemet), og tre tegn som angir meldingstypen. Resten av meldingen består av felt adskilt med komma og avsluttes med et linjeskifttegn.

Noen av meldingstypene du kan motta, er:

| Type | Beskrivelse |
| ---- | ----------- |
| GGA | GPS-posisjonsdata, inkludert GPS-sensorens breddegrad, lengdegrad og høyde, samt antallet satellitter som er synlige når posisjonen beregnes. |
| ZDA | Gjeldende dato og klokkeslett, inkludert lokal tidssone |
| GSV | Detaljer om satellittene som er synlige – definert som satellittene som GPS-sensoren kan registrere signaler fra |

> 💁 GPS-data inneholder tidsstempler, så om nødvendig kan IoT-enheten hente klokkeslettet fra en GPS-sensor i stedet for å være avhengig av en NTP-server eller en intern sanntidsklokke.

GGA-meldingen angir den gjeldende posisjonen i formatet `(dd)dmm.mmmm` , sammen med ett tegn som angir retningen. I `d` formatet er grader, mens `m` er minutter, med sekunder som desimaler av minutter. For eksempel blir 2°17'43" til 217.716666667 – 2 grader og 17.716666667 minutter.

Retningstegnet kan være `N` eller `S` for breddegrad, for å angi nord eller sør, og `E` eller `W` for lengdegrad, for å angi øst eller vest. For eksempel ville en breddegrad på 2°17'43" ha retningstegnet `N`, mens -2°17'43" ville ha retningstegnet `S`.

For eksempel – NMEA-setningen `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Breddegradsdelen er `4738.538654,N`, som tilsvarer 47.6423109 i desimalgrader. `4738.538654` er 47.6423109, og retningen er `N` (nord), så breddegraden er positiv.

* Lengdegradsdelen er `12208.341758,W`, som tilsvarer -122.1390293 i desimalgrader. `12208.341758` er 122.1390293°, og retningen er `W` (vest), så lengdegraden er negativ.

## Dekode GPS-sensordata

I stedet for å bruke rå NMEA-data er det bedre å dekode dem til et mer nyttig format. Det finnes flere biblioteker med åpen kildekode som kan hjelpe deg med å hente ut nyttige data fra rå NMEA-meldinger.

### Oppgave – dekod GPS-sensordata

Følg den aktuelle veiledningen for å dekode GPS-sensordata ved hjelp av IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-gps-decode.md)

---

## 🚀 Utfordring

Skriv din egen NMEA-dekoder! I stedet for å bruke tredjepartsbiblioteker til å dekode NMEA-setninger, kan du skrive din egen dekoder for å hente ut breddegrad og lengdegrad fra NMEA-setninger?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Repetisjon og selvstudium

* Les mer om geospatiale koordinater på [Wikipedia-siden om geografiske koordinatsystemer](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Les om nullmeridianer på andre himmellegemer enn jorden på [Wikipedia-siden om nullmeridianer](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Undersøk de ulike GPS-systemene som brukes av forskjellige lands myndigheter og politiske unioner, for eksempel EU, Japan, Russland, India og USA.

## Oppgave

[Undersøk andre GPS-data](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
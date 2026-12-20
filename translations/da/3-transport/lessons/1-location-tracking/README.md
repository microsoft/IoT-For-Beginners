# Positionssporing

![En sketchnoteoversigt over denne lektion](../../../../../translated_images/da/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introduktion

Den primære proces, hvor fødevarer kommer fra en landmand til en forbruger, indebærer, at kasser med råvarer læsses på lastbiler, skibe, fly eller andre kommercielle transportmidler og leveres et sted hen – enten direkte til en kunde eller til et centralt knudepunkt eller et lager til videre håndtering. Hele processen fra jord til bord er en del af en proces, der kaldes *forsyningskæden*. Videoen nedenfor fra W. P. Carey School of Business ved Arizona State University går mere i dybden med idéen om forsyningskæden, og hvordan den håndteres.

[![Hvad er supply chain management? En video fra W. P. Carey School of Business ved Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klik på billedet ovenfor for at se en video

Tilføjelse af IoT-enheder kan forbedre din forsyningskæde markant, så du bedre kan holde styr på, hvor varerne befinder sig, planlægge transport og godshåndtering samt reagere hurtigere på problemer.

Når du administrerer en flåde af køretøjer som f.eks. lastbiler, er det nyttigt at vide, hvor hvert køretøj befinder sig på et givent tidspunkt. Køretøjer kan udstyres med GPS-sensorer, der sender deres position til IoT-systemer, så ejerne kan fastslå deres position, se den rute, de har kørt, og vide, hvornår de ankommer til deres destination. De fleste køretøjer kører uden for Wi-Fi-dækning og bruger derfor mobilnetværk til at sende denne type data. Nogle gange er GPS-sensoren indbygget i mere avancerede IoT-enheder, f.eks. elektroniske kørebøger. Disse enheder registrerer, hvor længe en lastbil har været undervejs, for at sikre, at chaufførerne overholder de lokale regler for arbejdstid.

I denne lektion lærer du, hvordan du sporer et køretøjs position ved hjælp af en Global Positioning System (GPS) -sensor.

I denne lektion gennemgår vi:

* [Forbundne køretøjer](#connected-vehicles)
* [Geospatiale koordinater](#geospatial-coordinates)
* [Global Positioning Systems (GPS)](#global-positioning-systems-gps)
* [Læs data fra GPS-sensoren](#read-gps-sensor-data)
* [NMEA GPS-data](#nmea-gps-data)
* [Afkod data fra GPS-sensoren](#decode-gps-sensor-data)

## Forbundne køretøjer

IoT er ved at forandre den måde, varer transporteres på, ved at skabe flåder af *forbundne køretøjer*. Disse køretøjer er forbundet med centrale IT-systemer, som rapporterer oplysninger om deres position og andre sensordata. En flåde af forbundne køretøjer har en lang række fordele:

* Positionssporing – du kan fastslå, hvor et køretøj befinder sig til enhver tid, hvilket gør det muligt at:

  * Få besked, når et køretøj er ved at ankomme til en destination, så et hold kan forberede aflæsningen
  * Lokalisere stjålne køretøjer
  * Kombinere positions- og rutedata med oplysninger om trafikale problemer, så køretøjer kan omdirigeres undervejs
  * Overholde skattereglerne. Nogle lande opkræver køretøjer betaling baseret på, hvor mange kilometer de kører på offentlige veje (som f.eks. [New Zealands RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), så det er lettere at beregne den skyldige afgift, hvis man ved, hvornår et køretøj kører på offentlige veje i stedet for private veje.
  * Vide, hvor vedligeholdelseshold skal sendes hen i tilfælde af et nedbrud

* Telemetri for chauffører – mulighed for at sikre, at chaufførerne overholder fartgrænserne, kører om hjørner med passende hastighed, bremser tidligt og effektivt og kører sikkert. Forbundne køretøjer kan også have kameraer, der optager hændelser. Dette kan kobles til forsikringen, så dygtige chauffører får lavere præmier.

* Overholdelse af reglerne for chaufførers arbejdstid – sikring af, at chauffører kun kører inden for de lovligt tilladte arbejdstimer, baseret på tidspunkterne, hvor de starter og slukker motoren.

Disse fordele kan kombineres – for eksempel kan overholdelse af reglerne for chaufførers arbejdstid kombineres med positionssporing, så chauffører omdirigeres, hvis de ikke kan nå deres destination inden for den tilladte køretid. De kan også kombineres med anden køretøjsspecifik telemetri, f.eks. temperaturdata fra temperaturkontrollerede lastbiler, så køretøjer kan omdirigeres, hvis den aktuelle rute betyder, at varerne ikke kan holdes ved den rette temperatur.

> 🎓 Logistik er processen med at transportere varer fra ét sted til et andet, f.eks. fra en gård til et supermarked via et eller flere lagre. En landmand pakker kasser med tomater, som læsses på en lastbil og leveres til et centrallager. Her læsses de på en anden lastbil, der muligvis indeholder en blanding af forskellige typer råvarer, som derefter leveres til et supermarked.

Den centrale del af køretøjssporing er GPS – sensorer, der kan fastslå deres position hvor som helst på Jorden. I denne lektion lærer du at bruge en GPS-sensor, begyndende med, hvordan man angiver en position på Jorden.

## Geospatiale koordinater

Geospatiale koordinater bruges til at angive punkter på Jordens overflade, ligesom koordinater kan bruges til at tegne på en pixel på en computerskærm eller placere sting i korssting. Et enkelt punkt angives med et par koordinater. Microsofts campus i Redmond, Washington, USA ligger f.eks. ved 47.6423109, -122.1390293.

### Breddegrad og længdegrad

Jorden er en kugle – en tredimensionel cirkel. Derfor angives punkter ved at inddele den i 360 grader, ligesom i cirklers geometri. Breddegrad måler antallet af grader fra nord til syd, mens længdegrad måler antallet af grader fra øst til vest.

> 💁 Ingen ved egentlig, hvorfor cirkler oprindeligt blev inddelt i 360 grader. Siden om [grad (vinkel) på Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) gennemgår nogle af de mulige forklaringer.

![Breddegradslinjer fra 90° ved Nordpolen, 45° halvvejs mellem Nordpolen og ækvator, 0° ved ækvator, -45° halvvejs mellem ækvator og Sydpolen og -90° ved Sydpolen](../../../../../translated_images/da/latitude-lines.11d8d91dfb2014a5.webp)

Breddegrad måles ved hjælp af linjer, der går rundt om Jorden parallelt med ækvator og deler den nordlige og sydlige halvkugle i hver 90°. Ækvator ligger ved 0°, Nordpolen ved 90°, også kaldet 90° nord, og Sydpolen ved -90°, eller 90° syd.

Længdegrad måles som antallet af grader mod øst og vest. Længdegradens nulmeridian kaldes *nulmeridianen*, og blev i 1884 defineret som en linje fra Nordpolen til Sydpolen, der går gennem [Det Kongelige Observatorium i Greenwich i England](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Længdegradslinjer, der går fra -180° vest for nulmeridianen til 0° på nulmeridianen og videre til 180° øst for nulmeridianen](../../../../../translated_images/da/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 En meridian er en tænkt, lige linje, der går fra Nordpolen til Sydpolen og danner en halvcirkel.

For at måle et punkts længdegrad måler man antallet af grader rundt om ækvator fra nulmeridianen til en meridian, der går gennem punktet. Længdegrad går fra -180°, eller 180° vest, gennem 0° ved nulmeridianen til 180°, eller 180° øst. 180° og -180° henviser til det samme punkt, antimeridianen eller den 180. meridian. Det er en meridian på den modsatte side af Jorden i forhold til nulmeridianen.

> 💁 Antimeridianen må ikke forveksles med den internationale datolinje, som ligger omtrent samme sted, men ikke er en lige linje og varierer for at følge de geopolitiske grænser.

✅ Undersøg det: Prøv at finde bredde- og længdegraden for din aktuelle position.

### Grader, minutter og sekunder sammenlignet med decimalgrader

Traditionelt blev målinger af bredde- og længdegrader angivet med det sexagesimale talsystem, også kaldet base 60. Det var et talsystem, som de gamle babyloniere brugte, da de foretog de første målinger og registreringer af tid og afstand. Du bruger sandsynligvis sexagesimale tal hver dag uden at være klar over det – når du deler timer op i 60 minutter og minutter op i 60 sekunder.

Længdegrad og breddegrad måles i grader, minutter og sekunder, hvor ét minut er 1/60 af en grad, og ét sekund er 1/60 af et minut.

Ved ækvator gælder for eksempel:

* 1° breddegrad svarer til **111,3 kilometer**
* 1 breddeminut svarer til 111,3/60 = **1,855 kilometer**
* 1 breddesekund svarer til 1,855/60 = **0,031 kilometer**

Symbolet for et minut er en enkelt apostrof, og symbolet for et sekund er et dobbelt anførselstegn. For eksempel skrives 2 grader, 17 minutter og 43 sekunder som 2°17'43". Brøkdele af sekunder angives med decimaler; for eksempel er et halvt sekund 0°0'0.5".

Computere arbejder ikke med base 60, så når man bruger GPS-data i de fleste computersystemer, angives koordinaterne derfor som decimalgrader. For eksempel er 2°17'43" lig med 2,295277. Gradsymbolet udelades normalt.

Koordinater for et punkt angives altid som `latitude, longitude`, så det tidligere eksempel med Microsofts campus ved 47.6423109,-122.117198 har:

* En breddegrad på 47.6423109 (47.6423109 grader nord for ækvator)
* En længdegrad på -122.1390293 (122.1390293 grader vest for nulmeridianen).

![Microsofts campus ved 47.6423109,-122.117198](../../../../../translated_images/da/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Global Positioning Systems (GPS)

GPS-systemer bruger flere satellitter i kredsløb om Jorden til at lokalisere din position. Du har sikkert brugt GPS-systemer uden at vide det – til at finde din position i en kortapp på din telefon, f.eks. Apple Maps eller Google Maps, til at se, hvor din bil er i en kørselsbestillingsapp som Uber eller Lyft eller ved brug af satellitnavigation (satellitnavigation) i din bil.

> 🎓 Satellitterne i 'satellitnavigation' er GPS-satellitter!

GPS-systemer fungerer ved hjælp af flere satellitter, som sender et signal med hver satellits aktuelle position og et præcist tidsstempel. Signalerne sendes via radiobølger og opfanges af en antenne i GPS-sensoren. En GPS-sensor registrerer signalerne og bruger det aktuelle tidspunkt til at måle, hvor lang tid det tog signalet at nå fra satellitten til sensoren. Da radiobølgernes hastighed er konstant, kan GPS-sensoren bruge det sendte tidsstempel til at beregne afstanden fra sensoren til satellitten. Ved at kombinere data fra mindst 3 satellitter med de positioner, de har sendt, kan GPS-sensoren fastslå sin position på Jorden.

> 💁 GPS-sensorer har brug for antenner til at registrere radiobølger. Antennerne i lastbiler og biler med indbygget GPS er placeret, så de får et godt signal, som regel på forruden eller taget. Hvis du bruger et separat GPS-system, f.eks. en smartphone eller en IoT-enhed, skal du sikre dig, at antennen, der er indbygget i GPS-systemet eller telefonen, har frit udsyn til himlen. Den kan f.eks. monteres på forruden.

![Ved at kende afstanden fra sensoren til flere satellitter kan positionen beregnes](../../../../../translated_images/da/gps-satellites.04acf1148fe25fbf.webp)

GPS-satellitter kredser om Jorden og befinder sig ikke på et fast punkt over sensoren, så positionsdata omfatter højde over havets overflade samt bredde- og længdegrad.

GPS havde tidligere begrænsninger på nøjagtigheden, som det amerikanske militær havde indført, og nøjagtigheden var begrænset til omkring 5 meter. Begrænsningen blev fjernet i 2000, så nøjagtigheden kunne komme ned på 30 centimeter. Det er ikke altid muligt at opnå denne nøjagtighed på grund af interferens med signalerne.

✅ Hvis du har en smartphone, så åbn kortappen, og se, hvor præcis din position er. Det kan tage et øjeblik for telefonen at registrere flere satellitter, så den kan fastslå positionen mere præcist.

> 💁 Satellitterne har atomure, der er utroligt præcise, men de går 38 mikrosekunder (0,0000038 sekunder) foran pr. dag sammenlignet med atomure på Jorden, fordi tiden går langsommere, når hastigheden øges, som forudsagt af Einsteins særlige og almene relativitetsteori – satellitterne bevæger sig hurtigere end Jordens rotation. Denne afvigelse er blevet brugt til at bevise forudsigelserne i den særlige og almene relativitetsteori, og der skal tages højde for den i GPS-systemers design. Tiden går bogstaveligt talt langsommere på en GPS-satellit.

GPS-systemer er blevet udviklet og taget i brug af en række lande og politiske unioner, herunder USA, Rusland, Japan, Indien, EU og Kina. Moderne GPS-sensorer kan oprette forbindelse til de fleste af disse systemer for at få hurtigere og mere præcise positionsbestemmelser.

> 🎓 Grupperne af satellitter i de enkelte systemer kaldes konstellationer.

## Læs data fra GPS-sensoren

De fleste GPS-sensorer sender GPS-data via UART.

> ⚠️ UART blev gennemgået i [projekt 2, lektion 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Gå tilbage til den lektion, hvis du har brug for det.

Du kan bruge en GPS-sensor på din IoT-enhed til at hente GPS-data.

### Opgave – tilslut en GPS-sensor, og læs GPS-data

Følg den relevante vejledning for at læse GPS-data med din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Enkeltkortcomputer – Raspberry Pi](pi-gps-sensor.md)
* [Enkeltkortcomputer – virtuel enhed](virtual-device-gps-sensor.md)

## NMEA-GPS-data

Da du kørte din kode, har du måske set noget i outputtet, der kunne ligne volapyk. Det er faktisk standard-GPS-data, og det hele har en betydning.

GPS-sensorer sender data ved hjælp af NMEA-meddelelser, der følger standarden NMEA 0183. NMEA er en forkortelse for [National Marine Electronics Association](https://www.nmea.org), en amerikansk brancheorganisation, der fastsætter standarder for kommunikation mellem marineelektronik.

> 💁 Denne standard er proprietær og koster mindst$2.000 US$, men der er nok oplysninger om den offentligt tilgængelige, til at det meste af standarden er blevet reverse-engineeret og kan bruges i open source-kode og anden ikke-kommerciel kode.

Disse meddelelser er tekstbaserede. Hver meddelelse består af en *sætning* der begynder med et `$` tegn efterfulgt af 2 tegn, der angiver meddelelsens kilde (f.eks. GP for det amerikanske GPS-system, GN for GLONASS, det russiske GPS-system), og 3 tegn, der angiver meddelelsestypen. Resten af meddelelsen består af felter adskilt af kommaer og afsluttes med et linjeskift.

Nogle af de meddelelsestyper, der kan modtages, er:

| Type | Beskrivelse |
| ---- | ----------- |
| GGA | GPS-fixdata, herunder GPS-sensorens breddegrad, længdegrad og højde samt antallet af satellitter, der bruges til at beregne dette fix. |
| ZDA | Den aktuelle dato og det aktuelle klokkeslæt, herunder den lokale tidszone |
| GSV | Oplysninger om satellitterne inden for synsvidde – defineret som de satellitter, som GPS-sensoren kan registrere signaler fra |

> 💁 GPS-data indeholder tidsstempler, så din IoT-enhed om nødvendigt kan hente tiden fra en GPS-sensor i stedet for at være afhængig af en NTP-server eller et internt realtidsur.

GGA-meddelelsen indeholder den aktuelle position i `(dd)dmm.mmmm` formatet sammen med et enkelt tegn, der angiver retningen. I `d` formatet angiver grader, mens `m` er minutter med sekunder angivet som decimaler af minutter. For eksempel ville 2°17'43" være 217.716666667 – 2 grader og 17.716666667 minutter.

Retningstegnet kan være `N` eller `S` for breddegrad for at angive nord eller syd, og `E` eller `W` for længdegrad for at angive øst eller vest. For eksempel ville en breddegrad på 2°17'43" have retningstegnet `N`, mens -2°17'43" ville have retningstegnet `S`.

For eksempel – NMEA-sætningen `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Breddegradsdelen er `4738.538654,N`, hvilket omregnes til 47.6423109 i decimalgrader. `4738.538654` er 47.6423109, og retningen er `N` (nord), så breddegraden er positiv.

* Længdegradsdelen er `12208.341758,W`, hvilket omregnes til -122.1390293 i decimalgrader. `12208.341758` er 122.1390293°, og retningen er `W` (vest), så længdegraden er negativ.

## Afkod GPS-sensordata

I stedet for at bruge de rå NMEA-data er det bedre at afkode dem til et mere nyttigt format. Der findes flere open source-biblioteker, som kan hjælpe dig med at udtrække nyttige data fra de rå NMEA-meddelelser.

### Opgave – afkod GPS-sensordata

Følg den relevante vejledning for at afkode GPS-sensordata ved hjælp af din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Enkeltkortscomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-gps-decode.md)

---

## 🚀 Udfordring

Skriv din egen NMEA-afkoder! I stedet for at bruge tredjepartsbiblioteker til at afkode NMEA-sætninger, kan du så skrive din egen afkoder til at udtrække breddegrad og længdegrad fra NMEA-sætninger?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Gennemgang og selvstudium

* Læs mere om geospatiale koordinater på [Wikipedias side om geografiske koordinatsystemer](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Læs om primærmeridianer på andre himmellegemer end Jorden på [Wikipedias side om primærmeridianer](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Undersøg de forskellige GPS-systemer fra forskellige landes regeringer og politiske unioner, såsom EU, Japan, Rusland, Indien og USA.

## Opgave

[Undersøg andre GPS-data](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
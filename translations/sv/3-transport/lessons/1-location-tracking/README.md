# Platsspårning

![En översikt över lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introduktion

Den huvudsakliga processen för att få mat från en lantbrukare till en konsument innebär att lådor med produkter lastas på lastbilar, fartyg, flygplan eller andra kommersiella transportfordon och att maten levereras någonstans – antingen direkt till en kund eller till en central knutpunkt eller ett lager för vidare hantering. Hela processen från början till slut, från gård till konsument, är en del av en process som kallas *leveranskedja*. Videon nedan från W. P. Carey School of Business vid Arizona State University går närmare in på begreppet leveranskedja och hur den hanteras.

[![Vad är hantering av leveranskedjan? En video från W. P. Carey School of Business vid Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klicka på bilden ovan för att titta på en video

Genom att lägga till IoT-enheter kan du förbättra leveranskedjan avsevärt, så att du kan hålla reda på var föremål befinner sig, planera transporter och godshantering bättre och reagera snabbare på problem.

När du hanterar en fordonsflotta, till exempel lastbilar, är det bra att veta var varje fordon befinner sig vid en viss tidpunkt. Fordon kan utrustas med GPS-sensorer som skickar sin position till IoT-system, så att ägarna kan fastställa deras position, se vilken rutt de har kört och veta när de kommer fram till sin destination. De flesta fordon kör utanför Wi-Fi-täckning och använder därför mobilnät för att skicka den här typen av data. Ibland är GPS-sensorn inbyggd i mer avancerade IoT-enheter, till exempel elektroniska körjournaler. Dessa enheter håller reda på hur länge en lastbil har varit i trafik för att säkerställa att förarna följer lokala lagar om arbetstid.

I den här lektionen får du lära dig att spåra ett fordons position med hjälp av en Global Positioning System- (GPS-) sensor.

I den här lektionen går vi igenom:

* [Uppkopplade fordon](#connected-vehicles)
* [Geospatiala koordinater](#geospatial-coordinates)
* [Global Positioning Systems (GPS)](#global-positioning-systems-gps)
* [Läsa GPS-sensordata](#read-gps-sensor-data)
* [NMEA GPS-data](#nmea-gps-data)
* [Avkoda GPS-sensordata](#decode-gps-sensor-data)

## Uppkopplade fordon

IoT förändrar varutransporter genom att skapa flottor av *uppkopplade fordon*. Dessa fordon är uppkopplade till centrala IT-system och rapporterar information om sin position och annan sensordata. En flotta av uppkopplade fordon har många fördelar:

* Platsspårning – du kan fastställa var ett fordon befinner sig när som helst, vilket gör att du kan:

  * få aviseringar när ett fordon snart kommer fram till en destination, så att en arbetsgrupp kan förbereda lossningen
  * lokalisera stulna fordon
  * kombinera plats- och ruttdata med trafikinformation för att leda om fordon mitt under resan
  * följa skatteregler. I vissa länder debiteras fordon utifrån hur många kilometer de kör på allmänna vägar (som [Nya Zeelands RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), så det blir enklare att beräkna den skatt som ska betalas om man vet när ett fordon kör på allmänna vägar respektive privata vägar.
  * veta var underhållspersonal ska skickas om ett fordon går sönder

* Förartelemetri – möjligheten att säkerställa att förarna håller hastighetsbegränsningarna, tar kurvor i lämplig hastighet, bromsar tidigt och effektivt samt kör säkert. Uppkopplade fordon kan också ha kameror som spelar in incidenter. Detta kan kopplas till försäkringen, vilket ger lägre premier för bra förare.

* Efterlevnad av regler om förarnas arbetstid – att säkerställa att förarna bara kör under de timmar de enligt lag får köra, baserat på när de startar och stänger av motorn.

Dessa fördelar kan kombineras – till exempel kan reglerna om förarnas arbetstid kombineras med platsspårning för att leda om förare om de inte kan nå sin destination inom den tillåtna körtiden. De kan även kombineras med annan fordonsspecifik telemetri, till exempel temperaturdata från temperaturkontrollerade lastbilar. Då kan fordon ledas om om den aktuella rutten innebär att godset inte kan hållas vid rätt temperatur.

> 🎓 Logistik är processen att transportera varor från en plats till en annan, till exempel från en gård till en stormarknad via ett eller flera lager. En lantbrukare packar lådor med tomater som lastas på en lastbil, levereras till ett centrallager och lastas på en andra lastbil. Den kan innehålla en blandning av olika slags produkter som sedan levereras till en stormarknad.

Den viktigaste komponenten i fordonsspårning är GPS – sensorer som kan fastställa sin position var som helst på jorden. I den här lektionen får du lära dig att använda en GPS-sensor, med början i hur man anger en position på jorden.

## Geospatiala koordinater

Geospatiala koordinater används för att ange punkter på jordens yta, på samma sätt som koordinater kan användas för att rita en pixel på en datorskärm eller placera stygn i korsstygnsbroderi. En enskild punkt anges med ett par koordinater. Microsofts campus i Redmond, Washington, USA ligger till exempel på 47.6423109, -122.1390293.

### Latitud och longitud

Jorden är ett klot – en tredimensionell cirkel. Därför anges punkter genom att dela in den i 360 grader, precis som cirklars geometri. Latitud mäter antalet grader från norr till söder, medan longitud mäter antalet grader från öster till väster.

> 💁 Ingen vet egentligen varför cirklar ursprungligen delades in i 360 grader. Wikipedia-sidan om [gradens (vinkel) på Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) tar upp några möjliga förklaringar.

![Latitudlinjer från 90° vid Nordpolen, 45° halvvägs mellan Nordpolen och ekvatorn, 0° vid ekvatorn, -45° halvvägs mellan ekvatorn och Sydpolen och -90° vid Sydpolen](../../../../../translated_images/sv/latitude-lines.11d8d91dfb2014a5.webp)

Latitud mäts med linjer som går runt jorden parallellt med ekvatorn och delar in norra och södra halvklotet i 90° vardera. Ekvatorn ligger vid 0°, Nordpolen vid 90°, även kallat 90° nord, och Sydpolen vid -90°, eller 90° syd.

Longitud mäts som antalet grader österut och västerut. Longitudens 0°-utgångspunkt kallas *nollmeridianen*, och fastställdes 1884 som en linje från Nordpolen till Sydpolen som går genom [Royal Observatory i Greenwich, England](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Longitudlinjer från -180° väster om nollmeridianen, till 0° på nollmeridianen och till 180° öster om nollmeridianen](../../../../../translated_images/sv/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 En meridian är en tänkt rät linje som går från Nordpolen till Sydpolen och bildar en halvcirkel.

För att mäta en punkts longitud mäter man antalet grader runt ekvatorn från nollmeridianen till den meridian som passerar genom punkten. Longituden går från -180°, eller 180° väst, via 0° vid nollmeridianen till 180°, eller 180° öst. 180° och -180° anger samma punkt, antimeridianen eller den 180:e meridianen. Det är en meridian på jordens motsatta sida från nollmeridianen.

> 💁 Antimeridianen ska inte förväxlas med den internationella datumlinjen, som ligger ungefär på samma plats men inte är en rak linje och som går i sicksack för att följa geopolitiska gränser.

✅ Gör lite efterforskningar: Försök ta reda på latitud och longitud för din nuvarande position.

### Grader, minuter och sekunder kontra decimalgrader

Traditionellt har latitud och longitud mätts med sexagesimal notation, eller bas 60, ett talsystem som användes av de forntida babylonierna, som gjorde de första mätningarna och anteckningarna av tid och avstånd. Du använder förmodligen sexagesimal notation varje dag utan att ens tänka på det – när du delar in timmar i 60 minuter och minuter i 60 sekunder.

Longitud och latitud mäts i grader, minuter och sekunder, där en minut är 1/60 av en grad och en sekund är 1/60 minut.

Vid ekvatorn gäller till exempel:

* 1° latitud är **111,3 kilometer**
* 1 latitudsminut är 111,3/60 = **1,855 kilometer**
* 1 latitudssekund är 1,855/60 = **0,031 kilometer**

Minuttecknet är ett enkelt citattecken och sekundtecknet är ett dubbelt citattecken. Till exempel skrivs 2 grader, 17 minuter och 43 sekunder som 2°17'43". Delar av sekunder anges med decimaler, till exempel är en halv sekund 0°0'0.5".

Datorer arbetar inte med bas 60, så när GPS-data används i de flesta datorsystem anges koordinaterna som decimalgrader. 2°17'43" är till exempel 2.295277. Gradtecknet utelämnas vanligtvis.

Koordinater för en punkt anges alltid som `latitude, longitude`, så det tidigare exemplet med Microsofts campus vid 47.6423109,-122.117198 har:

* en latitud på 47.6423109 (47.6423109 grader norr om ekvatorn)
* en longitud på -122.1390293 (122.1390293 grader väster om nollmeridianen).

![Microsofts campus vid 47.6423109,-122.117198](../../../../../translated_images/sv/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Global Positioning Systems (GPS)

GPS-system använder flera satelliter som kretsar runt jorden för att fastställa din position. Du har förmodligen använt GPS-system utan att ens veta om det – för att hitta din position i en kartapp på telefonen, till exempel Apple Maps eller Google Maps, för att se var din resa befinner sig i en taxiapplikation som Uber eller Lyft, eller när du använder satellitnavigering (satellitnavigation) i bilen.

> 🎓 Satelliterna i satellitnavigering är GPS-satelliter!

GPS-system fungerar genom att ett antal satelliter skickar signaler med varje satellits aktuella position och en exakt tidsstämpel. Signalerna skickas med radiovågor och fångas upp av en antenn i GPS-sensorn. En GPS-sensor tar emot signalerna och använder den aktuella tiden för att mäta hur lång tid det tog för signalen att nå sensorn från satelliten. Eftersom radiovågor färdas med konstant hastighet kan GPS-sensorn använda den skickade tidsstämpeln för att räkna ut hur långt sensorn befinner sig från satelliten. Genom att kombinera data från minst tre satelliter med de positioner som skickats kan GPS-sensorn fastställa sin position på jorden.

> 💁 GPS-sensorer behöver antenner för att fånga upp radiovågor. Antennerna som är inbyggda i lastbilar och bilar med GPS ombord är placerade för att få en bra signal, vanligtvis på vindrutan eller taket. Om du använder ett separat GPS-system, till exempel en smarttelefon eller en IoT-enhet, måste du se till att antennen som är inbyggd i GPS-systemet eller telefonen har fri sikt mot himlen, till exempel genom att montera den på vindrutan.

![Genom att känna till avståndet från sensorn till flera satelliter kan positionen beräknas](../../../../../translated_images/sv/gps-satellites.04acf1148fe25fbf.webp)

GPS-satelliterna kretsar runt jorden och befinner sig inte på en fast punkt ovanför sensorn. Därför innehåller positionsdata även höjd över havet, utöver latitud och longitud.

GPS-system hade tidigare en begränsning av noggrannheten som infördes av den amerikanska militären, vilket begränsade noggrannheten till omkring 5 meter. Begränsningen togs bort år 2000, vilket möjliggjorde en noggrannhet på 30 centimeter. Det går inte alltid att uppnå denna noggrannhet på grund av störningar i signalerna.

✅ Om du har en smarttelefon kan du öppna kartappen och se hur exakt din position är. Det kan ta en stund för telefonen att hitta flera satelliter och fastställa en mer exakt position.

> 💁 Satelliterna innehåller atomur som är otroligt exakta, men de går 38 mikrosekunder (0,0000038 sekunder) per dygn efter atomuren på jorden, eftersom tiden går långsammare när hastigheten ökar, vilket förutsägs av Einsteins teorier om den speciella och allmänna relativitetsteorin. Satelliterna färdas snabbare än jordens rotation. Denna avvikelse har använts för att bevisa förutsägelserna inom den speciella och allmänna relativitetsteorin och måste korrigeras i utformningen av GPS-system. Tiden går bokstavligen långsammare på en GPS-satellit.

GPS-system har utvecklats och tagits i bruk av flera länder och politiska unioner, däribland USA, Ryssland, Japan, Indien, EU och Kina. Moderna GPS-sensorer kan ansluta till de flesta av dessa system för att snabbare och mer exakt fastställa positionen.

> 🎓 Grupperna av satelliter i varje system kallas konstellationer.

## Läsa GPS-sensordata

De flesta GPS-sensorer skickar GPS-data via UART.

> ⚠️ UART behandlades i [projekt 2, lektion 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Gå tillbaka till den lektionen om det behövs.

Du kan använda en GPS-sensor på din IoT-enhet för att hämta GPS-data.

### Uppgift – anslut en GPS-sensor och läs GPS-data

Följ den relevanta guiden för att läsa GPS-data med din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Enkortsdator – Raspberry Pi](pi-gps-sensor.md)
* [Enkortsdator – virtuell enhet](virtual-device-gps-sensor.md)

## NMEA GPS-data

När du körde koden såg du kanske något som verkade vara obegripligt i utdata. Det här är faktiskt standardiserade GPS-data, och allt har en betydelse.

GPS-sensorer skickar data med NMEA-meddelanden enligt standarden NMEA 0183. NMEA är en förkortning för [National Marine Electronics Association](https://www.nmea.org), en USA-baserad branschorganisation som fastställer standarder för kommunikation mellan marin elektronik.

> 💁 Den här standarden är proprietär och kostar minst US$2,000, men tillräckligt mycket information om den finns tillgänglig offentligt för att större delen av standarden har kunnat bakåtutvecklas och användas i öppen källkod och annan icke-kommersiell kod.

Dessa meddelanden är textbaserade. Varje meddelande består av en *mening* som börjar med ett `$` tecken, följt av två tecken som anger meddelandets källa (t.ex. GP för det amerikanska GPS-systemet, GN för GLONASS, det ryska GPS-systemet), och tre tecken som anger typen av meddelande. Resten av meddelandet består av fält som separeras med kommatecken och avslutas med ett nyradstecken.

Några av de meddelandetyper som kan tas emot är:

| Typ | Beskrivning |
| ---- | ----------- |
| GGA | GPS-fixdata, inklusive GPS-sensorns latitud, longitud och höjd, samt antalet satelliter som används för att beräkna positionen. |
| ZDA | Aktuellt datum och aktuell tid, inklusive den lokala tidszonen |
| GSV | Information om satelliterna som är inom synhåll – det vill säga satelliter som GPS-sensorn kan ta emot signaler från |

> 💁 GPS-data innehåller tidsstämplar, så vid behov kan din IoT-enhet hämta tiden från en GPS-sensor i stället för att förlita sig på en NTP-server eller en intern realtidsklocka.

GGA-meddelandet innehåller den aktuella positionen i formatet `(dd)dmm.mmmm` formatet, tillsammans med ett enda tecken som anger riktningen. I `d` i formatet anger grader, medan `m` anger minuter, med sekunder som decimaler av minuter. Till exempel skulle 2°17'43" motsvara 217.716666667 – 2 grader, 17.716666667 minuter.

Riktningsbokstaven kan vara `N` eller `S` för latitud för att ange norr eller söder, och `E` eller `W` för longitud för att ange öster eller väster. Till exempel skulle en latitud på 2°17'43" ha riktningsbokstaven `N`, medan -2°17'43" skulle ha riktningsbokstaven `S`.

Till exempel – NMEA-meningen `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Latituddelen är `4738.538654,N`, vilket omvandlas till 47.6423109 i decimala grader. `4738.538654` är 47.6423109, och riktningen är `N` (norr), så det är en positiv latitud.

* Longituddelen är `12208.341758,W`, vilket omvandlas till -122.1390293 i decimala grader. `12208.341758` är 122.1390293°, och riktningen är `W` (väster), så det är en negativ longitud.

## Avkoda GPS-sensordata

I stället för att använda råa NMEA-data är det bättre att avkoda dem till ett mer användbart format. Det finns flera bibliotek med öppen källkod som kan hjälpa dig att extrahera användbara data från råa NMEA-meddelanden.

### Uppgift – avkoda GPS-sensordata

Gå igenom den relevanta guiden för att avkoda GPS-sensordata med din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-gps-decode.md)

---

## 🚀 Utmaning

Skriv en egen NMEA-avkodare! I stället för att förlita dig på tredjepartsbibliotek för att avkoda NMEA-meningar, kan du skriva en egen avkodare för att extrahera latitud och longitud från NMEA-meningar?

## Kunskapstest efter lektionen

[Kunskapstest efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Repetition och självstudier

* Läs mer om geospatiala koordinater på sidan [Geografiskt koordinatsystem på Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Läs om nollmeridianer på andra himlakroppar än jorden på sidan [Nollmeridianen på Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Ta reda på mer om de olika GPS-systemen från olika länders regeringar och politiska unioner, till exempel EU, Japan, Ryssland, Indien och USA.

## Uppgift

[Undersök andra GPS-data](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
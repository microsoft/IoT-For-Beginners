# En djupare inblick i IoT

![En översikt av lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-2.324b0580d620c25e.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

Den här lektionen hölls som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen hölls som två videor – en entimmeslektion och en entimmes frågestund där vi fördjupade oss i delar av lektionen och besvarade frågor.

[![Lektion 2: En djupare inblick i IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lektion 2: En djupare inblick i IoT – frågestund](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Klicka på bilderna ovan för att se videorna

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introduktion

I den här lektionen går vi djupare in på några av begreppen från den förra lektionen.

I den här lektionen går vi igenom:

* [Komponenter i ett IoT-program](#components-of-an-iot-application)
* [Fördjupning i mikrokontroller](#deeper-dive-into-microcontrollers)
* [Fördjupning i enkortsdatorer](#deeper-dive-into-single-board-computers)

## Komponenter i ett IoT-program

De två komponenterna i ett IoT-program är *internet* och *saken*. Låt oss titta lite närmare på de här två komponenterna.

### Saken

![En Raspberry Pi 4](../../../../../translated_images/sv/raspberry-pi-4.fd4590d308c3d456.webp)

Den **sak** i IoT syftar på en enhet som kan interagera med den fysiska världen. De här enheterna är vanligtvis små, billiga datorer som arbetar med låg hastighet och låg strömförbrukning – till exempel enkla mikrokontroller med kilobyte RAM (i motsats till gigabyte i en PC) som bara körs med några hundra megahertz (i motsats till gigahertz i en PC), men som ibland förbrukar så lite ström att de kan drivas med batterier i veckor, månader eller till och med år.

De här enheterna interagerar med den fysiska världen, antingen genom att använda sensorer för att samla in data från omgivningen eller genom att styra utgångar eller aktuatorer för att åstadkomma fysiska förändringar. Ett typiskt exempel är en smart termostat – en enhet med en temperatursensor, ett sätt att ställa in önskad temperatur, till exempel en ratt eller pekskärm, och en anslutning till ett värme- eller kylsystem som kan slås på när den uppmätta temperaturen ligger utanför det önskade intervallet. Temperatursensorn känner av att rummet är för kallt och en aktuator slår på värmen.

![Ett diagram som visar temperatur och en ratt som ingångar till en IoT-enhet, och styrning av ett element som utgång](../../../../../translated_images/sv/basic-thermostat.a923217fd1f37e5a.webp)

Många olika slags saker kan fungera som IoT-enheter, från särskild hårdvara som känner av en enda sak till enheter för allmänt bruk, till och med din smartphone! En smartphone kan använda sensorer för att känna av omvärlden och aktuatorer för att interagera med den – till exempel genom att använda en GPS-sensor för att fastställa din position och en högtalare för att ge dig vägbeskrivningar till en destination.

✅ Tänk på andra system omkring dig som läser data från en sensor och använder den för att fatta beslut. Ett exempel är termostaten i en ugn. Kan du komma på fler?

### Internet

Internet **internet** delen av ett IoT-program består av program som IoT-enheten kan ansluta till för att skicka och ta emot data, samt andra program som kan bearbeta data från IoT-enheten och hjälpa till att avgöra vilka kommandon som ska skickas till IoT-enhetens aktuatorer.

En vanlig lösning är att ha någon form av molntjänst som IoT-enheten ansluter till. Molntjänsten hanterar sådant som säkerhet, tar emot meddelanden från IoT-enheten och skickar meddelanden tillbaka till enheten. Molntjänsten ansluter sedan till andra program som kan bearbeta eller lagra sensordata, eller kombinera sensordata med data från andra system för att fatta beslut.

Enheter ansluter inte heller alltid direkt till internet via Wi-Fi eller trådbundna anslutningar. Vissa enheter använder mesh-nätverk för att kommunicera med varandra via tekniker som Bluetooth och ansluter via en hubbenhet som har en internetanslutning.

I exemplet med en smart termostat skulle termostaten ansluta via hemmets Wi-Fi till en molntjänst. Den skulle skicka temperaturdata till molntjänsten, som sedan skulle skriva dem till någon form av databas så att husägaren kan kontrollera aktuella och tidigare temperaturer med en mobilapp. En annan tjänst i molnet skulle känna till vilken temperatur husägaren vill ha och skicka meddelanden via molntjänsten tillbaka till IoT-enheten för att tala om för värmesystemet att slå på eller av.

![Ett diagram som visar temperatur och en ratt som ingångar till en IoT-enhet, IoT-enheten med dubbelriktad kommunikation med molnet, som i sin tur har dubbelriktad kommunikation med en telefon, samt styrning av ett element som utgång från IoT-enheten](../../../../../translated_images/sv/mobile-controlled-thermostat.4a994010473d8d6a.webp)

En ännu smartare version skulle kunna använda AI i molnet tillsammans med data från andra sensorer som är anslutna till andra IoT-enheter, till exempel närvarosensorer som känner av vilka rum som används, samt data som väderinformation och till och med din kalender, för att fatta beslut om hur temperaturen ska regleras på ett smart sätt. Den skulle till exempel kunna stänga av värmen om den ser i din kalender att du är på semester, eller stänga av värmen i enskilda rum beroende på vilka rum du använder. Den skulle lära sig av data och bli allt mer träffsäker över tid.

![Ett diagram som visar flera temperatursensorer och en ratt som ingångar till en IoT-enhet, IoT-enheten med dubbelriktad kommunikation med molnet, som i sin tur har dubbelriktad kommunikation med en telefon, en kalender och en vädertjänst, samt styrning av ett element som utgång från IoT-enheten](../../../../../translated_images/sv/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Vilka andra data skulle kunna göra en internetansluten termostat smartare?

### IoT vid nätverkskanten

Även om I i IoT står för internet behöver de här enheterna inte ansluta till internet. I vissa fall kan enheter ansluta till kantenheter – gateway-enheter som körs i ditt lokala nätverk. Det innebär att du kan bearbeta data utan att göra anrop över internet. Det kan gå snabbare när du har mycket data eller en långsam internetanslutning, och gör det möjligt att arbeta offline när internetanslutning inte är möjlig, till exempel på ett fartyg eller i ett katastrofområde under en humanitär kris. Det gör det också möjligt att hålla data privata. Vissa enheter innehåller bearbetningskod som skapats med molnverktyg och kör den lokalt för att samla in data och reagera på dem utan att använda en internetanslutning för att fatta beslut.

Ett exempel är en smart hemenhet som Apple HomePod, Amazon Alexa eller Google Home. Den lyssnar på din röst med hjälp av AI-modeller som tränats i molnet men körs lokalt på enheten. Enheterna ”vaknar” när ett visst ord eller en viss fras sägs, och först då skickar de ditt tal över internet för bearbetning. Enheten slutar skicka tal vid en lämplig tidpunkt, till exempel när den känner av en paus i ditt tal. Allt du säger innan du väcker enheten med väckningsordet, och allt du säger efter att enheten har slutat lyssna, skickas inte över internet till enhetens leverantör och förblir därför privat.

✅ Tänk på andra situationer där integritet är viktig, så att det vore bättre att bearbeta data vid nätverkskanten i stället för i molnet. En ledtråd: tänk på IoT-enheter med kameror eller andra bildenheter.

### IoT-säkerhet

Säkerhet är en viktig fråga vid alla internetanslutningar. Det finns ett gammalt skämt om att S:et i IoT står för säkerhet – men IoT har inget S, vilket antyder att det inte är säkert.

IoT-enheter ansluter till en molntjänst och är därför bara så säkra som molntjänsten. Om molntjänsten tillåter vilken enhet som helst att ansluta kan skadliga data skickas eller virusattacker genomföras. Det kan få mycket verkliga konsekvenser eftersom IoT-enheter interagerar med och styr andra enheter. Till exempel [Stuxnet-masken](https://wikipedia.org/wiki/Stuxnet) manipulerade ventiler i centrifuger för att skada dem. Hackare har också utnyttjat [bristande säkerhet för att få åtkomst till babyvakter](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) och andra övervakningsenheter för hemmet.

> 💁 Ibland körs IoT-enheter och kantenheter i ett nätverk som är helt isolerat från internet för att hålla data privata och säkra. Detta kallas [air-gapping](https://wikipedia.org/wiki/Air_gap_(networking)).

## Fördjupning i mikrokontroller

I den förra lektionen introducerade vi mikrokontroller. Nu ska vi titta närmare på dem.

### CPU

CPU:n är mikrokontrollerns ”hjärna”. Det är processorn som kör din kod och kan skicka data till och ta emot data från alla anslutna enheter. CPU:er kan ha en eller flera kärnor – i praktiken en eller flera CPU:er som kan arbeta tillsammans för att köra din kod.

CPU:er är beroende av en klocka som tickar miljontals eller miljarder gånger i sekunden. Varje tick, eller cykel, synkroniserar de åtgärder som CPU:n kan utföra. Vid varje tick kan CPU:n köra en instruktion från ett program, till exempel hämta data från en extern enhet eller utföra en matematisk beräkning. Den här regelbundna cykeln gör att alla åtgärder hinner slutföras innan nästa instruktion bearbetas.

Ju snabbare klockcykel, desto fler instruktioner kan bearbetas varje sekund och desto snabbare är CPU:n. CPU-hastigheter mäts i [hertz (Hz)](https://wikipedia.org/wiki/Hertz), en standardenhet där 1 Hz betyder en cykel eller klocktick per sekund.

> 🎓 CPU-hastigheter anges ofta i MHz eller GHz. 1 MHz är 1 miljon Hz och 1 GHz är 1 miljard Hz.

> 💁 CPU:er kör program med hjälp av [hämta-avkoda-exekvera-cykeln](https://wikipedia.org/wiki/Instruction_cycle). Vid varje klocktick hämtar CPU:n nästa instruktion från minnet, avkodar den och kör den, till exempel med hjälp av en aritmetisk logikenhet (ALU) för att addera två tal. Vissa instruktioner tar flera tick att köra, så nästa cykel börjar vid nästa tick efter att instruktionen har slutförts.

![Hämta-avkoda-exekvera-cyklerna, där hämtningen hämtar en instruktion från programmet som lagras i RAM och sedan avkodas och körs på en CPU](../../../../../translated_images/sv/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontroller har mycket lägre klockhastigheter än stationära eller bärbara datorer, och även än de flesta smartphones. Wio Terminal har till exempel en CPU som körs i 120 MHz, eller 120 000 000 cykler per sekund.

✅ En genomsnittlig PC eller Mac har en CPU med flera kärnor som körs i flera gigahertz, vilket innebär att klockan tickar miljarder gånger i sekunden. Ta reda på datorns klockhastighet och jämför hur många gånger snabbare den är än Wio Terminal.

Varje klockcykel förbrukar ström och alstrar värme. Ju snabbare tick, desto mer ström förbrukas och desto mer värme alstras. PC-datorer har kylflänsar och fläktar som leder bort värmen. Utan dem skulle datorerna överhettas och stängas av inom några sekunder. Mikrokontroller har ofta ingetdera eftersom de är mycket svalare och därför körs mycket långsammare. PC-datorer drivs med nätström eller stora batterier i några timmar, medan mikrokontroller kan drivas med små batterier i dagar, månader eller till och med år. Mikrokontroller kan också ha kärnor som körs med olika hastigheter och växlar till långsammare kärnor med låg strömförbrukning när belastningen på CPU:n är låg, för att minska strömförbrukningen.

> 💁 Vissa PC- och Mac-datorer använder samma blandning av snabba kärnor med hög strömförbrukning och långsammare kärnor med låg strömförbrukning, och växlar mellan dem för att spara batteri. M1-chippet i de senaste Apple-datorerna kan till exempel växla mellan fyra prestandakärnor och fyra effektivitetskärnor för att optimera batteritid eller hastighet, beroende på vilken uppgift som körs.

✅ Läs på lite: Läs om CPU:er i [Wikipedia-artikeln om CPU](https://wikipedia.org/wiki/Central_processing_unit)

#### Uppgift

Undersök Wio Terminal.

Om du använder Wio Terminal i de här lektionerna kan du försöka hitta CPU:n. Leta upp avsnittet *Maskinvaruöversikt* på [produktsidan för Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) för att se en bild av insidan, och försök hitta CPU:n genom det genomskinliga plastfönstret på baksidan.

### Minne

Mikrokontroller har vanligtvis två typer av minne – programminne och direktminne (RAM).

Programminnet är icke-flyktigt, vilket innebär att det som har skrivits till det finns kvar även när enheten saknar ström. Det här minnet lagrar programkoden.

RAM är minnet som programmet använder när det körs. Det innehåller variabler som programmet har allokerat och data som samlats in från kringutrustning. RAM är flyktigt; när strömmen bryts går innehållet förlorat, vilket i praktiken återställer programmet.

> 🎓 Programminnet lagrar koden och finns kvar även när enheten saknar ström.

> 🎓 RAM används för att köra programmet och återställs när enheten saknar ström.

Precis som processorn är minnet i en mikrokontroller flera storleksordningar mindre än i en PC eller Mac. En typisk PC kan ha 8 gigabyte (GB) RAM, eller 8 000 000 000 byte, där varje byte rymmer en bokstav eller ett tal mellan 0 och 255. En mikrokontroller har bara kilobyte (KB) RAM, där en kilobyte är 1 000 byte. Wio Terminal som nämndes ovan har 192 KB RAM, eller 192 000 byte – mer än 40 000 gånger mindre än en genomsnittlig PC!

Diagrammet nedan visar den relativa storleksskillnaden mellan 192 KB och 8 GB – den lilla pricken i mitten motsvarar 192 KB.

![En jämförelse mellan 192 KB och 8 GB – mer än 40 000 gånger större](../../../../../translated_images/sv/ram-comparison.6beb73541b42ac6f.webp)

Programlagringen är också mindre än i en PC. En typisk PC kan ha en hårddisk på 500 GB för programlagring, medan en mikrokontroller kanske bara har kilobyte eller möjligen några megabyte (MB) lagringsutrymme (1 MB är 1 000 KB, eller 1 000 000 byte). Wio Terminal har 4 MB programlagring.

✅ Ta reda på lite mer: Hur mycket RAM och lagringsutrymme har datorn du använder för att läsa det här? Hur står det sig jämfört med en mikrokontroller?

### Ingång/Utgång

Mikrokontroller behöver in- och utgångs- (I/O) allmänna in/utgångs (GPIO) pinnar för att läsa data från sensorer och skicka styrsignaler till aktuatorer. De innehåller vanligtvis flera in- och utgångs- (det vill säga att de tar emot en signal), eller utgångar (de skickar en signal).

🧠⬅️ Ingångspinnar används för att läsa av värden från sensorer

🧠➡️ Utgångspinnar skickar instruktioner till aktuatorer

✅ Du får lära dig mer om det här i en senare lektion.

#### Uppgift

Undersök Wio Terminal.

Om du använder en Wio Terminal i de här lektionerna kan du leta reda på GPIO-pinnarna. Leta reda på avsnittet *Pinout-diagram* på [produktsidan för Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) för att ta reda på vilka pinnar som är vilka. Wio Terminal levereras med en dekal som du kan fästa på baksidan och som visar pinnumren. Sätt fast den nu om du inte redan har gjort det.

### Fysisk storlek

Mikrokontroller är vanligtvis små. Den minsta, en [Freescale Kinetis KL03 MCU är så liten att den får plats i fördjupningen på en golfboll](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Bara processorn i en PC kan vara 40 mm x 40 mm, och då är kylflänsar och fläktar som krävs för att processorn ska kunna köras i mer än några sekunder utan att överhettas inte inräknade. Den är alltså betydligt större än en komplett mikrokontroller. Wio Terminal-utvecklingskortet med mikrokontroller, hölje, skärm och olika anslutningar och komponenter är inte mycket större än en naken Intel i9-processor och betydligt mindre än processorn med kylfläns och fläkt!

| Enhet                          | Storlek                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| Intel i9-processor, kylfläns och fläkt | 136 mm x 145 mm x 103 mm |

### Ramverk och operativsystem

På grund av sin låga hastighet och lilla minnesstorlek kör mikrokontroller inte något operativsystem (OS) i ordets vanliga bemärkelse. Operativsystemet som får datorn att fungera (Windows, Linux eller macOS) kräver mycket minne och processorkraft för att utföra uppgifter som är helt onödiga för en mikrokontroller. Kom ihåg att mikrokontroller vanligtvis programmeras för att utföra en eller flera mycket specifika uppgifter, till skillnad från en allmän dator som en PC eller Mac, som behöver stödja ett användargränssnitt, spela musik eller film, tillhandahålla verktyg för att skriva dokument eller kod, spela spel eller surfa på internet.

För att programmera en mikrokontroller utan ett operativsystem behöver du verktyg som låter dig bygga koden så att mikrokontrollern kan köra den, med hjälp av API:er som kan kommunicera med kringutrustning. Alla mikrokontroller är olika, så tillverkare stöder vanligtvis standardiserade ramverk som låter dig följa ett standardiserat ”recept” för att bygga kod som kan köras på alla mikrokontroller som stöder ramverket.

Du kan programmera mikrokontroller med ett operativsystem – ofta kallat ett realtidsoperativsystem (RTOS), eftersom dessa är utformade för att hantera sändning av data till och från kringutrustning i realtid. Dessa operativsystem är mycket resurssnåla och har funktioner som:

* Flertrådning, som gör att koden kan köra mer än ett kodblock samtidigt, antingen på flera kärnor eller genom att turas om på en kärna
* Nätverk för säker kommunikation över internet
* Grafiskt användargränssnitt (GUI) komponenter för att bygga användargränssnitt (UI) på enheter med skärmar.

✅ Läs på om några olika RTOS:er: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino-logotypen](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) är förmodligen det populäraste ramverket för mikrokontroller, särskilt bland studenter, hobbyister och skapare. Arduino är en elektronikplattform med öppen källkod som kombinerar programvara och maskinvara. Du kan köpa Arduino-kompatibla kort från Arduino själva eller från andra tillverkare och sedan programmera med Arduino-ramverket.

Arduino-kort programmeras i C eller C++. Med C/C++ kan koden kompileras till en mycket liten storlek och köras snabbt, vilket behövs på en enhet med begränsade resurser som en mikrokontroller. Kärnan i ett Arduino-program kallas en skiss och är C/C++-kod med två funktioner – `setup` och `loop`. När kortet startar kör Arduino-ramverkets kod `setup` funktionen en gång och kör sedan `loop` funktionen om och om igen, oavbrutet tills strömmen stängs av.

Du skriver startkoden i `setup` funktionen, till exempel för att ansluta till WiFi och molntjänster eller initiera pinnar för in- och utgång. I loop-koden placerar du sedan bearbetningskod, till exempel för att läsa av en sensor och skicka värdet till molnet. Vanligtvis lägger du in en fördröjning i varje loop. Om du till exempel bara vill skicka sensordata var tionde sekund lägger du till en fördröjning på tio sekunder i slutet av loopen, så att mikrokontrollern kan gå i viloläge och spara ström. Sedan körs loopen igen när det behövs, tio sekunder senare.

![En Arduino-skiss som först kör setup och sedan kör loop om och om igen](../../../../../translated_images/sv/arduino-sketch.79590cb837ff7a7c.webp)

✅ Den här programarkitekturen kallas en *händelseloop* eller *meddelandeloop*. Många applikationer använder den här strukturen under huven, och den är standard för de flesta skrivbordsprogram som körs på operativsystem som Windows, macOS eller Linux. Den `loop` lyssnar efter meddelanden från användargränssnittets komponenter, till exempel knappar, eller från enheter som tangentbordet, och svarar på dem. Du kan läsa mer i den här [artikeln om händelseloopen](https://wikipedia.org/wiki/Event_loop).

Arduino tillhandahåller standardbibliotek för kommunikation med mikrokontroller och I/O-pinnarna, med olika implementationer under huven för att fungera på olika mikrokontroller. Till exempel [`delay` funktionen](https://www.arduino.cc/reference/en/language/functions/time/delay/) pausar programmet under en viss tid, [`digitalRead` funktionen](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) läser av värdet `HIGH` eller `LOW` från den angivna pinnen, oavsett vilket kort koden körs på. Tack vare dessa standardbibliotek kan Arduino-kod som skrivits för ett kort kompileras om för vilket annat Arduino-kort som helst och köras där, förutsatt att pinnarna är desamma och att korten har stöd för samma funktioner.

Det finns ett stort ekosystem av Arduino-bibliotek från tredje part som gör att du kan lägga till extra funktioner i dina Arduino-projekt, till exempel använda sensorer och aktuatorer eller ansluta till molnbaserade IoT-tjänster.

##### Uppgift

Undersök Wio Terminal.

Om du använder en Wio Terminal i de här lektionerna kan du läsa igenom koden du skrev i förra lektionen. Leta reda på `setup` och `loop` funktionen. Följ seriell utdata och se att loop-funktionen anropas upprepade gånger. Prova att lägga till kod i `setup` funktionen som skriver till den seriella porten och se att den koden bara anropas en gång varje gång du startar om enheten. Prova att starta om enheten med strömbrytaren på sidan för att se att detta anropas varje gång enheten startas om.

## Fördjupning i enkortsdatorer

I förra lektionen introducerade vi enkortsdatorer. Nu ska vi titta närmare på dem.

### Raspberry Pi

![Raspberry Pi-logotypen](../../../../../translated_images/sv/raspberry-pi-logo.4efaa16605cee054.webp)

Stiftelsen [Raspberry Pi Foundation](https://www.raspberrypi.org) är en brittisk välgörenhetsorganisation som grundades 2009 för att främja studiet av datavetenskap, särskilt i skolan. Som en del av det arbetet utvecklade de en enkortsdator som kallas Raspberry Pi. Raspberry Pi finns för närvarande i tre varianter – en fullstor version, den mindre Pi Zero och en beräkningsmodul som kan byggas in i din färdiga IoT-enhet.

![En Raspberry Pi 4](../../../../../translated_images/sv/raspberry-pi-4.fd4590d308c3d456.webp)

Den senaste versionen av den fullstora Raspberry Pi är Raspberry Pi 4B. Den har en fyrkärnig (4-kärnig) CPU som körs på 1,5 GHz, 2, 4 eller 8 GB RAM, gigabit-Ethernet, WiFi, 2 HDMI-portar med stöd för 4K-skärmar, en port för ljud- och kompositvideo, USB-portar (2 USB 2.0, 2 USB 3.0), 40 GPIO-pinnar, en kameraanslutning för en Raspberry Pi-kameramodul och en SD-kortplats. Allt detta sitter på ett kort som är 88 mm x 58 mm x 19,5 mm och drivs av en 3 A USB-C-strömadapter. Priset börjar på$35, vilket är mycket billigare än en PC eller Mac.

> 💁 Det finns också Pi400, en allt-i-ett-dator med en Pi4 inbyggd i ett tangentbord.

![En Raspberry Pi Zero](../../../../../translated_images/sv/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero är mycket mindre och har lägre strömförbrukning. Den har en enkelkärnig 1 GHz CPU, 512 MB RAM och WiFi (i modellen Zero W), en enda HDMI-port, en micro-USB-port, 40 GPIO-pinnar, en kameraanslutning för en Raspberry Pi-kameramodul och en SD-kortplats. Den mäter 65 mm x 30 mm x 5 mm och drar mycket lite ström. Zero kostar$5 US-dollar, och W-versionen med WiFi kostar$10.

> 🎓 Processorerna i båda dessa modeller är ARM-processorer, till skillnad från Intel-/och AMD x86- eller x64-processorerna som finns i de flesta PC-datorer och Mac-datorer. De liknar processorerna i vissa mikrokontroller och nästan alla mobiltelefoner, Microsoft Surface X och de nya Apple-datorerna med Apple Silicon.

Alla varianter av Raspberry Pi kör en version av Debian Linux som kallas Raspberry Pi OS. Den finns i en Lite-version utan skrivbordsmiljö, vilket passar utmärkt för projekt utan skärm, och i en fullständig version med skrivbordsmiljö, webbläsare, kontorsprogram, programmeringsverktyg och spel. Eftersom operativsystemet är en version av Debian Linux kan du installera alla program eller verktyg som körs på Debian och har byggts för ARM-processorn i Pi.

#### Uppgift

Undersök Raspberry Pi.

Om du använder en Raspberry Pi i de här lektionerna kan du läsa på om kortets olika maskinvarukomponenter.

* Du hittar information om processorerna som används på [Raspberry Pi:s dokumentationssida för maskinvara](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Läs på om processorn i den Pi-modell du använder.
* Leta reda på GPIO-pinnarna. Läs mer om dem i [Raspberry Pi:s GPIO-dokumentation](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Använd [guiden för GPIO-pinnarnas funktion](https://www.raspberrypi.org/documentation/usage/gpio/README.md) för att identifiera de olika pinnarna på din Pi.

### Programmera enkortsdatorer

Enkortsdatorer är kompletta datorer som kör ett fullständigt operativsystem. Det innebär att det finns ett brett utbud av programmeringsspråk, ramverk och verktyg som du kan använda för att programmera dem, till skillnad från mikrokontroller som är beroende av stöd för kortet i ramverk som Arduino. De flesta programmeringsspråk har bibliotek som kan komma åt GPIO-pinnarna för att skicka och ta emot data från sensorer och aktuatorer.

✅ Vilka programmeringsspråk känner du till? Har de stöd i Linux?

Det vanligaste programmeringsspråket för att bygga IoT-applikationer på en Raspberry Pi är Python. Det finns ett enormt ekosystem av maskinvara som är utformad för Pi, och nästan alla sådana produkter innehåller den kod som behövs för att använda dem som Python-bibliotek. En del av dessa ekosystem bygger på så kallade ”hats” – de kallas så eftersom de sitter ovanpå Pi:n som en hatt och ansluts till de 40 GPIO-pinnarna via en stor kontakt. Dessa hats ger extra funktioner, till exempel skärmar, sensorer, fjärrstyrda bilar eller adaptrar som gör att du kan ansluta sensorer med standardiserade kablar

### Användning av enkortsdatorer i professionella IoT-installationer

Enkortsdatorer används för professionella IoT-driftsättningar, inte bara som utvecklingskort. De kan vara ett kraftfullt sätt att styra maskinvara och köra komplexa uppgifter, till exempel maskininlärningsmodeller. Det finns till exempel en [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) som erbjuder all kraft hos en Raspberry Pi 4, men i ett kompaktare och billigare format utan de flesta portar, utformat för att byggas in i specialanpassad maskinvara.

---

## 🚀 Utmaning

Utmaningen i den förra lektionen var att lista så många IoT-enheter som möjligt som finns i ditt hem, på din skola eller på din arbetsplats. Tror du att varje enhet på listan är byggd kring en mikrokontroller eller en enkortsdator, eller kanske en blandning av båda?

## Kunskapsquiz efter föreläsningen

[Kunskapsquiz efter föreläsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Repetition och självstudier

* Läs [Arduinos kom igång-guide](https://www.arduino.cc/en/Guide/Introduction) för att förstå mer om Arduino-plattformen.
* Läs [introduktionen till Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) för att lära dig mer om Raspberry Pi-datorer.
* Lär dig mer om några av begreppen och förkortningarna i artikeln [”Vad sjutton är CPU:er, MPU:er, MCU:er och GPU:er?” i Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Använd de här guiderna tillsammans med kostnaderna som visas när du följer länkarna i [maskinvaruguiden](../../../hardware.md) för att avgöra vilken maskinvaruplattform du vill använda, eller om du hellre vill använda en virtuell enhet.

## Uppgift

[Jämför mikrokontroller och enkortsdatorer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
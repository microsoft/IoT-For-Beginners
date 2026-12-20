# Introduktion till IoT

![En sketchnoteöversikt över den här lektionen](../../../../../translated_images/sv/lesson-1.2606670fa61ee904.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

Den här lektionen hölls som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen hölls som två videor – en lektion på en timme och en frågestund på en timme där delar av lektionen fördjupades och frågor besvarades.

[![Lektion 1: Introduktion till IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lektion 1: Introduktion till IoT – frågestund](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Klicka på bilderna ovan för att titta på videorna

## Förberedande quiz

[Förberedande quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introduktion

Den här lektionen tar upp några grundläggande ämnen om sakernas internet och hjälper dig att komma igång med att konfigurera din maskinvara.

I den här lektionen går vi igenom:

* [Vad är sakernas internet?](#what-is-the-internet-of-things)
* [IoT-enheter](#iot-devices)
* [Konfigurera din enhet](#set-up-your-device)
* [Tillämpningar av IoT](#applications-of-iot)
* [Exempel på IoT-enheter som kan finnas omkring dig](#examples-of-iot-devices-you-may-have-around-you)

## Vad är sakernas internet?

Uttrycket ”sakernas internet” myntades av [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) 1999 för att beskriva hur internet ansluts till den fysiska världen via sensorer. Sedan dess har uttrycket använts för att beskriva alla enheter som samverkar med den fysiska världen omkring sig, antingen genom att samla in data från sensorer eller genom att åstadkomma interaktioner i den verkliga världen via ställdon (enheter som utför något, till exempel slår på en strömbrytare eller tänder en LED), och som i allmänhet är anslutna till andra enheter eller internet.

> **Sensorer** samlar in information från omvärlden, till exempel genom att mäta hastighet, temperatur eller position.
>
> **Ställdon** omvandlar elektriska signaler till interaktioner i den verkliga världen, till exempel genom att aktivera en strömbrytare, tända lampor, spela upp ljud eller skicka styrsignaler till annan maskinvara, till exempel för att slå på ett eluttag.

IoT som teknikområde omfattar mer än bara enheter – det innefattar molnbaserade tjänster som kan bearbeta sensordata eller skicka begäranden till ställdon som är anslutna till IoT-enheter. Det omfattar även enheter som saknar eller inte behöver internetanslutning, ofta kallade kantenheter. Det är enheter som själva kan bearbeta och reagera på sensordata, vanligtvis med hjälp av AI-modeller som tränats i molnet.

IoT är ett snabbt växande teknikområde. Man uppskattar att 30 miljarder IoT-enheter hade installerats och anslutits till internet i slutet av 2020. Framöver uppskattar man att IoT-enheter år 2025 kommer att samla in nästan 80 zettabyte data, eller 80 biljoner gigabyte. Det är väldigt mycket data!

![Ett diagram som visar antalet aktiva IoT-enheter över tid, med en uppåtgående trend från under 5 miljarder år 2015 till över 30 miljarder år 2025](../../../../../images/connected-iot-devices.svg)

✅ Ta reda på lite mer: Hur stor del av data som genereras av IoT-enheter används faktiskt, och hur mycket går till spillo? Varför ignoreras så mycket data?

Den här datan är nyckeln till IoT:s framgång. För att bli en framgångsrik IoT-utvecklare behöver du förstå vilka data du behöver samla in, hur du samlar in dem, hur du fattar beslut utifrån dem och hur du använder besluten för att vid behov interagera med den fysiska världen.

## IoT-enheter

Bokstaven **T** i IoT står för **Things** – enheter som samverkar med den fysiska världen omkring sig, antingen genom att samla in data från sensorer eller genom att åstadkomma interaktioner i den verkliga världen via ställdon.

Enheter för privat eller kommersiellt bruk, till exempel aktivitetsarmband för konsumenter eller styrsystem för industrimaskiner, är oftast specialtillverkade. De använder specialbyggda kretskort, kanske till och med specialbyggda processorer, som utformats för en viss uppgift – oavsett om de behöver vara tillräckligt små för att bäras på handleden eller tillräckligt tåliga för att fungera i en fabriksmiljö med hög temperatur, stora påfrestningar eller kraftiga vibrationer.

Som utvecklare som lär dig om IoT eller tar fram en prototyp av en enhet behöver du börja med ett utvecklingskort. Det är IoT-enheter för allmänna ändamål, utformade för utvecklare. De har ofta funktioner som saknas på en produktionsenhet, till exempel en uppsättning externa stift för anslutning av sensorer eller ställdon, maskinvara för felsökning eller extra resurser som skulle innebära onödiga kostnader vid storskalig tillverkning.

De här utvecklingskorten brukar delas in i två kategorier – mikrokontrollerkort och enkortsdatorer. De presenteras här, och i nästa lektion går vi in mer i detalj.

> 💁 Din telefon kan också betraktas som en IoT-enhet för allmänna ändamål, med inbyggda sensorer och ställdon. Olika appar använder sensorerna och ställdonen på olika sätt tillsammans med olika molntjänster. Det finns till och med IoT-handledningar där en telefonapp används som IoT-enhet.

### Mikrokontrollerkort

En mikrokontroller (som också kallas MCU, en förkortning av microcontroller unit) är en liten dator som består av:

🧠 En eller flera centralprocessorer (CPU:er) – mikrokontrollerns ”hjärna” som kör programmet

💾 Minne (RAM och programminne) – där program, data och variabler lagras

🔌 Programmerbara indata/utdata (I/O) anslutningar – för kommunikation med externa kringutrustningsenheter (anslutna enheter) som sensorer och ställdon

Mikrokontrollerkort är vanligtvis billiga datorenheter. Genomsnittspriset för kort som används i specialanpassad maskinvara har sjunkit till omkring US$0.50, och vissa enheter kostar så lite som US$0.03. Utvecklingskort kan kosta från så lite som US$4, och priset stiger när du lägger till fler funktioner. En [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), ett utvecklingskort med mikrokontroller från [Seeed studios](https://www.seeedstudio.com) som har sensorer, ställdon, WiFi och en skärm kostar omkring US$30.

![En Wio Terminal](../../../../../translated_images/sv/wio-terminal.b8299ee16587db9a.webp)

> 💁 När du söker på internet efter mikrokontroller bör du vara försiktig med att söka efter termen **MCU** eftersom du då får många träffar om Marvel Cinematic Universe i stället för mikrokontroller.

Mikrokontroller är utformade för att programmeras till att utföra ett begränsat antal mycket specifika uppgifter, i stället för att fungera som datorer för allmänna ändamål, till exempel PC- eller Mac-datorer. Förutom i mycket specifika situationer kan du inte ansluta en skärm, ett tangentbord och en mus och använda dem för allmänna uppgifter.

Utvecklingskort med mikrokontroller har vanligtvis ytterligare sensorer och ställdon ombord. De flesta kort har en eller flera lysdioder som du kan programmera, samt andra komponenter, till exempel standardiserade kontakter för att lägga till fler sensorer eller ställdon från olika tillverkares ekosystem, eller inbyggda sensorer (vanligtvis de populäraste, till exempel temperatursensorer). Vissa mikrokontroller har inbyggd trådlös anslutning, till exempel Bluetooth eller WiFi, eller extra mikrokontroller på kortet för att lägga till den här anslutningen.

> 💁 Mikrokontroller programmeras vanligtvis i C/C++.

### Enkortsdatorer

En enkortsdator är en liten datorenhet där alla delar av en komplett dator sitter på ett enda litet kort. Det är enheter med specifikationer som ligger nära en stationär eller bärbar PC- eller Mac-dator. De kör ett fullständigt operativsystem, men är mindre, drar mindre ström och kostar betydligt mindre.

![En Raspberry Pi 4](../../../../../translated_images/sv/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi är en av de populäraste enkortsdatorerna.

Precis som mikrokontrollerkort har enkortsdatorer en CPU, minne och indata/utdatastift, men de har också fler funktioner, till exempel ett grafikkretskort för anslutning av skärmar, ljudutgångar och USB-portar för tangentbord, möss och andra vanliga USB-enheter som webbkameror och extern lagring. Program lagras på SD-kort eller hårddiskar tillsammans med ett operativsystem, i stället för på ett minneschip som är inbyggt på kortet.

> 🎓 Du kan se en enkortsdator som en mindre och billigare version av den PC- eller Mac-dator du läser det här på, med tillägget av GPIO- (generella indata-/utdata-) stift för att samverka med sensorer och ställdon.

Enkortsdatorer är fullfjädrade datorer och kan därför programmeras i vilket språk som helst. IoT-enheter programmeras vanligtvis i Python.

### Val av maskinvara för resten av lektionerna

Alla följande lektioner innehåller uppgifter där du använder en IoT-enhet för att samverka med den fysiska världen och kommunicera med molnet. Varje lektion stöder tre val av enhet – Arduino (med en Wio Terminal från Seeed Studios), eller en enkortsdator, antingen en fysisk enhet (en Raspberry Pi 4) eller en virtuell enkortsdator som körs på din PC eller Mac.

Du kan läsa om den maskinvara som behövs för att genomföra alla uppgifterna i [maskinvaruguiden](../../../hardware.md).

> 💁 Du behöver inte köpa någon IoT-maskinvara för att genomföra uppgifterna. Du kan göra allt med en virtuell enkortsdator.

Vilken maskinvara du väljer är upp till dig – det beror på vad du har tillgång till hemma eller i skolan och vilket programmeringsspråk du kan eller planerar att lära dig. Båda maskinvarualternativen använder samma sensorekosystem, så om du börjar med det ena kan du byta till det andra utan att behöva ersätta det mesta av utrustningen. Den virtuella enkortsdatorn motsvarar att lära sig på en Raspberry Pi, och det mesta av koden kan överföras till en Pi om du senare skaffar en enhet och sensorer.

### Utvecklingskort med Arduino

Om du är intresserad av att lära dig utveckling för mikrokontroller kan du göra uppgifterna med en Arduino-enhet. Du behöver grundläggande kunskaper i C/C++-programmering, eftersom lektionerna bara lär ut kod som är relevant för Arduino-ramverket, sensorerna och ställdonen som används samt biblioteken som kommunicerar med molnet.

I uppgifterna används [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) med [PlatformIO-tillägget för utveckling av mikrokontroller](https://platformio.org). Om du är van vid Arduino IDE kan du också använda det verktyget, men instruktioner kommer inte att tillhandahållas.

### Utvecklingskit för enkortsdator

Om du är intresserad av att lära dig IoT-utveckling med enkortsdatorer kan du göra uppgifterna med en Raspberry Pi eller en virtuell enhet som körs på din PC eller Mac.

Du behöver grundläggande kunskaper i Python-programmering, eftersom lektionerna bara lär ut kod som är relevant för sensorerna och ställdonen som används samt biblioteken som kommunicerar med molnet.

> 💁 Om du vill lära dig programmera i Python kan du ta en titt på de här två videoserierna:
>
> * [Python för nybörjare](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Mer Python för nybörjare](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

I uppgifterna används [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Om du använder en Raspberry Pi kan du köra den fullständiga skrivbordsversionen av Raspberry Pi OS och göra all programmering direkt på Pi:n med hjälp av [Raspberry Pi OS-versionen av VS Code](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), eller köra Pi:n som en huvudlös enhet och programmera från din PC eller Mac med VS Code och [Remote SSH-tillägget](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) som gör att du kan ansluta till din Pi och redigera, felsöka och köra kod som om du programmerade direkt på den.

Om du väljer det virtuella enhetsalternativet programmerar du direkt på datorn. I stället för att använda sensorer och ställdon använder du ett verktyg som simulerar den här maskinvaran genom att tillhandahålla sensordata som du själv kan ange och visa ställdonens resultat på skärmen.

## Konfigurera din enhet

Innan du kan börja programmera din IoT-enhet behöver du göra några enkla förberedelser. Följ instruktionerna nedan för den enhet du ska använda.

> 💁 Om du inte har någon enhet än kan du läsa [maskinvaruguiden](../../../hardware.md) för att få hjälp med att välja enhet och ta reda på vilken extra maskinvara du behöver köpa. Du behöver inte köpa någon maskinvara, eftersom alla projekt kan köras med virtuell maskinvara.

De här instruktionerna innehåller länkar till tredje parts webbplatser från tillverkarna av den maskinvara eller de verktyg du ska använda. Det gör att du alltid kan följa de senaste instruktionerna för de olika verktygen och den olika maskinvaran.

Följ den relevanta guiden för att konfigurera din enhet och genomföra ett ”Hello World”-projekt. Det blir det första steget i att skapa en IoT-nattlampa under de fyra lektionerna i den här introduktionsdelen.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Enkortsdator – Raspberry Pi](pi.md)
* [Enkortsdator – virtuell enhet](virtual-device.md)

✅ Du använder VS Code för både Arduino och enkortsdatorer. Om du inte har använt det tidigare kan du läsa mer om det på [VS Code-webbplatsen](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Tillämpningar av IoT

IoT omfattar ett stort antal användningsområden inom några breda kategorier:

* IoT för konsumenter
* Kommersiell IoT
* Industriell IoT
* IoT för infrastruktur

✅ Gör lite efterforskningar: Hitta ett konkret exempel för vart och ett av områdena nedan som inte nämns i texten.

### Konsumenternas IoT

Konsumenternas IoT avser IoT-enheter som konsumenter köper och använder i hemmet. Vissa av dessa enheter är otroligt användbara, till exempel smarta högtalare, smarta värmesystem och robotdammsugare. Andra är tveksamma när det gäller nyttan, till exempel röststyrda kranar som man sedan inte kan stänga av eftersom röststyrningen inte hör vad man säger när vattnet rinner.

IoT-enheter för konsumenter gör det möjligt för människor att åstadkomma mer i sin omgivning, särskilt för de 1 miljard människor som har en funktionsnedsättning. Robotdammsugare kan ge personer med rörelsehinder rena golv när de inte kan dammsuga själva. Röststyrda ugnar gör det möjligt för personer med nedsatt syn eller motorik att värma ugnen med rösten. Hälsomätare kan hjälpa patienter att själva följa kroniska sjukdomar genom mer regelbundna och detaljerade uppdateringar om sitt hälsotillstånd. Dessa enheter blir så vanliga att även små barn använder dem i vardagen. Till exempel ställde elever som studerade på distans under covidpandemin in timers på smarta hemenheter för att hålla koll på skolarbetet eller alarm som påminde dem om kommande lektioner.

✅ Vilka IoT-enheter för konsumenter har du på dig eller i ditt hem?

### Kommersiell IoT

Kommersiell IoT omfattar användning av IoT på arbetsplatsen. På ett kontor kan närvarosensorer och rörelsedetektorer styra belysning och värme så att lampor och värme bara är på när de behövs, vilket minskar kostnaderna och koldioxidutsläppen. I en fabrik kan IoT-enheter övervaka säkerhetsrisker, till exempel om arbetare saknar skyddshjälm eller om ljudnivån har nått farliga nivåer. Inom detaljhandeln kan IoT-enheter mäta temperaturen i kylutrymmen och varna butiksägaren om ett kylskåp eller en frys ligger utanför det tillåtna temperaturintervallet. De kan också övervaka varor på hyllorna och tala om för personalen när det är dags att fylla på sådant som har sålts. Transportbranschen förlitar sig alltmer på IoT för att övervaka fordons positioner, registrera körsträckor för vägavgifter, följa upp förares arbetstid och raster eller meddela personalen när ett fordon närmar sig en depå så att de kan förbereda lastning eller lossning.

✅ Vilka kommersiella IoT-enheter finns på din skola eller arbetsplats?

### Industriell IoT (IIoT)

Industriell IoT, eller IIoT, innebär användning av IoT-enheter för att styra och hantera maskiner i stor skala. Det omfattar många olika användningsområden, från fabriker till digitalt jordbruk.

Fabriker använder IoT-enheter på många olika sätt. Maskiner kan övervakas med flera sensorer som mäter exempelvis temperatur, vibrationer och rotationshastighet. Dessa data kan sedan övervakas så att maskinen kan stängas av om värdena hamnar utanför vissa gränser – om den till exempel blir för varm stängs den av. Data kan också samlas in och analyseras över tid för att utföra förebyggande underhåll. Då analyserar AI-modeller data som föregått ett fel och använder den för att förutsäga andra fel innan de inträffar.

Digitalt jordbruk är viktigt om planeten ska kunna försörja den växande befolkningen, särskilt de 2 miljarder människor i 500 miljoner hushåll som är beroende av [självhushållningsjordbruk](https://wikipedia.org/wiki/Subsistence_agriculture). Digitalt jordbruk kan omfatta allt från några sensorer som kostar ett fåtal dollar styck till stora kommersiella anläggningar. En jordbrukare kan börja med att mäta temperaturer och använda [graddagar](https://wikipedia.org/wiki/Growing_degree-day) för att förutsäga när en gröda är redo att skördas. De kan koppla jordfuktighetsmätare till automatiska bevattningssystem för att ge växterna så mycket vatten som behövs, men inte mer, så att grödorna inte torkar ut och vatten inte slösas bort. Jordbrukare går till och med ännu längre och använder drönare, satellitdata och AI för att övervaka grödornas tillväxt, sjukdomar och jordkvalitet över stora jordbruksområden.

✅ Vilka andra IoT-enheter skulle kunna hjälpa jordbrukare?

### IoT för infrastruktur

IoT för infrastruktur handlar om att övervaka och styra den lokala och globala infrastruktur som människor använder varje dag.

[Smarta städer](https://wikipedia.org/wiki/Smart_city) är stadsområden som använder IoT-enheter för att samla in data om staden och använda dem för att förbättra hur staden fungerar. Dessa städer drivs vanligtvis genom samarbeten mellan lokala myndigheter, akademin och lokala företag, som spårar och hanterar allt från transporter till parkering och föroreningar. I Köpenhamn i Danmark är till exempel luftföroreningar viktiga för invånarna, så de mäts och data används för att informera om de renaste cykel- och joggingrutterna.

[Smarta elnät](https://wikipedia.org/wiki/Smart_grid) gör det lättare att analysera elbehovet genom att samla in användningsdata från enskilda hushåll. Dessa data kan vägleda beslut på landsnivå, bland annat om var nya kraftverk ska byggas, och på individnivå genom att ge användarna insikt i hur mycket el de använder, när de använder den och till och med förslag på hur de kan minska kostnaderna, till exempel genom att ladda elbilar på natten.

✅ Om du kunde lägga till IoT-enheter för att mäta vad som helst där du bor, vad skulle du välja?

## Exempel på IoT-enheter som kan finnas omkring dig

Du skulle bli förvånad över hur många IoT-enheter du har omkring dig. Jag skriver det här hemifrån och har följande enheter anslutna till internet, med smarta funktioner som appstyrning, röststyrning eller möjligheten att skicka data till min telefon:

* Flera smarta högtalare
* Kylskåp, diskmaskin, ugn och mikrovågsugn
* Elmätare för solpaneler
* Smarta eluttag
* Videodörrklocka och övervakningskameror
* Smart termostat med flera smarta rumssensorer
* Garageportsöppnare
* Hemunderhållningssystem och röststyrda tv-apparater
* Lampor
* Aktivitets- och hälsomätare

Alla dessa typer av enheter har sensorer och/eller ställdon och kommunicerar med internet. Jag kan se på telefonen om garageporten är öppen och be min smarta högtalare att stänga den åt mig. Jag kan till och med ställa in en timer så att den stängs automatiskt om den fortfarande är öppen på natten. När det ringer på dörren kan jag se på telefonen vem som står där, var jag än befinner mig i världen, och prata med personen via en högtalare och mikrofon som är inbyggda i dörrklockan. Jag kan övervaka mitt blodsocker, min puls och mina sömnmönster och leta efter mönster i data för att förbättra min hälsa. Jag kan styra lamporna via molnet och sitta i mörkret när internetanslutningen slutar fungera.

---

## 🚀 Utmaning

Lista så många IoT-enheter du kan som finns i ditt hem, på din skola eller på din arbetsplats – det kan finnas fler än du tror!

## Quiz efter föreläsningen

[Quiz efter föreläsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Repetition och självstudier

Läs om fördelarna med och misslyckandena för IoT-projekt för konsumenter. Sök efter artiklar på nyhetssajter om när det har gått fel, till exempel på grund av integritetsproblem, hårdvaruproblem eller problem som orsakats av bristande anslutning.

Några exempel:

* Kolla in Twitterkontot **[Internet of Sh*t](https://twitter.com/internetofshit)** *(varning för svordomar)* för några bra exempel på misslyckanden med IoT för konsumenter.
* [c|net – Min Apple Watch räddade mitt liv: fem personer berättar sina historier](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net – ADT-tekniker erkänner sig skyldig till att ha spionerat på kunders kameraflöden i flera år](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(innehållsvarning – voyeurism utan samtycke)*

## Uppgift

[Undersök ett IoT-projekt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
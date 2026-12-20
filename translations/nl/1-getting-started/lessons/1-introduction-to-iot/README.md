# Inleiding tot IoT

![Een overzicht van deze les in sketchnotevorm](../../../../../translated_images/nl/lesson-1.2606670fa61ee904.webp)

> Sketchnote van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [Hello IoT-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). De les werd gegeven in 2 video's: een les van 1 uur en een vragenuur van 1 uur waarin onderdelen van de les verder werden uitgediept en vragen werden beantwoord.

[![Les 1: Inleiding tot IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Les 1: Inleiding tot IoT - vragenuur](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Klik op de afbeeldingen hierboven om de video's te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Inleiding

Deze les behandelt enkele inleidende onderwerpen over het Internet of Things en helpt je op weg met het instellen van je hardware.

In deze les behandelen we:

* [Wat is het 'Internet of Things'?](#what-is-the-internet-of-things)
* [IoT-apparaten](#iot-devices)
* [Je apparaat instellen](#set-up-your-device)
* [Toepassingen van IoT](#applications-of-iot)
* [Voorbeelden van IoT-apparaten die je om je heen kunt hebben](#examples-of-iot-devices-you-may-have-around-you)

## Wat is het 'Internet of Things'?

De term 'Internet of Things' werd bedacht door [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) in 1999, om het verbinden van het internet met de fysieke wereld via sensoren aan te duiden. Sindsdien wordt de term gebruikt voor elk apparaat dat interactie heeft met de fysieke wereld om zich heen, door gegevens van sensoren te verzamelen of door interacties met de echte wereld mogelijk te maken via actuatoren (apparaten die bijvoorbeeld een schakelaar of een ledlampje inschakelen), doorgaans verbonden met andere apparaten of het internet.

> **Sensoren** verzamelen informatie uit de wereld, bijvoorbeeld door snelheid, temperatuur of locatie te meten.
>
> **Actuatoren** zetten elektrische signalen om in interacties met de echte wereld, zoals het activeren van een schakelaar, het inschakelen van lampen, het maken van geluiden of het verzenden van besturingssignalen naar andere hardware, bijvoorbeeld om een stopcontact in te schakelen.

IoT als technologiegebied omvat meer dan alleen apparaten: het omvat ook clouddiensten die sensorgegevens kunnen verwerken of opdrachten kunnen sturen naar actuatoren die zijn aangesloten op IoT-apparaten. Het omvat ook apparaten die geen internetverbinding hebben of nodig hebben; deze worden vaak edge-apparaten genoemd. Dit zijn apparaten die zelf sensorgegevens kunnen verwerken en erop kunnen reageren, meestal met behulp van AI-modellen die in de cloud zijn getraind.

IoT is een snelgroeiend technologiegebied. Naar schatting waren er eind 2020 30 miljard IoT-apparaten ingezet en met het internet verbonden. Voor 2025 wordt geschat dat IoT-apparaten bijna 80 zettabyte aan gegevens zullen verzamelen, oftewel 80 biljoen gigabyte. Dat is heel veel data!

![Een grafiek van het aantal actieve IoT-apparaten in de loop der tijd, met een stijgende trend van minder dan 5 miljard in 2015 tot meer dan 30 miljard in 2025](../../../../../images/connected-iot-devices.svg)

✅ Doe wat onderzoek: hoeveel van de gegevens die door IoT-apparaten worden gegenereerd, worden daadwerkelijk gebruikt en hoeveel gaan verloren? Waarom wordt zoveel data genegeerd?

Deze gegevens zijn de sleutel tot het succes van IoT. Om een succesvolle IoT-ontwikkelaar te worden, moet je begrijpen welke gegevens je moet verzamelen, hoe je die verzamelt, hoe je op basis daarvan beslissingen neemt en hoe je die beslissingen zo nodig gebruikt om interactie te hebben met de fysieke wereld.

## IoT-apparaten

De **T** in IoT staat voor **Things** — apparaten die interactie hebben met de fysieke wereld om zich heen door gegevens van sensoren te verzamelen of interacties met de echte wereld mogelijk te maken via actuatoren.

Apparaten voor productie of commercieel gebruik, zoals fitnesstrackers voor consumenten of industriële machinebesturingen, worden meestal op maat gemaakt. Ze gebruiken speciale printplaten en misschien zelfs speciale processors, ontworpen voor de eisen van een bepaalde taak: klein genoeg om om de pols te passen of robuust genoeg om te werken in een fabrieksomgeving met hoge temperaturen, zware omstandigheden of veel trillingen.

Als ontwikkelaar die meer over IoT leert of een prototype van een apparaat maakt, begin je met een ontwikkelkit. Dit zijn veelzijdige IoT-apparaten die zijn ontworpen voor ontwikkelaars. Ze hebben vaak functies die je niet op een productieapparaat vindt, zoals externe pinnen om sensoren of actuatoren aan te sluiten, hardware voor foutopsporing of extra voorzieningen die bij een grote productierun onnodige kosten zouden veroorzaken.

Deze ontwikkelkits vallen meestal in twee categorieën: microcontrollers en singleboardcomputers. Deze worden hier geïntroduceerd; in de volgende les gaan we er dieper op in.

> 💁 Je telefoon kan ook worden beschouwd als een veelzijdig IoT-apparaat met ingebouwde sensoren en actuatoren. Verschillende apps gebruiken de sensoren en actuatoren op verschillende manieren en met verschillende clouddiensten. Er zijn zelfs IoT-tutorials waarin een telefoonapp als IoT-apparaat wordt gebruikt.

### Microcontrollers

Een microcontroller (ook wel een MCU genoemd, afkorting van microcontroller unit) is een kleine computer die bestaat uit:

🧠 Een of meer centrale verwerkingseenheden (CPU's) — het 'brein' van de microcontroller waarop je programma draait

💾 Geheugen (RAM en programmageheugen) — waarin je programma, gegevens en variabelen worden opgeslagen

🔌 Programmeerbare in/uitvoer (I/O) aansluitingen om met externe randapparatuur te communiceren (aangesloten apparaten) zoals sensoren en actuatoren

Microcontrollers zijn doorgaans goedkope computers. De gemiddelde prijs van exemplaren die in aangepaste hardware worden gebruikt, is gedaald tot ongeveer US$$0,50; sommige apparaten kosten slechts US$0,03. Ontwikkelkits zijn al verkrijgbaar vanaf US$$4; de kosten lopen op naarmate je meer functies toevoegt. De$Wio Terminal, een microcontroller-ontwikkelkit van [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), een ontwikkelkit voor microcontrollers van [Seeed studios](https://www.seeedstudio.com) met sensoren, actuatoren, wifi en een scherm kost ongeveer US$30.

![Een Wio Terminal](../../../../../translated_images/nl/wio-terminal.b8299ee16587db9a.webp)

> 💁 Wees voorzichtig als je op internet naar microcontrollers zoekt met de term **MCU** want daarmee krijg je veel resultaten over het Marvel Cinematic Universe in plaats van microcontrollers.

Microcontrollers zijn ontworpen om een beperkt aantal zeer specifieke taken uit te voeren, niet als veelzijdige computers zoals pc's of Macs. Behalve in zeer specifieke situaties kun je er geen monitor, toetsenbord en muis op aansluiten om ze voor algemene taken te gebruiken.

Ontwikkelkits voor microcontrollers worden meestal geleverd met extra sensoren en actuatoren aan boord. De meeste borden hebben een of meer leds die je kunt programmeren, en andere apparaten, zoals standaardaansluitingen om meer sensoren of actuatoren aan te sluiten met behulp van ecosystemen van verschillende fabrikanten, of ingebouwde sensoren (meestal de populairste, zoals temperatuursensoren). Sommige microcontrollers hebben ingebouwde draadloze connectiviteit, zoals Bluetooth of wifi, of hebben extra microcontrollers op het bord om die connectiviteit toe te voegen.

> 💁 Microcontrollers worden meestal geprogrammeerd in C/C++.

### Singleboardcomputers

Een singleboardcomputer is een klein apparaat waarin alle onderdelen van een complete computer op één kleine printplaat zijn ondergebracht. De specificaties van deze apparaten liggen dicht bij die van een desktop- of laptop-pc of Mac. Ze draaien een volledig besturingssysteem, maar zijn klein, verbruiken minder stroom en zijn aanzienlijk goedkoper.

![Een Raspberry Pi 4](../../../../../translated_images/nl/raspberry-pi-4.fd4590d308c3d456.webp)

De Raspberry Pi is een van de populairste singleboardcomputers.

Net als een microcontroller hebben singleboardcomputers een CPU, geheugen en in-/uitvoerpinnen, maar ze hebben ook extra functies, zoals een grafische chip waarop je monitoren kunt aansluiten, audio-uitgangen en USB-poorten voor toetsenborden, muizen en andere standaard-USB-apparaten, zoals webcams of externe opslag. Programma's worden samen met een besturingssysteem opgeslagen op SD-kaarten of harde schijven, in plaats van op een geheugenchip die in het bord is ingebouwd.

> 🎓 Je kunt een singleboardcomputer zien als een kleinere, goedkopere versie van de pc of Mac waarop je dit leest, met als extra GPIO- (algemene invoer-/uitvoer) pinnen voor interactie met sensoren en actuatoren.

Singleboardcomputers zijn volwaardige computers en kunnen dus in elke taal worden geprogrammeerd. IoT-apparaten worden meestal geprogrammeerd in Python.

### Hardwarekeuzes voor de rest van de lessen

In alle volgende lessen zitten opdrachten waarbij je een IoT-apparaat gebruikt om interactie te hebben met de fysieke wereld en met de cloud te communiceren. Elke les ondersteunt 3 apparaatkeuzes: Arduino (met een Wio Terminal van Seeed Studios), of een singleboardcomputer, een fysiek apparaat (een Raspberry Pi 4) of een virtuele singleboardcomputer die op je pc of Mac draait.

Je kunt in de [hardwarehandleiding](../../../hardware.md).

> 💁 Je hoeft geen IoT-hardware aan te schaffen om de opdrachten te maken; je kunt alles doen met een virtuele singleboardcomputer.

Welke hardware je kiest, is aan jou. Het hangt af van wat je thuis of op school beschikbaar hebt en welke programmeertaal je kent of wilt leren. Beide hardwarevarianten gebruiken hetzelfde sensorecosysteem. Als je met de ene variant begint, kun je dus overstappen op de andere zonder dat je het grootste deel van de kit hoeft te vervangen. De virtuele singleboardcomputer is vergelijkbaar met leren op een Raspberry Pi; het grootste deel van de code kan worden overgezet naar de Pi als je uiteindelijk een apparaat en sensoren aanschaft.

### Arduino-ontwikkelkit

Als je geïnteresseerd bent in het leren ontwikkelen voor microcontrollers, kun je de opdrachten uitvoeren met een Arduino-apparaat. Je hebt een basiskennis van C/C++-programmering nodig, omdat de lessen alleen code behandelen die relevant is voor het Arduino-framework, de gebruikte sensoren en actuatoren en de bibliotheken die met de cloud communiceren.

Voor de opdrachten gebruiken we [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) met de [PlatformIO-extensie voor het ontwikkelen van microcontrollers](https://platformio.org). Je kunt ook de Arduino IDE gebruiken als je daar ervaring mee hebt; hiervoor worden geen instructies gegeven.

### Ontwikkelkit voor singleboardcomputers

Als je IoT-ontwikkeling met singleboardcomputers wilt leren, kun je de opdrachten uitvoeren met een Raspberry Pi of een virtueel apparaat dat op je pc of Mac draait.

Je hebt een basiskennis van Python-programmering nodig, omdat de lessen alleen code behandelen die relevant is voor de gebruikte sensoren en actuatoren en de bibliotheken die met de cloud communiceren.

> 💁 Als je Python wilt leren programmeren, bekijk dan de volgende twee videoseries:
>
> * [Python voor beginners](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Meer Python voor beginners](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Voor de opdrachten gebruiken we [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Als je een Raspberry Pi gebruikt, kun je je Pi draaien met de volledige desktopversie van Raspberry Pi OS en alle code rechtstreeks op de Pi schrijven met [de Raspberry Pi OS-versie van VS Code](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), of je Pi als headless apparaat gebruiken en vanaf je pc of Mac programmeren met VS Code en de [Remote SSH-extensie](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) waarmee je verbinding kunt maken met je Pi en code kunt bewerken, debuggen en uitvoeren alsof je er rechtstreeks op programmeert.

Als je de virtuele apparaatoptie gebruikt, programmeer je rechtstreeks op je computer. In plaats van sensoren en actuatoren te gebruiken, gebruik je een tool om deze hardware te simuleren. Die levert door jou ingestelde sensorwaarden en toont de resultaten van actuatoren op het scherm.

## Je apparaat instellen

Voordat je met het programmeren van je IoT-apparaat begint, moet je een paar dingen instellen. Volg hieronder de instructies voor het apparaat dat je gaat gebruiken.

> 💁 Als je nog geen apparaat hebt, raadpleeg dan de [hardwarehandleiding](../../../hardware.md) om te bepalen welk apparaat je gaat gebruiken en welke extra hardware je moet aanschaffen. Je hoeft geen hardware aan te schaffen, want alle projecten kunnen op virtuele hardware worden uitgevoerd.

Deze instructies bevatten links naar websites van derden, gemaakt door de makers van de hardware of tools die je gaat gebruiken. Zo weet je zeker dat je altijd de meest actuele instructies voor de verschillende tools en hardware volgt.

Volg de relevante handleiding om je apparaat in te stellen en een 'Hello World'-project te maken. Dit is de eerste stap bij het maken van een IoT-nachtlampje in de 4 lessen van dit onderdeel voor beginners.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Singleboardcomputer - Raspberry Pi](pi.md)
* [Singleboardcomputer - virtueel apparaat](virtual-device.md)

✅ Je gebruikt VS Code voor zowel Arduino als singleboardcomputers. Als je dit programma nog niet hebt gebruikt, lees er dan meer over op de [VS Code-site](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Toepassingen van IoT

IoT omvat een enorme verscheidenheid aan toepassingen, verdeeld over enkele brede groepen:

* IoT voor consumenten
* Commercieel IoT
* Industrieel IoT
* IoT voor infrastructuur

✅ Doe wat onderzoek: zoek voor elk van de hieronder beschreven gebieden één concreet voorbeeld dat niet in de tekst wordt genoemd.

### Consumenten-IoT

Consumenten-IoT verwijst naar IoT-apparaten die consumenten kopen en thuis gebruiken. Sommige van deze apparaten zijn bijzonder nuttig, zoals slimme speakers, slimme verwarmingssystemen en robotstofzuigers. Andere zijn twijfelachtig nut, zoals kranen met spraakbediening die je vervolgens niet kunt uitzetten omdat de spraakbediening je niet kan verstaan boven het geluid van stromend water.

Consumenten-IoT-apparaten stellen mensen in staat om meer te bereiken in hun omgeving, met name de 1 miljard mensen met een beperking. Robotstofzuigers kunnen mensen met mobiliteitsproblemen, die zelf niet kunnen stofzuigen, schone vloeren bieden. Ovens met spraakbediening stellen mensen met een beperkt zicht of beperkte motorische controle in staat om hun oven alleen met hun stem te verwarmen. Gezondheidsmonitors kunnen patiënten in staat stellen chronische aandoeningen zelf in de gaten te houden, met frequentere en gedetailleerdere updates over hun gezondheid. Deze apparaten worden zo alomtegenwoordig dat zelfs jonge kinderen ze in hun dagelijks leven gebruiken. Zo stelden leerlingen die tijdens de COVID-pandemie virtueel onderwijs volgden timers in op slimme apparaten voor thuis om hun schoolwerk bij te houden, of gebruikten ze alarmen om hen aan komende online lessen te herinneren.

✅ Welke consumenten-IoT-apparaten heb je bij je of in huis?

### Commerciële IoT

Commerciële IoT omvat het gebruik van IoT op de werkplek. In een kantoor kunnen aanwezigheids- en bewegingssensoren de verlichting en verwarming regelen, zodat de lampen en verwarming alleen aanstaan wanneer dat nodig is. Dat verlaagt de kosten en de CO₂-uitstoot. In een fabriek kunnen IoT-apparaten veiligheidsrisico's detecteren, zoals werknemers die geen veiligheidshelm dragen of geluidsniveaus die gevaarlijk hoog zijn. In de detailhandel kunnen IoT-apparaten de temperatuur van gekoelde opslag meten en de winkeleigenaar waarschuwen als een koelkast of vriezer buiten het vereiste temperatuurbereik komt. Ze kunnen ook artikelen in de schappen volgen en werknemers laten weten welke producten moeten worden aangevuld. De transportsector vertrouwt steeds meer op IoT om de locaties van voertuigen te volgen, het aantal gereden kilometers bij te houden voor kilometerheffing, de rij- en rusttijden van chauffeurs te controleren of medewerkers te waarschuwen wanneer een voertuig een depot nadert, zodat ze het laden of lossen kunnen voorbereiden.

✅ Welke commerciële IoT-apparaten zijn er op jouw school of werkplek?

### Industriële IoT (IIoT)

Industriële IoT, oftewel IIoT, is het gebruik van IoT-apparaten om machines op grote schaal te besturen en beheren. Dit omvat uiteenlopende toepassingen, van fabrieken tot digitale landbouw.

Fabrieken gebruiken IoT-apparaten op allerlei manieren. Machines kunnen met meerdere sensoren worden bewaakt om zaken als temperatuur, trillingen en rotatiesnelheid te volgen. Deze gegevens kunnen vervolgens worden gemonitord, zodat de machine kan worden stilgezet als de waarden buiten bepaalde grenzen vallen — bijvoorbeeld wanneer de machine te heet wordt en wordt uitgeschakeld. De gegevens kunnen ook gedurende langere tijd worden verzameld en geanalyseerd voor voorspellend onderhoud. AI-modellen bekijken dan de gegevens die aan een storing voorafgingen en gebruiken die om andere storingen te voorspellen voordat ze optreden.

Digitale landbouw is belangrijk als de planeet de groeiende bevolking wil kunnen voeden, vooral de 2 miljard mensen in 500 miljoen huishoudens die afhankelijk zijn van [zelfvoorzienende landbouw](https://wikipedia.org/wiki/Subsistence_agriculture). Digitale landbouw kan bestaan uit enkele sensoren die maar een paar dollar kosten, maar ook uit enorme commerciële installaties. Een boer kan beginnen met het monitoren van temperaturen en [groeigraaddagen](https://wikipedia.org/wiki/Growing_degree-day) gebruiken om te voorspellen wanneer een gewas klaar is voor de oogst. Bodemvochtmeters kunnen worden gekoppeld aan automatische irrigatiesystemen, zodat planten precies genoeg water krijgen om niet uit te drogen, zonder water te verspillen. Boeren gaan zelfs nog een stap verder en gebruiken drones, satellietgegevens en AI om de groei van gewassen, ziekten en de bodemkwaliteit over grote landbouwgebieden te monitoren.

✅ Welke andere IoT-apparaten zouden boeren kunnen helpen?

### IoT voor infrastructuur

IoT voor infrastructuur houdt in dat de lokale en mondiale infrastructuur die mensen dagelijks gebruiken wordt gemonitord en aangestuurd.

[Slimme steden](https://wikipedia.org/wiki/Smart_city) zijn stedelijke gebieden die IoT-apparaten gebruiken om gegevens over de stad te verzamelen en die te benutten om de stad beter te laten functioneren. Deze steden worden doorgaans beheerd door lokale overheden, academische instellingen en lokale bedrijven die samenwerken. Daarbij worden uiteenlopende zaken gevolgd en beheerd, van vervoer tot parkeren en luchtvervuiling. In Kopenhagen, Denemarken, is luchtvervuiling bijvoorbeeld belangrijk voor de lokale inwoners. Daarom wordt deze gemeten en worden de gegevens gebruikt om informatie te geven over de schoonste fiets- en hardlooproutes.

[Slimme elektriciteitsnetten](https://wikipedia.org/wiki/Smart_grid) maken betere analyses van de elektriciteitsvraag mogelijk door verbruiksgegevens op het niveau van afzonderlijke woningen te verzamelen. Deze gegevens kunnen beslissingen op nationaal niveau ondersteunen, zoals waar nieuwe elektriciteitscentrales moeten worden gebouwd. Op persoonlijk niveau kunnen gebruikers ermee zien hoeveel stroom ze verbruiken en wanneer, en krijgen ze zelfs suggesties om kosten te besparen, zoals elektrische auto's 's nachts opladen.

✅ Als je IoT-apparaten zou kunnen toevoegen om iets te meten in jouw omgeving, wat zou je dan meten?

## Voorbeelden van IoT-apparaten om je heen

Je zou versteld staan van het aantal IoT-apparaten om je heen. Ik schrijf dit thuis en heb de volgende apparaten met slimme functies verbonden met het internet, zoals bediening via een app of spraak, of de mogelijkheid om gegevens naar mijn telefoon te sturen:

* Meerdere slimme speakers
* Koelkast, vaatwasser, oven en magnetron
* Elektriciteitsmeter voor zonnepanelen
* Slimme stekkers
* Videodeurbel en beveiligingscamera's
* Slimme thermostaat met meerdere slimme kamersensoren
* Garagedeuropener
* Home-entertainmentsystemen en televisies met spraakbediening
* Lamp(en)
* Fitness- en gezondheidsmonitors

Al deze typen apparaten hebben sensoren en//of actuatoren en maken verbinding met het internet. Ik kan op mijn telefoon zien of mijn garagedeur openstaat en mijn slimme speaker vragen om hem te sluiten. Ik kan ook een timer instellen, zodat de deur automatisch sluit als hij 's nachts nog openstaat. Wanneer mijn deurbel gaat, kan ik waar ook ter wereld op mijn telefoon zien wie er voor de deur staat en via een speaker en microfoon in de deurbel met die persoon praten. Ik kan mijn bloedsuiker, hartslag en slaappatronen volgen en de gegevens analyseren om mijn gezondheid te verbeteren. Ik kan mijn verlichting via de cloud bedienen en in het donker zitten als mijn internetverbinding uitvalt.

---

## 🚀 Uitdaging

Noem zoveel mogelijk IoT-apparaten in je huis, op school of op je werk — het zijn er misschien meer dan je denkt!

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Herhaling en zelfstudie

Lees meer over de voordelen en mislukkingen van projecten met consumenten-IoT. Zoek op nieuwssites naar artikelen over situaties waarin het misging, bijvoorbeeld door privacyproblemen, hardwareproblemen of verbindingsproblemen.

Enkele voorbeelden:

* Bekijk het Twitter-account **[Internet of Sh*t](https://twitter.com/internetofshit)** *(waarschuwing: grof taalgebruik)* voor goede voorbeelden van mislukkingen met consumenten-IoT.
* [c|net - Mijn Apple Watch heeft mijn leven gered: 5 mensen delen hun verhaal](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - ADT-technicus bekent jarenlang heimelijk te hebben meegekeken met camerabeelden van klanten](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(waarschuwing: ongewenst voyeurisme)*

## Opdracht

[Onderzoek een IoT-project](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
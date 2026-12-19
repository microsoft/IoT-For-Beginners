# Een diepere duik in IoT

![Een overzicht van deze les in sketchnotevorm](../../../../../translated_images/nl/lesson-2.324b0580d620c25e.webp)

> Sketchnote van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [Hello IoT-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). De les werd gegeven als 2 video's: een les van 1 uur en een vragenuur van 1 uur waarin we dieper ingingen op onderdelen van de les en vragen beantwoordden.

[![Les 2: Een diepere duik in IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Les 2: Een diepere duik in IoT - vragenuur](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Klik op de afbeeldingen hierboven om de video's te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Inleiding

In deze les gaan we dieper in op enkele concepten die in de vorige les aan bod kwamen.

In deze les behandelen we:

* [Onderdelen van een IoT-toepassing](#components-of-an-iot-application)
* [Een diepere duik in microcontrollers](#deeper-dive-into-microcontrollers)
* [Een diepere duik in computers met één printplaat](#deeper-dive-into-single-board-computers)

## Onderdelen van een IoT-toepassing

De twee onderdelen van een IoT-toepassing zijn het *internet* en het *ding*. Laten we deze twee onderdelen wat nader bekijken.

### Het ding

![Een Raspberry Pi 4](../../../../../translated_images/nl/raspberry-pi-4.fd4590d308c3d456.webp)

Het **ding** deel van IoT verwijst naar een apparaat dat kan communiceren met de fysieke wereld. Dit zijn meestal kleine, goedkope computers die op lage snelheden werken en weinig stroom verbruiken, bijvoorbeeld eenvoudige microcontrollers met kilobytes RAM (in tegenstelling tot gigabytes op een pc) die slechts op een paar honderd megahertz werken (in tegenstelling tot gigahertz op een pc), maar soms zo weinig stroom verbruiken dat ze weken, maanden of zelfs jaren op batterijen kunnen werken.

Deze apparaten communiceren met de fysieke wereld door sensoren te gebruiken om gegevens uit hun omgeving te verzamelen, of door uitgangen of actuatoren aan te sturen om fysieke veranderingen teweeg te brengen. Een typisch voorbeeld hiervan is een slimme thermostaat: een apparaat met een temperatuursensor, een manier om een gewenste temperatuur in te stellen, zoals een draaiknop of touchscreen, en een aansluiting op een verwarmings- of koelsysteem dat kan worden ingeschakeld wanneer de gemeten temperatuur buiten het gewenste bereik valt. De temperatuursensor merkt dat de kamer te koud is en een actuator schakelt de verwarming in.

![Een diagram met temperatuur en een draaiknop als invoer voor een IoT-apparaat, en de aansturing van een verwarming als uitvoer](../../../../../translated_images/nl/basic-thermostat.a923217fd1f37e5a.webp)

Er zijn allerlei verschillende dingen die als IoT-apparaat kunnen fungeren, van speciale hardware die één ding meet tot apparaten voor algemeen gebruik, zelfs je smartphone! Een smartphone kan sensoren gebruiken om de wereld om zich heen waar te nemen en actuatoren om met de wereld te communiceren, bijvoorbeeld door een GPS-sensor te gebruiken om je locatie vast te stellen en een luidspreker om je aanwijzingen te geven naar een bestemming.

✅ Denk aan andere systemen om je heen die gegevens van een sensor uitlezen en die gebruiken om beslissingen te nemen. Een voorbeeld is de thermostaat van een oven. Kun je er meer bedenken?

### Het internet

De **internet** kant van een IoT-toepassing bestaat uit toepassingen waarmee het IoT-apparaat verbinding kan maken om gegevens te verzenden en ontvangen, en uit andere toepassingen die de gegevens van het IoT-apparaat kunnen verwerken en kunnen helpen bepalen welke opdrachten naar de actuatoren van de IoT-apparaten moeten worden gestuurd.

Een gebruikelijke opstelling omvat een cloudservice waarmee het IoT-apparaat verbinding maakt. Deze cloudservice regelt zaken als beveiliging, ontvangt berichten van het IoT-apparaat en stuurt berichten terug naar het apparaat. Vervolgens maakt deze cloudservice verbinding met andere toepassingen die sensorgegevens kunnen verwerken of opslaan, of sensorgegevens kunnen combineren met gegevens van andere systemen om beslissingen te nemen.

Apparaten maken ook niet altijd zelf rechtstreeks verbinding met internet via wifi of een bekabelde verbinding. Sommige apparaten gebruiken meshnetwerken om met elkaar te communiceren via technologieën zoals Bluetooth, waarbij ze verbinding maken via een hubapparaat dat wel een internetverbinding heeft.

In het voorbeeld van een slimme thermostaat maakt de thermostaat via de wifi in huis verbinding met een cloudservice. De thermostaat stuurt de temperatuurgegevens naar deze cloudservice, die ze vervolgens naar een database schrijft. Zo kan de bewoner de huidige en eerdere temperaturen bekijken met een app op de telefoon. Een andere service in de cloud weet welke temperatuur de bewoner wenst en stuurt via de cloudservice berichten terug naar het IoT-apparaat om het verwarmingssysteem in of uit te schakelen.

![Een diagram met temperatuur en een draaiknop als invoer voor een IoT-apparaat, het IoT-apparaat met tweerichtingscommunicatie met de cloud, die op haar beurt tweerichtingscommunicatie met een telefoon heeft, en de aansturing van een verwarming als uitvoer van het IoT-apparaat](../../../../../translated_images/nl/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Een nog slimmere versie zou AI in de cloud kunnen gebruiken in combinatie met gegevens van andere sensoren die zijn aangesloten op andere IoT-apparaten, zoals aanwezigheidssensoren die detecteren welke kamers in gebruik zijn, en gegevens over bijvoorbeeld het weer en je agenda. Zo kunnen beslissingen worden genomen over hoe de temperatuur op een slimme manier moet worden ingesteld. De verwarming kan bijvoorbeeld worden uitgeschakeld als je agenda aangeeft dat je op vakantie bent, of per kamer worden uitgeschakeld afhankelijk van welke kamers je gebruikt. Het systeem leert van de gegevens en wordt na verloop van tijd steeds nauwkeuriger.

![Een diagram met meerdere temperatuursensoren en een draaiknop als invoer voor een IoT-apparaat, het IoT-apparaat met tweerichtingscommunicatie met de cloud, die op haar beurt tweerichtingscommunicatie heeft met een telefoon, een agenda en een weerdienst, en de aansturing van een verwarming als uitvoer van het IoT-apparaat](../../../../../translated_images/nl/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Welke andere gegevens kunnen een met internet verbonden thermostaat slimmer maken?

### IoT aan de rand

Hoewel de I in IoT voor internet staat, hoeven deze apparaten geen verbinding met internet te hebben. In sommige gevallen kunnen apparaten verbinding maken met randapparaten: gatewayapparaten die op je lokale netwerk werken. Daardoor kun je gegevens verwerken zonder via internet te communiceren. Dit kan sneller zijn als je veel gegevens hebt of een trage internetverbinding. Het maakt offline werken mogelijk op plekken waar geen internetverbinding is, zoals op een schip of in een rampgebied tijdens een humanitaire crisis, en helpt je gegevens privé te houden. Sommige apparaten bevatten verwerkingscode die met cloudhulpmiddelen is gemaakt en lokaal wordt uitgevoerd, zodat ze gegevens kunnen verzamelen en erop reageren zonder een internetverbinding te gebruiken om beslissingen te nemen.

Een voorbeeld hiervan is een slim apparaat voor thuis, zoals een Apple HomePod, Amazon Alexa of Google Home. Dat luistert naar je stem met AI-modellen die in de cloud zijn getraind, maar lokaal op het apparaat worden uitgevoerd. Deze apparaten worden 'wakker' wanneer een bepaald woord of een bepaalde zin wordt uitgesproken en sturen pas dan je spraak via internet om die te laten verwerken. Het apparaat stopt op een geschikt moment met het verzenden van spraak, bijvoorbeeld wanneer het een pauze in je spraak detecteert. Alles wat je zegt voordat je het apparaat activeert met het wekwoord, en alles wat je zegt nadat het apparaat is gestopt met luisteren, wordt niet via internet naar de leverancier van het apparaat gestuurd en blijft dus privé.

✅ Denk aan andere situaties waarin privacy belangrijk is en gegevens daarom beter aan de rand dan in de cloud kunnen worden verwerkt. Hint: denk aan IoT-apparaten met camera's of andere beeldvormende apparaten.

### IoT-beveiliging

Bij elke internetverbinding is beveiliging een belangrijke overweging. Er bestaat een oude grap dat de S in IoT voor Security staat: er zit immers geen 'S' in IoT, wat zou betekenen dat het niet veilig is.

IoT-apparaten maken verbinding met een cloudservice en zijn daarom slechts zo veilig als die cloudservice. Als je cloudservice elk apparaat verbinding laat maken, kunnen er schadelijke gegevens worden verzonden of virusaanvallen plaatsvinden. Dit kan zeer reële gevolgen hebben, omdat IoT-apparaten andere apparaten bedienen en aansturen. De [Stuxnet-worm](https://wikipedia.org/wiki/Stuxnet) manipuleerde bijvoorbeeld kleppen in centrifuges om die te beschadigen. Hackers hebben ook misbruik gemaakt van [slechte beveiliging om toegang te krijgen tot babyfoons](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) en andere bewakingsapparatuur voor thuis.

> 💁 Soms werken IoT-apparaten en randapparaten op een netwerk dat volledig is afgesloten van internet om de gegevens privé en veilig te houden. Dit wordt [air-gapping](https://wikipedia.org/wiki/Air_gap_(networking)).

## Een diepere duik in microcontrollers

In de vorige les hebben we microcontrollers geïntroduceerd. Laten we nu eens dieper op ze ingaan.

### CPU

De CPU is het 'brein' van de microcontroller. Het is de processor die je code uitvoert en gegevens kan verzenden naar en ontvangen van aangesloten apparaten. CPU's kunnen één of meer kernen bevatten: in feite één of meer CPU's die kunnen samenwerken om je code uit te voeren.

CPU's gebruiken een klok die vele miljoenen of miljarden keren per seconde tikt. Elke tik, of cyclus, synchroniseert de bewerkingen die de CPU kan uitvoeren. Bij elke tik kan de CPU een instructie uit een programma uitvoeren, zoals gegevens ophalen van een extern apparaat of een wiskundige berekening uitvoeren. Dankzij deze regelmatige cyclus kunnen alle bewerkingen worden voltooid voordat de volgende instructie wordt verwerkt.

Hoe sneller de klok tikt, hoe meer instructies er per seconde kunnen worden verwerkt en hoe sneller de CPU dus is. CPU-snelheden worden gemeten in [hertz (Hz)](https://wikipedia.org/wiki/Hertz), een standaardeenheid waarbij 1 Hz één cyclus of kloktik per seconde betekent.

> 🎓 CPU-snelheden worden vaak uitgedrukt in MHz of GHz. 1 MHz is 1 miljoen Hz, 1 GHz is 1 miljard Hz.

> 💁 CPU's voeren programma's uit met behulp van de [fetch-decode-execute-cyclus](https://wikipedia.org/wiki/Instruction_cycle). Bij elke kloktik haalt de CPU de volgende instructie uit het geheugen op, decodeert die en voert die vervolgens uit, bijvoorbeeld door een rekenkundige en logische eenheid te gebruiken (ALU) om 2 getallen op te tellen. Voor sommige bewerkingen zijn meerdere tikken nodig. De volgende cyclus begint dan pas bij de volgende tik nadat de instructie is voltooid.

![De fetch-decode-execute-cycli: bij het ophalen wordt een instructie uit het in RAM opgeslagen programma gehaald, waarna die op een CPU wordt gedecodeerd en uitgevoerd](../../../../../translated_images/nl/fetch-decode-execute.2fd6f150f6280392.webp)

Microcontrollers hebben veel lagere kloksnelheden dan desktop- of laptopcomputers en zelfs dan de meeste smartphones. De Wio Terminal heeft bijvoorbeeld een CPU die werkt op 120 MHz, oftewel 120.000.000 cycli per seconde.

✅ Een gemiddelde pc of Mac heeft een CPU met meerdere kernen die op meerdere gigahertz werken. Dat betekent dat de klok miljarden keren per seconde tikt. Zoek de kloksnelheid van je computer op en vergelijk hoeveel sneller die is dan de Wio Terminal.

Elke klokcyclus verbruikt stroom en genereert warmte. Hoe sneller de klok tikt, hoe meer stroom er wordt verbruikt en hoe meer warmte er ontstaat. Pc's hebben koellichamen en ventilatoren om warmte af te voeren; zonder die zouden ze binnen enkele seconden oververhit raken en uitschakelen. Microcontrollers hebben die vaak niet, omdat ze veel minder warmte produceren en dus veel langzamer werken. Pc's werken op netstroom of grote batterijen die enkele uren meegaan; microcontrollers kunnen dagen, maanden of zelfs jaren werken op kleine batterijen. Microcontrollers kunnen ook kernen hebben die op verschillende snelheden werken en overschakelen naar tragere kernen met een laag energieverbruik wanneer de CPU weinig wordt belast, om stroom te besparen.

> 💁 Sommige pc's en Macs gebruiken ook een combinatie van snelle kernen met hoog energieverbruik en tragere kernen met laag energieverbruik, en schakelen ertussen om de batterij te sparen. De M1-chip in de nieuwste Apple-laptops kan bijvoorbeeld schakelen tussen 4 prestatiekernen en 4 efficiëntiekernen om de batterijduur of snelheid te optimaliseren, afhankelijk van de taak.

✅ Doe wat onderzoek: lees over CPU's in het [Wikipedia-artikel over CPU's](https://wikipedia.org/wiki/Central_processing_unit)

#### Opdracht

Onderzoek de Wio Terminal.

Als je voor deze lessen een Wio Terminal gebruikt, probeer dan de CPU te vinden. Zoek het gedeelte *Hardwareoverzicht* op de [productpagina van de Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) voor een afbeelding van de binnenkant en probeer de CPU te vinden door het doorzichtige plastic venster aan de achterkant.

### Geheugen

Microcontrollers hebben doorgaans twee soorten geheugen: programmageheugen en willekeurig toegankelijk geheugen (RAM).

Programmageheugen is niet-vluchtig. Dat betekent dat wat erin is geschreven bewaard blijft wanneer het apparaat geen stroom krijgt. In dit geheugen wordt de programmacode opgeslagen.

RAM is het geheugen dat door het programma wordt gebruikt om te draaien. Het bevat variabelen die door het programma zijn toegewezen en gegevens die van randapparatuur zijn verzameld. RAM is vluchtig: wanneer de stroom uitvalt, gaat de inhoud verloren en wordt je programma in feite opnieuw ingesteld.

> 🎓 Programmageheugen slaat je code op en bewaart die wanneer er geen stroom is.

> 🎓 RAM wordt gebruikt om je programma uit te voeren en wordt gewist wanneer er geen stroom is.

Net als de CPU heeft het geheugen van een microcontroller een orde van grootte minder capaciteit dan dat van een pc of Mac. Een doorsnee-pc heeft misschien 8 gigabyte (GB) RAM, oftewel 8.000.000.000 bytes. Elke byte biedt genoeg ruimte om één letter of een getal van 0 tot en met 255 op te slaan. Een microcontroller heeft slechts kilobytes (KB) RAM, waarbij een kilobyte 1.000 bytes is. De eerder genoemde Wio Terminal heeft 192 KB RAM, oftewel 192.000 bytes — ruim 40.000 keer minder dan een gemiddelde pc!

Het onderstaande diagram laat het relatieve grootteverschil tussen 192 KB en 8 GB zien: het kleine punt in het midden stelt 192 KB voor.

![Een vergelijking tussen 192 KB en 8 GB — meer dan 40.000 keer groter](../../../../../translated_images/nl/ram-comparison.6beb73541b42ac6f.webp)

Ook de opslagruimte voor programma's is kleiner dan bij een pc. Een doorsnee-pc heeft misschien een harde schijf van 500 GB voor programmaopslag, terwijl een microcontroller misschien maar enkele kilobytes of een paar megabytes (MB) opslagruimte (1 MB is 1.000 KB, oftewel 1.000.000 bytes). De Wio Terminal heeft 4 MB opslagruimte voor programma's.

✅ Zoek dit eens op: hoeveel RAM en opslagruimte heeft de computer waarmee je dit leest? Hoe verhoudt dat zich tot een microcontroller?

### Invoer/Uitvoer

Microcontrollers hebben invoer- en uitvoerverbindingen nodig (I/O) om gegevens van sensoren te lezen en besturingssignalen naar actuatoren te sturen. Ze bevatten meestal een aantal algemene invoer-/uitvoer- (GPIO-) pinnen. Deze pinnen kunnen in software worden ingesteld als invoer (dat wil zeggen: ze ontvangen een signaal)of als uitvoer (ze sturen een signaal).

🧠⬅️ Invoerpinnen worden gebruikt om waarden van sensoren uit te lezen

🧠➡️ Uitvoerpinnen sturen instructies naar actuatoren

✅ Hierover leer je meer in een volgende les.

#### Opdracht

Onderzoek de Wio Terminal.

Als je voor deze lessen een Wio Terminal gebruikt, zoek dan de GPIO-pinnen. Bekijk het onderdeel *Pinout-diagram* op de productpagina van de [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) om te ontdekken welke pinnen welke zijn. Bij de Wio Terminal zit een sticker die je op de achterkant kunt plakken en waarop de pinnummers staan. Plak die er nu op als je dat nog niet hebt gedaan.

### Fysieke afmetingen

Microcontrollers zijn doorgaans klein. De kleinste, een [Freescale Kinetis KL03 MCU, is klein genoeg om in het kuiltje van een golfbal te passen](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Alleen al de CPU in een pc kan 40 mm x 40 mm meten, zonder de koellichamen en ventilatoren die nodig zijn om te voorkomen dat de CPU na een paar seconden oververhit raakt. Dat is aanzienlijk groter dan een complete microcontroller. De Wio Terminal-ontwikkelkit met een microcontroller, behuizing, scherm en allerlei aansluitingen en onderdelen is nauwelijks groter dan een losse Intel i9-CPU en aanzienlijk kleiner dan een CPU met koellichaam en ventilator!

| Apparaat                          | Afmetingen                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| Intel i9-CPU, koellichaam en ventilator | 136 mm x 145 mm x 103 mm |

### Frameworks en besturingssystemen

Vanwege hun lage snelheid en beperkte geheugen draaien microcontrollers geen besturingssysteem (OS) in de gebruikelijke betekenis van het woord. Het besturingssysteem waarop je computer draait (Windows, Linux of macOS) heeft veel geheugen en rekenkracht nodig voor taken die voor een microcontroller volkomen overbodig zijn. Bedenk dat microcontrollers meestal worden geprogrammeerd om een of meer heel specifieke taken uit te voeren. Dat is anders dan bij een computer voor algemeen gebruik, zoals een pc of Mac, die een gebruikersinterface moet ondersteunen, muziek of films moet afspelen, hulpmiddelen moet bieden om documenten of code te schrijven, games moet kunnen spelen en op internet moet kunnen surfen.

Om een microcontroller zonder besturingssysteem te programmeren, heb je wel hulpmiddelen nodig waarmee je je code zo kunt bouwen dat de microcontroller die kan uitvoeren, met behulp van API's die met randapparatuur kunnen communiceren. Elke microcontroller is anders. Daarom ondersteunen fabrikanten doorgaans standaardframeworks, zodat je volgens een vaste 'receptuur' code kunt bouwen die werkt op elke microcontroller die dat framework ondersteunt.

Je kunt microcontrollers programmeren met een besturingssysteem — vaak een real-timebesturingssysteem genoemd (RTOS), omdat die zijn ontworpen om in real time gegevens van en naar randapparatuur te versturen. Deze besturingssystemen zijn heel licht en bieden functies zoals:

* Multithreading, waarmee je code meer dan één codeblok tegelijk kan uitvoeren, op meerdere kernen of door op één kern om de beurt code uit te voeren
* Netwerkmogelijkheden voor veilige communicatie via internet
* Grafische gebruikersinterface (GUI) onderdelen voor het bouwen van gebruikersinterfaces (UI) op apparaten met een scherm.

✅ Lees meer over verschillende RTOS'en: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Het Arduino-logo](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) is waarschijnlijk het populairste framework voor microcontrollers, vooral onder studenten, hobbyisten en makers. Arduino is een opensourceplatform voor elektronica waarin software en hardware worden gecombineerd. Je kunt compatibele Arduino-borden bij Arduino zelf of bij andere fabrikanten kopen en ze vervolgens programmeren met het Arduino-framework.

Arduino-borden worden geprogrammeerd in C of C++. Met C/kun je code heel klein compileren en snel uitvoeren. Dat is nodig op een apparaat met beperkte mogelijkheden, zoals een microcontroller. De kern van een Arduino-toepassing wordt een sketch genoemd en bestaat uit C/C++-code met 2 functies: `setup` en `loop`. Wanneer het bord opstart, voert de Arduino-frameworkcode de `setup` functie één keer uit. Daarna voert het de `loop` functie steeds opnieuw uit, totdat de stroom wordt uitgeschakeld.

Je schrijft je instelcode in de `setup` functie, bijvoorbeeld om verbinding te maken met WiFi en clouddiensten of om pinnen voor invoer en uitvoer in te stellen. Je loopcode bevat vervolgens verwerkingscode, zoals het uitlezen van een sensor en het versturen van de waarde naar de cloud. Gewoonlijk voeg je aan elke lus een vertraging toe. Als je bijvoorbeeld maar elke 10 seconden sensorgegevens wilt versturen, voeg je aan het einde van de lus een vertraging van 10 seconden toe. Zo kan de microcontroller energie besparen door te slapen en de lus 10 seconden later weer uitvoeren.

![Een Arduino-sketch die eerst setup uitvoert en daarna steeds opnieuw loop uitvoert](../../../../../translated_images/nl/arduino-sketch.79590cb837ff7a7c.webp)

✅ Deze programma-architectuur wordt een *gebeurtenislus* of *berichtenlus*. genoemd. Veel toepassingen gebruiken deze architectuur onder de motorkap. Het is de standaard voor de meeste desktoptoepassingen die draaien op besturingssystemen zoals Windows, macOS of Linux. De `loop` wacht op berichten van onderdelen van de gebruikersinterface, zoals knoppen, of van apparaten zoals het toetsenbord, en reageert daarop. Meer hierover lees je in dit [artikel over de gebeurtenislus](https://wikipedia.org/wiki/Event_loop).

Arduino biedt standaardbibliotheken voor communicatie met microcontrollers en de I/O-pinnen, met verschillende implementaties onder de motorkap voor gebruik op verschillende microcontrollers. De [`delay` functie](https://www.arduino.cc/reference/en/language/functions/time/delay/) pauzeert het programma bijvoorbeeld gedurende een bepaalde tijd; de [`digitalRead` functie](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) leest een waarde van `HIGH` of `LOW` van de opgegeven pin, ongeacht op welk bord de code wordt uitgevoerd. Dankzij deze standaardbibliotheken kan Arduino-code die voor het ene bord is geschreven, opnieuw worden gecompileerd voor elk ander Arduino-bord en daarop worden uitgevoerd, zolang de pinnen overeenkomen en de borden dezelfde functies ondersteunen.

Er bestaat een groot ecosysteem van Arduino-bibliotheken van derden waarmee je extra functies aan je Arduino-projecten kunt toevoegen, bijvoorbeeld voor het gebruik van sensoren en actuatoren of voor verbinding met IoT-clouddiensten.

##### Opdracht

Onderzoek de Wio Terminal.

Als je voor deze lessen een Wio Terminal gebruikt, lees dan de code die je in de vorige les hebt geschreven opnieuw door. Zoek de `setup` en `loop` functie. Controleer de seriële uitvoer om te zien of de loop-functie herhaaldelijk wordt aangeroepen. Voeg code toe aan de `setup` functie om naar de seriële poort te schrijven en kijk of deze code maar één keer wordt aangeroepen telkens wanneer je opnieuw opstart. Start je apparaat opnieuw op met de aan-uitknop aan de zijkant om te zien dat dit gebeurt bij elke herstart.

## Meer over singleboardcomputers

In de vorige les maakten we kennis met singleboardcomputers. Laten we er nu dieper op ingaan.

### Raspberry Pi

![Het Raspberry Pi-logo](../../../../../translated_images/nl/raspberry-pi-logo.4efaa16605cee054.webp)

De [Raspberry Pi Foundation](https://www.raspberrypi.org) is een liefdadigheidsorganisatie uit het Verenigd Koninkrijk, opgericht in 2009 om de studie van informatica te bevorderen, vooral op schoolniveau. Als onderdeel van deze missie ontwikkelde de stichting een singleboardcomputer, de Raspberry Pi. Raspberry Pi's zijn momenteel verkrijgbaar in 3 varianten: een versie op volledig formaat, de kleinere Pi Zero en een computermodule die in je uiteindelijke IoT-apparaat kan worden ingebouwd.

![Een Raspberry Pi 4](../../../../../translated_images/nl/raspberry-pi-4.fd4590d308c3d456.webp)

De nieuwste versie van de Raspberry Pi op volledig formaat is de Raspberry Pi 4B. Deze heeft een quadcore- (4-core-) CPU met een kloksnelheid van 1,5 GHz, 2, 4 of 8 GB RAM, gigabit-ethernet, WiFi, 2 HDMI-poorten die 4K-schermen ondersteunen, een audio- en composietvideo-uitgang, USB-poorten (2 USB 2.0, 2 USB 3.0), 40 GPIO-pinnen, een camera-aansluiting voor een Raspberry Pi-cameramodule en een SD-kaartsleuf. Dit alles op een bord van 88 mm x 58 mm x 19,5 mm, dat wordt gevoed door een USB-C-voeding van 3 A. De prijs begint bij US$35, veel goedkoper dan een pc of Mac.

> 💁 Er is ook de Pi400, een alles-in-ééncomputer met een Pi4 ingebouwd in een toetsenbord.

![Een Raspberry Pi Zero](../../../../../translated_images/nl/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

De Pi Zero is veel kleiner en heeft een lager energieverbruik. Hij heeft een singlecore-CPU van 1 GHz, 512 MB RAM, WiFi (in het Zero W-model), één HDMI-poort, een micro-USB-poort, 40 GPIO-pinnen, een camera-aansluiting voor een Raspberry Pi-cameramodule en een SD-kaartsleuf. Hij is 65 mm x 30 mm x 5 mm groot en verbruikt heel weinig stroom. De prijs van de Zero begint bij US$5; de W-versie met WiFi kost US$10.

> 🎓 De CPU's in beide modellen zijn ARM-processors, in tegenstelling tot de Intel-/AMD x86- of x64-processors die je in de meeste pc's en Macs vindt. Deze lijken op de CPU's in sommige microcontrollers, en ook op die in vrijwel alle mobiele telefoons, de Microsoft Surface X en de nieuwe Apple Macs met Apple Silicon.

Alle varianten van de Raspberry Pi draaien een versie van Debian Linux genaamd Raspberry Pi OS. Dit is verkrijgbaar als lite-versie zonder desktop, ideaal voor 'headless'-projecten waarvoor je geen scherm nodig hebt, of als volledige versie met een complete desktopomgeving, inclusief webbrowser, kantoortoepassingen, programmeerhulpmiddelen en games. Omdat het besturingssysteem een versie van Debian Linux is, kun je elke toepassing of elk hulpmiddel installeren dat op Debian draait en voor de ARM-processor in de Pi is gebouwd.

#### Opdracht

Onderzoek de Raspberry Pi.

Als je voor deze lessen een Raspberry Pi gebruikt, lees dan over de verschillende hardwareonderdelen op het bord.

* Informatie over de processors vind je op de [hardwaredocumentatiepagina van Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Lees meer over de processor in de Pi die je gebruikt.
* Zoek de GPIO-pinnen. Lees er meer over in de [GPIO-documentatie van Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Gebruik de [handleiding voor GPIO-pingebruik](https://www.raspberrypi.org/documentation/usage/gpio/README.md) om de verschillende pinnen op je Pi te identificeren.

### Programmeren van singleboardcomputers

Singleboardcomputers zijn volwaardige computers waarop een volledig besturingssysteem draait. Dat betekent dat je een breed scala aan programmeertalen, frameworks en hulpmiddelen kunt gebruiken om ze te programmeren. Dat is anders dan bij microcontrollers, die afhankelijk zijn van ondersteuning voor het bord in frameworks zoals Arduino. De meeste programmeertalen hebben bibliotheken die toegang geven tot de GPIO-pinnen om gegevens van sensoren en actuatoren te ontvangen en ernaartoe te sturen.

✅ Met welke programmeertalen ben je vertrouwd? Worden die ondersteund op Linux?

Python is de meestgebruikte programmeertaal voor het bouwen van IoT-toepassingen op een Raspberry Pi. Er bestaat een enorm ecosysteem van hardware die voor de Pi is ontworpen, en vrijwel al deze hardware wordt geleverd met de benodigde code om ermee te werken als Python-bibliotheken. Een deel van deze ecosystemen is gebaseerd op 'HAT's' — zo genoemd omdat ze als een hoed boven op de Pi zitten en met een grote aansluiting op de 40 GPIO-pinnen worden aangesloten. Deze HAT's bieden extra mogelijkheden, zoals schermen, sensoren, op afstand bestuurbare auto's of adapters waarmee je sensoren met gestandaardiseerde kabels kunt aansluiten

### Gebruik van singleboardcomputers in professionele IoT-implementaties

Singleboardcomputers worden gebruikt voor professionele IoT-implementaties, niet alleen als ontwikkelkits. Ze bieden een krachtige manier om hardware aan te sturen en complexe taken uit te voeren, zoals het draaien van machinelearningmodellen. Zo is er bijvoorbeeld een [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) die alle kracht van een Raspberry Pi 4 biedt, maar dan in een compacte en goedkopere vormfactor zonder de meeste poorten, ontworpen om in aangepaste hardware te worden ingebouwd.

---

## 🚀 Uitdaging

De uitdaging in de vorige les was om zoveel mogelijk IoT-apparaten op te noemen die zich in je huis, school of werkplek bevinden. Denk je dat elk apparaat op deze lijst is opgebouwd rond microcontrollers of singleboardcomputers, of misschien zelfs een combinatie van beide?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Herhaling en zelfstudie

* Lees de [Arduino-introductiegids](https://www.arduino.cc/en/Guide/Introduction) om meer te weten te komen over het Arduino-platform.
* Lees de [introductie tot de Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) om meer te leren over Raspberry Pi's.
* Lees meer over enkele concepten en afkortingen in het artikel [What the FAQ are CPUs, MPUs, MCUs, and GPUs in Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Gebruik deze handleidingen, samen met de kosten die je kunt vinden via de links in de [hardwaregids](../../../hardware.md) om te bepalen welk hardwareplatform je wilt gebruiken, of dat je liever een virtueel apparaat gebruikt.

## Opdracht

[Vergelijk microcontrollers en singleboardcomputers en beschrijf de verschillen en overeenkomsten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
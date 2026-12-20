# Locatie volgen

![Een schetsmatig overzicht van deze les](../../../../../translated_images/nl/lesson-11.9fddbac4b664c6d5.webp)

> Schets door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Inleiding

Bij het vervoer van voedsel van een boer naar een consument worden dozen met producten op vrachtwagens, schepen, vliegtuigen of andere commerciële transportvoertuigen geladen en wordt het voedsel ergens afgeleverd — rechtstreeks bij een klant of bij een centraal distributiepunt of magazijn voor verdere verwerking. Het volledige proces van boer tot consument maakt deel uit van een proces dat de *toeleveringsketen*. wordt genoemd. In de onderstaande video van de W. P. Carey School of Business van Arizona State University wordt dieper ingegaan op het idee van de toeleveringsketen en hoe deze wordt beheerd.

[![Wat is supplychainbeheer? Een video van de W. P. Carey School of Business van Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klik op de afbeelding hierboven om een video te bekijken

Door IoT-apparaten toe te voegen, kun je je toeleveringsketen aanzienlijk verbeteren. Je kunt bijhouden waar artikelen zich bevinden, transport en goederenafhandeling beter plannen en sneller op problemen reageren.

Bij het beheren van een wagenpark, zoals vrachtwagens, is het handig om te weten waar elk voertuig zich op een bepaald moment bevindt. Voertuigen kunnen worden uitgerust met gps-sensoren die hun locatie naar IoT-systemen sturen. Zo kunnen de eigenaren hun locatie nauwkeurig bepalen, de afgelegde route bekijken en weten wanneer ze op hun bestemming aankomen. De meeste voertuigen rijden buiten het bereik van wifi en gebruiken daarom mobiele netwerken om dit soort gegevens te versturen. Soms is de gps-sensor ingebouwd in complexere IoT-apparaten, zoals elektronische logboeken. Deze apparaten houden bij hoe lang een vrachtwagen onderweg is, zodat kan worden gecontroleerd of bestuurders zich houden aan de lokale wetgeving over werktijden.

In deze les leer je hoe je de locatie van een voertuig kunt volgen met behulp van een Global Positioning System (gps-) sensor.

In deze les behandelen we:

* [Verbonden voertuigen](#connected-vehicles)
* [Geospatiale coördinaten](#geospatial-coordinates)
* [Global Positioning Systems (gps)](#global-positioning-systems-gps)
* [Gps-sensorgegevens lezen](#read-gps-sensor-data)
* [NMEA-gps-gegevens](#nmea-gps-data)
* [Gps-sensorgegevens decoderen](#decode-gps-sensor-data)

## Verbonden voertuigen

IoT verandert het vervoer van goederen door wagenparken van *verbonden voertuigen*. te creëren. Deze voertuigen zijn verbonden met centrale IT-systemen en geven informatie door over hun locatie en andere sensorgegevens. Een wagenpark met verbonden voertuigen biedt veel voordelen:

* Locatie volgen — je kunt op elk moment precies bepalen waar een voertuig zich bevindt. Zo kun je:

  * Meldingen ontvangen wanneer een voertuig bijna op de bestemming aankomt, zodat een team klaarstaat om te lossen
  * Gestolen voertuigen opsporen
  * Locatie- en routegegevens combineren met verkeersinformatie om voertuigen onderweg een andere route te laten nemen
  * Voldoen aan belastingregels. In sommige landen betalen voertuigen belasting op basis van het aantal kilometers dat ze op openbare wegen afleggen (zoals [de RUC van Nieuw-Zeeland](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), dus maakt het weten wanneer een voertuig op openbare wegen rijdt in plaats van op privéwegen het eenvoudiger om de verschuldigde belasting te berekenen.
  * Weten waar onderhoudsteams naartoe moeten bij pech

* Telemetrie van de bestuurder — controleren of bestuurders zich aan de snelheidslimieten houden, bochten met de juiste snelheid nemen, vroeg en doeltreffend remmen en veilig rijden. Verbonden voertuigen kunnen ook camera's hebben om incidenten vast te leggen. Dit kan worden gekoppeld aan de verzekering, zodat goede bestuurders korting krijgen.

* Naleving van rijtijden — ervoor zorgen dat bestuurders niet langer rijden dan wettelijk is toegestaan, op basis van de tijdstippen waarop ze de motor aan- en uitzetten.

Deze voordelen kunnen worden gecombineerd. Je kunt bijvoorbeeld naleving van rijtijden combineren met locatietracking, zodat bestuurders een andere route krijgen als ze hun bestemming niet binnen de toegestane rijtijd kunnen bereiken. Dit kan ook worden gecombineerd met andere voertuigspecifieke telemetrie, zoals temperatuurgegevens van gekoelde vrachtwagens. Zo kunnen voertuigen een andere route krijgen als de goederen op de huidige route niet op de juiste temperatuur kunnen worden gehouden.

> 🎓 Logistiek is het vervoer van goederen van de ene plek naar de andere, bijvoorbeeld van een boerderij naar een supermarkt via een of meer magazijnen. Een boer verpakt dozen met tomaten, die op een vrachtwagen worden geladen en naar een centraal magazijn worden vervoerd. Daar worden ze op een tweede vrachtwagen geladen, mogelijk samen met verschillende andere soorten producten, waarna ze naar een supermarkt worden gebracht.

Het belangrijkste onderdeel van voertuigtracking is gps: sensoren die overal op aarde hun locatie kunnen bepalen. In deze les leer je hoe je een gps-sensor gebruikt, te beginnen met het definiëren van een locatie op aarde.

## Geospatiale coördinaten

Geospatiale coördinaten worden gebruikt om punten op het aardoppervlak te definiëren, net zoals coördinaten kunnen worden gebruikt om een pixel op een computerscherm te tekenen of steken bij kruissteekwerk te plaatsen. Eén punt wordt aangeduid met een paar coördinaten. De Microsoft-campus in Redmond, Washington, VS, bevindt zich bijvoorbeeld op 47.6423109, -122.1390293.

### Breedtegraad en lengtegraad

De aarde is een bol — een driedimensionale cirkel. Daarom worden punten gedefinieerd door de bol in 360 graden te verdelen, net als bij de meetkunde van cirkels. De breedtegraad meet het aantal graden van noord naar zuid; de lengtegraad meet het aantal graden van oost naar west.

> 💁 Niemand weet precies waarom cirkels oorspronkelijk in 360 graden werden verdeeld. De [graden (hoek) pagina op Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) bevat een aantal mogelijke verklaringen.

![Breedtecirkels vanaf 90° op de Noordpool, 45° halverwege de Noordpool en de evenaar, 0° op de evenaar, -45° halverwege de evenaar en de Zuidpool en -90° op de Zuidpool](../../../../../translated_images/nl/latitude-lines.11d8d91dfb2014a5.webp)

De breedtegraad wordt gemeten met lijnen die rond de aarde lopen en evenwijdig zijn aan de evenaar. Ze verdelen het noordelijk en zuidelijk halfrond elk in 90°. De evenaar ligt op 0°, de Noordpool op 90° — ook bekend als 90° noorderbreedte — en de Zuidpool op -90°, ofwel 90° zuiderbreedte.

De lengtegraad wordt gemeten als het aantal graden naar het oosten of westen. De oorsprong van de lengtegraad op 0° wordt de *nulmeridiaan*, genoemd. In 1884 werd bepaald dat dit een lijn is die van de Noordpool naar de Zuidpool loopt en door de [Koninklijke Sterrenwacht van Greenwich in Engeland](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Lengtegraden die lopen van -180° ten westen van de nulmeridiaan, via 0° op de nulmeridiaan, tot 180° ten oosten van de nulmeridiaan](../../../../../translated_images/nl/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Een meridiaan is een denkbeeldige rechte lijn die van de Noordpool naar de Zuidpool loopt en een halve cirkel vormt.

Om de lengtegraad van een punt te meten, meet je het aantal graden langs de evenaar vanaf de nulmeridiaan tot aan de meridiaan die door dat punt loopt. De lengtegraad loopt van -180°, oftewel 180° westerlengte, via 0° op de nulmeridiaan tot 180°, oftewel 180° oosterlengte. 180° en -180° verwijzen naar hetzelfde punt: de antimeridiaan, oftewel de 180e meridiaan. Dit is een meridiaan aan de tegenovergestelde kant van de aarde ten opzichte van de nulmeridiaan.

> 💁 Verwar de antimeridiaan niet met de internationale datumgrens. Die ligt ongeveer op dezelfde plek, maar is geen rechte lijn en wijkt af om geopolitieke grenzen te volgen.

✅ Doe wat onderzoek: probeer de breedtegraad en lengtegraad van je huidige locatie te vinden.

### Graden, minuten en seconden versus decimale graden

Traditioneel werden breedte- en lengtegraden gemeten met het sexagesimale stelsel, oftewel het zestigtallig stelsel. Dit getallenstelsel werd gebruikt door de oude Babyloniërs, die als eersten tijd en afstand maten en vastlegden. Waarschijnlijk gebruik je het sexagesimale stelsel elke dag zonder het te beseffen: je deelt uren op in 60 minuten en minuten in 60 seconden.

Lengte- en breedtegraden worden gemeten in graden, minuten en seconden, waarbij één minuut 1/60 van een graad is en één seconde 1/60 minuut.

Bijvoorbeeld op de evenaar:

* 1° breedtegraad is **111,3 kilometer**
* 1 boogminuut breedtegraad is 111,3/60 = **1,855 kilometer**
* 1 boogseconde breedtegraad is 1,855/60 = **0,031 kilometer**

Het symbool voor een minuut is een enkel aanhalingsteken en voor een seconde een dubbel aanhalingsteken. Twee graden, 17 minuten en 43 seconden schrijf je bijvoorbeeld als 2°17'43". Delen van seconden worden als decimalen weergegeven; een halve seconde is bijvoorbeeld 0°0'0,5".

Computers werken niet met het zestigtallig stelsel. Daarom worden deze coördinaten bij het gebruik van gps-gegevens in de meeste computersystemen als decimale graden weergegeven. Zo is 2°17'43" gelijk aan 2,295277. Het gradenteken wordt meestal weggelaten.

De coördinaten van een punt worden altijd opgegeven als `latitude, longitude`, dus voor het eerder genoemde voorbeeld van de Microsoft-campus op 47.6423109,-122.117198 geldt:

* Een breedtegraad van 47.6423109 (47.6423109 graden ten noorden van de evenaar)
* Een lengtegraad van -122.1390293 (122.1390293 graden ten westen van de nulmeridiaan).

![De Microsoft-campus op 47.6423109,-122.117198](../../../../../translated_images/nl/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Global Positioning Systems (gps)

Gps-systemen gebruiken meerdere satellieten die in een baan om de aarde draaien om je positie te bepalen. Waarschijnlijk heb je gps-systemen weleens gebruikt zonder het te weten: om je locatie te vinden in een kaartapp op je telefoon, zoals Apple Maps of Google Maps, om te zien waar je rit zich bevindt in een app voor ritdiensten zoals Uber of Lyft, of bij gebruik van satellietnavigatie (satellietnavigatie) in je auto.

> 🎓 De satellieten in 'satellietnavigatie' zijn gps-satellieten!

Gps-systemen werken met een aantal satellieten die een signaal uitzenden met de actuele positie van elke satelliet en een nauwkeurig tijdstempel. Deze signalen worden via radiogolven verstuurd en opgevangen door een antenne in de gps-sensor. De gps-sensor detecteert deze signalen en gebruikt de huidige tijd om te meten hoelang het signaal nodig had om de sensor vanaf de satelliet te bereiken. Omdat radiogolven zich met een constante snelheid verplaatsen, kan de gps-sensor met behulp van het meegestuurde tijdstempel berekenen hoe ver de sensor van de satelliet verwijderd is. Door de gegevens en posities van ten minste drie satellieten te combineren, kan de gps-sensor zijn locatie op aarde nauwkeurig bepalen.

> 💁 Gps-sensoren hebben antennes nodig om radiogolven te detecteren. De antennes in vrachtwagens en auto's met ingebouwde gps zijn zo geplaatst dat ze een goed signaal ontvangen, meestal op de voorruit of het dak. Gebruik je een afzonderlijk gps-systeem, zoals een smartphone of een IoT-apparaat, dan moet de ingebouwde antenne van het gps-systeem of de telefoon vrij zicht op de hemel hebben. Je kunt het apparaat bijvoorbeeld op de voorruit bevestigen.

![Door de afstand van de sensor tot meerdere satellieten te kennen, kan de locatie worden berekend](../../../../../translated_images/nl/gps-satellites.04acf1148fe25fbf.webp)

Gps-satellieten draaien om de aarde en bevinden zich niet op een vast punt boven de sensor. Daarom bevatten locatiegegevens naast de breedte- en lengtegraad ook de hoogte boven zeeniveau.

Het Amerikaanse leger beperkte vroeger de nauwkeurigheid van gps tot ongeveer 5 meter. Deze beperking werd in 2000 opgeheven, waardoor een nauwkeurigheid van 30 centimeter mogelijk werd. Die nauwkeurigheid is niet altijd haalbaar door storingen in de signalen.

✅ Heb je een smartphone? Open dan de kaartapp en kijk hoe nauwkeurig je locatie is. Het kan even duren voordat je telefoon meerdere satellieten detecteert en een nauwkeurigere locatie bepaalt.

> 💁 De satellieten bevatten atoomklokken die ongelooflijk nauwkeurig zijn, maar ze lopen 38 microseconden (0,0000038 seconde) per dag achter op atoomklokken op aarde. Dit komt doordat de tijd trager verloopt naarmate de snelheid toeneemt, zoals voorspeld door Einsteins speciale en algemene relativiteitstheorie. De satellieten bewegen sneller dan de aarde draait. Deze afwijking is gebruikt om de voorspellingen van de speciale en algemene relativiteitstheorie te bewijzen en moet bij het ontwerp van gps-systemen worden gecorrigeerd. De tijd verloopt letterlijk trager op een gps-satelliet.

Gps-systemen zijn ontwikkeld en ingezet door verschillende landen en politieke unies, waaronder de VS, Rusland, Japan, India, de EU en China. Moderne gps-sensoren kunnen verbinding maken met de meeste van deze systemen om sneller en nauwkeuriger hun positie te bepalen.

> 🎓 De groepen satellieten in elk systeem worden constellaties genoemd.

## Gps-sensorgegevens lezen

De meeste gps-sensoren versturen gps-gegevens via UART.

> ⚠️ UART is behandeld in [project 2, les 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Raadpleeg die les indien nodig.

Je kunt een gps-sensor gebruiken op je IoT-apparaat om gps-gegevens te ontvangen.

### Opdracht — sluit een gps-sensor aan en lees gps-gegevens

Volg de relevante handleiding om met je IoT-apparaat gps-gegevens te lezen:

* [Arduino — Wio Terminal](wio-terminal-gps-sensor.md)
* [Computer met één bord — Raspberry Pi](pi-gps-sensor.md)
* [Computer met één bord — virtueel apparaat](virtual-device-gps-sensor.md)

## NMEA-GPS-gegevens

Toen je je code uitvoerde, zag je mogelijk iets wat op wartaal leek in de uitvoer. Dit zijn in feite standaard GPS-gegevens, en alles heeft betekenis.

GPS-sensoren voeren gegevens uit met NMEA-berichten, volgens de NMEA 0183-standaard. NMEA is een afkorting van de [National Marine Electronics Association](https://www.nmea.org), een in de VS gevestigde brancheorganisatie die communicatiestandaarden voor maritieme elektronica vaststelt.

> 💁 Deze standaard is eigendom van de organisatie en kost minstens US$2,000, maar er is genoeg informatie over beschikbaar in het publieke domein om het grootste deel van de standaard met reverse engineering te achterhalen. Daardoor kan deze worden gebruikt in open source- en andere niet-commerciële code.

Deze berichten zijn op tekst gebaseerd. Elk bericht bestaat uit een *zin* die begint met een `$` teken, gevolgd door 2 tekens die de bron van het bericht aangeven (bijv. GP voor het Amerikaanse GPS-systeem, GN voor GLONASS, het Russische GPS-systeem), en 3 tekens die het type bericht aangeven. De rest van het bericht bestaat uit velden die door komma's worden gescheiden en eindigt met een teken voor een nieuwe regel.

Enkele berichttypen die kunnen worden ontvangen, zijn:

| Type | Beschrijving |
| ---- | ----------- |
| GGA | GPS-fixgegevens, waaronder de breedtegraad, lengtegraad en hoogte van de GPS-sensor, samen met het aantal satellieten dat wordt gebruikt om deze fix te berekenen. |
| ZDA | De huidige datum en tijd, inclusief de lokale tijdzone |
| GSV | Gegevens over de zichtbare satellieten: satellieten waarvan de GPS-sensor signalen kan detecteren |

> 💁 GPS-gegevens bevatten tijdstempels, dus indien nodig kan je IoT-apparaat de tijd van een GPS-sensor halen, in plaats van te vertrouwen op een NTP-server of de interne realtimeklok.

Het GGA-bericht bevat de huidige locatie in de `(dd)dmm.mmmm` notatie, samen met één teken dat de richting aangeeft. De `d` in de notatie is de waarde in graden, de `m` is de waarde in minuten, met seconden als decimalen van minuten. Zo wordt 2°17'43" bijvoorbeeld 217.716666667: 2 graden en 17.716666667 minuten.

Het richtingssymbool kan `N` of `S` zijn voor de breedtegraad, om noord of zuid aan te geven, en `E` of `W` voor de lengtegraad, om oost of west aan te geven. Zo zou een breedtegraad van 2°17'43" bijvoorbeeld het richtingssymbool `N`hebben, en zou -2°17'43" het richtingssymbool `S`.

hebben. Bijvoorbeeld: de NMEA-zin `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Het deel voor de breedtegraad is `4738.538654,N`, wat wordt omgerekend naar 47.6423109 in decimale graden. `4738.538654` is 47.6423109, en de richting is `N` (noord), dus het is een positieve breedtegraad.

* Het deel voor de lengtegraad is `12208.341758,W`, wat wordt omgerekend naar -122.1390293 in decimale graden. `12208.341758` is 122.1390293°, en de richting is `W` (west), dus het is een negatieve lengtegraad.

## GPS-sensorgegevens decoderen

In plaats van de ruwe NMEA-gegevens te gebruiken, kun je deze beter decoderen naar een bruikbaarder formaat. Er zijn meerdere opensourcelibraries die je kunnen helpen nuttige gegevens uit de ruwe NMEA-berichten te halen.

### Opdracht - GPS-sensorgegevens decoderen

Volg de relevante handleiding om GPS-sensorgegevens met je IoT-apparaat te decoderen:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Singleboardcomputer - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-gps-decode.md)

---

## 🚀 Uitdaging

Schrijf je eigen NMEA-decoder! Kun je, in plaats van te vertrouwen op bibliotheken van derden om NMEA-zinnen te decoderen, je eigen decoder schrijven om de breedtegraad en lengtegraad uit NMEA-zinnen te halen?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Herhaling en zelfstudie

* Lees meer over geospatiale coördinaten op de [Wikipedia-pagina over het geografische coördinatensysteem](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Lees op de [Wikipedia-pagina over de nulmeridiaan](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Verdiep je in de verschillende GPS-systemen van overheden en politieke unies wereldwijd, zoals die van de EU, Japan, Rusland, India en de VS.

## Opdracht

[Onderzoek andere GPS-gegevens](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
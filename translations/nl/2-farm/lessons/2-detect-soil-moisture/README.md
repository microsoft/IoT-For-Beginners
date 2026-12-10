# Bodemvocht detecteren

![Een sketchnote-overzicht van deze les](../../../../../translated_images/nl/lesson-6.3e493b60eee85adc.webp)

> Sketchnote door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [IoT for Beginners Project 2 - Digital Agriculture-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Bodemvochtsensoren en digitale landbouw](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Inleiding

In de vorige les hebben we gekeken naar het meten van een omgevingsfactor en het gebruik daarvan om plantengroei te voorspellen. Temperatuur kan worden geregeld, maar dat is duur en vereist gecontroleerde omgevingen. De eenvoudigste omgevingsfactor om voor planten te regelen is water - iets wat dagelijks wordt geregeld, van grootschalige irrigatiesystemen tot jonge kinderen die hun tuinen water geven met gieters.

![Een kind dat een tuin water geeft](../../../../../translated_images/nl/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

In deze les leer je over het meten van bodemvocht, en in de volgende les leer je hoe je een automatisch sproeisysteem kunt bedienen. Deze les introduceert een derde sensor; je hebt al een lichtsensor en een temperatuursensor gebruikt. In deze les leer je dus ook meer over hoe sensoren en actuatoren communiceren met IoT-apparaten, zodat je beter begrijpt hoe een bodemvochtsensor gegevens naar een IoT-apparaat kan sturen.

In deze les behandelen we:

* [Bodemvocht](#soil-moisture)
* [Hoe sensoren communiceren met IoT-apparaten](#how-sensors-communicate-with-iot-devices)
* [Het vochtgehalte in de bodem meten](#measure-the-moisture-levels-in-soil)
* [Sensor kalibreren](#sensor-calibration)

## Bodemvocht

Planten hebben water nodig om te groeien. Ze nemen water op via de hele plant, waarbij het grootste deel wordt opgenomen door het wortelstelsel. Water wordt door de plant voor drie dingen gebruikt:

* [Fotosynthese](https://wikipedia.org/wiki/Photosynthesis) - planten veroorzaken een chemische reactie met water, koolstofdioxide en licht om koolhydraten en zuurstof te produceren.
* [Transpiratie](https://wikipedia.org/wiki/Transpiration) - planten gebruiken water om koolstofdioxide uit de lucht via poriën in de bladeren naar de plant te laten diffunderen. Dit proces voert ook voedingsstoffen door de plant en koelt de plant af, vergelijkbaar met hoe mensen zweten.
* Structuur - planten hebben ook water nodig om hun structuur te behouden - ze bestaan voor 90% uit water (tegenover mensen, die maar voor 60% uit water bestaan), en dit water houdt de cellen stevig. Als een plant niet genoeg water heeft, verwelkt hij en sterft hij uiteindelijk.

![Water wordt opgenomen via de wortels van de plant en vervolgens door de plant vervoerd, waar het wordt gebruikt voor fotosynthese en de structuur van de plant](../../../../../translated_images/nl/transpiration.b735aa34e4372e65.webp)

✅ Doe wat onderzoek: hoeveel water gaat verloren door transpiratie?

Het wortelstelsel haalt water uit het vocht in de bodem waarin de plant groeit. Bij te weinig water in de bodem kan de plant niet genoeg opnemen om te groeien; bij te veel water kunnen de wortels niet genoeg zuurstof opnemen om goed te functioneren. Hierdoor sterven de wortels af en kan de plant niet genoeg voedingsstoffen opnemen om te overleven.

Voor de beste plantengroei moet de bodem voor een boer niet te nat en niet te droog zijn. IoT-apparaten kunnen hierbij helpen door het bodemvocht te meten, zodat een boer alleen water geeft wanneer dat nodig is.

### Manieren om bodemvocht te meten

Er zijn verschillende soorten sensoren die je kunt gebruiken om bodemvocht te meten:

* Resistief - een resistieve sensor heeft 2 meetpennen die in de bodem worden gestoken. Er wordt een elektrische stroom naar de ene meetpen gestuurd en door de andere ontvangen. De sensor meet vervolgens de weerstand van de bodem - hij meet hoeveel de stroom afneemt bij de tweede meetpen. Water geleidt elektriciteit goed, dus hoe hoger het watergehalte van de bodem, hoe lager de weerstand.

    ![Een resistieve bodemvochtsensor](../../../../../translated_images/nl/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Je kunt een resistieve bodemvochtsensor maken met twee stukken metaal, zoals spijkers, die een paar centimeter uit elkaar staan. Meet vervolgens de weerstand ertussen met een multimeter.

* Capacitief - een capacitieve vochtsensor meet de hoeveelheid elektrische lading die kan worden opgeslagen tussen een positieve en een negatieve elektrische plaat, oftewel de [capaciteit](https://wikipedia.org/wiki/Capacitance). De capaciteit van de bodem verandert wanneer het vochtgehalte verandert, en dit kan worden omgezet in een spanning die door een IoT-apparaat kan worden gemeten. Hoe natter de bodem, hoe lager de uitgangsspanning.

    ![Een capacitieve bodemvochtsensor](../../../../../translated_images/nl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Dit zijn allebei analoge sensoren, die een spanning teruggeven om het bodemvocht aan te geven. Hoe komt deze spanning dus bij je code terecht? Voordat we verdergaan met deze sensoren, kijken we eerst hoe sensoren en actuatoren communiceren met IoT-apparaten.

## Hoe sensoren communiceren met IoT-apparaten

Tot nu toe heb je in deze lessen geleerd over verschillende sensoren en actuatoren, en deze hebben met je IoT-ontwikkelbord gecommuniceerd als je de practica met fysieke hardware hebt gedaan. Maar hoe werkt deze communicatie? Hoe wordt een weerstandsmeting van een bodemvochtsensor een getal dat je in code kunt gebruiken?

Om met de meeste sensoren en actuatoren te communiceren, heb je hardware nodig en een communicatieprotocol - dat wil zeggen een duidelijk omschreven manier waarop gegevens worden verzonden en ontvangen. Neem bijvoorbeeld een capacitieve bodemvochtsensor:

* Hoe wordt deze sensor met het IoT-apparaat verbonden?
* Als de sensor een spanning meet, wat een analoog signaal is, heeft hij een ADC nodig om een digitale weergave van de waarde te maken. Deze waarde wordt als een wisselende spanning verzonden om nullen en enen te versturen - maar hoelang wordt elk bit verzonden?
* Als de sensor een digitale waarde teruggeeft, is dat een reeks nullen en enen. Nogmaals, hoelang wordt elk bit verzonden?
* Als de spanning gedurende 0.1s hoog is, is dat dan één 1-bit, of 2 opeenvolgende 1-bits, of 10?
* Waar begint het getal? Is `00001101` 25, of zijn de eerste 5 bits het einde van de vorige waarde?

De hardware zorgt voor de fysieke verbinding waarover de gegevens worden verzonden; de verschillende communicatieprotocollen zorgen ervoor dat de gegevens op de juiste manier worden verzonden of ontvangen, zodat ze kunnen worden geïnterpreteerd.

### GPIO-pinnen (General Purpose Input Output)

GPIO is een verzameling pinnen die je kunt gebruiken om hardware op je IoT-apparaat aan te sluiten. Ze zijn vaak beschikbaar op IoT-ontwikkelbordjes zoals de Raspberry Pi of Wio Terminal. Je kunt de verschillende communicatieprotocollen die in dit onderdeel worden behandeld via de GPIO-pinnen gebruiken. Sommige GPIO-pinnen leveren een spanning, meestal 3.3V of 5V, sommige pinnen zijn aarde en andere kunnen programmatisch worden ingesteld om een spanning te verzenden (uitgang) of een spanning te ontvangen (ingang).

> 💁 Een elektrische schakeling moet een verbinding maken tussen een spanning en aarde via de schakeling die je gebruikt. Je kunt de spanning zien als de positieve (+ve) pool van een batterij en aarde als de negatieve (-ve) pool.

Je kunt GPIO-pinnen rechtstreeks gebruiken met sommige digitale sensoren en actuatoren wanneer je alleen om aan- of uitwaarden geeft - aan wordt hoog genoemd en uit laag. Voorbeelden zijn:

* Knop. Je kunt een knop aansluiten tussen een 5V-pin en een pin die als ingang is ingesteld. Wanneer je op de knop drukt, wordt er een schakeling gesloten tussen de 5V-pin, via de knop, naar de ingangspin. Vanuit code kun je de spanning op de ingangspin uitlezen. Als die hoog is (5V), is de knop ingedrukt; als die laag is (0v), is de knop niet ingedrukt. Houd er rekening mee dat de spanning zelf niet wordt uitgelezen. In plaats daarvan krijg je een digitaal signaal van 1 of 0, afhankelijk van of de spanning boven een drempelwaarde ligt.

    ![Een knop krijgt 5 volt. Als de knop niet is ingedrukt, geeft deze 0 volt, of 0, terug; als de knop is ingedrukt, geeft deze 5 volt, of 1, terug](../../../../../translated_images/nl/button-with-digital.3749edea8eb885af.webp)

* LED. Je kunt een LED tussen een uitgangspin en een aardingspin aansluiten (met een weerstand, anders brandt de LED door). Vanuit code kun je de uitgangspin op hoog zetten, zodat deze 3.3V verzendt en er een schakeling ontstaat van de 3.3V-pin, via de LED, naar de aardingspin. Hierdoor gaat de LED branden.

    ![Een LED krijgt een signaal van 0 (3.3V), waardoor de LED brandt. Als deze 0 (0v) krijgt, brandt de LED niet.](../../../../../translated_images/nl/led-digital-control.13b9be14077ea49f.webp)

Voor geavanceerdere sensoren kun je GPIO-pinnen gebruiken om digitale gegevens rechtstreeks met digitale sensoren en actuatoren uit te wisselen, of om via controllerborden met ADC's en DAC's met analoge sensoren en actuatoren te communiceren.

> 💁 Als je voor deze practica een Raspberry Pi gebruikt, heeft de Grove Base Hat hardware om analoge sensorsignalen om te zetten naar digitaal, zodat ze via GPIO kunnen worden verzonden.

✅ Als je een IoT-apparaat met GPIO-pinnen hebt, zoek dan deze pinnen op en bekijk een schema waarop staat welke pinnen voor spanning, aarde of programmatische aansturing zijn.

### Analoge pinnen

Sommige apparaten, zoals Arduino-apparaten, hebben analoge pinnen. Deze zijn hetzelfde als GPIO-pinnen, maar ondersteunen niet alleen een digitaal signaal; ze hebben ook een ADC om spanningsbereiken om te zetten in numerieke waarden. Gewoonlijk heeft de ADC een resolutie van 10 bits, wat betekent dat spanningen worden omgezet naar een waarde van 0-1,023.

Als de sensor bijvoorbeeld 3.3V teruggeeft op een bord van 3.3V, is de teruggegeven waarde 1,023. Als de teruggegeven spanning 1.65v is, is de teruggegeven waarde 511.

![Een bodemvochtsensor krijgt 3.3V en geeft 1.65v terug, oftewel een meetwaarde van 511](../../../../../translated_images/nl/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 In de les over het nachtlampje - les 3 - gaf de lichtsensor een waarde van 0-1,023 terug. Als je een Wio Terminal gebruikt, was de sensor aangesloten op een analoge pin. Als je een Raspberry Pi gebruikt, was de sensor aangesloten op een analoge pin op de Base Hat, die een geïntegreerde ADC heeft om via de GPIO-pinnen te communiceren. Het virtuele apparaat was ingesteld om een waarde van 0-1,023 te verzenden om een analoge pin te simuleren.

Bodemvochtsensoren werken met spanningen en gebruiken daarom analoge pinnen en geven waarden van 0-1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, uitgesproken als *I-kwadraat-C*, is een protocol met meerdere controllers en meerdere randapparaten, waarbij elk aangesloten apparaat als controller of randapparaat kan fungeren en via de I<sup>2</sup>C-bus communiceert (de naam voor een communicatiesysteem dat gegevens overdraagt). Gegevens worden verzonden als geadresseerde pakketten, waarbij elk pakket het adres bevat van het aangesloten apparaat waarvoor het bestemd is.

> 💁 Dit model werd vroeger aangeduid als master/slave, maar deze terminologie wordt afgeschaft vanwege de associatie met slavernij. De [Open Source Hardware Association heeft controller/randapparaat ingevoerd](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), maar je kunt nog steeds verwijzingen naar de oude terminologie tegenkomen.

Apparaten hebben een adres dat wordt gebruikt wanneer ze verbinding maken met de I<sup>2</sup>C-bus. Dit adres is meestal hardgecodeerd op het apparaat. Elk type Grove-sensor van Seeed heeft bijvoorbeeld hetzelfde adres. Alle lichtsensoren hebben dus hetzelfde adres en alle knoppen hebben hetzelfde adres, dat verschilt van het adres van de lichtsensor. Sommige apparaten bieden manieren om het adres te wijzigen, bijvoorbeeld door jumperinstellingen te veranderen of pinnen aan elkaar te solderen.

I<sup>2</sup>C heeft een bus die bestaat uit 2 hoofddraden en 2 voedingsdraden:

| Draad | Naam | Beschrijving |
| ---- | --------- | ----------- |
| SDA | Seriële data | Deze draad wordt gebruikt om gegevens tussen apparaten te verzenden. |
| SCL | Seriële klok | Deze draad verzendt een kloksignaal met een snelheid die door de controller is ingesteld. |
| VCC | Gemeenschappelijke voedingsspanning | De voeding voor de apparaten. Deze is verbonden met de SDA- en SCL-draden om die van voeding te voorzien via een pull-upweerstand die het signaal uitschakelt wanneer geen enkel apparaat de controller is. |
| GND | Aarde | Deze vormt een gemeenschappelijke aarde voor de elektrische schakeling. |

![I2C-bus met 3 apparaten die zijn aangesloten op de SDA- en SCL-draden en een gemeenschappelijke aardingsdraad delen](../../../../../translated_images/nl/i2c.83da845dde02256b.webp)

Om gegevens te verzenden, geeft een apparaat een startconditie af om aan te geven dat het klaar is om gegevens te verzenden. Het wordt dan de controller. De controller verzendt vervolgens het adres van het apparaat waarmee hij wil communiceren en geeft aan of hij gegevens wil lezen of schrijven. Nadat de gegevens zijn verzonden, geeft de controller een stopconditie af om aan te geven dat hij klaar is. Daarna kan een ander apparaat de controller worden en gegevens verzenden of ontvangen.

I<sup>2</sup>C heeft snelheidslimieten en 3 verschillende modi met vaste snelheden. De snelste is de modus High Speed, met een maximale snelheid van 3.4Mbps (megabit per seconde), hoewel maar heel weinig apparaten die snelheid ondersteunen. De Raspberry Pi is bijvoorbeeld beperkt tot de modus Fast, met 400Kbps (kilobit per seconde). De modus Standard werkt met 100Kbps.

> 💁 Als je een Raspberry Pi met een Grove Base-hat als IoT-hardware gebruikt, kun je een aantal I<sup>2</sup>C-aansluitingen op het bord zien die je kunt gebruiken om met I<sup>2</sup>C-sensoren te communiceren. Analoge Grove-sensoren gebruiken ook I<sup>2</sup>C met een ADC om analoge waarden als digitale gegevens te verzenden. De lichtsensor die je hebt gebruikt, simuleerde dus een analoge pin, waarbij de waarde via I<sup>2</sup>C werd verzonden, omdat de Raspberry Pi alleen digitale pinnen ondersteunt.

### Universele asynchrone ontvanger-zender (UART)

UART omvat fysieke schakelingen waarmee twee apparaten kunnen communiceren. Elk apparaat heeft 2 communicatiepinnen: verzenden (Tx) en ontvangen (Rx), waarbij de Tx-pin van het eerste apparaat is verbonden met de Rx-pin van het tweede, en de Tx-pin van het tweede apparaat is verbonden met de Rx-pin van het eerste. Hierdoor kunnen gegevens in beide richtingen worden verzonden.

* Apparaat 1 verzendt gegevens via zijn Tx-pin, die door apparaat 2 wordt ontvangen op zijn Rx-pin
* Apparaat 1 ontvangt gegevens op zijn Rx-pin die door apparaat 2 via zijn Tx-pin zijn verzonden

![UART met de Tx-pin op de ene chip verbonden met de Rx-pin op een andere, en andersom](../../../../../translated_images/nl/uart.d0dbd3fb9e3728c6.webp)

> 🎓 De gegevens worden bit voor bit verzonden; dit staat bekend als *seriële* communicatie. De meeste besturingssystemen en microcontrollers hebben *seriële poorten*: verbindingen waarmee seriële gegevens kunnen worden verzonden en ontvangen en die beschikbaar zijn voor je code.

UART-apparaten hebben een [baudrate](https://wikipedia.org/wiki/Symbol_rate) (ook wel symboolfrequentie genoemd). Dit is de snelheid waarmee gegevens worden verzonden en ontvangen, in bits per seconde. Een gebruikelijke baudrate is 9.600, wat betekent dat er elke seconde 9.600 bits (0'en en 1'en) aan gegevens worden verzonden.

UART gebruikt start- en stopbits: er wordt een startbit verzonden om aan te geven dat er een byte (8 bits) aan gegevens wordt verzonden, gevolgd door een stopbit nadat de 8 bits zijn verzonden.

De UART-snelheid is afhankelijk van de hardware, maar zelfs de snelste implementaties komen niet boven 6,5 Mbps (megabits per seconde, oftewel miljoenen bits, 0 of 1, per seconde).

Je kunt UART gebruiken via GPIO-pinnen: je kunt de ene pin instellen als Tx en een andere als Rx, en deze vervolgens verbinden met een ander apparaat.

> 💁 Als je een Raspberry Pi met een Grove Base-hat als IoT-hardware gebruikt, kun je een UART-aansluiting op het bord zien die je kunt gebruiken om te communiceren met sensoren die het UART-protocol gebruiken.

### Seriële randapparatuurinterface (SPI)

SPI is ontworpen voor communicatie over korte afstanden, bijvoorbeeld wanneer een microcontroller communiceert met een opslagapparaat zoals flashgeheugen. Het is gebaseerd op een model met een controller en randapparatuur, waarbij één controller (meestal de processor van het IoT-apparaat) communiceert met meerdere randapparaten. De controller beheert alles door een randapparaat te selecteren en gegevens te verzenden of op te vragen.

> 💁 Net als bij I<sup>2</sup>C zijn de termen controller en randapparaat recente veranderingen, dus je kunt nog steeds de oudere termen tegenkomen.

SPI-controllers gebruiken 3 draden, plus 1 extra draad per randapparaat. Randapparaten gebruiken 4 draden. Dit zijn de draden:

| Draad | Naam | Beschrijving |
| ---- | --------- | ----------- |
| COPI | Controlleruitgang, randapparaatinvoer | Deze draad wordt gebruikt om gegevens van de controller naar het randapparaat te verzenden. |
| CIPO | Controllerinvoer, randapparaatuitgang | Deze draad wordt gebruikt om gegevens van het randapparaat naar de controller te verzenden. |
| SCLK | Seriële klok | Deze draad verzendt een kloksignaal met een snelheid die door de controller is ingesteld. |
| CS   | Chipselectie | De controller heeft meerdere draden, één per randapparaat, en elke draad is verbonden met de CS-draad van het bijbehorende randapparaat. |

![SPI met één controller en twee randapparaten](../../../../../translated_images/nl/spi.297431d6f98b386b.webp)

De CS-draad wordt gebruikt om één randapparaat tegelijk te activeren, waarbij via de COPI- en CIPO-draden wordt gecommuniceerd. Wanneer de controller van randapparaat moet wisselen, deactiveert hij de CS-draad die is verbonden met het momenteel actieve randapparaat, en activeert vervolgens de draad die is verbonden met het randapparaat waarmee hij daarna wil communiceren.

SPI is *full-duplex*, wat betekent dat de controller tegelijkertijd gegevens kan verzenden naar en ontvangen van hetzelfde randapparaat via de COPI- en CIPO-draden. SPI gebruikt een kloksignaal op de SCLK-draad om de apparaten synchroon te houden. In tegenstelling tot rechtstreeks verzenden via UART zijn er dus geen start- en stopbits nodig.

Er zijn geen vastgestelde snelheidslimieten voor SPI; implementaties kunnen vaak meerdere megabytes aan gegevens per seconde verzenden.

IoT-ontwikkelkits ondersteunen vaak SPI via enkele GPIO-pinnen. Op een Raspberry Pi kun je bijvoorbeeld GPIO-pinnen 19, 21, 23, 24 en 26 gebruiken voor SPI.

### Draadloos

Sommige sensoren kunnen communiceren via standaard draadloze protocollen, zoals Bluetooth (voornamelijk Bluetooth Low Energy, of BLE), LoRaWAN (een netwerkprotocol met laag energieverbruik voor **Lo**ng **Ra**nge, oftewel grote afstanden) of WiFi. Hiermee kunnen sensoren op afstand worden gebruikt die niet fysiek met een IoT-apparaat zijn verbonden.

Een voorbeeld hiervan zijn commerciële bodemvochtsensoren. Deze meten het bodemvocht in een veld en verzenden de gegevens vervolgens via LoRaWan naar een hubapparaat, dat de gegevens verwerkt of via internet verstuurt. Hierdoor kan de sensor zich op afstand bevinden van het IoT-apparaat dat de gegevens beheert, wat het energieverbruik en de behoefte aan grote WiFi-netwerken of lange kabels vermindert.

BLE is populair voor geavanceerde sensoren, zoals fitnesstrackers die om de pols worden gedragen. Deze combineren meerdere sensoren en verzenden de sensorgegevens via BLE naar een IoT-apparaat, zoals je telefoon.

✅ Heb je Bluetooth-sensoren bij je, in huis of op school? Dit kunnen temperatuursensoren, aanwezigheidssensoren, apparaattrackers of fitnessapparaten zijn.

Een populaire manier waarop commerciële apparaten verbinding maken, is Zigbee. Zigbee gebruikt WiFi om meshnetwerken tussen apparaten te vormen. Elk apparaat maakt daarbij verbinding met zo veel mogelijk apparaten in de buurt, waardoor een groot aantal verbindingen ontstaat, zoals een spinnenweb. Wanneer een apparaat een bericht naar internet wil verzenden, kan het dit naar de dichtstbijzijnde apparaten sturen. Die sturen het vervolgens door naar andere apparaten in de buurt, enzovoort, totdat het een coördinator bereikt en naar internet kan worden verzonden.

> 🐝 De naam Zigbee verwijst naar de kwispeldans van honingbijen nadat ze naar de bijenkorf zijn teruggekeerd.

## Het vochtgehalte in de bodem meten

Je kunt het vochtgehalte in de bodem meten met een bodemvochtsensor, een IoT-apparaat en een kamerplant of een stukje grond in de buurt.

### Opdracht - bodemvocht meten

Volg de relevante handleiding om het bodemvocht te meten met je IoT-apparaat:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Computer met één printplaat - Raspberry Pi](pi-soil-moisture.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-soil-moisture.md)

## Sensorkalibratie

Sensoren meten elektrische eigenschappen zoals weerstand of capaciteit.

> 🎓 Weerstand, gemeten in ohm (Ω), geeft aan hoeveel tegenwerking er is voor de elektrische stroom die door iets heen loopt. Wanneer er spanning op een materiaal wordt gezet, hangt de hoeveelheid stroom die erdoorheen loopt af van de weerstand van het materiaal. Lees meer op de [Wikipedia-pagina over elektrische weerstand](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Capaciteit, gemeten in farad (F), is het vermogen van een component of circuit om elektrische energie te verzamelen en op te slaan. Lees meer over capaciteit op de [Wikipedia-pagina over capaciteit](https://wikipedia.org/wiki/Capacitance).

Deze metingen zijn niet altijd nuttig: stel je een temperatuursensor voor die een meting van 22,5 kΩ geeft! De gemeten waarde moet daarom worden omgezet in een bruikbare eenheid door kalibratie: de gemeten waarden afstemmen op de gemeten grootheid, zodat nieuwe metingen naar de juiste eenheid kunnen worden omgerekend.

Sommige sensoren zijn vooraf gekalibreerd. De temperatuursensor die je in de vorige les hebt gebruikt, was bijvoorbeeld al gekalibreerd zodat deze een temperatuur in °C kan teruggeven. In de fabriek wordt de eerste sensor die wordt gemaakt blootgesteld aan een reeks bekende temperaturen en wordt de weerstand gemeten. Vervolgens wordt dit gebruikt om een berekening op te stellen waarmee de gemeten waarde in Ω (de eenheid van weerstand) kan worden omgezet naar °C.

> 💁 De formule om de weerstand op basis van de temperatuur te berekenen, heet de [Steinhart–Hart-vergelijking](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibratie van de bodemvochtsensor

Bodemvocht wordt gemeten met behulp van gravimetrisch of volumetrisch watergehalte.

* Gravimetrisch is het gewicht aan water in een eenheidsgewicht grond, gemeten als het aantal kilogram water per kilogram droge grond
* Volumetrisch is het volume aan water in een eenheidsvolume grond, gemeten als het aantal kubieke meter water per kubieke meter droge grond

> 🇺🇸 Voor Amerikanen: vanwege de consistentie van de eenheden kunnen deze worden gemeten in ponden in plaats van kilogrammen, of in kubieke voet in plaats van kubieke meter.

Bodemvochtsensoren meten elektrische weerstand of capaciteit. Deze waarden variëren niet alleen met het bodemvocht, maar ook met het bodemtype, omdat de bestanddelen van de bodem de elektrische eigenschappen kunnen veranderen. Idealiter worden sensoren gekalibreerd: metingen van de sensor worden vergeleken met metingen die met een meer wetenschappelijke methode zijn verkregen. Een laboratorium kan bijvoorbeeld het gravimetrische bodemvocht berekenen met behulp van monsters van een bepaald veld die een paar keer per jaar zijn genomen. Deze waarden kunnen vervolgens worden gebruikt om de sensor te kalibreren, waarbij de sensorwaarde wordt afgestemd op het gravimetrische bodemvocht.

![Een grafiek van spanning tegenover het bodemvochtgehalte](../../../../../translated_images/nl/soil-moisture-to-voltage.df86d80cda158700.webp)

De bovenstaande grafiek laat zien hoe je een sensor kalibreert. De spanning wordt gemeten voor een bodemmonster, dat vervolgens in een laboratorium wordt gemeten door het natte gewicht met het droge gewicht te vergelijken (door het natte gewicht te meten, het monster in een oven te drogen en het droge gewicht te meten). Zodra er enkele metingen zijn gedaan, kunnen deze in een grafiek worden uitgezet en kan er een lijn door de punten worden getrokken. Deze lijn kan vervolgens worden gebruikt om metingen van een bodemvochtsensor van een IoT-apparaat om te zetten in daadwerkelijke metingen van het bodemvocht.

💁 Bij resistieve bodemvochtsensoren neemt de spanning toe naarmate het bodemvocht toeneemt. Bij capacitieve bodemvochtsensoren neemt de spanning af naarmate het bodemvocht toeneemt. De grafieken voor deze sensoren zouden dus dalen in plaats van stijgen.

![Een bodemvochtwaarde geïnterpoleerd uit de grafiek](../../../../../translated_images/nl/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

De bovenstaande grafiek laat een spanningsmeting van een bodemvochtsensor zien. Door deze te volgen tot aan de lijn in de grafiek, kan het daadwerkelijke bodemvocht worden berekend.

Dankzij deze aanpak hoeft de boer voor een veld slechts enkele laboratoriummetingen te laten uitvoeren. Daarna kunnen IoT-apparaten worden gebruikt om het bodemvocht te meten, waardoor het verzamelen van metingen veel sneller gaat.

---

## 🚀 Uitdaging

Resistieve en capacitieve bodemvochtsensoren verschillen op een aantal punten. Wat zijn die verschillen en welk type is (indien van toepassing) het meest geschikt voor een boer? Verandert het antwoord afhankelijk van of het om een ontwikkelingsland of een ontwikkeld land gaat?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Terugblik en zelfstudie

Lees meer over de hardware en protocollen die door sensoren en actuatoren worden gebruikt:

* [GPIO Wikipedia-pagina](https://wikipedia.org/wiki/General-purpose_input/output)
* [UART Wikipedia-pagina](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [SPI Wikipedia-pagina](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [I<sup>2</sup>C Wikipedia-pagina](https://wikipedia.org/wiki/I²C)
* [Zigbee Wikipedia-pagina](https://wikipedia.org/wiki/Zigbee)

## Opdracht

[Kalibreer je sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
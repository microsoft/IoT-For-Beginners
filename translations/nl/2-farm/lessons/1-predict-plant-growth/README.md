# Plantengroei voorspellen met IoT

![Een schetsnotitie met een overzicht van deze les](../../../../../translated_images/nl/lesson-5.42b234299279d263.webp)

> Schetsnotitie van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Inleiding

Planten hebben bepaalde dingen nodig om te groeien: water, koolstofdioxide, voedingsstoffen, licht en warmte. In deze les leer je hoe je de groei en rijpingssnelheid van planten kunt berekenen door de luchttemperatuur te meten.

In deze les behandelen we:

* [Digitale landbouw](#digital-agriculture)
* [Waarom is temperatuur belangrijk bij landbouw?](#why-is-temperature-important-when-farming)
* [Omgevingstemperatuur meten](#measure-ambient-temperature)
* [Groei-eenheden in graaddagen (GDD)](#growing-degree-days)
* [GDD berekenen met gegevens van temperatuursensoren](#calculate-gdd-using-temperature-sensor-data)

## Digitale landbouw

Digitale landbouw verandert de manier waarop we landbouw bedrijven, met hulpmiddelen om gegevens uit de landbouw te verzamelen, op te slaan en te analyseren. We bevinden ons momenteel in een periode die door het World Economic Forum de 'Vierde Industriële Revolutie' wordt genoemd. De opkomst van digitale landbouw wordt de 'Vierde Landbouwrevolutie' of 'Landbouw 4.0' genoemd.

> 🎓 De term digitale landbouw omvat ook de volledige 'landbouwwaardeketen': het hele traject van boerderij tot tafel. Daaronder valt het volgen van de kwaliteit van producten tijdens het transport en de verwerking, magazijn- en e-commercesystemen en zelfs apps voor het huren van tractoren!

Dankzij deze veranderingen kunnen boeren hun opbrengst verhogen, minder meststoffen en pesticiden gebruiken en efficiënter water inzetten. Hoewel deze technologie vooral in rijkere landen wordt gebruikt, worden sensoren en andere apparaten langzaam goedkoper, waardoor ze toegankelijker worden in ontwikkelingslanden.

Enkele technieken die mogelijk worden gemaakt door digitale landbouw zijn:

* Temperatuur meten - door de temperatuur te meten, kunnen boeren de groei en rijping van planten voorspellen.
* Automatisch water geven - het vochtgehalte van de bodem meten en irrigatiesystemen inschakelen wanneer de bodem te droog is, in plaats van op vaste tijden water te geven. Water geven op vaste tijden kan ertoe leiden dat gewassen te weinig water krijgen tijdens een hete, droge periode, of juist te veel water krijgen als het regent. Door alleen water te geven wanneer de bodem dat nodig heeft, kunnen boeren hun waterverbruik optimaliseren.
* Ongediertebestrijding - boeren kunnen camera's op automatische robots of drones gebruiken om ongedierte op te sporen en vervolgens alleen waar nodig pesticiden toepassen. Zo gebruiken ze minder pesticiden en spoelen er minder pesticiden weg naar lokale watervoorraden.

✅ Doe wat onderzoek. Welke andere technieken worden gebruikt om de landbouwopbrengst te verbeteren?

> 🎓 De term 'precisielandbouw' wordt gebruikt voor het observeren, meten en behandelen van gewassen per veld of zelfs per deel van een veld. Hierbij worden water-, voedingsstoffen- en ongedierteniveaus gemeten en wordt er nauwkeurig op gereageerd, bijvoorbeeld door slechts een klein deel van een veld water te geven.

## Waarom is temperatuur belangrijk bij landbouw?

Bij het leren over planten leren de meeste leerlingen dat water, licht, koolstofdioxide (CO<sub>2</sub>) en voedingsstoffen noodzakelijk zijn. Planten hebben ook warmte nodig om te groeien. Daarom bloeien planten in de lente als de temperatuur stijgt, kunnen sneeuwklokjes of narcissen vroeg uitlopen na een korte warme periode en zijn kweekkassen en kassen zo geschikt om planten te laten groeien.

> 🎓 Kweekkassen en kassen hebben een vergelijkbare functie, maar er is een belangrijk verschil. Kweekkassen worden kunstmatig verwarmd, zodat boeren de temperatuur nauwkeuriger kunnen regelen. Kassen zijn afhankelijk van de zon voor warmte en de enige regeling bestaat meestal uit ramen of andere openingen om warmte af te voeren.

Planten hebben een basis- of minimumtemperatuur, een optimale temperatuur en een maximumtemperatuur, allemaal gebaseerd op de gemiddelde dagtemperatuur.

* Basistemperatuur - dit is de minimale gemiddelde dagtemperatuur die nodig is om een plant te laten groeien.
* Optimale temperatuur - dit is de beste gemiddelde dagtemperatuur voor maximale groei.
* Maximumtemperatuur - dit is de hoogste temperatuur die een plant kan verdragen. Boven deze temperatuur stopt de plant met groeien om water te besparen en in leven te blijven.

> 💁 Dit zijn gemiddelde temperaturen, gemiddeld over de temperaturen overdag en 's nachts. Planten hebben overdag en 's nachts ook verschillende temperaturen nodig om efficiënter te fotosynthetiseren en 's nachts energie te besparen.

Elke plantensoort heeft andere waarden voor de basis-, optimale en maximumtemperatuur. Daarom gedijen sommige planten in warme landen en andere in koudere landen.

✅ Doe wat onderzoek. Probeer voor planten in je tuin, op school of in een park bij jou in de buurt de basistemperatuur te vinden.

![Een grafiek waarin de groeisnelheid stijgt naarmate de temperatuur toeneemt en vervolgens daalt wanneer de temperatuur te hoog wordt](../../../../../translated_images/nl/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

De bovenstaande grafiek toont een voorbeeld van de groeisnelheid bij verschillende temperaturen. Onder de basistemperatuur vindt er geen groei plaats. De groeisnelheid neemt toe tot de optimale temperatuur en daalt vervolgens na het bereiken van dit maximum. Bij de maximumtemperatuur stopt de groei.

De vorm van deze grafiek verschilt per plantensoort. Bij sommige soorten is de daling boven de optimale temperatuur steiler; bij andere neemt de groei vanaf de basis- tot de optimale temperatuur geleidelijker toe.

> 💁 Om de planten zo goed mogelijk te laten groeien, moet een boer de drie temperatuurwaarden kennen en de vorm van de grafieken voor de planten die hij teelt begrijpen.

Als een boer de temperatuur kan regelen, bijvoorbeeld in een commerciële kweekkas, kan hij deze afstemmen op zijn planten. In een commerciële kweekkas waar bijvoorbeeld tomaten groeien, wordt de temperatuur overdag ingesteld op ongeveer 25°C en 's nachts op 20°C voor de snelste groei.

> 🍅 Door deze temperaturen te combineren met kunstlicht, meststoffen en gecontroleerde CO<sub>2</sub> -waarden kunnen commerciële telers het hele jaar door gewassen telen en oogsten.

## Omgevingstemperatuur meten

Temperatuursensoren kunnen met IoT-apparaten worden gebruikt om de omgevingstemperatuur te meten.

### Opdracht - temperatuur meten

Volg de relevante handleiding om met je IoT-apparaat de temperatuur te meten:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Computer met één printplaat - Raspberry Pi](pi-temp.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-temp.md)

## Groei-eenheden in graaddagen

Groei-eenheden in graaddagen (ook bekend als groei-eenheden in graaddagen) zijn een manier om de groei van planten te meten op basis van de temperatuur. Als een plant genoeg water, voedingsstoffen en CO<sub>2</sub>, bepaalt de temperatuur de groeisnelheid.

Groei-eenheden in graaddagen, of GDD, worden per dag berekend als de gemiddelde temperatuur in Celsius van een dag waarop de temperatuur boven de basistemperatuur van de plant ligt. Elke plant heeft een bepaald aantal GDD nodig om te groeien, te bloeien of gewassen te produceren en te laten rijpen. Hoe meer GDD per dag, hoe sneller de plant groeit.

> 🇺🇸 In de Verenigde Staten kunnen groei-eenheden in graaddagen ook worden berekend met Fahrenheit. 5 GDD<sup>C</sup> (groei-eenheden in graaddagen in Celsius) komt overeen met 9 GDD<sup>F</sup> (groei-eenheden in graaddagen in Fahrenheit).

De volledige formule voor GDD is een beetje ingewikkeld, maar er wordt vaak een vereenvoudigde vergelijking gebruikt die een goede benadering geeft:

![GDD = T max + T min gedeeld door 2, en daar T base van aftrekken](../../../../../translated_images/nl/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - dit is het aantal groei-eenheden in graaddagen
* **T<sub>max</sub>** - dit is de dagelijkse maximumtemperatuur in graden Celsius
* **T<sub>min</sub>** - dit is de dagelijkse minimumtemperatuur in graden Celsius
* **T<sub>base</sub>** - dit is de basistemperatuur van de plant in graden Celsius

> 💁 Er bestaan varianten waarbij rekening wordt gehouden met T<sub>max</sub> boven 30°C of T<sub>min</sub> onder T<sub>base</sub>, maar die laten we voorlopig buiten beschouwing.

### Voorbeeld - maïs/Maïs 🌽

Afhankelijk van de variëteit heeft maïs (of mais) tussen de 800 en 2.700 GDD nodig om te rijpen, met een basistemperatuur van 10°C.

Op de eerste dag waarop de temperatuur boven de basistemperatuur lag, werden de volgende temperaturen gemeten:

| Meting | Temp °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

Als we deze getallen invullen in onze berekening:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Dan krijgen we de volgende berekening:

![GDD = 16 + 12 gedeeld door 2, en daar 10 van aftrekken: het antwoord is 4](../../../../../translated_images/nl/gdd-calculation-corn.64a58b7a7afcd0df.webp)

De maïs kreeg die dag 4 GDD. Uitgaande van een maïsvariëteit die 800 GDD nodig heeft om te rijpen, heeft de plant nog 796 GDD nodig om volgroeid te raken.

✅ Doe wat onderzoek. Probeer voor planten in je tuin, op school of in een park bij jou in de buurt te vinden hoeveel GDD nodig is om volgroeid te raken of gewassen te produceren.

## GDD berekenen met gegevens van temperatuursensoren

Planten groeien niet volgens een vaste kalender. Je kunt bijvoorbeeld geen zaadje planten en weten dat de plant precies 100 dagen later vruchten zal dragen. Als boer kun je wel ongeveer inschatten hoelang een plant nodig heeft om te groeien, waarna je dagelijks controleert wanneer de gewassen klaar zijn.

Dit heeft een grote invloed op de hoeveelheid werk op een grote boerderij en er bestaat het risico dat de boer gewassen mist die onverwacht vroeg klaar zijn. Door temperaturen te meten, kan de boer berekenen hoeveel GDD een plant heeft ontvangen en hoeft hij de gewassen pas te controleren wanneer de verwachte rijpheid nadert.

Door temperatuurgegevens te verzamelen met een IoT-apparaat kan een boer automatisch een melding krijgen wanneer planten bijna volgroeid zijn. Een gebruikelijke opzet hiervoor is dat de IoT-apparaten de temperatuur meten en deze telemetriegegevens vervolgens via internet publiceren met bijvoorbeeld MQTT. Code op een server ontvangt deze gegevens en slaat ze ergens op, bijvoorbeeld in een database. De gegevens kunnen dan later worden geanalyseerd, bijvoorbeeld met een nachtelijke taak die de GDD voor die dag berekent, de GDD voor elk gewas tot dan toe optelt en een melding geeft als een plant bijna volgroeid is.

![Telemetriegegevens worden naar een server verzonden en vervolgens in een database opgeslagen](../../../../../translated_images/nl/save-telemetry-database.ddc9c6bea0c5ba39.webp)

De servercode kan de gegevens ook aanvullen met extra informatie. Zo kan het IoT-apparaat een identificatie publiceren die aangeeft om welk apparaat het gaat. De servercode kan die gebruiken om de locatie van het apparaat op te zoeken en te bepalen welke gewassen het bewaakt. De code kan ook basisgegevens toevoegen, zoals de huidige tijd, omdat sommige IoT-apparaten niet de benodigde hardware hebben om de tijd nauwkeurig bij te houden of extra code nodig hebben om de huidige tijd via internet op te halen.

✅ Waarom denk je dat de temperatuur per veld kan verschillen?

### Opdracht - temperatuurgegevens publiceren

Volg de relevante handleiding om met je IoT-apparaat temperatuurgegevens via MQTT te publiceren, zodat ze later kunnen worden geanalyseerd:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Computer met één printplaat - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-temp-publish.md)

### Opdracht - temperatuurgegevens vastleggen en opslaan

Zodra het IoT-apparaat telemetrie publiceert, kan de servercode worden geschreven om zich op deze gegevens te abonneren en ze op te slaan. In plaats van de gegevens in een database op te slaan, slaat de servercode ze op in een bestand met door komma's gescheiden waarden (CSV) -bestand. CSV-bestanden slaan gegevens op als tekstregels met waarden, waarbij elke waarde door een komma wordt gescheiden en elk record op een nieuwe regel staat. Dit is een handige, leesbare en breed ondersteunde manier om gegevens in een bestand op te slaan.

Het CSV-bestand heeft twee kolommen: *datum* en *temperatuur*. De *datum* kolom wordt ingesteld op de huidige datum en tijd waarop het bericht door de server is ontvangen; de *temperatuur* komt uit het telemetriebericht.

1. Herhaal de stappen in les 4 om servercode te maken die zich op telemetrie abonneert. Je hoeft geen code toe te voegen om opdrachten te publiceren.

    De stappen hiervoor zijn:

    * Een virtuele Python-omgeving configureren en activeren

    * Het paho-mqtt-pip-pakket installeren

    * Code schrijven om te luisteren naar MQTT-berichten die op het telemetrieonderwerp worden gepubliceerd

      > ⚠️ Je kunt zo nodig de [instructies in les 4 raadplegen voor het maken van een Python-app die telemetrie ontvangt](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Geef de map voor dit project de naam `temperature-sensor-server`.

1. Zorg dat de `client_name` dit project weerspiegelt:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Voeg de volgende imports toe bovenaan het bestand, onder de bestaande imports:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Hiermee worden een bibliotheek voor het lezen van bestanden, een bibliotheek voor het werken met CSV-bestanden en een bibliotheek voor datums en tijden geïmporteerd.

1. Voeg de volgende code toe vóór de `handle_telemetry` functie:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Deze code declareert enkele constanten voor de naam van het bestand waarin wordt geschreven en de namen van de kolomkoppen in het CSV-bestand. De eerste rij van een CSV-bestand bevat traditioneel kolomkoppen die door komma's worden gescheiden.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Voeg de volgende code toe aan het einde van de `handle_telemetry` functie:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Deze code opent het CSV-bestand en voegt vervolgens een nieuwe rij toe aan het einde. De rij bevat de huidige datum en tijd in een voor mensen leesbare notatie, gevolgd door de temperatuur die van het IoT-apparaat is ontvangen. De gegevens worden opgeslagen in [ISO 8601-indeling](https://wikipedia.org/wiki/ISO_8601) met de tijdzone, maar zonder microseconden.

1. Voer deze code op dezelfde manier uit als hiervoor en zorg ervoor dat je IoT-apparaat gegevens verzendt. Er wordt een CSV-bestand met de naam `temperature.csv` gemaakt in dezelfde map. Als je het bekijkt, zie je datum-/tijden en temperatuurmetingen:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Voer deze code een tijdje uit om gegevens te verzamelen. Idealiter laat je dit een hele dag draaien om voldoende gegevens voor GDD-berekeningen te verzamelen.

    > 💁 Als je het virtuele IoT-apparaat gebruikt, vink dan het selectievakje voor willekeurige waarden aan en stel een bereik in. Zo voorkom je dat je telkens dezelfde temperatuur krijgt wanneer de temperatuurwaarde wordt doorgegeven.
    ![Vink het selectievakje voor willekeurige waarden aan en stel een bereik in](../../../../../translated_images/nl/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Als je dit een hele dag wilt laten draaien, moet je ervoor zorgen dat de computer waarop je servercode draait niet in de slaapstand gaat. Dit kun je doen door de energie-instellingen aan te passen of iets uit te voeren zoals [dit Python-script om het systeem actief te houden](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Je vindt deze code in de map [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Opdracht - bereken GDD met de opgeslagen gegevens

Zodra de server temperatuurgegevens heeft verzameld, kan de GDD voor een plant worden berekend.

Je kunt dit handmatig als volgt doen:

1. Zoek de basistemperatuur voor de plant op. De basistemperatuur voor aardbeien is bijvoorbeeld 10 °C.

1. Zoek in het `temperature.csv`, de hoogste en laagste temperaturen van die dag op

1. Gebruik de eerder gegeven GDD-berekening om de GDD te berekenen

Als de hoogste temperatuur van de dag bijvoorbeeld 25 °C is en de laagste 12 °C:

![GDD = 25 + 12 gedeeld door 2, en trek daar vervolgens 10 van af. Dat geeft 8,5](../../../../../translated_images/nl/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

De aardbeien hebben dus **8.5** GDD ontvangen. Aardbeien hebben ongeveer 250 GDD nodig om vruchten te dragen, dus dat duurt nog wel even.

---

## 🚀 Uitdaging

Planten hebben meer nodig dan warmte om te groeien. Wat hebben ze nog meer nodig?

Zoek voor deze behoeften uit of er sensoren zijn waarmee je ze kunt meten. Zijn er ook actuatoren waarmee je deze waarden kunt regelen? Hoe zou je een of meer IoT-apparaten inzetten om de plantengroei te optimaliseren?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Herhaling en zelfstudie

* Lees meer over digitale landbouw op de [Wikipedia-pagina over digitale landbouw](https://wikipedia.org/wiki/Digital_agriculture). Lees ook meer over precisielandbouw op de [Wikipedia-pagina over precisielandbouw](https://wikipedia.org/wiki/Precision_agriculture).
* De volledige berekening van groeigraadagen is ingewikkelder dan de vereenvoudigde berekening die hier is gegeven. Lees meer over de ingewikkeldere formule en hoe je omgaat met temperaturen onder de basiswaarde op de [Wikipedia-pagina over groeigraadagen](https://wikipedia.org/wiki/Growing_degree-day).
* Voedsel kan in de toekomst schaars worden, zelfs als we dezelfde landbouwmethoden blijven gebruiken. Lees in deze [YouTube-video over hightechboerderijen van de toekomst](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Opdracht

[Visualiseer GDD-gegevens met een Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->
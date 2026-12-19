# Detectie van de fruitkwaliteit activeren met een sensor

![Een schetsmatig overzicht van deze les](../../../../../translated_images/nl/lesson-18.92c32ed1d354caa5.webp)

> Schets door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Inleiding

Een IoT-toepassing bestaat niet alleen uit één apparaat dat gegevens vastlegt en naar de cloud stuurt. Meestal werken meerdere apparaten samen om met sensoren gegevens uit de fysieke wereld te verzamelen, op basis van die gegevens beslissingen te nemen en via actuatoren of visualisaties terug te koppelen aan de fysieke wereld.

In deze les leer je meer over het ontwerpen van complexe IoT-toepassingen, waarin meerdere sensoren en cloudservices worden gebruikt om gegevens te analyseren en op te slaan, en waarin een reactie via een actuator wordt getoond. Je leert hoe je een prototype van een systeem voor fruitkwaliteitscontrole ontwerpt, onder meer hoe je nabijheidssensoren gebruikt om de IoT-toepassing te activeren en hoe de architectuur van dit prototype eruitziet.

In deze les behandelen we:

* [Complexe IoT-toepassingen ontwerpen](#architect-complex-iot-applications)
* [Een systeem voor fruitkwaliteitscontrole ontwerpen](#design-a-fruit-quality-control-system)
* [De controle van de fruitkwaliteit activeren met een sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Gegevens die worden gebruikt voor een fruitkwaliteitsdetector](#data-used-for-a-fruit-quality-detector)
* [Ontwikkelaarsapparaten gebruiken om meerdere IoT-apparaten te simuleren](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Overstappen op productie](#moving-to-production)

> 🗑 Dit is de laatste les in dit project. Vergeet dus niet om na het voltooien van deze les en de opdracht je cloudservices op te ruimen. Je hebt de services nodig om de opdracht te voltooien, dus zorg ervoor dat je dat eerst doet.
>
> Raadpleeg [de handleiding voor het opruimen van je project](../../../clean-up.md) als je instructies nodig hebt over hoe je dit doet.

## Complexe IoT-toepassingen ontwerpen

IoT-toepassingen bestaan uit veel componenten. Dat omvat allerlei verschillende dingen en verschillende internetservices.

IoT-toepassingen kunnen worden beschreven als *dingen* (apparaten) die gegevens versturen waaruit *inzichten*. Deze *inzichten* leiden tot *acties* om een bedrijf of proces te verbeteren. Een voorbeeld is een motor (het ding) dat temperatuurgegevens verstuurt. Deze gegevens worden gebruikt om te beoordelen of de motor naar verwachting presteert (het inzicht). Het inzicht wordt gebruikt om proactief prioriteit te geven aan het onderhoudsschema voor de motor (de actie).

* Verschillende dingen verzamelen verschillende gegevens.
* IoT-services leveren inzichten op basis van die gegevens en vullen deze soms aan met gegevens uit andere bronnen.
* Deze inzichten leiden tot acties, zoals het aansturen van actuatoren in apparaten of het visualiseren van gegevens.

### Referentiearchitectuur voor IoT

![Een referentiearchitectuur voor IoT](../../../../../translated_images/nl/iot-reference-architecture.2278b98b55c6d4e8.webp)

Het bovenstaande diagram toont een referentiearchitectuur voor IoT.

> 🎓 Een *referentiearchitectuur* is een voorbeeldarchitectuur die je als leidraad kunt gebruiken bij het ontwerpen van nieuwe systemen. Als je in dit geval een nieuw IoT-systeem zou bouwen, kun je de referentiearchitectuur volgen en waar nodig je eigen apparaten en services gebruiken.

* **Dingen** zijn apparaten die gegevens verzamelen met sensoren en mogelijk samenwerken met edge-services om die gegevens te interpreteren, zoals beeldclassificatiesystemen die beeldgegevens interpreteren. De gegevens van de apparaten worden naar een IoT-service gestuurd.
* **Inzichten** komen voort uit serverloze toepassingen of uit analyses van opgeslagen gegevens.
* **Acties** kunnen opdrachten zijn die naar apparaten worden gestuurd, of visualisaties van gegevens waarmee mensen beslissingen kunnen nemen.

![Een referentiearchitectuur voor IoT](../../../../../translated_images/nl/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Het bovenstaande diagram toont enkele componenten en services die in deze lessen aan bod zijn gekomen en hoe ze in een referentiearchitectuur voor IoT met elkaar verbonden zijn.

* **Dingen** - je hebt apparaatcode geschreven om gegevens van sensoren vast te leggen en afbeeldingen te analyseren met Custom Vision, zowel in de cloud als op een edge-apparaat. Deze gegevens zijn naar IoT Hub gestuurd.
* **Inzichten** - je hebt Azure Functions gebruikt om te reageren op berichten die naar IoT Hub zijn gestuurd en gegevens opgeslagen in Azure Storage voor latere analyse.
* **Acties** - je hebt actuatoren aangestuurd op basis van beslissingen die in de cloud zijn genomen en opdrachten die naar de apparaten zijn gestuurd, en je hebt gegevens gevisualiseerd met Azure Maps.


✅ Denk na over andere IoT-apparaten die je hebt gebruikt, zoals slimme huishoudelijke apparaten. Welke dingen, inzichten en acties zijn betrokken bij dat apparaat en de bijbehorende software?

Dit patroon kan op grote of kleine schaal worden toegepast, afhankelijk van wat je nodig hebt, door meer apparaten en services toe te voegen.

### Gegevens en beveiliging

Bij het bepalen van de architectuur van je systeem moet je voortdurend rekening houden met gegevens en beveiliging.

* Welke gegevens verzendt en ontvangt je apparaat?
* Hoe moeten die gegevens worden beveiligd en beschermd?
* Hoe moet de toegang tot het apparaat en de cloudservice worden beheerd?

✅ Denk na over de gegevensbeveiliging van de IoT-apparaten die je bezit. Hoeveel van die gegevens zijn persoonlijk en moeten privé blijven, zowel tijdens verzending als wanneer ze zijn opgeslagen? Welke gegevens mogen niet worden opgeslagen?

## Een systeem voor fruitkwaliteitscontrole ontwerpen

Laten we dit idee van dingen, inzichten en acties nu toepassen op onze fruitkwaliteitsdetector en een grotere end-to-endtoepassing ontwerpen.

Stel je voor dat je de opdracht krijgt een fruitkwaliteitsdetector te bouwen voor gebruik in een verwerkingsfabriek. Fruit wordt via een transportsysteem met een lopende band aangevoerd. Momenteel controleren werknemers het fruit met de hand en verwijderen ze onrijp fruit zodra het langskomt. Om de kosten te verlagen, wil de eigenaar van de fabriek dit automatiseren.

✅ Een van de trends die samengaat met de opkomst van IoT (en technologie in het algemeen) is dat handmatig werk wordt vervangen door machines. Doe wat onderzoek: hoeveel banen zullen naar schatting verdwijnen door IoT? Hoeveel nieuwe banen zullen er ontstaan door het bouwen van IoT-apparaten?

Je moet een systeem bouwen dat fruit detecteert zodra het op de lopende band aankomt, er vervolgens een foto van maakt en het controleert met een AI-model dat op de edge draait. De resultaten worden daarna naar de cloud gestuurd om te worden opgeslagen. Als het fruit onrijp is, wordt er een melding gegeven zodat het kan worden verwijderd.

|   |   |
| - | - |
| **Dingen** | Detector voor fruit dat op de lopende band aankomt<br>Camera om het fruit te fotograferen en te classificeren<br>Edge-apparaat waarop de classificatie wordt uitgevoerd<br>Apparaat om te waarschuwen voor onrijp fruit |
| **Inzichten** | Beslissen of de rijpheid van het fruit moet worden gecontroleerd<br>De resultaten van de rijpheidsclassificatie opslaan<br>Bepalen of er een waarschuwing voor onrijp fruit nodig is |
| **Acties** | Een opdracht sturen naar een apparaat om het fruit te fotograferen en met een beeldclassificatiesysteem te controleren<br>Een opdracht sturen naar een apparaat om te melden dat het fruit onrijp is |

### Een prototype van je toepassing bouwen

![Een referentiearchitectuur voor het controleren van de fruitkwaliteit](../../../../../translated_images/nl/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Het bovenstaande diagram toont een referentiearchitectuur voor deze prototype-toepassing.

* Een IoT-apparaat met een nabijheidssensor detecteert dat er fruit aankomt. Het stuurt een bericht naar de cloud om te melden dat er fruit is gedetecteerd.
* Een serverloze toepassing in de cloud stuurt een opdracht naar een ander apparaat om een foto te maken en de afbeelding te classificeren.
* Een IoT-apparaat met een camera maakt een foto en stuurt deze naar een beeldclassificatiesysteem dat op de edge draait. De resultaten worden vervolgens naar de cloud gestuurd.
* Een serverloze toepassing in de cloud slaat deze gegevens op, zodat ze later kunnen worden geanalyseerd om te bepalen welk percentage van het fruit onrijp is. Als het fruit onrijp is, stuurt de toepassing een opdracht naar een ander IoT-apparaat om fabrieksmedewerkers via een led te waarschuwen dat er onrijp fruit is.

> 💁 Deze volledige IoT-toepassing kan worden geïmplementeerd op één apparaat, met alle benodigde logica om de beeldclassificatie te starten en de led aan te sturen. Het apparaat kan IoT Hub alleen gebruiken om het aantal gedetecteerde onrijpe vruchten bij te houden en het apparaat te configureren. In deze les wordt de toepassing uitgebreid om de concepten voor grootschalige IoT-toepassingen te demonstreren.

Voor het prototype implementeer je dit allemaal op één apparaat. Als je een microcontroller gebruikt, gebruik je een afzonderlijk edge-apparaat om het beeldclassificatiesysteem uit te voeren. Je hebt al het meeste geleerd wat je nodig hebt om dit te kunnen bouwen.

## De controle van de fruitkwaliteit activeren met een sensor

Het IoT-apparaat heeft een trigger nodig om aan te geven wanneer het fruit klaar is om te worden geclassificeerd. Een mogelijke trigger is meten wanneer het fruit zich op de juiste plek op de lopende band bevindt, door de afstand tot een sensor te meten.

![Nabijheidssensoren sturen laserstralen naar voorwerpen zoals bananen en meten hoe lang het duurt voordat de straal terugkaatst](../../../../../translated_images/nl/proximity-sensor.f5cd752c77fb62fe.webp)

Nabijheidssensoren kunnen de afstand tussen de sensor en een voorwerp meten. Meestal zenden ze een bundel elektromagnetische straling uit, zoals een laserstraal of infraroodlicht, en detecteren ze vervolgens de straling die door een voorwerp wordt teruggekaatst. De tijd tussen het uitzenden van de laserstraal en het terugkaatsen van het signaal kan worden gebruikt om de afstand tot de sensor te berekenen.

> 💁 Je hebt waarschijnlijk wel eens nabijheidssensoren gebruikt zonder dat je het wist. De meeste smartphones schakelen het scherm uit wanneer je de telefoon tegen je oor houdt, zodat je niet per ongeluk een gesprek beëindigt met je oorlel. Dat werkt met een nabijheidssensor, die tijdens een gesprek een voorwerp dicht bij het scherm detecteert en de aanraakfunctionaliteit uitschakelt totdat de telefoon zich op een bepaalde afstand bevindt.

### Opdracht - fruitkwaliteitsdetectie activeren met een afstandssensor

Volg de relevante handleiding om een nabijheidssensor te gebruiken en met je IoT-apparaat een voorwerp te detecteren:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Eenboardcomputer - Raspberry Pi](pi-proximity.md)
* [Eenboardcomputer - virtueel apparaat](virtual-device-proximity.md)

## Gegevens die worden gebruikt voor een fruitkwaliteitsdetector

Het prototype van de fruitdetector bestaat uit meerdere componenten die met elkaar communiceren.

![De componenten die met elkaar communiceren](../../../../../translated_images/nl/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Een nabijheidssensor meet de afstand tot een stuk fruit en stuurt die informatie naar IoT Hub
* De opdracht om de camera aan te sturen, komt van IoT Hub en wordt naar het camera-apparaat gestuurd
* De resultaten van de beeldclassificatie worden naar IoT Hub gestuurd
* De opdracht om een led aan te sturen en te waarschuwen wanneer het fruit onrijp is, wordt vanuit IoT Hub naar het apparaat met de led gestuurd

Het is verstandig om de structuur van deze berichten vooraf vast te leggen, voordat je de toepassing gaat bouwen.

> 💁 Bijna iedere ervaren ontwikkelaar heeft ooit in zijn of haar carrière uren, dagen of zelfs weken besteed aan het opsporen van fouten die werden veroorzaakt door verschillen tussen de verzonden gegevens en de verwachte gegevens.

Stel dat je temperatuurgegevens verstuurt: hoe zou je de JSON definiëren? Je zou een veld kunnen noemen `temperature`, of je zou de gebruikelijke afkorting kunnen gebruiken `temp`.

```json
{
    "temperature": 20.7
}
```

in vergelijking met:

```json
{
    "temp": 20.7
}
```

Je moet ook rekening houden met de eenheden: wordt de temperatuur weergegeven in °C of °F? Als je de temperatuur meet met een consumentenapparaat en de weergave-eenheden daarvan veranderen, moet je ervoor zorgen dat de eenheden die naar de cloud worden verzonden consistent blijven.

✅ Doe wat onderzoek: hoe hebben problemen met eenheden ervoor gezorgd dat de $125 miljoen dollar kostende Mars Climate Orbiter neerstortte?

Denk na over de gegevens die voor de fruitkwaliteitsdetector worden verzonden. Hoe zou je elk bericht definiëren? Waar zou je de gegevens analyseren en beslissen welke gegevens moeten worden verzonden?

Bijvoorbeeld: de beeldclassificatie activeren met de nabijheidssensor. Het IoT-apparaat meet de afstand, maar waar wordt de beslissing genomen? Beslist het apparaat dat het fruit dichtbij genoeg is en stuurt het een bericht om IoT Hub te laten weten dat de classificatie moet worden geactiveerd? Of stuurt het afstandsmetingen en laat het IoT Hub beslissen?

Het antwoord op dit soort vragen is: dat hangt ervan af. Elk gebruiksscenario is anders. Daarom moet je als IoT-ontwikkelaar begrijpen welk systeem je bouwt, hoe het wordt gebruikt en welke gegevens worden gedetecteerd.

* Als de beslissing door IoT Hub wordt genomen, moet je meerdere afstandsmetingen versturen.
* Als je te veel berichten verstuurt, stijgen de kosten van IoT Hub en is er meer bandbreedte nodig voor je IoT-apparaten (vooral in een fabriek met miljoenen apparaten). Het kan je apparaat ook vertragen.
* Als je de beslissing op het apparaat neemt, moet je een manier bieden om het apparaat te configureren en de machine nauwkeurig af te stellen.

## Ontwikkelaarsapparaten gebruiken om meerdere IoT-apparaten te simuleren

Om je prototype te bouwen, moet je IoT-ontwikkelkit zich gedragen als meerdere apparaten die telemetrie versturen en op opdrachten reageren.

### Meerdere IoT-apparaten simuleren op een Raspberry Pi of virtuele IoT-hardware

Wanneer je een eenboardcomputer zoals een Raspberry Pi gebruikt, kun je meerdere toepassingen tegelijk uitvoeren. Zo kun je meerdere IoT-apparaten simuleren door meerdere toepassingen te maken, één voor elk ‘IoT-apparaat’. Je kunt bijvoorbeeld elk apparaat implementeren als een afzonderlijk Python-bestand en ze in verschillende terminalsessies uitvoeren.

> 💁 Houd er rekening mee dat sommige hardware niet werkt wanneer meerdere toepassingen er tegelijkertijd toegang toe proberen te krijgen.

### Meerdere apparaten simuleren op een microcontroller

Het is ingewikkelder om meerdere apparaten te simuleren met microcontrollers. In tegenstelling tot eenboardcomputers kun je niet meerdere toepassingen tegelijk uitvoeren. Je moet alle logica voor de afzonderlijke IoT-apparaten in één toepassing opnemen.

Enkele suggesties om dit proces eenvoudiger te maken:

* Maak een of meer klassen voor elk IoT-apparaat, bijvoorbeeld klassen met de namen `DistanceSensor`, `ClassifierCamera`, `LEDController`. Elke klasse kan een eigen `setup` en `loop` methoden hebben die worden aangeroepen door de hoofd `setup` en `loop` functies.
* Verwerk opdrachten op één centrale plek en stuur ze indien nodig door naar de relevante apparaatklasse.
* In de hoofd `loop` functie moet je rekening houden met de timing voor elk apparaat. Als je bijvoorbeeld één apparaatklasse hebt die elke 10 seconden moet worden verwerkt en een andere die elke seconde moet worden verwerkt, gebruik dan in je hoofd `loop` functie een vertraging van 1 seconde. Elke `loop` aanroep activeert de relevante code voor het apparaat dat elke seconde moet worden verwerkt. Gebruik een teller om elke lus bij te houden en verwerk het andere apparaat wanneer de teller 10 bereikt (waarbij de teller daarna wordt gereset).

## Overgang naar productie

Het prototype vormt de basis voor een definitief productiesysteem. Enkele verschillen wanneer je overstapt naar productie zijn:

* Robuuste componenten: hardware gebruiken die is ontworpen om bestand te zijn tegen de storingen, hitte, trillingen en belasting in een fabriek.
* Interne communicatie gebruiken: sommige componenten communiceren rechtstreeks met elkaar, zonder de omweg via de cloud, en sturen alleen gegevens naar de cloud om die daar op te slaan. Hoe dit gebeurt, hangt af van de inrichting van de fabriek: er kan rechtstreekse communicatie worden gebruikt of een deel van de IoT-service kan aan de rand worden uitgevoerd met behulp van een gatewayapparaat.
* Configuratieopties: elke fabriek en elk gebruiksscenario is anders, dus de hardware moet configureerbaar zijn. De nabijheidssensor moet bijvoorbeeld mogelijk verschillende soorten fruit op verschillende afstanden detecteren. In plaats van de afstand waarop de classificatie wordt geactiveerd hard te coderen, wil je deze configureerbaar maken via de cloud, bijvoorbeeld met behulp van een apparaat-twin
* Geautomatiseerde fruitverwijdering: in plaats van een ledlampje dat aangeeft dat fruit onrijp is, zouden geautomatiseerde apparaten het fruit verwijderen.

✅ Doe wat onderzoek: Op welke andere manieren zouden productieapparaten verschillen van ontwikkelkits?

---

## 🚀 Uitdaging

In deze les heb je enkele concepten geleerd die je moet kennen om een IoT-systeem te ontwerpen. Denk terug aan de vorige projecten. Hoe zouden die passen in de hierboven getoonde referentiearchitectuur?

Kies een van de projecten tot nu toe en bedenk hoe je een complexere oplossing kunt ontwerpen die meerdere mogelijkheden combineert, meer dan in de projecten aan bod kwamen. Teken de architectuur en bedenk welke apparaten en services je nodig zou hebben.

Bijvoorbeeld: een apparaat voor voertuigtracking dat gps combineert met sensoren om zaken te monitoren zoals de temperatuur in een koelwagen, de tijden waarop de motor aan en uit staat en de identiteit van de bestuurder. Welke apparaten en services zijn erbij betrokken, welke gegevens worden verzonden en met welke beveiligings- en privacyoverwegingen moet je rekening houden?

## Toets na de les

[Toets na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Herhaling en zelfstudie

* Lees meer over IoT-architectuur in de [documentatie over de Azure IoT-referentiearchitectuur op Microsoft Learn](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Lees meer over apparaat-twins in de [documentatie over het begrijpen en gebruiken van apparaat-twins in IoT Hub op Microsoft Learn](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Lees meer over OPC-UA, een communicatieprotocol voor machine-tot-machinecommunicatie dat wordt gebruikt in industriële automatisering, op de [Wikipedia-pagina over OPC-UA](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Opdracht

[Bouw een detector voor fruitkwaliteit](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->